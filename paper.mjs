#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  loadEnv, localDateParts, parseDateArg, dateKey
} from "./lib/util.mjs";
import { collectIssue } from "./lib/sources.mjs";
import { renderHtml, renderText, renderSubject, SECTION_ORDER } from "./lib/render.mjs";
import { sendMail, smtpCheck } from "./lib/smtp.mjs";
import { writeFlags } from "./lib/flags.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
loadEnv(ROOT);

const argv = process.argv.slice(2);
const hasFlag = (name) => argv.includes(name);
function flagValue(name) {
  const eq = argv.find((arg) => arg.startsWith(name + "="));
  if (eq) return eq.slice(name.length + 1);
  const index = argv.indexOf(name);
  return index >= 0 ? argv[index + 1] : undefined;
}

const timezone = process.env.PAPER_TIMEZONE || "America/New_York";
const targetHour = Number(process.env.PAPER_HOUR || 6);
const name = process.env.PAPER_NAME || "Kingdom Crusader";
const force = hasFlag("--force") || process.env.FORCE_SEND === "1";
const buildOnly = hasFlag("--build-only");
const webBase = (process.env.PAPER_WEB_URL || "").trim().replace(/\/+$/, "");

const stateDir = path.join(ROOT, ".state");
const statePath = path.join(stateDir, "last-sent.json");

function readLastSent() {
  try {
    return JSON.parse(fs.readFileSync(statePath, "utf8"));
  } catch {
    return null;
  }
}

function writeLastSent(data) {
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(statePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function setOutput(key, value) {
  if (!process.env.GITHUB_OUTPUT) return;
  try {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
  } catch {
    // Outputs are helpful in Actions, but never fail a local run for this.
  }
}

function writeMemeImages(publicDir) {
  const sourceDir = path.join(ROOT, "content", "meme-images");
  const destDir = path.join(publicDir, "memes");
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });
  if (!fs.existsSync(sourceDir)) return;
  for (const file of fs.readdirSync(sourceDir)) {
    if (!/\.(jpe?g|png|gif|webp)$/i.test(file)) continue;
    fs.copyFileSync(path.join(sourceDir, file), path.join(destDir, file));
  }
}

async function mirrorMemeImages(issue, destDir, allowRemote) {
  const items = issue.memes?.items || [];
  if (!allowRemote) return;
  const remotes = [...new Set(items.map((item) => item.image).filter((src) => src && /^https?:\/\//i.test(src)))];
  const mirrored = new Map();
  await Promise.all(remotes.map(async (src) => {
    try {
      const response = await fetch(src, { signal: AbortSignal.timeout(12000), headers: { accept: "image/*" } });
      if (!response.ok) return;
      const type = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (!type.startsWith("image/")) return;
      const data = Buffer.from(await response.arrayBuffer());
      if (!data.length || data.length > 6 * 1024 * 1024) return;
      const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : type === "image/gif" ? "gif" : "jpg";
      const name = `meme-live-${crypto.createHash("sha1").update(src).digest("hex").slice(0, 12)}.${ext}`;
      fs.writeFileSync(path.join(destDir, name), data);
      mirrored.set(src, name);
    } catch {}
  }));
  for (const item of items) {
    if (mirrored.has(item.image)) item.image = mirrored.get(item.image);
  }
}

function imageMime(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case ".png": return "image/png";
    case ".gif": return "image/gif";
    case ".webp": return "image/webp";
    case ".svg": return "image/svg+xml";
    default: return "image/jpeg";
  }
}

async function embedOfflineImage(src, publicDir, allowRemote) {
  if (src.startsWith("data:")) return src;
  let pathname = src;
  if (/^https?:\/\//i.test(src)) {
    try { pathname = new URL(src).pathname; } catch { return src; }
  }
  pathname = decodeURIComponent(pathname.split("?")[0].split("#")[0]);
  const local = pathname.match(/(?:^|\/)(flags|memes)\/([^/]+)$/);
  if (local) {
    const file = path.join(publicDir, local[1], path.basename(local[2]));
    if (fs.existsSync(file)) {
      return `data:${imageMime(file)};base64,${fs.readFileSync(file).toString("base64")}`;
    }
  }
  if (!allowRemote || !/^https?:\/\//i.test(src)) return src;
  try {
    const response = await fetch(src, { signal: AbortSignal.timeout(10000), headers: { accept: "image/*" } });
    if (!response.ok) return src;
    const type = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!type.startsWith("image/")) return src;
    const data = Buffer.from(await response.arrayBuffer());
    if (!data.length || data.length > 5 * 1024 * 1024) return src;
    return `data:${type};base64,${data.toString("base64")}`;
  } catch {
    return src;
  }
}

async function buildOfflineHtml(html, { publicDir, allowRemote }) {
  const srcs = new Set();
  for (const match of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) {
    srcs.add(match[1].replace(/&amp;/g, "&"));
  }
  const embedded = new Map();
  await Promise.all([...srcs].map(async (src) => {
    embedded.set(src, await embedOfflineImage(src, publicDir, allowRemote));
  }));
  let out = html.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/gi, (all, before, src, after) => {
    const original = src.replace(/&amp;/g, "&");
    const replacement = embedded.get(original);
    return replacement ? `${before}${replacement}${after}` : all;
  });
  const printScript = '<script>(function(){if(new URLSearchParams(location.search).get("print")==="1"){window.addEventListener("load",function(){window.setTimeout(function(){window.print();},350);});}})();</script>';
  if (out.includes("</body>")) out = out.replace("</body>", `${printScript}\n</body>`);
  return out;
}

function escapeHtml(value) {
  return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function extractSectionRow(html, id) {
  const start = html.indexOf(`<tr id="${id}"`);
  if (start < 0) return "";
  const tag = /<tr(?=[\s>])|<\/tr>/gi;
  tag.lastIndex = start;
  let depth = 0;
  let match;
  while ((match = tag.exec(html))) {
    if (match[0].toLowerCase() === "<tr") depth++;
    else {
      depth--;
      if (depth === 0) return html.slice(start, tag.lastIndex);
    }
  }
  return "";
}

function buildSectionHtml(offlineHtml, issue, sectionId) {
  const row = extractSectionRow(offlineHtml, sectionId);
  if (!row) return "";
  const headingMatch = row.match(/<div class="section-heading"[^>]*>([\s\S]*?)<\/div>/i);
  const heading = headingMatch ? headingMatch[1].replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").replace(/&middot;/gi, "·").replace(/\s+/g, " ").trim() : sectionId;
  const styleMatch = offlineHtml.match(/<style>([\s\S]*?)<\/style>/i);
  const styleText = styleMatch ? styleMatch[1] : "";
  const dateLabel = `${issue.longDate} · Issue No. ${issue.issueNo}`;
  const header =
    '<tr><td class="pad" style="padding:30px 34px 0;text-align:center;">' +
    '<div style="font-family:Georgia,\'Times New Roman\',Times,serif;font-size:30px;line-height:1.1;color:#f8f1df;">The Kingdom Watch</div>' +
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:9.5px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:#c4b594;padding-top:8px;">${escapeHtml(dateLabel)}</div>` +
    '<div style="margin-top:16px;border-top:3px solid #c9a24a;border-bottom:1px solid #c9a24a;height:4px;line-height:4px;font-size:4px;">&nbsp;</div>' +
    "</td></tr>";
  const footer = '<tr><td class="pad" style="padding:28px 34px 30px;"><div style="border-top:1px solid #8a7142;padding-top:12px;text-align:center;font-family:Georgia,\'Times New Roman\',Times,serif;font-size:12px;font-style:italic;color:#c4b594;">Saved from The Kingdom Watch for offline reading.</div></td></tr>';
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="color-scheme" content="light only">\n<meta name="supported-color-schemes" content="light only">\n<title>' + escapeHtml(heading + " - The Kingdom Watch") + "</title>\n<style>\n" + styleText + '\nbody{background-color:#061325;}\n</style>\n</head>\n<body bgcolor="#061325" style="margin:0;padding:0;background-color:#061325;">\n<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="royal-backdrop" bgcolor="#061325" style="background-color:#061325;margin:0;padding:0;">\n<tr><td align="center" bgcolor="#061325" style="background-color:#061325;padding:18px 10px 30px;">\n<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="royal-paper" bgcolor="#0b2140" style="width:100%;max-width:640px;background-color:#0b2140;border:1px solid #c9a24a;border-top:4px solid #c9a24a;border-collapse:collapse;">\n' + header + "\n" + row + "\n" + footer + "\n</table>\n</td></tr>\n</table>\n</body>\n</html>";
}

async function main() {
  if (hasFlag("--smtp-check")) {
    const result = await smtpCheck();
    console.log("Gmail SMTP connection OK.");
    console.log(result.greeting.split("\n")[0]);
    return;
  }

  const scheduled = hasFlag("--scheduled");
  const now = localDateParts(new Date(), timezone);

  // Scheduled cloud runs allow a three-hour window to recover from GitHub
  // delays. The duplicate-send guard below makes sure only one email goes out.
  if (scheduled && !buildOnly && !force && (now.hour < targetHour || now.hour > targetHour + 2)) {
    console.log(`It is ${now.hour}:00 in ${timezone}; the paper is sent at ${targetHour}:00. Nothing sent.`);
    setOutput("built", "false");
    setOutput("sent", "false");
    return;
  }

  const dateArg = flagValue("--date");
  const date = dateArg ? parseDateArg(dateArg) : { y: now.y, m: now.m, d: now.d };
  const key = dateKey(date);
  const offline = hasFlag("--offline");
  const sending = !buildOnly && (hasFlag("--send") || scheduled);
  const to = (process.env.PAPER_TO || process.env.GMAIL_ADDRESS || "ctrivette1994@gmail.com").trim();

  if (sending && !force) {
    const last = readLastSent();
    if (last && last.dateKey === key && last.to === to) {
      console.log(`Already sent Issue ${key} to ${to} at ${last.sentAt || "an earlier run"}. Nothing sent. Use --force to send again.`);
      setOutput("built", "false");
      setOutput("sent", "false");
      return;
    }
  }

  const webUrl = webBase ? `${webBase}/archive/${key}.html` : "";
  const assetBase = webBase ? `${webBase}/memes` : "memes";
  const flagBase = webBase ? `${webBase}/flags` : "flags";
  const downloadBase = webBase ? `${webBase}/download` : "download";
  const issue = await collectIssue(date, { offline });
  const publicDir = path.join(ROOT, "public");
  const archiveDir = path.join(publicDir, "archive");
  const downloadDir = path.join(publicDir, "download");
  fs.mkdirSync(archiveDir, { recursive: true });
  fs.mkdirSync(downloadDir, { recursive: true });
  writeFlags(path.join(publicDir, "flags"));
  writeMemeImages(publicDir);
  await mirrorMemeImages(issue, path.join(publicDir, "memes"), !offline);
  const html = renderHtml(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase, flagBase, downloadBase, interactive: true });
  const emailHtml = renderHtml(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase, flagBase, downloadBase, interactive: false });
  const text = renderText(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase, downloadBase });
  const subject = renderSubject(issue);
  const offlineHtml = await buildOfflineHtml(emailHtml, { publicDir, allowRemote: !offline });
  fs.writeFileSync(path.join(downloadDir, `kingdom-watch-${key}.html`), offlineHtml, "utf8");
  for (const sectionId of SECTION_ORDER) {
    const sectionHtml = buildSectionHtml(offlineHtml, issue, sectionId);
    if (sectionHtml) fs.writeFileSync(path.join(downloadDir, `kingdom-watch-${key}-${sectionId}.html`), sectionHtml, "utf8");
  }
  fs.writeFileSync(path.join(downloadDir, `kingdom-watch-${key}.txt`), text, "utf8");
  fs.writeFileSync(path.join(publicDir, "today.html"), html, "utf8");
  fs.writeFileSync(path.join(publicDir, "today.txt"), text, "utf8");
  fs.writeFileSync(path.join(publicDir, ".nojekyll"), "", "utf8");
  fs.writeFileSync(path.join(archiveDir, `${key}.html`), html, "utf8");
  fs.writeFileSync(path.join(archiveDir, `${key}.txt`), text, "utf8");

  const outArg = flagValue("--out");
  if (outArg) {
    const outPath = path.resolve(ROOT, outArg);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, hasFlag("--output-text") ? text : html, "utf8");
  }

  console.log(`Built ${key}: Issue No. ${issue.issueNo} (${issue.longDate})`);
  for (const warning of issue.warnings) console.warn(`WARN: ${warning}`);
  setOutput("built", "true");

  let sent = false;
  if (sending) {
    const from = (process.env.GMAIL_ADDRESS || to).trim();
    const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
    if (!pass || /^your_/i.test(pass)) {
      console.error("Email not sent: GMAIL_APP_PASSWORD is missing.");
      console.error("Create a Gmail app password and add it to .env. See README.md.");
      process.exitCode = 1;
      setOutput("sent", "false");
      return;
    }
    await sendMail({ from, to, subject, text, html: emailHtml, user: from, pass, fromName: "The Kingdom Watch" });
    writeLastSent({
      dateKey: key,
      issueNo: issue.issueNo,
      from,
      to,
      subject,
      sentAt: new Date().toISOString()
    });
    console.log(`Sent "${subject}" from ${from} to ${to}.`);
    sent = true;
  }
  setOutput("sent", String(sent));
}

main().catch((err) => {
  console.error(`ERROR: ${err?.stack || err}`);
  process.exit(1);
});
