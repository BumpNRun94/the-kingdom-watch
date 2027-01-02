#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  loadEnv, localDateParts, parseDateArg, dateKey
} from "./lib/util.mjs";
import { collectIssue } from "./lib/sources.mjs";
import { renderHtml, renderText, renderSubject } from "./lib/render.mjs";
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
  if (!fs.existsSync(sourceDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const file of fs.readdirSync(sourceDir)) {
    if (!/\.(jpe?g|png|gif|webp)$/i.test(file)) continue;
    fs.copyFileSync(path.join(sourceDir, file), path.join(destDir, file));
  }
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
  const issue = await collectIssue(date, { offline });
  const html = renderHtml(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase, flagBase, interactive: true });
  const emailHtml = renderHtml(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase, flagBase, interactive: false });
  const text = renderText(issue, { name, timezoneLabel: "Eastern", webUrl, assetBase });
  const subject = renderSubject(issue);

  const publicDir = path.join(ROOT, "public");
  const archiveDir = path.join(publicDir, "archive");
  fs.mkdirSync(archiveDir, { recursive: true });
  writeFlags(path.join(publicDir, "flags"));
  writeMemeImages(publicDir);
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
