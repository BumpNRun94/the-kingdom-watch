import { escapeHtml as esc } from "./util.mjs";

const C = {
  bg: "#061325",
  paper: "#0b2140",
  ink: "#f8f1df",
  body: "#e8e0cf",
  muted: "#c4b594",
  accent: "#e7c67c",
  gold: "#c9a24a",
  rule: "#8a7142",
  panel: "#12335c",
  panel2: "#0e2c50",
  deep: "#06162e",
  faint: "#b3a58b"
};
const F = {
  serif: "Georgia,'Times New Roman',Times,serif",
  sans: "Arial,Helvetica,sans-serif"
};

function link(url, text) {
  return `<a href="${esc(url)}" style="color:${C.accent};text-decoration:underline;">${esc(text)}</a>`;
}

function sourceLine(html) {
  return `<div style="font-family:${F.sans};font-size:10px;line-height:1.6;color:${C.faint};padding-top:13px;">${html}</div>`;
}

export const SECTION_ORDER = [
  "mcheyne", "america", "baptisthistory", "reflection", "church", "anthropology",
  "americanheritage", "facebook", "metals", "historylibrary", "memes", "ministry",
  "sites", "quotes", "xposts"
];

const SECTIONS = {
  church: { num: "05", title: "Church Chronicles", phrase: "Courage from the Church’s Chronicles" },
  reflection: { num: "04", title: "Christ-Centered Contemplation", phrase: "Consider Christ. Cherish His Cross." },
  quotes: { num: "14", title: "Timely Truths in Thirty-Three", phrase: "Thoughtful Truths for Today’s Thinking" },
  anthropology: { num: "06", title: "Dust and Divine Design", phrase: "Dust, Design, and Dignity" },
  america: { num: "02", title: "America’s Annals", phrase: "Providence, Piety, and Patriotism" },
  ministry: { num: "12", title: "Pastoral Priorities", phrase: "Shepherds, Scripture, and Sound Service" },
  sites: { num: "13", title: "Sites, Stories, and Statements", phrase: "Sound Sayings from Sites and Stories" },
  facebook: { num: "08", title: "Faithful Friends on Facebook", phrase: "Friends, Fellowship, and Faithful Words" },
  memes: { num: "11", title: "Mirthful Memes", phrase: "Merriment with a Message" },
  xposts: { num: "15", title: "Words and Witnesses from X", phrase: "Tweets, Truths, and Testimonies" },
  mcheyne: { num: "01", title: "A Daily Diet of the Word", phrase: "Read, Reflect, and Remember" },
  historylibrary: { num: "10", title: "Learning from the Lord’s Library", phrase: "Lessons, Lives, and Lasting Light" },
  baptisthistory: { num: "03", title: "Bold Baptist Believers", phrase: "Standing, Suffering, and Serving for Christ" },
  americanheritage: { num: "07", title: "Faith, Freedom, and Founding Fathers", phrase: "Christian Courage in America’s Chronicle" },
  metals: { num: "09", title: "Gold, Silver, and Steady Stewardship", phrase: "Precious Prices, Prudent Perspective" }
};

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAILY_TITLE_POOL = {
  Sunday: [
    "Sunday’s Sovereign Shepherd",
    "Sunday’s Sacred Songs and Scripture",
    "Sunday’s Sweet Solace in the Savior",
    "Sunday’s Steadfast Strength"
  ],
  Monday: [
    "Monday’s Morning Mercies",
    "Monday’s Mighty Meditations",
    "Monday’s Mission-Minded Musings",
    "Monday’s Meaningful Minutes"
  ],
  Tuesday: [
    "Tuesday’s Timely Truths",
    "Tuesday’s Trustworthy Testimonies",
    "Tuesday’s Thoughtful Thanksgiving",
    "Tuesday’s Thorough Thinking"
  ],
  Wednesday: [
    "Wednesday’s Winsome Wisdom",
    "Wednesday’s Word-Centered Worship",
    "Wednesday’s Wide-Awake Witness",
    "Wednesday’s Warmhearted Welcome"
  ],
  Thursday: [
    "Thursday’s Thankful Thoughts",
    "Thursday’s Thorough Theology",
    "Thursday’s Tender Truths",
    "Thursday’s Time-Tested Truths"
  ],
  Friday: [
    "Friday’s Faithful Foundations",
    "Friday’s Fearless Fellowship",
    "Friday’s Fresh Focus on Faith",
    "Friday’s Firm Foundations"
  ],
  Saturday: [
    "Saturday’s Steady Stewardship",
    "Saturday’s Scripture and Service",
    "Saturday’s Soul-Stirring Songs",
    "Saturday’s Stillness and Strength"
  ]
};

function issueDailyTitle(issue) {
  const { y, m, d } = issue.date || {};
  if (!y || !m || !d) return "Faithful Foundations for Faith, Family, and Freedom";
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay()];
  const dayOfYear = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86400000);
  const choices = DAILY_TITLE_POOL[weekday];
  return choices[Math.floor(dayOfYear / 7) % choices.length];
}

function issueFlag(issue, flagBase = "flags") {
  const { y, m, d } = issue.date || {};
  let number = 1;
  if (y && m && d) {
    const dayOfYear = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 86400000) + 1;
    number = ((dayOfYear - 1) % 365) + 1;
  }
  const base = String(flagBase || "flags").replace(/\/+$/, "");
  return {
    src: `${base}/flag-${String(number).padStart(3, "0")}.png`,
    alt: `Crusader flag for ${issue.longDate || "today"}`
  };
}

function section(num, title, inner, footnote = "", id = "") {
  const style = SECTIONS[id];
  const displayTitle = style?.title || title;
  const phrase = style?.phrase || "";
  const anchor = id ? `<a id="${esc(id)}" name="${esc(id)}"></a>` : "";
  return `
  <tr${id ? ` id="${esc(id)}"` : ""}>
    <td class="pad" style="padding:28px 34px 0;">
      ${anchor}
      <div style="border-top:1px solid ${C.rule};padding-top:16px;">
        <div class="section-heading" style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:${C.accent};">${esc(num)} &nbsp;&middot;&nbsp; ${esc(displayTitle)}</div>
        ${phrase ? `<div class="section-phrase" style="font-family:${F.serif};font-size:13px;font-style:italic;line-height:1.5;color:${C.muted};padding-top:5px;">${esc(phrase)}</div>` : ""}
      </div>
      ${inner}
      ${footnote}
    </td>
  </tr>`;
}

const METALS_SOURCE_URL = "https://www.apmex.com/gold-and-silver-price-charts";

function formatUsd(value) {
  return "$" + Number(value || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatMetalChange(change, changePct) {
  const c = Number(change) || 0;
  const p = Number(changePct) || 0;
  const cSign = c > 0 ? "+" : c < 0 ? "-" : "";
  const pSign = p > 0 ? "+" : p < 0 ? "-" : "";
  return `${cSign}$${Math.abs(c).toFixed(2)} (${pSign}${Math.abs(p).toFixed(2)}%)`;
}

function formatMetalsUpdated(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(value || ""));
  if (!m) return "";
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const month = months[Number(m[2]) - 1];
  const day = Number(m[3]);
  if (!month || day < 1 || day > 31) return "";
  let hour = Number(m[4]);
  const suffix = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${month} ${day}, ${m[1]} at ${hour}:${m[5]} ${suffix} Eastern`;
}

function factList(items, copyControl = () => "", copyActions = (html) => html) {
  return items.map((item, index) => `
    ${index > 0 ? `<div style="border-top:1px dotted ${C.rule};margin-top:17px;"></div>` : ""}
    <div style="padding-top:16px;">
      <div style="font-family:${F.sans};font-size:11px;font-weight:bold;letter-spacing:1.6px;color:${C.gold};text-transform:uppercase;">${esc(item.year)}</div>
      ${item.title ? `<h3 style="font-family:${F.serif};font-size:21px;line-height:1.28;font-weight:normal;color:${C.ink};margin:5px 0 6px;">${esc(item.title)}</h3>` : ""}
      <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:${item.title ? "0" : "6px 0 0"};">${esc(item.text)}</p>
      ${item.lesson ? `<div style="margin-top:10px;padding:10px 12px;background-color:${C.panel2};border-left:2px solid ${C.gold};"><span style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:${C.accent};">Lesson</span><span style="font-family:${F.serif};font-size:15px;line-height:1.55;color:${C.body};"> ${esc(item.lesson)}</span></div>` : ""}
      ${copyActions(copyControl("Copy fact", `${item.year}${item.title ? ` — ${item.title}` : ""}\n${item.text}${item.lesson ? `\n\nLesson: ${item.lesson}` : ""}`, { kind: "fact" }))}
    </div>`).join("");
}

function initReaderTools() {
  "use strict";
  const doc = document;
  const paper = doc.querySelector(".royal-paper");
  if (!paper) return;
  const issueDate = doc.body.getAttribute("data-kw-date") || "issue";
  const styleText = Array.from(doc.querySelectorAll("head style")).map((s) => s.textContent).join("\n");
  const live = doc.createElement("span");
  live.className = "kw-live";
  live.setAttribute("aria-live", "polite");
  doc.body.appendChild(live);

  function announce(message) {
    live.textContent = "";
    window.setTimeout(() => { live.textContent = message; }, 20);
  }

  function flash(btn, message, isError, duration = 1800) {
    if (!btn) { announce(message); return; }
    if (!btn.dataset.kwOriginal) btn.dataset.kwOriginal = btn.textContent;
    btn.textContent = message;
    btn.classList.toggle("is-done", !isError);
    btn.classList.toggle("is-error", !!isError);
    const canDisable = "disabled" in btn;
    if (canDisable) btn.disabled = true;
    if (btn._kwTimer) window.clearTimeout(btn._kwTimer);
    btn._kwTimer = window.setTimeout(() => {
      btn.textContent = btn.dataset.kwOriginal;
      if (canDisable) btn.disabled = false;
      btn.classList.remove("is-done", "is-error");
    }, duration);
    announce(message);
  }

  async function copyPlain(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {}
    try {
      const area = doc.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.left = "-9999px";
      area.style.opacity = "0";
      doc.body.appendChild(area);
      area.focus();
      area.select();
      const ok = doc.execCommand("copy");
      area.remove();
      return ok;
    } catch (err) { return false; }
  }

  async function copyRich(text, html) {
    try {
      if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
        const item = new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" })
        });
        await navigator.clipboard.write([item]);
        return true;
      }
    } catch (err) {}
    return copyPlain(text);
  }

  function escapeText(value) {
    return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function escapeAttr(value) {
    return escapeText(value).replace(/'/g, "&#39;");
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("read"));
      reader.readAsDataURL(blob);
    });
  }

  function imageBlobToPng(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = doc.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          canvas.getContext("2d").drawImage(img, 0, 0);
          canvas.toBlob((png) => {
            URL.revokeObjectURL(url);
            if (png) resolve(png); else reject(new Error("png"));
          }, "image/png");
        } catch (err) { URL.revokeObjectURL(url); reject(err); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  async function copyMemeImage(button, text, imageUrl, sourceUrl, sourceName) {
    const caption = text || "Meme";
    const sourceLabel = sourceName || "Source";
    try {
      if (!navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem) throw new Error("clipboard");
      // Pass a promise to ClipboardItem so Safari keeps the click's user
      // activation while the image downloads.
      const blobPromise = (async () => {
        const response = await fetch(imageUrl, { mode: "cors" });
        if (!response.ok) throw new Error("fetch");
        let blob = await response.blob();
        if (!blob.type || blob.type.indexOf("image/") !== 0) throw new Error("type");
        if (blob.type !== "image/png") blob = await imageBlobToPng(blob);
        return blob;
      })();
      blobPromise.catch(() => {});
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blobPromise })]);
      flash(button, "Image copied");
      return;
    } catch (err) {}
    const plain = caption + "\nImage: " + imageUrl + (sourceUrl ? "\nSource: " + sourceLabel + " — " + sourceUrl : "");
    const html = '<figure style="margin:0"><img src="' + escapeAttr(imageUrl) + '" alt="' + escapeAttr(caption) + '" style="max-width:100%;height:auto"><figcaption style="font-family:Georgia,serif;font-size:13px;margin-top:6px">' + escapeText(caption) + (sourceUrl ? ' &middot; <a href="' + escapeAttr(sourceUrl) + '">' + escapeText(sourceLabel) + "</a>" : "") + "</figcaption></figure>";
    const ok = await copyRich(plain, html);
    flash(button, ok ? "Caption and link copied" : "Copy failed", !ok, ok ? 2800 : 1800);
  }

  const shareFileCache = new Map();
  function shareFilePart(value) {
    return String(value || "meme").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "meme";
  }

  async function loadMemeShareFile(imageUrl, caption) {
    if (!imageUrl) throw new Error("image");
    if (shareFileCache.has(imageUrl)) return shareFileCache.get(imageUrl);
    const pending = (async () => {
      const response = await fetch(imageUrl, { mode: "cors" });
      if (!response.ok) throw new Error("fetch");
      const blob = await response.blob();
      if (!blob.type || blob.type.indexOf("image/") !== 0) throw new Error("type");
      const ext = blob.type.indexOf("jpeg") >= 0 ? "jpg" : blob.type.split("/")[1].split("+")[0] || "png";
      return new File([blob], "kingdom-watch-" + shareFilePart(caption) + "." + ext, { type: blob.type });
    })();
    shareFileCache.set(imageUrl, pending);
    pending.catch(() => shareFileCache.delete(imageUrl));
    return pending;
  }

  async function shareMemeImage(button, text, imageUrl, sourceUrl, sourceName) {
    if (typeof navigator.share !== "function") { flash(button, "Share not available", true); return; }
    const caption = text || "Meme";
    const sourceLabel = sourceName || "Source";
    const title = button.getAttribute("data-kw-share-title") || "Meme from The Kingdom Watch";
    let file = null;
    if (imageUrl && typeof navigator.canShare === "function") {
      try {
        const candidate = await loadMemeShareFile(imageUrl, caption);
        if (navigator.canShare({ files: [candidate] })) file = candidate;
      } catch (err) {}
    }
    if (file) {
      try {
        await navigator.share({ files: [file], title, text: caption + "\n— " + sourceLabel + (sourceUrl ? "\n" + sourceUrl : "") });
        flash(button, "Shared");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      const payload = { title, text: caption + "\n— " + sourceLabel };
      if (sourceUrl) payload.url = sourceUrl;
      await navigator.share(payload);
      flash(button, "Shared");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      flash(button, "Share failed", true);
    }
  }

  async function inlineImages(root) {
    const images = Array.from(root.querySelectorAll("img"));
    await Promise.all(images.map(async (img) => {
      const src = img.getAttribute("src");
      if (!src) return;
      try {
        const absolute = new URL(src, doc.baseURI);
        const response = await fetch(absolute.href, absolute.origin === window.location.origin ? undefined : { mode: "cors" });
        if (!response.ok) return;
        const blob = await response.blob();
        if (!blob.type || blob.type.indexOf("image/") !== 0) return;
        img.setAttribute("src", await blobToDataUrl(blob));
        img.removeAttribute("srcset");
      } catch (err) {}
    }));
  }

  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = doc.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    doc.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function safePart(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section";
  }

  function cleanClone(root) {
    root.querySelectorAll("script, .kw-actions, .kw-tools, .kw-section-tools, .kw-live, .kw-slot").forEach((node) => node.remove());
    root.querySelectorAll(".kw-section-body").forEach((body) => {
      body.hidden = false;
      body.removeAttribute("hidden");
    });
    root.querySelectorAll(".kw-section-bar").forEach((bar) => {
      const parent = bar.parentElement;
      if (!parent) return;
      while (bar.firstChild) parent.insertBefore(bar.firstChild, bar);
      bar.remove();
    });
  }

  async function downloadIssueHtml(button) {
    try {
      const clone = doc.documentElement.cloneNode(true);
      cleanClone(clone);
      await inlineImages(clone);
      const html = "<!doctype html>\n" + clone.outerHTML;
      triggerDownload("kingdom-watch-" + safePart(issueDate) + ".html", html, "text/html;charset=utf-8");
      flash(button, "Downloaded");
    } catch (err) {
      flash(button, "Download failed", true);
    }
  }

  async function downloadSectionHtml(button, sectionId) {
    const row = doc.getElementById(sectionId);
    if (!row) { flash(button, "Not found", true); return; }
    try {
      const clone = row.cloneNode(true);
      clone.removeAttribute("id");
      cleanClone(clone);
      const td = clone.querySelector("td");
      if (td) td.style.paddingBottom = "8px";
      const headingEl = clone.querySelector(".section-heading");
      const heading = headingEl ? headingEl.textContent.replace(/\s+/g, " ").trim() : "Section";
      await inlineImages(clone);
      const dateLabel = (doc.querySelector(".issue-meta") ? doc.querySelector(".issue-meta").textContent : "").replace(/\s+/g, " ").trim();
      const header =
        '<tr><td class="pad" style="padding:30px 34px 0;text-align:center;">' +
        '<div style="font-family:Georgia,\'Times New Roman\',Times,serif;font-size:30px;line-height:1.1;color:#f8f1df;">The Kingdom Watch</div>' +
        '<div style="font-family:Arial,Helvetica,sans-serif;font-size:9.5px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:#c4b594;padding-top:8px;">' + escapeText(dateLabel) + "</div>" +
        '<div style="margin-top:16px;border-top:3px solid #c9a24a;border-bottom:1px solid #c9a24a;height:4px;line-height:4px;font-size:4px;">&nbsp;</div>' +
        "</td></tr>";
      const footer = '<tr><td class="pad" style="padding:28px 34px 30px;"><div style="border-top:1px solid #8a7142;padding-top:12px;text-align:center;font-family:Georgia,\'Times New Roman\',Times,serif;font-size:12px;font-style:italic;color:#c4b594;">Saved from The Kingdom Watch for offline reading.</div></td></tr>';
      const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + escapeText(heading + " - The Kingdom Watch") + "</title>\n<style>\n" + styleText + '\nbody{background-color:#061325;}\n</style>\n</head>\n<body style=\"margin:0;padding:0;background-color:#061325;\">\n<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" class=\"royal-backdrop\" style=\"background-color:#061325;margin:0;padding:0;\">\n<tr><td align=\"center\" style=\"padding:18px 10px 30px;\">\n<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" class=\"royal-paper\" style=\"width:100%;max-width:640px;background-color:#0b2140;border:1px solid #c9a24a;border-top:4px solid #c9a24a;border-collapse:collapse;\">\n' + header + "\n" + clone.outerHTML + "\n" + footer + "\n</table>\n</td></tr>\n</table>\n</body>\n</html>";
      triggerDownload("kingdom-watch-" + safePart(issueDate) + "-" + safePart(heading) + ".html", html, "text/html;charset=utf-8");
      flash(button, "Downloaded");
    } catch (err) { flash(button, "Download failed", true); }
  }

  function enhance() {
    doc.querySelectorAll(".kw-slot[data-kw-copy-label]").forEach((slot) => {
      if (slot.querySelector("button")) return;
      const button = doc.createElement("button");
      button.type = "button";
      button.className = "kw-btn";
      button.textContent = slot.getAttribute("data-kw-copy-label") || "Copy";
      button.setAttribute("data-kw-action", "copy");
      button.title = "Copy this text to your clipboard";
      button.setAttribute("data-kw-copy-text", slot.getAttribute("data-kw-copy-text") || "");
      ["kind", "image", "source", "sourceName"].forEach((name) => {
        const value = slot.getAttribute("data-kw-" + name);
        if (value) button.setAttribute("data-kw-" + name, value);
      });
      slot.appendChild(button);
    });

    if (typeof navigator.share === "function") {
      doc.querySelectorAll(".kw-slot[data-kw-share-label]").forEach((slot) => {
        if (slot.querySelector("button")) return;
        const button = doc.createElement("button");
        button.type = "button";
        button.className = "kw-btn";
        button.textContent = slot.getAttribute("data-kw-share-label") || "Share";
        button.setAttribute("data-kw-action", "share");
        button.title = "Open your device's share sheet";
        ["kind", "text", "url", "title", "image", "source", "source-name"].forEach((name) => {
          const value = slot.getAttribute("data-kw-share-" + name);
          if (value !== null) button.setAttribute("data-kw-share-" + name, value);
        });
        if (slot.hasAttribute("data-kw-share-panel")) button.style.margin = "0 6px 6px 0";
        slot.appendChild(button);
      });
    }

    doc.querySelectorAll("tr[id]").forEach((row) => {
      const heading = row.querySelector(".section-heading");
      if (!heading) return;
      const wrap = heading.parentElement;
      if (!wrap || wrap.querySelector(".kw-section-bar")) return;
      const td = wrap.parentElement;
      const body = doc.createElement("div");
      body.className = "kw-section-body";
      body.id = "section-body-" + row.id;
      let sibling = wrap.nextSibling;
      while (sibling) {
        const next = sibling.nextSibling;
        body.appendChild(sibling);
        sibling = next;
      }
      td.appendChild(body);
      body.hidden = true;
      const bar = doc.createElement("div");
      bar.className = "kw-section-bar";
      const textWrap = doc.createElement("div");
      while (wrap.firstChild) textWrap.appendChild(wrap.firstChild);
      bar.appendChild(textWrap);
      const tools = doc.createElement("span");
      tools.className = "kw-section-tools";
      const toggle = doc.createElement("button");
      toggle.type = "button";
      toggle.className = "kw-btn kw-toggle";
      toggle.textContent = "Expand";
      toggle.title = "Expand this section";
      toggle.setAttribute("data-kw-action", "toggle-section");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", body.id);
      tools.appendChild(toggle);
      const base = (doc.body.getAttribute("data-kw-download-base") || "download").replace(/\/+$/, "");
      const fileName = "kingdom-watch-" + safePart(issueDate) + "-" + row.id + ".html";
      const link = doc.createElement("a");
      link.className = "kw-btn";
      link.textContent = "Download section";
      link.href = base + "/" + fileName;
      link.setAttribute("download", fileName);
      link.title = "Save this section as an HTML file with images for offline reading and sharing";
      tools.appendChild(link);
      bar.appendChild(tools);
      wrap.appendChild(bar);
    });
    openFromHash();
  }

  function setSectionOpen(row, open) {
    const body = row.querySelector(".kw-section-body");
    if (!body) return;
    body.hidden = !open;
    row.classList.toggle("is-open", open);
    const button = row.querySelector(".kw-toggle");
    if (button) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      button.textContent = open ? "Collapse" : "Expand";
      button.title = open ? "Collapse this section" : "Expand this section";
    }
  }

  function openFromHash() {
    const id = decodeURIComponent((window.location.hash || "").slice(1));
    if (!id) return;
    const row = doc.getElementById(id);
    if (!row || !row.querySelector(".kw-section-body")) return;
    setSectionOpen(row, true);
  }

  doc.addEventListener("click", async (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const jump = target ? target.closest('a[href^="#"]') : null;
    if (jump) {
      const id = decodeURIComponent(jump.getAttribute("href").slice(1));
      const row = id ? doc.getElementById(id) : null;
      if (row && row.querySelector(".kw-section-body")) {
        event.preventDefault();
        setSectionOpen(row, true);
        row.scrollIntoView({ behavior: "smooth", block: "start" });
        try { history.replaceState(null, "", "#" + id); } catch (err) {}
        return;
      }
    }
    const button = target ? target.closest("[data-kw-action]") : null;
    if (!button) return;
    const action = button.getAttribute("data-kw-action");
    if (action === "toggle-section") {
      event.preventDefault();
      const row = button.closest("tr[id]");
      const body = row ? row.querySelector(".kw-section-body") : null;
      if (row && body) {
        const willOpen = body.hidden;
        setSectionOpen(row, willOpen);
        announce(willOpen ? "Section expanded" : "Section collapsed");
      }
      return;
    }
    if (action === "copy") {
      const text = button.getAttribute("data-kw-copy-text") || "";
      const kind = button.getAttribute("data-kw-kind") || "";
      if (kind === "meme-image") {
        await copyMemeImage(button, text, button.getAttribute("data-kw-image") || "", button.getAttribute("data-kw-source") || "", button.getAttribute("data-kw-source-name") || "");
      } else {
        const ok = await copyPlain(text);
        flash(button, ok ? "Copied" : "Copy failed", !ok);
      }
      return;
    }
    if (action === "download-issue-html") {
      event.preventDefault();
      await downloadIssueHtml(button);
      return;
    }
    if (action === "download-section") {
      event.preventDefault();
      await downloadSectionHtml(button, button.getAttribute("data-kw-section") || "");
      return;
    }
    if (action === "print") {
      event.preventDefault();
      window.print();
    }
    if (action === "copy-link") {
      const url = button.getAttribute("data-kw-share-url") || window.location.href;
      const ok = await copyPlain(url);
      flash(button, ok ? "Link copied" : "Copy failed", !ok);
      return;
    }
    if (action === "share") {
      const kind = button.getAttribute("data-kw-share-kind") || "";
      const text = button.getAttribute("data-kw-share-text") || "";
      const title = button.getAttribute("data-kw-share-title") || "";
      if (kind === "meme-image") {
        await shareMemeImage(button, text, button.getAttribute("data-kw-share-image") || "", button.getAttribute("data-kw-share-source") || "", button.getAttribute("data-kw-share-source-name") || "");
        return;
      }
      if (typeof navigator.share !== "function") { flash(button, "Share not available", true); return; }
      let url = button.getAttribute("data-kw-share-url") || "";
      if (url) { try { url = new URL(url, doc.baseURI).href; } catch (err) {} }
      try {
        const payload = {};
        if (title) payload.title = title;
        if (text) payload.text = text;
        if (url) payload.url = url;
        await navigator.share(payload);
        flash(button, "Shared");
      } catch (err) {
        if (!err || err.name !== "AbortError") flash(button, "Share failed", true);
      }
      return;
    }
  });

  ["pointerover", "pointerdown", "touchstart", "focusin"].forEach((type) => {
    doc.addEventListener(type, (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const button = target ? target.closest('[data-kw-action="share"]') : null;
      if (!button || button.getAttribute("data-kw-share-kind") !== "meme-image") return;
      const imageUrl = button.getAttribute("data-kw-share-image") || "";
      if (imageUrl) loadMemeShareFile(imageUrl, button.getAttribute("data-kw-share-text") || "").catch(() => {});
    }, { capture: true, passive: true });
  });

  window.addEventListener("hashchange", openFromHash);
  enhance();
}

export function renderSubject(issue) {
  return `The Kingdom Watch - ${issueDailyTitle(issue)} - ${issue.longDate}`;
}

export function renderHtml(issue, { name = "Kingdom Crusader", timezoneLabel = "Eastern", webUrl = "", assetBase = "memes", flagBase = "flags", downloadBase = "download", interactive = true } = {}) {
  const dailyTitle = issueDailyTitle(issue);
  const flag = issueFlag(issue, flagBase);
  const copyControl = (label, text, options = {}) => interactive
    ? `<span class="kw-slot" data-kw-copy-label="${esc(label)}" data-kw-copy-text="${esc(text)}"${options.kind ? ` data-kw-kind="${esc(options.kind)}"` : ""}${options.image ? ` data-kw-image="${esc(options.image)}"` : ""}${options.source ? ` data-kw-source="${esc(options.source)}"` : ""}${options.sourceName ? ` data-kw-source-name="${esc(options.sourceName)}"` : ""}></span>`
    : "";
  const shareControl = (label, text, options = {}) => interactive
    ? `<span class="kw-slot" data-kw-share-label="${esc(label)}" data-kw-share-text="${esc(text)}"${options.kind ? ` data-kw-share-kind="${esc(options.kind)}"` : ""}${options.url ? ` data-kw-share-url="${esc(options.url)}"` : ""}${options.title ? ` data-kw-share-title="${esc(options.title)}"` : ""}${options.image ? ` data-kw-share-image="${esc(options.image)}"` : ""}${options.source ? ` data-kw-share-source="${esc(options.source)}"` : ""}${options.sourceName ? ` data-kw-share-source-name="${esc(options.sourceName)}"` : ""}${options.panel ? ` data-kw-share-panel="1"` : ""}></span>`
    : "";
  const copyActions = (...controls) => {
    const inner = controls.filter(Boolean).join("");
    return interactive && inner ? `<div class="kw-actions">${inner}</div>` : "";
  };
  const isVerse = (q) => q.kind === "kjv" || q.group === "King James Version";
  const quoteCopyText = (q) => {
    if (isVerse(q)) return `“${q.text}”\n— ${q.detail || "King James Version"} (KJV)`;
    const byline = [q.attribution, q.detail].filter(Boolean).join(", ");
    return `“${q.text}”\n— ${byline}`;
  };
  const downloadRoot = String(downloadBase || "download").replace(/\/+$/, "");
  const offlineHtmlName = `kingdom-watch-${issue.dateKey}.html`;
  const offlineTextName = `kingdom-watch-${issue.dateKey}.txt`;
  const offlineHtmlUrl = `${downloadRoot}/${offlineHtmlName}`;
  const textDownloadUrl = `${downloadRoot}/${offlineTextName}`;
  const printUrl = `${offlineHtmlUrl}?print=1`;
  const shareUrl = webUrl || offlineHtmlUrl;
  const shareMailto = `mailto:?subject=${encodeURIComponent(renderSubject(issue))}&body=${encodeURIComponent(`${dailyTitle} — The Kingdom Watch, ${issue.longDate}\nRead online: ${shareUrl}\nDownload the complete paper: ${offlineHtmlUrl}`)}`;
  const toolLink = (label, href, { primary = false, downloadName = "", blank = false, title = "" } = {}) => `<a href="${esc(href)}"${downloadName ? ` download="${esc(downloadName)}"` : ""}${blank ? ` target="_blank" rel="noopener"` : ""}${title ? ` title="${esc(title)}"` : ""} style="display:inline-block;margin:0 6px 6px 0;background-color:${primary ? C.accent : C.panel2};color:${primary ? C.bg : C.accent};border:1px solid ${primary ? C.accent : C.rule};border-radius:3px;font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1px;line-height:1.3;text-transform:uppercase;text-decoration:none;padding:7px 10px;">${esc(label)}</a>`;
  const preheader = `${dailyTitle}: Two church history facts with short lessons, a reflection on Christ, thirty-three quotes grouped by author, a Christian anthropology note, two American history facts with lessons, today's article from The Biblical Man, the latest from Christian commentary sites and Substacks plus seven saved website articles, a rotating selection of quotes, articles, and history from Facebook, twelve memes and puns from The Patriot Post, The Bible is Funny, The Best Christian Memes, Hebrew Hahas, Christian Memes and Puns on X, and The Babylon Bee, saved quotes and history from X, today's readings from Robert Murray M'Cheyne's daily Bible reading plan with two short commentary notes from two different commentators, a daily church history reading and quote from the Church History Library, a daily Baptist history reading and Baptist quote for This Day in Baptist History, a daily reading with three quotes for This Day in America's Christian Heritage, and today's gold and silver spot prices from APMEX.`;

  const browserLink = webUrl
    ? `<div style="padding-top:9px;"><a href="${esc(webUrl)}" style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">Read this issue in your browser &rarr;</a></div>`
    : "";
  const intro = `
  <tr>
    <td class="pad" style="padding:20px 34px 0;">
      <p style="font-family:${F.serif};font-size:16.5px;line-height:1.65;color:${C.ink};margin:0;">Good morning, ${esc(name)}. Gather your thoughts, guard your heart, and greet the day with grace. Here is today's paper for your soul, your mind, and your mission.</p>
      ${browserLink}
    </td>
  </tr>`;

  const tocItems = SECTION_ORDER.map((id) => [id, `${SECTIONS[id].num} ${SECTIONS[id].title}`]);
  const toc = `
  <tr>
    <td class="pad" style="padding:16px 34px 0;">
      <div style="background-color:${C.panel};border:1px solid ${C.rule};border-top:2px solid ${C.gold};padding:13px 16px;">
        <div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.8px;text-transform:uppercase;color:${C.accent};">Pages in Preview</div>
        <div class="toc-list" style="font-family:${F.sans};font-size:11.5px;line-height:1.85;color:${C.ink};padding-top:4px;">
          ${tocItems.map(([id, label], index) => `<span style="display:inline-block;white-space:nowrap;"><a href="#${id}" style="color:${C.accent};text-decoration:none;font-weight:bold;">${esc(label)}</a>${index < tocItems.length - 1 ? " &middot;" : ""}</span>`).join(" ")}
        </div>
        <div style="margin-top:12px;padding-top:11px;border-top:1px solid ${C.rule};">
          <div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.8px;text-transform:uppercase;color:${C.accent};padding-bottom:8px;">Keep &amp; Share</div>
          <div>
            ${toolLink("Download full paper", offlineHtmlUrl, { primary: true, downloadName: offlineHtmlName, title: "Save one complete HTML file with images for offline reading and sharing" })}
            ${toolLink("Download text", textDownloadUrl, { downloadName: offlineTextName, title: "Save the complete paper as plain text" })}
            ${toolLink("Print or save PDF", printUrl, { blank: true, title: "Open a copy and choose Print or Save as PDF" })}
            ${toolLink("Share by email", shareMailto, { title: "Open an email with a link to this paper" })}
            ${interactive ? `<button type="button" class="kw-btn" data-kw-action="copy-link" data-kw-share-url="${esc(shareUrl)}" title="Copy a link to share this paper" style="margin:0 6px 6px 0;">Copy link</button>` : ""}
            ${shareControl("Share paper", `${dailyTitle} — The Kingdom Watch, ${issue.longDate}`, { kind: "issue", url: shareUrl, title: renderSubject(issue), panel: true })}
          </div>
        </div>
      </div>
    </td>
  </tr>`;

  const warningBanner = issue.warnings?.length ? `
  <tr>
    <td class="pad" style="padding:16px 34px 0;">
      <div role="alert" style="background-color:${C.panel};border:1px solid ${C.rule};border-left:4px solid ${C.accent};padding:12px 15px;">
        <div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">Source Status</div>
        <p style="font-family:${F.serif};font-size:14.5px;line-height:1.55;color:${C.body};margin:5px 0 0;">Some sources slipped. Stored selections supplied the substance.</p>
        <ul style="font-family:${F.sans};font-size:11px;line-height:1.55;color:${C.muted};margin:6px 0 0;padding-left:18px;">${issue.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
      </div>
    </td>
  </tr>` : "";

  const churchSource = issue.church.fallback
    ? sourceLine("From The Kingdom Watch archive. The daily church history source was unavailable today.")
    : sourceLine(`Facts for ${esc(issue.shortDate)} from ${link(issue.church.sourceUrl, "Christian History Institute, Today in Christian History")}.`);
  const church = section("05", "Church History", factList(issue.church.items, copyControl, copyActions), churchSource, "church");

  const reflection = section("04", "Reflection on Christ", `
    <div style="margin-top:16px;padding:20px 22px 22px;background-color:${C.panel};border-left:3px solid ${C.accent};">
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};">${esc(issue.reflection.scripture)}</div>
      <h3 style="font-family:${F.serif};font-size:23px;line-height:1.26;font-weight:normal;color:${C.ink};margin:6px 0 10px;">${esc(issue.reflection.title)}</h3>
      <p style="font-family:${F.serif};font-size:16.5px;line-height:1.7;color:${C.body};margin:0;">${esc(issue.reflection.text)}</p>
      ${copyActions(copyControl("Copy reflection", `${issue.reflection.scripture} — ${issue.reflection.title}\n\n${issue.reflection.text}`, { kind: "reflection" }))}
    </div>`, "", "reflection");

  const quoteGroups = [];
  for (const q of issue.quotes) {
    const label = q.group || q.attribution;
    let group = quoteGroups[quoteGroups.length - 1];
    if (!group || group.label !== label) {
      group = { label, items: [] };
      quoteGroups.push(group);
    }
    group.items.push(q);
  }
  const quoteItems = quoteGroups.map((group, groupIndex) => `
    <div style="padding-top:${groupIndex === 0 ? "10px" : "22px"};">
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};padding:0 0 8px;border-bottom:1px solid ${C.rule};">${esc(group.label)} &middot; ${group.items.length} ${group.items.length === 1 ? "quote" : "quotes"}</div>
      ${group.items.map((q, index) => `
        <div style="padding:15px 0 ${index < group.items.length - 1 ? "14px" : "2px"};${index < group.items.length - 1 ? `border-bottom:1px dotted ${C.rule};` : ""}">
          <div style="font-family:${F.serif};font-size:36px;line-height:0.55;color:${C.gold};">&ldquo;</div>
          <p class="quote" style="font-family:${F.serif};font-size:18px;line-height:1.56;font-style:italic;color:${C.ink};margin:11px 0 8px;">${esc(q.text)}</p>
          <div style="font-family:${F.serif};font-size:12.5px;font-style:italic;color:${C.muted};">${esc(q.detail)}</div>
          ${copyActions(
            copyControl(isVerse(q) ? "Copy verse" : "Copy quote", quoteCopyText(q), { kind: isVerse(q) ? "verse" : "quote" }),
            shareControl(isVerse(q) ? "Share verse" : "Share quote", quoteCopyText(q), { kind: isVerse(q) ? "verse" : "quote", title: isVerse(q) ? "Bible verse from The Kingdom Watch" : "Quote from The Kingdom Watch", url: `${shareUrl}#quotes` })
          )}
        </div>`).join("")}
    </div>`).join("");
  const quoteSource = sourceLine(`KJV text: ${link("https://www.biblegateway.com", "biblegateway.com")}. Spurgeon: ${link("https://ccel.org/ccel/spurgeon/morneve.toc.html", "Morning and Evening")} and ${link("https://ccel.org/ccel/spurgeon/checkbook/checkbook.toc.html", "Faith's Checkbook")} (ccel.org, public domain). Puritan citations: ${link("https://heritagebooks.org/blogs/blog/30-puritan-quotes-about-the-bible", "Reformation Heritage Books")} and ${link("https://en.wikiquote.org/wiki/Thomas_Watson_%28Puritan%29", "Wikiquote")}. Baptist citations: ${link("https://ccel.org/ccel/boyce/theology/theology.toc.html", "CCEL")}, ${link("https://www.gutenberg.org/ebooks/131", "Project Gutenberg")}, and ${link("https://andrewfullercenter.org/media/category/Great+Quotes", "the Andrew Fuller Center")}. Rushdoony quotations: ${link("https://chalcedon.edu/resources/articles/words-for-this-season-rushdoony-speaks-to-our-times", "A Word in Season, cited by the Chalcedon Foundation")}.`);
  const quotes = section("14", "Thirty-Three Quotes for Today", `<div style="padding-top:4px;">${quoteItems}</div>`, quoteSource, "quotes");

  const anthropology = section("06", "Christian Anthropology", `
    <div style="margin-top:16px;padding:20px 22px 22px;background-color:${C.panel2};border:1px solid ${C.rule};border-top:3px solid ${C.gold};">
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};">${esc(issue.anthropology.scripture)}</div>
      <h3 style="font-family:${F.serif};font-size:22px;line-height:1.28;font-weight:normal;color:${C.ink};margin:6px 0 10px;">${esc(issue.anthropology.title)}</h3>
      <p style="font-family:${F.serif};font-size:16.5px;line-height:1.7;color:${C.body};margin:0;">${esc(issue.anthropology.text)}</p>
      ${copyActions(copyControl("Copy note", `${issue.anthropology.scripture} — ${issue.anthropology.title}\n\n${issue.anthropology.text}`, { kind: "note" }))}
    </div>`, sourceLine("A Christian anthropology note: who we are as creatures made in God's image, fallen in Adam, and renewed in Christ."), "anthropology");

  const americaIntro = issue.america.headline
    ? `<p style="font-family:${F.serif};font-size:15px;line-height:1.55;font-style:italic;color:${C.muted};margin:14px 0 0;">Today&rsquo;s American Minute: ${esc(issue.america.headline)}</p>`
    : "";
  const americaSource = issue.america.sourceUrl
    ? sourceLine(`${issue.america.fallback ? "From The Kingdom Watch archive; the daily source was unavailable. " : ""}Adapted from ${link(issue.america.sourceUrl, "American Minute with Bill Federer")} (${issue.america.sourceUrl.includes("amerisearch.net") ? "amerisearch.net" : "americanminute.com"}). Used with acknowledgement.`)
    : sourceLine("From The Kingdom Watch archive.");
  const america = section("02", "American History", `${americaIntro}${factList(issue.america.items, copyControl, copyActions)}`, americaSource, "america");

  const article = issue.article;
  const articleBlock = `
    <div style="margin-top:16px;padding:22px 22px 24px;background-color:${C.deep};border:1px solid ${C.rule};border-top:3px solid ${C.gold};">
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.8px;text-transform:uppercase;color:${C.accent};">${esc(article.sourceName)} &middot; Daily Article</div>
      <h3 style="font-family:${F.serif};font-size:25px;line-height:1.25;font-weight:normal;color:${C.ink};margin:8px 0 11px;">${esc(article.title)}</h3>
      <p style="font-family:${F.serif};font-size:16px;line-height:1.66;color:${C.body};margin:0 0 19px;">${esc(article.excerpt || "Open today's newest article from The Biblical Man.")}</p>
      <a href="${esc(article.url)}" style="display:inline-block;background-color:${C.accent};color:#061325;font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;padding:12px 18px;">Read the full article &rarr;</a>
      <div style="font-family:${F.sans};font-size:10px;color:${C.muted};padding-top:15px;">By ${esc(article.author || "Adam Johnson")} &middot; thebiblicalman.substack.com</div>
      ${copyActions(copyControl("Copy preview", `${article.title}\nBy ${article.author || "Adam Johnson"} · ${article.sourceName}\n\n${article.excerpt || "Open today's newest article from The Biblical Man."}\n\nRead the full article: ${article.url}`, { kind: "article" }))}
    </div>`;
  const articleFootnote = sourceLine("A short preview of today's newest article from The Biblical Man on Substack. Read the full article at the link above.");
  const ministry = section("12", "Pastoral & Ministry", articleBlock, articleFootnote, "ministry");

  const siteItems = issue.sites.map((site, index) => `
    <div style="padding:17px 0 ${index < issue.sites.length - 1 ? "18px" : "4px"};${index < issue.sites.length - 1 ? `border-bottom:1px solid ${C.rule};` : ""}">
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};">${esc(site.sourceName)}${site.author ? ` &middot; ${esc(site.author)}` : ""}</div>
      <h3 style="font-family:${F.serif};font-size:22px;line-height:1.28;font-weight:normal;color:${C.ink};margin:6px 0 8px;"><a href="${esc(site.url)}" style="color:${C.ink};text-decoration:none;">${esc(site.title)}</a></h3>
      ${site.excerpt ? `<p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:0 0 10px;">${esc(site.excerpt)}</p>` : ""}
      <a href="${esc(site.url)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:${C.accent};text-decoration:none;">Read at ${esc(site.sourceName)} &rarr;</a>
      ${copyActions(copyControl(site.excerpt ? "Copy excerpt" : "Copy link", `${site.title}\n${site.sourceName}${site.author ? ` · ${site.author}` : ""}\n${site.excerpt ? `\n${site.excerpt}\n` : ""}\n${site.url}`, { kind: "site" }))}
    </div>`).join("");
  const sitesAttribution = [...new Map(issue.sites.map((site) => [site.sourceName, site])).values()].map((site) => link(site.siteUrl, site.sourceName)).join(", ");
  const sitesFootnote = sourceLine(`Newest posts from ${sitesAttribution}, plus seven saved articles rotating daily from the website article pool. Short excerpts are shown for reference; opinions are those of the authors.`);
  const sites = section("13", "Sites & Commentary", `<div style="padding-top:4px;">${siteItems}</div>`, sitesFootnote, "sites");

  const fbSection = issue.facebook || { quotes: [], articles: [], history: [], fallback: true };
  const fbArticles = fbSection.articles || [];
  const fbQuoteGroups = [];
  for (const q of fbSection.quotes) {
    let group = fbQuoteGroups.find((item) => item.author === q.author);
    if (!group) {
      group = { author: q.author, url: q.url, items: [] };
      fbQuoteGroups.push(group);
    }
    group.items.push(q);
  }
  const fbQuoteItems = fbQuoteGroups.map((group, groupIndex) => {
    const quotes = group.items.map((q, index) => {
      const attribution = `${q.text.trim()}\n— ${q.author}, on Facebook${q.url ? `\n${q.url}` : ""}`;
      return `
      <div style="padding:11px 0 ${index < group.items.length - 1 ? "10px" : "0"};${index < group.items.length - 1 ? `border-bottom:1px dotted ${C.rule};` : ""}">
        <p class="quote" style="font-family:${F.serif};font-size:18px;line-height:1.56;font-style:italic;color:${C.ink};margin:0;">${esc(q.text)}</p>
        ${copyActions(
          copyControl("Copy quote", attribution, { kind: "quote" }),
          shareControl("Share quote", attribution, { kind: "quote", title: "Quote from The Kingdom Watch", url: `${shareUrl}#facebook` })
        )}
      </div>`;
    }).join("");
    return `
    <div style="padding-top:${groupIndex === 0 ? "12px" : "16px"};${groupIndex > 0 ? `border-top:1px solid ${C.rule};margin-top:14px;` : ""}">
      <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.2px;line-height:1.5;text-transform:uppercase;color:${C.accent};">${esc(group.author)} &middot; ${group.items.length} ${group.items.length === 1 ? "quote" : "quotes"}</div>
      ${group.url ? `<div><a href="${esc(group.url)}" style="display:inline-block;padding:3px 0;font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View on Facebook &rarr;</a></div>` : ""}
      ${quotes}
    </div>`;
  }).join("");
  const fbHistoryItems = fbSection.history.map((item, index) => `
    <div style="padding:15px 0 ${index < fbSection.history.length - 1 ? "14px" : "4px"};${index < fbSection.history.length - 1 ? `border-bottom:1px solid ${C.rule};` : ""}">
      <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(item.author)} &middot; History on Facebook</div>
      <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:7px 0 8px;">${esc(item.text)}</p>
      ${item.url ? `<a href="${esc(item.url)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View on Facebook &rarr;</a>` : ""}
      ${copyActions(copyControl("Copy history", `${item.author}, History on Facebook\n\n${item.text}${item.url ? `\n\n${item.url}` : ""}`, { kind: "history" }))}
    </div>`).join("");
  const fbArticleItems = fbArticles.map((item, index) => `
    <div style="padding:15px 0 ${index < fbArticles.length - 1 ? "14px" : "4px"};${index < fbArticles.length - 1 ? `border-bottom:1px dotted ${C.rule};` : ""}">
      <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(item.author)} &middot; ${esc(item.type || "Article")} on Facebook</div>
      <h3 style="font-family:${F.serif};font-size:20px;line-height:1.3;font-weight:normal;color:${C.ink};margin:7px 0 7px;"><a href="${esc(item.url)}" style="color:${C.ink};text-decoration:none;">${esc(item.title)}</a></h3>
      ${item.excerpt ? `<p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:0 0 9px;">${esc(item.excerpt)}</p>` : ""}
      <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">
        <a href="${esc(item.url)}" style="color:${C.accent};text-decoration:underline;">${esc(item.linkLabel || "Read the article")} &rarr;</a>
        ${item.facebookUrl ? ` &nbsp;&middot;&nbsp; <a href="${esc(item.facebookUrl)}" style="color:${C.accent};text-decoration:underline;">View on Facebook &rarr;</a>` : ""}
      </div>
      ${copyActions(copyControl(item.excerpt ? "Copy excerpt" : "Copy link", `${item.title}\n${item.author} · ${item.type || "Article"} on Facebook${item.excerpt ? `\n\n${item.excerpt}` : ""}\n\n${item.url}`, { kind: "facebook-article" }))}
    </div>`).join("");
  const fbLabel = (text, extra = "") => `<div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};${extra}">${esc(text)}</div>`;
  const fbInner = `
    ${fbSection.quotes.length ? `${fbLabel(`Quotes from Facebook · ${fbSection.quotes.length} of ${fbSection.quoteTotal || fbSection.quotes.length} quotes`, `padding-top:16px;padding-bottom:8px;border-bottom:1px solid ${C.rule};`)}${fbQuoteItems}` : ""}
    ${fbArticles.length ? `${fbLabel(`Articles from Facebook · ${fbArticles.length} of ${fbSection.articleTotal || fbArticles.length}`, `padding-top:${fbSection.quotes.length ? "18px" : "16px"};`)}${fbArticleItems}` : ""}
    ${fbSection.history.length ? `${fbLabel(`History from Facebook · ${fbSection.history.length} of ${fbSection.historyTotal || fbSection.history.length}`, `padding-top:${fbSection.quotes.length || fbArticles.length ? "18px" : "16px"};`)}${fbHistoryItems}` : ""}`;
  const fbFootnote = sourceLine(`Posts from ${esc(name)}'s Facebook feed and the friends and pages ${esc(name)} named, saved January 1–2, 2027. A rotating selection from the saved pool is shown each day. Quotes and excerpts are shown for reference; follow the links to view each source on Facebook.`);
  const fbPosts = section("08", "From Facebook", `<div style="padding-top:2px;">${fbInner}</div>`, fbFootnote, "facebook");

  const memeSection = issue.memes || { items: [], sourceName: "The Patriot Post", sourceUrl: "https://patriotpost.us/memes", fallback: true };
  const memeItems = memeSection.items || [];
  const memeImageUrl = (meme) => /^https?:\/\//.test(meme.image) ? meme.image : `${assetBase}/${meme.image}`;
  const memeSourceName = (meme) => meme.sourceName || "The Patriot Post";
  const memeSourceLabel = (meme) => {
    const note = meme.sourceNote || "";
    return `${memeSourceName(meme)}${note ? (/^on\s/i.test(note) ? ` ${note}` : ` · ${note}`) : ""}`;
  };
  const memeGrid = (items) => {
    const rows = [];
    for (let i = 0; i < items.length; i += 2) {
      const pair = items.slice(i, i + 2);
      const cells = pair.map((meme) => {
        const hasImage = Boolean(meme.image);
        const sourceLabel = memeSourceLabel(meme);
        const imageUrl = hasImage ? memeImageUrl(meme) : "";
        const media = hasImage
          ? `<a href="${esc(meme.sourceUrl)}" style="display:block;text-decoration:none;">
              <img src="${esc(imageUrl)}" alt="${esc(meme.alt || meme.caption)}" style="display:block;width:100%;max-width:270px;height:auto;border:0;margin:0 auto;">
              <div style="font-family:${F.serif};font-size:14.5px;line-height:1.5;color:${C.body};padding-top:8px;text-align:center;">${esc(meme.caption)}</div>
            </a>`
          : `<a href="${esc(meme.sourceUrl)}" style="display:block;text-decoration:none;">
              <div style="font-family:${F.serif};font-size:38px;line-height:0.55;color:${C.accent};padding-top:4px;">&ldquo;</div>
              <div style="font-family:${F.serif};font-size:16.5px;line-height:1.52;font-style:italic;color:${C.ink};padding:10px 4px;text-align:left;">${esc(meme.caption)}</div>
            </a>`;
        const sourceLink = `<div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${C.accent};padding-top:8px;text-align:center;"><a href="${esc(meme.sourceUrl)}" style="color:${C.accent};text-decoration:none;">${esc(sourceLabel)}</a></div>`;
        const memeShare = hasImage
          ? shareControl("Share meme", meme.caption, { kind: "meme-image", image: imageUrl, source: meme.sourceUrl, sourceName: sourceLabel, title: "Meme from The Kingdom Watch" })
          : shareControl("Share meme", `“${meme.caption}”\n— ${sourceLabel}`, { kind: "meme", url: meme.sourceUrl, title: "Meme from The Kingdom Watch" });
        const controls = hasImage
          ? copyActions(copyControl("Copy meme", meme.caption, { kind: "meme-image", image: imageUrl, source: meme.sourceUrl, sourceName: sourceLabel }), copyControl("Copy caption", `${meme.caption}\n${sourceLabel}\n${meme.sourceUrl}`, { kind: "caption" }), memeShare)
          : copyActions(copyControl("Copy pun", `“${meme.caption}”\n— ${sourceLabel}\n${meme.sourceUrl}`, { kind: "caption" }), memeShare);
        return `
        <td width="50%" valign="top" style="width:50%;padding:6px;">
          <div style="background-color:${C.panel2};border:1px solid ${C.rule};padding:8px;height:100%;">
            ${media}
            ${sourceLink}
            ${controls}
          </div>
        </td>`;
      }).join("");
      const empty = pair.length === 1 ? `<td width="50%" style="width:50%;padding:6px;">&nbsp;</td>` : "";
      rows.push(`<tr>${cells}${empty}</tr>`);
    }
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;table-layout:fixed;">${rows.join("")}</table>`;
  };
  const memeInner = memeItems.length
    ? `<div style="padding-top:16px;">${fbLabel("Mirthful Memes")}</div><div style="padding-top:6px;">${memeGrid(memeItems)}</div>`
    : "";
  const memeSources = Array.isArray(memeSection.sources) && memeSection.sources.length
    ? memeSection.sources
    : [{ name: "The Patriot Post", url: memeSection.sourceUrl || "https://patriotpost.us/memes" }];
  const memeSourceLinks = memeSources.map((source) => link(source.url, source.name)).join(", ");
  const memeFootnote = sourceLine(`Memes from ${memeSourceLinks}.${memeSection.fallback ? " The live Patriot Post page was unavailable today, so saved Patriot Post memes were used." : ""} Saved memes from Facebook and X are used with acknowledgement. Click a meme or pun to open its source.`);
  const memes = section("11", "Memes", `<div style="padding-top:2px;">${memeInner}</div>`, memeFootnote, "memes");

  const xSection = issue.xPosts || { quotes: [], history: [] };
  const xQuoteItems = xSection.quotes.map((q, index) => `
    <div style="padding:15px 0 ${index < xSection.quotes.length - 1 ? "14px" : "4px"};${index < xSection.quotes.length - 1 ? `border-bottom:1px solid ${C.rule};` : ""}">
      <div style="font-family:${F.serif};font-size:36px;line-height:0.55;color:${C.gold};">&ldquo;</div>
      <p class="quote" style="font-family:${F.serif};font-size:18px;line-height:1.56;font-style:italic;color:${C.ink};margin:11px 0 9px;white-space:pre-line;">${esc(q.text)}</p>
      <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(q.author)}${q.handle ? ` &middot; ${esc(q.handle)}` : ""} &middot; on X</div>
      ${q.url ? `<div style="padding-top:5px;"><a href="${esc(q.url)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View on X &rarr;</a></div>` : ""}
      ${copyActions(
        copyControl("Copy quote", `“${q.text}”\n— ${q.author}${q.handle ? ` (${q.handle})` : ""}, on X${q.url ? `\n${q.url}` : ""}`, { kind: "quote" }),
        shareControl("Share quote", `“${q.text}”\n— ${q.author}${q.handle ? ` (${q.handle})` : ""}, on X${q.url ? `\n${q.url}` : ""}`, { kind: "quote", title: "Quote from The Kingdom Watch", url: `${shareUrl}#xposts` })
      )}
    </div>`).join("");
  const xHistoryItems = xSection.history.map((item, index) => `
    <div style="padding:15px 0 ${index < xSection.history.length - 1 ? "14px" : "4px"};${index < xSection.history.length - 1 ? `border-bottom:1px solid ${C.rule};` : ""}">
      <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(item.author)}${item.handle ? ` &middot; ${esc(item.handle)}` : ""} &middot; History on X</div>
      <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:7px 0 8px;">${esc(item.text)}</p>
      ${item.url ? `<a href="${esc(item.url)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View on X &rarr;</a>` : ""}
      ${copyActions(copyControl("Copy history", `${item.author}${item.handle ? ` (${item.handle})` : ""}, History on X\n\n${item.text}${item.url ? `\n\n${item.url}` : ""}`, { kind: "history" }))}
    </div>`).join("");
  const xInner = `
    ${xSection.quotes.length ? `${fbLabel("Quotes from X", "padding-top:16px;")}${xQuoteItems}` : ""}
    ${xSection.history.length ? `${fbLabel("History from X", `padding-top:${xSection.quotes.length ? "18px" : "16px"};`)}${xHistoryItems}` : ""}`;
  const xFootnote = sourceLine(`Saved posts from the X accounts ${esc(name)} named, gathered January 1, 2027. Quotes and history excerpts are shown for reference; follow the links to view each post on X.`);
  const xPostsHtml = section("15", "From X", `<div style="padding-top:2px;">${xInner}</div>`, xFootnote, "xposts");

  const mcSection = issue.mcheyne || { dateLabel: "", readings: null };
  const mcReadingCell = (label, items) => `
      <td width="50%" valign="top" style="width:50%;padding:0 0 0 8px;">
        <div style="padding:14px 16px;background-color:${C.panel};border:1px solid ${C.rule};">
          <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">${esc(label)}</div>
          ${items.map((item) => `<div style="font-family:${F.serif};font-size:20px;line-height:1.35;color:${C.ink};padding-top:7px;word-wrap:break-word;">${esc(item)}</div>`).join("")}
        </div>
      </td>`;
  const mcNotes = mcSection.commentary || [];
  const mcCommentary = mcSection.readings && mcNotes.length
    ? `<div style="padding-top:20px;">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};border-bottom:1px solid ${C.rule};padding-bottom:7px;">Commentary Corner</div>
        <div style="font-family:${F.sans};font-size:10px;line-height:1.5;color:${C.muted};padding-top:6px;">Two different commentators each day, on the first family and private readings</div>
        ${mcNotes.map((note) => `
          <div style="padding-top:12px;">
            <div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:${C.accent};">${esc(note.label)} &middot; ${esc(note.reference)}</div>
            <div style="font-family:${F.serif};font-size:12.5px;font-style:italic;line-height:1.5;color:${C.muted};padding-top:2px;">${esc(note.author)}, ${esc(note.work)}</div>
            <p style="font-family:${F.serif};font-size:15.5px;line-height:1.62;color:${C.body};margin:5px 0 0;">${esc(note.text)}</p>
            ${copyActions(copyControl("Copy commentary", `${note.label} · ${note.reference}\n${note.author}, ${note.work}\n\n${note.text}`, { kind: "commentary" }))}
          </div>`).join("")}
      </div>`
    : "";
  const mcInner = mcSection.readings
    ? `<div style="padding-top:16px;font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${C.accent};">Reading for ${esc(mcSection.dateLabel)}</div>
    <div style="padding-top:8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;table-layout:fixed;">
        <tr>
          ${mcReadingCell("Family", mcSection.readings.slice(0, 2)).replace("padding:0 0 0 8px;", "padding:0 8px 0 0;")}
          ${mcReadingCell("Private", mcSection.readings.slice(2, 4))}
        </tr>
      </table>
    </div>${copyActions(copyControl("Copy readings", `M’Cheyne Reading Plan — Reading for ${mcSection.dateLabel}\nFamily: ${mcSection.readings.slice(0, 2).join("; ")}\nPrivate: ${mcSection.readings.slice(2, 4).join("; ")}`, { kind: "readings" }))}${mcCommentary}`
    : `<div style="margin-top:16px;padding:18px 20px;background-color:${C.panel};border:1px solid ${C.rule};border-left:3px solid ${C.gold};font-family:${F.serif};font-size:16px;line-height:1.65;color:${C.body};">No reading is assigned for ${esc(mcSection.dateLabel)}. Use this day to catch up or read again.</div>`;
  const mcFootnote = sourceLine("A Plan for Bible Reading, developed by Robert Murray M’Cheyne. Four daily readings: two for family worship and two for private reading. Read in the King James Version. Short commentary: two different public-domain commentators each day, lightly abridged, on the first Family and Private readings: John Gill, An Exposition of the Old and New Testaments; Matthew Henry, An Exposition of the Old and New Testament; Jamieson, Fausset, and Brown, A Commentary, Critical, Experimental, and Practical on the Old and New Testaments; John Trapp, A Commentary or Exposition upon All the Books of the Old and New Testament; and John Calvin, Commentaries.");
  const mcheyneSection = section("01", "M’Cheyne Reading Plan", `<div style="padding-top:2px;">${mcInner}</div>`, mcFootnote, "mcheyne");

  const lib = issue.historyLibrary;
  const libHistorySource = lib
    ? `<div style="font-family:${F.serif};font-size:12px;font-style:italic;line-height:1.5;color:${C.muted};padding-top:8px;"><a href="${esc(lib.history.sourceUrl)}" style="color:${C.muted};text-decoration:underline;">${esc(lib.history.source)}</a></div>`
    : "";
  const libInner = lib
    ? `<div style="padding-top:16px;">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};">${esc(lib.history.year)}</div>
        <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:6px 0 0;">${esc(lib.history.text)}</p>
        ${libHistorySource}
        ${copyActions(copyControl("Copy reading", `${lib.history.year}\n${lib.history.text}\n\nSource: ${lib.history.source}${lib.history.sourceUrl ? `\n${lib.history.sourceUrl}` : ""}`, { kind: "reading" }))}
      </div>
      <div style="margin-top:18px;padding:18px 20px 20px;background-color:${C.panel};border-left:3px solid ${C.accent};">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">Quote from the Library</div>
        <div style="font-family:${F.serif};font-size:36px;line-height:0.55;color:${C.accent};padding-top:11px;">&ldquo;</div>
        <p class="quote" style="font-family:${F.serif};font-size:18px;line-height:1.56;font-style:italic;color:${C.ink};margin:11px 0 9px;">${esc(lib.quote.text)}</p>
        <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(lib.quote.attribution)}</div>
        <div style="font-family:${F.serif};font-size:12.5px;font-style:italic;color:${C.muted};padding-top:3px;">${esc(lib.quote.detail)}</div>
        <div style="padding-top:8px;"><a href="${esc(lib.quote.sourceUrl)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View source &rarr;</a></div>
        ${copyActions(
          copyControl("Copy quote", `“${lib.quote.text}”\n— ${lib.quote.attribution}${lib.quote.detail ? `, ${lib.quote.detail}` : ""}`, { kind: "quote" }),
          shareControl("Share quote", `“${lib.quote.text}”\n— ${lib.quote.attribution}${lib.quote.detail ? `, ${lib.quote.detail}` : ""}`, { kind: "quote", title: "Quote from The Kingdom Watch", url: `${shareUrl}#historylibrary` })
        )}
      </div>`
    : `<div style="margin-top:16px;padding:18px 20px;background-color:${C.panel};border:1px solid ${C.rule};border-left:3px solid ${C.gold};font-family:${F.serif};font-size:16px;line-height:1.65;color:${C.body};">No reading is assigned for February 29. Use this day to catch up or read again.</div>`;
  const historyLibrarySection = section("10", "Church History Library", `<div style="padding-top:2px;">${libInner}</div>`, sourceLine(`Daily church history reading and quote from the Church History Library, a public-domain collection from the Google Drive folder ${esc(name)} shared. Readings run in historical order through the year.`), "historylibrary");

  const bh = issue.baptistHistory;
  const bhHistorySource = bh
    ? `<div style="font-family:${F.serif};font-size:12px;font-style:italic;line-height:1.5;color:${C.muted};padding-top:8px;"><a href="${esc(bh.history.sourceUrl)}" style="color:${C.muted};text-decoration:underline;">${esc(bh.history.source)}</a></div>`
    : "";
  const bhInner = bh
    ? `<div style="padding-top:16px;">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};">${esc(bh.history.year)}</div>
        <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:6px 0 0;">${esc(bh.history.text)}</p>
        ${bhHistorySource}
        ${copyActions(copyControl("Copy reading", `${bh.history.year}\n${bh.history.text}\n\nSource: ${bh.history.source}${bh.history.sourceUrl ? `\n${bh.history.sourceUrl}` : ""}`, { kind: "reading" }))}
      </div>
      <div style="margin-top:18px;padding:18px 20px 20px;background-color:${C.panel};border-left:3px solid ${C.accent};">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">Bold Baptist Quote</div>
        <div style="font-family:${F.serif};font-size:36px;line-height:0.55;color:${C.accent};padding-top:11px;">&ldquo;</div>
        <p class="quote" style="font-family:${F.serif};font-size:18px;line-height:1.56;font-style:italic;color:${C.ink};margin:11px 0 9px;">${esc(bh.quote.text)}</p>
        <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(bh.quote.attribution)}</div>
        <div style="font-family:${F.serif};font-size:12.5px;font-style:italic;color:${C.muted};padding-top:3px;">${esc(bh.quote.detail)}</div>
        <div style="padding-top:8px;"><a href="${esc(bh.quote.sourceUrl)}" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">View source &rarr;</a></div>
        ${copyActions(
          copyControl("Copy quote", `“${bh.quote.text}”\n— ${bh.quote.attribution}${bh.quote.detail ? `, ${bh.quote.detail}` : ""}`, { kind: "quote" }),
          shareControl("Share quote", `“${bh.quote.text}”\n— ${bh.quote.attribution}${bh.quote.detail ? `, ${bh.quote.detail}` : ""}`, { kind: "quote", title: "Quote from The Kingdom Watch", url: `${shareUrl}#baptisthistory` })
        )}
      </div>`
    : `<div style="margin-top:16px;padding:18px 20px;background-color:${C.panel};border:1px solid ${C.rule};border-left:3px solid ${C.gold};font-family:${F.serif};font-size:16px;line-height:1.65;color:${C.body};">No reading is assigned for February 29. Use this day to catch up or read again.</div>`;
  const baptistHistorySection = section("03", "This Day in Baptist History", `<div style="padding-top:2px;">${bhInner}</div>`, sourceLine(`Daily Baptist history reading and Baptist quote. The day-by-day index is the International Baptist Calendar (1927), a public-domain calendar. Facts are checked against public-domain Baptist histories from the BAPTIST HISTORY Google Drive folder ${esc(name)} shared. The Baptist quote rotates through the paper's verified Baptist quotation pool.`), "baptisthistory");

  const ah = issue.americanHeritage;
  const ahHistorySource = ah
    ? `<div style="font-family:${F.serif};font-size:12px;font-style:italic;line-height:1.5;color:${C.muted};padding-top:8px;"><a href="${esc(ah.history.sourceUrl)}" style="color:${C.muted};text-decoration:underline;">${esc(ah.history.source)}</a></div>`
    : "";
  const ahQuotesInner = ah
    ? ah.quotes.map((q, i) => `
        <div${i ? ` style="margin-top:14px;padding-top:14px;border-top:1px solid ${C.rule};"` : ""}>
          <p class="quote" style="font-family:${F.serif};font-size:17px;line-height:1.56;font-style:italic;color:${C.ink};margin:10px 0 7px;">&ldquo;${esc(q.text)}&rdquo;</p>
          <div style="font-family:${F.sans};font-size:10.5px;font-weight:bold;letter-spacing:1.3px;text-transform:uppercase;color:${C.accent};">${esc(q.attribution)}</div>
          <div style="font-family:${F.serif};font-size:12.5px;font-style:italic;color:${C.muted};padding-top:3px;">${esc(q.detail)}</div>
          <div style="padding-top:6px;"><a href="${esc(q.sourceUrl)}" style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;color:${C.accent};text-decoration:underline;">${esc(q.source)} &rarr;</a></div>
          ${copyActions(
            copyControl("Copy quote", `“${q.text}”\n— ${q.attribution}${q.detail ? `, ${q.detail}` : ""}`, { kind: "quote" }),
            shareControl("Share quote", `“${q.text}”\n— ${q.attribution}${q.detail ? `, ${q.detail}` : ""}`, { kind: "quote", title: "Quote from The Kingdom Watch", url: `${shareUrl}#americanheritage` })
          )}
        </div>`).join("")
    : "";
  const ahInner = ah
    ? `<div style="padding-top:16px;">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.gold};">${esc(ah.history.year)} &middot; ${esc(ah.history.theme)}</div>
        <div style="font-family:${F.serif};font-size:20px;line-height:1.32;font-weight:bold;color:${C.ink};padding-top:4px;">${esc(ah.history.title)}</div>
        <p style="font-family:${F.serif};font-size:16px;line-height:1.64;color:${C.body};margin:7px 0 0;">${esc(ah.history.text)}</p>
        ${ahHistorySource}
        ${copyActions(copyControl("Copy reading", `${ah.history.year} · ${ah.history.theme} — ${ah.history.title}\n\n${ah.history.text}\n\nSource: ${ah.history.source}${ah.history.sourceUrl ? `\n${ah.history.sourceUrl}` : ""}`, { kind: "reading" }))}
      </div>
      <div style="margin-top:18px;padding:18px 20px 20px;background-color:${C.panel};border-left:3px solid ${C.accent};">
        <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">Three Quotes</div>
        ${ahQuotesInner}
      </div>`
    : `<div style="margin-top:16px;padding:18px 20px;background-color:${C.panel};border:1px solid ${C.rule};border-left:3px solid ${C.gold};font-family:${F.serif};font-size:16px;line-height:1.65;color:${C.body};">No reading is assigned for February 29. Use this day to catch up or read again.</div>`;
  const americanHeritageSection = section("07", "This Day in America's Christian Heritage", `<div style="padding-top:2px;">${ahInner}</div>`, sourceLine(`Daily reading and three quotes for This Day in America's Christian Heritage. Readings draw on primary documents and archives: the Avalon Project, the Library of Congress, the National Archives, Founders Online, the Spiritual Foundations of America project, and the US HISTORY library in ${esc(name)}'s Google Drive folder. The three quotes rotate through a verified pool from the Spiritual Foundations of America quote catalog.`), "americanheritage");

  const metalsData = issue.metals || { items: [], sourceUrl: METALS_SOURCE_URL, fallback: true };
  const metalsItems = metalsData.items || [];
  const metalsUpdated = formatMetalsUpdated(metalsItems[0]?.updated);
  const metalCard = (metal, padding) => `
      <td width="50%" valign="top" style="width:50%;padding:${padding};">
        <div style="padding:16px 18px;background-color:${C.panel};border:1px solid ${C.rule};">
          <div style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">${esc(metal.metal)} &middot; ${esc(metal.symbol || "")}</div>
          <div style="font-family:${F.serif};font-size:28px;line-height:1.2;color:${C.ink};padding-top:6px;">${esc(formatUsd(metal.price))}</div>
          <div style="font-family:${F.sans};font-size:10px;color:${C.muted};padding-top:2px;">per troy ounce</div>
          <div style="font-family:${F.serif};font-size:14px;color:${C.body};padding-top:7px;">${esc(formatMetalChange(metal.change, metal.changePct))}</div>
        </div>
      </td>`;
  const metalsCards = metalsItems.map((metal, i) => metalCard(metal, i === 0 ? "0 8px 0 0" : "0 0 0 8px")).join("");
  const metalsInner = metalsItems.length
    ? `<div style="padding-top:16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;table-layout:fixed;">
          <tr>${metalsCards}</tr>
        </table>
        ${metalsData.fallback ? `<div style="font-family:${F.sans};font-size:10px;line-height:1.5;color:${C.muted};padding-top:8px;">Saved APMEX prices; the live source was unavailable today.</div>` : ""}
      </div>`
    : `<div style="margin-top:16px;padding:18px 20px;background-color:${C.panel};border:1px solid ${C.rule};font-family:${F.serif};font-size:16px;line-height:1.65;color:${C.body};">Gold and silver prices are not available today.</div>`;
  const metalsFootnote = sourceLine(`${metalsUpdated ? `APMEX spot prices per troy ounce, updated ${esc(metalsUpdated)}. ` : "APMEX spot prices per troy ounce. "}Source: ${link(metalsData.sourceUrl || METALS_SOURCE_URL, "APMEX gold and silver price charts")}. Prices are shown for reference.`);
  const metalsSection = section("09", "Gold & Silver Prices", `<div style="padding-top:2px;">${metalsInner}</div>`, metalsFootnote, "metals");

  const footer = `
  <tr>
    <td class="pad" style="padding:30px 34px 32px;">
      <div style="border-top:2px solid ${C.gold};padding-top:14px;text-align:center;">
        <div style="font-family:${F.serif};font-size:18px;color:${C.ink};">The Kingdom Watch</div>
        <div style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:${C.muted};padding-top:6px;">Reformed Baptist Edition &middot; Sent daily at 6:00 AM ${esc(timezoneLabel)}</div>
        <div style="font-family:${F.serif};font-size:13px;font-style:italic;line-height:1.6;color:${C.accent};padding-top:7px;">Faithful in Doctrine. Firm in Duty. Free in Christ.</div>
        <div style="font-family:${F.serif};font-size:11.5px;font-style:italic;line-height:1.6;color:${C.muted};padding-top:7px;">Scripture quotations are from the King James Version (public domain).<br>Prepared for ${esc(name)}. Soli Deo gloria.</div>
      </div>
    </td>
  </tr>`;

  // Gmail's mobile apps ignore "dark only" and invert dark emails. They honor
  // "light only" by leaving the authored colors untouched, so the email keeps
  // its royal blue and gold palette in Gmail and Apple Mail dark modes.
  const colorScheme = interactive ? "dark only" : "light only";
  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="${colorScheme}">
<meta name="supported-color-schemes" content="${colorScheme}">
<title>${esc(renderSubject(issue))}</title>
<style>
  body { background-color: ${C.bg}; }
  .royal-backdrop { background-image: radial-gradient(circle at 50% 0%, #143b6b 0%, #0a2140 45%, #061325 100%); background-repeat: no-repeat; background-size: cover; }
  .royal-paper { background-image: linear-gradient(180deg, #0f2c52 0%, #0b2140 45%, #081c38 100%); box-shadow: 0 0 0 1px ${C.rule}, 0 18px 50px rgba(0, 0, 0, 0.45); }
  .royal-paper .masthead { text-shadow: 0 2px 14px rgba(0, 0, 0, 0.35); }
${interactive ? `  .kw-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; }
  #facebook .kw-actions { margin-top: 7px; }
  #facebook .kw-btn { font-size: 10px; padding: 7px 10px; }
  .kw-slot { display: inline-flex; flex-wrap: wrap; gap: 6px; }
  .kw-slot:empty { display: none; }
  .kw-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 12px; padding-top: 11px; border-top: 1px solid ${C.rule}; }
  .kw-tools-label { font-family: ${F.sans}; font-size: 9px; font-weight: bold; letter-spacing: 1.6px; text-transform: uppercase; color: ${C.gold}; margin-right: 2px; }
  .kw-btn { -webkit-appearance: none; appearance: none; display: inline-flex; align-items: center; justify-content: center; background-color: ${C.panel}; color: ${C.accent}; border: 1px solid ${C.rule}; border-radius: 3px; font-family: ${F.sans}; font-size: 9px; font-weight: bold; letter-spacing: 1px; line-height: 1.3; text-transform: uppercase; text-decoration: none; padding: 6px 9px; cursor: pointer; }
  .kw-btn:hover, .kw-btn:focus-visible { background-color: #1a4374; border-color: ${C.accent}; color: #fff7e3; outline: none; }
  .kw-btn:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; }
  .kw-btn.is-done { background-color: ${C.gold}; border-color: ${C.accent}; color: ${C.bg}; }
  .kw-btn.is-error { border-color: #d98c6a; color: #ffd9c7; }
  .kw-btn[disabled] { opacity: 0.75; cursor: default; }
  .kw-section-bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
  .kw-section-bar > div { min-width: 0; }
  .kw-section-tools { display: flex; flex-wrap: wrap; gap: 6px; flex-shrink: 0; }
  .kw-btn.kw-toggle { background-color: ${C.accent}; border-color: ${C.accent}; color: ${C.bg}; }
  .kw-btn.kw-toggle:hover, .kw-btn.kw-toggle:focus-visible { background-color: #fff0c9; border-color: #fff0c9; color: ${C.bg}; }
  .kw-toggle::before { content: "▸"; display: inline-block; margin-right: 5px; font-size: 11px; line-height: 1; }
  .kw-toggle[aria-expanded="true"]::before { content: "▾"; }
  .kw-section-body[hidden] { display: none !important; }
  .kw-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @media print { .kw-section-body[hidden] { display: block !important; } .kw-toggle { display: none !important; } }
  @media (max-width: 480px) { .kw-section-bar { flex-wrap: wrap; } .kw-btn { padding: 7px 10px; } #facebook .kw-btn { padding: 8px 11px; } }
` : ""}  @media (max-width: 480px) {
    .pad { padding-left: 18px !important; padding-right: 18px !important; }
    .masthead { font-size: clamp(28px, 9.2vw, 36px) !important; }
    .kicker { font-size: 9px !important; letter-spacing: 1.1px !important; line-height: 1.5 !important; }
    .daily-title { font-size: clamp(15px, 4.6vw, 18px) !important; line-height: 1.3 !important; }
    .issue-meta { line-height: 1.6 !important; }
    .toc-list { font-size: 11px !important; line-height: 1.65 !important; }
    .section-heading { letter-spacing: 1.1px !important; line-height: 1.45 !important; }
    .section-phrase { font-size: 13px !important; line-height: 1.5 !important; color: #d3c6a7 !important; }
    .quote { font-size: 17px !important; }
  }
</style>
</head>
<body${interactive ? ` data-kw-date="${esc(issue.dateKey)}" data-kw-issue="${esc(issue.issueNo)}" data-kw-download-base="${esc(downloadRoot)}"` : ""} bgcolor="${C.bg}" style="margin:0;padding:0;background-color:${C.bg};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="royal-backdrop" bgcolor="${C.bg}" style="background-color:${C.bg};margin:0;padding:0;">
  <tr>
    <td align="center" bgcolor="${C.bg}" style="background-color:${C.bg};padding:18px 10px 30px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="royal-paper" bgcolor="${C.paper}" style="width:100%;max-width:640px;background-color:${C.paper};border:1px solid ${C.gold};border-top:4px solid ${C.gold};border-collapse:collapse;">
        <tr>
          <td class="pad" style="padding:32px 34px 0;text-align:center;">
            <div class="kicker" style="font-family:${F.sans};font-size:9.5px;font-weight:bold;letter-spacing:2.5px;text-transform:uppercase;color:${C.accent};">A Daily Digest for Faith, Family, and Freedom</div>
            <img src="${esc(flag.src)}" width="112" height="75" alt="${esc(flag.alt)}" style="display:block;width:112px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;margin:14px auto 0;">
            <div class="masthead" style="font-family:${F.serif};font-size:48px;line-height:1.02;font-weight:normal;letter-spacing:-1px;color:${C.ink};padding:10px 0 4px;">The Kingdom Watch</div>
            <div class="daily-title" style="font-family:${F.serif};font-size:19px;line-height:1.35;font-style:italic;color:${C.accent};padding:0 0 8px;">${esc(dailyTitle)}</div>
            <div style="margin-top:18px;border-top:3px solid ${C.gold};border-bottom:1px solid ${C.gold};height:4px;line-height:4px;font-size:4px;">&nbsp;</div>
            <div class="issue-meta" style="font-family:${F.sans};font-size:10px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;color:${C.muted};padding-top:11px;">${esc(issue.longDate)} &nbsp;&middot;&nbsp; Issue No. ${esc(issue.issueNo)} &nbsp;&middot;&nbsp; Morning Edition</div>
          </td>
        </tr>
        ${warningBanner}
        ${intro}
        ${toc}
        ${mcheyneSection}
        ${america}
        ${baptistHistorySection}
        ${reflection}
        ${church}
        ${anthropology}
        ${americanHeritageSection}
        ${fbPosts}
        ${metalsSection}
        ${historyLibrarySection}
        ${memes}
        ${ministry}
        ${sites}
        ${quotes}
        ${xPostsHtml}
        ${footer}
      </table>
    </td>
  </tr>
</table>
${interactive ? `<script>(${initReaderTools.toString()})();</script>` : ""}
</body>
</html>`;
}

function wrap(text, width = 82) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (!line) line = word;
    else if (line.length + 1 + word.length <= width) line += " " + word;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.join("\n");
}

export function renderText(issue, { name = "Kingdom Crusader", timezoneLabel = "Eastern", webUrl = "", assetBase = "memes", downloadBase = "download" } = {}) {
  const out = [];
  const dailyTitle = issueDailyTitle(issue);
  out.push("THE KINGDOM WATCH");
  out.push(dailyTitle);
  out.push(`${issue.longDate}  |  Issue No. ${issue.issueNo}  |  Morning Edition`);
  out.push("");
  out.push(`Good morning, ${name}. Gather your thoughts, guard your heart, and greet the day with grace. Here is today's paper for your soul, your mind, and your mission.`);
  if (webUrl) out.push(`Read in browser: ${webUrl}`);
  const downloadRoot = String(downloadBase || "download").replace(/\/+$/, "");
  const offlineHtmlUrl = `${downloadRoot}/kingdom-watch-${issue.dateKey}.html`;
  const offlineTextUrl = `${downloadRoot}/kingdom-watch-${issue.dateKey}.txt`;
  out.push(`Download full paper (HTML): ${offlineHtmlUrl}`);
  out.push(`Download plain text: ${offlineTextUrl}`);
  out.push(`Print or save PDF: ${offlineHtmlUrl}?print=1`);
  out.push(`Share this paper: ${webUrl || offlineHtmlUrl}`);
  out.push("");
  if (issue.warnings?.length) {
    out.push("SOURCE STATUS");
    out.push("Some sources slipped. Stored selections supplied the substance.");
    issue.warnings.forEach((w) => out.push(`- ${w}`));
    out.push("");
  }
  out.push(`PAGES IN PREVIEW: ${SECTION_ORDER.map((id) => `${SECTIONS[id].num} ${SECTIONS[id].title}`).join(" | ")}`);
  out.push("");
  const startSection = (id) => {
    const style = SECTIONS[id];
    out.push(`${style.num} | ${style.title.toUpperCase()}`);
    out.push(style.phrase);
  };

  const mcSection = issue.mcheyne || { dateLabel: "", readings: null, commentary: [] };
  startSection("mcheyne");
  out.push(`Robert Murray M’Cheyne - Reading for ${mcSection.dateLabel}`);
  if (mcSection.readings) {
    out.push(`Family: ${mcSection.readings[0]} | ${mcSection.readings[1]}`);
    out.push(`Private: ${mcSection.readings[2]} | ${mcSection.readings[3]}`);
  } else {
    out.push(`No reading is assigned for ${mcSection.dateLabel}. Use this day to catch up or read again.`);
  }
  out.push("Four daily readings: two for family worship and two for private reading. Read in the King James Version.");
  if (mcSection.readings && mcSection.commentary?.length) {
    out.push("");
    out.push("Commentary Corner - Two Commentators");
    for (const note of mcSection.commentary) {
      out.push(`${note.label} - ${note.reference} - ${note.author}, ${note.work}`);
      out.push(wrap(note.text));
      out.push("");
    }
    out.push("Two different public-domain commentators each day, on the first Family and Private readings, lightly abridged.");
  }
  out.push("");

  startSection("america");
  if (issue.america.headline) out.push(`Today's American Minute: ${issue.america.headline}`);
  issue.america.items.forEach((item) => {
    out.push(`${item.year}${item.title ? " - " + item.title : ""}`);
    out.push(wrap(item.text));
    if (item.lesson) out.push(wrap(`Lesson: ${item.lesson}`));
    out.push("");
  });
  out.push(issue.america.sourceUrl
    ? `${issue.america.fallback ? "From The Kingdom Watch archive; daily source unavailable. " : ""}Adapted from American Minute with Bill Federer (used with acknowledgement): ${issue.america.sourceUrl}`
    : "Source: The Kingdom Watch archive.");
  out.push("");

  startSection("baptisthistory");
  const bh = issue.baptistHistory;
  if (bh) {
    out.push(bh.history.year);
    out.push(wrap(bh.history.text));
    out.push(`- ${bh.history.source}: ${bh.history.sourceUrl}`);
    out.push("");
    out.push("Bold Baptist Quote");
    out.push(`"${bh.quote.text}"`);
    out.push(`- ${bh.quote.attribution}, ${bh.quote.detail}`);
    out.push(bh.quote.sourceUrl);
  } else {
    out.push("No reading is assigned for February 29. Use this day to catch up or read again.");
  }
  out.push(`Daily Baptist history reading and Baptist quote. Day-by-day index from the International Baptist Calendar (1927), checked against public-domain Baptist histories from ${name}'s BAPTIST HISTORY Google Drive folder. The Baptist quote rotates through the paper's verified Baptist quotation pool.`);
  out.push("");

  startSection("reflection");
  out.push(`${issue.reflection.title} (${issue.reflection.scripture})`);
  out.push(wrap(issue.reflection.text));
  out.push("");

  startSection("church");
  issue.church.items.forEach((item) => {
    out.push(`${item.year}${item.title ? " - " + item.title : ""}`);
    out.push(wrap(item.text));
    if (item.lesson) out.push(wrap(`Lesson: ${item.lesson}`));
    out.push("");
  });
  out.push(issue.church.fallback
    ? "Source: The Kingdom Watch archive."
    : `Source: Christian History Institute, Today in Christian History - ${issue.church.sourceUrl}`);
  out.push("");

  startSection("anthropology");
  out.push(`${issue.anthropology.title} (${issue.anthropology.scripture})`);
  out.push(wrap(issue.anthropology.text));
  out.push("");

  startSection("americanheritage");
  const ah = issue.americanHeritage;
  if (ah) {
    out.push(`${ah.history.year} - ${ah.history.theme}`);
    out.push(ah.history.title);
    out.push(wrap(ah.history.text));
    out.push(`- ${ah.history.source}: ${ah.history.sourceUrl}`);
    out.push("");
    out.push("Three Quotes");
    ah.quotes.forEach((q) => {
      out.push(`"${q.text}"`);
      out.push(`- ${q.attribution}, ${q.detail}`);
      out.push(q.sourceUrl);
      out.push("");
    });
  } else {
    out.push("No reading is assigned for February 29. Use this day to catch up or read again.");
    out.push("");
  }
  out.push(`Daily reading and three quotes for This Day in America's Christian Heritage. Readings draw on primary documents and archives: the Avalon Project, the Library of Congress, the National Archives, Founders Online, the Spiritual Foundations of America project, and the US HISTORY library in ${name}'s Google Drive folder. The three quotes rotate through a verified pool from the Spiritual Foundations of America quote catalog.`);
  out.push("");

  const fbSection = issue.facebook || { quotes: [], articles: [], history: [] };
  const fbArticles = fbSection.articles || [];
  startSection("facebook");
  if (fbSection.quotes.length) out.push("Quotes from Facebook");
  fbSection.quotes.forEach((q) => {
    out.push(/^[“"']/.test(q.text) ? q.text : `"${q.text}"`);
    out.push(`- ${q.author}, on Facebook: ${q.url}`);
    out.push("");
  });
  if (fbArticles.length) out.push("Articles from Facebook");
  fbArticles.forEach((a) => {
    out.push(`${a.title} - ${a.type || "Article"} by ${a.author}`);
    if (a.excerpt) out.push(wrap(a.excerpt));
    out.push(`${a.linkLabel || "Read the article"}: ${a.url}`);
    if (a.facebookUrl) out.push(`View on Facebook: ${a.facebookUrl}`);
    out.push("");
  });
  if (fbSection.history.length) out.push("History from Facebook");
  fbSection.history.forEach((h) => {
    out.push(wrap(h.text));
    out.push(`- ${h.author}, on Facebook: ${h.url}`);
    out.push("");
  });
  out.push(`Posts from ${name}'s Facebook feed and the friends and pages ${name} named, saved January 1, 2027. Quotes and excerpts are shown for reference; follow the links to view each source on Facebook.`);
  out.push("");

  startSection("metals");
  const metalsSec = issue.metals || { items: [], sourceUrl: METALS_SOURCE_URL, fallback: true };
  for (const metal of metalsSec.items || []) {
    out.push(`${metal.metal} (${metal.symbol}): ${formatUsd(metal.price)} per troy ounce - ${formatMetalChange(metal.change, metal.changePct)}`);
  }
  const metalsUpdated = formatMetalsUpdated(metalsSec.items?.[0]?.updated);
  out.push(`APMEX spot prices per troy ounce${metalsUpdated ? `, updated ${metalsUpdated}` : ""}: ${metalsSec.sourceUrl || METALS_SOURCE_URL}`);
  out.push(metalsSec.fallback
    ? "Saved APMEX prices; the live source was unavailable today."
    : "Gold and silver spot prices from APMEX.");
  out.push("");

  startSection("historylibrary");
  const lib = issue.historyLibrary;
  if (lib) {
    out.push(lib.history.year);
    out.push(wrap(lib.history.text));
    out.push(`- ${lib.history.source}: ${lib.history.sourceUrl}`);
    out.push("");
    out.push(`"${lib.quote.text}"`);
    out.push(`- ${lib.quote.attribution}, ${lib.quote.detail}`);
    out.push(lib.quote.sourceUrl);
  } else {
    out.push("No reading is assigned for February 29. Use this day to catch up or read again.");
  }
  out.push(`Daily church history reading and quote from the Church History Library, a public-domain collection from ${name}'s Google Drive folder.`);
  out.push("");

  const memeSection = issue.memes || { items: [], fallback: true };
  const memeItems = memeSection.items || [];
  const memeSources = Array.isArray(memeSection.sources) && memeSection.sources.length
    ? memeSection.sources
    : [{ name: "The Patriot Post", url: memeSection.sourceUrl || "https://patriotpost.us/memes" }];
  startSection("memes");
  if (memeItems.length) out.push("Mirthful Memes");
  memeItems.forEach((meme, index) => {
    const sourceLabel = `${meme.sourceName || "The Patriot Post"}${meme.sourceNote ? ` ${meme.sourceNote}` : ""}`;
    out.push(`${index + 1}. ${meme.image ? meme.caption : `“${meme.caption}”`} — ${sourceLabel}`);
    out.push(`   ${meme.sourceUrl}`);
    out.push("");
  });
  out.push(`Memes from ${memeSources.map((source) => `${source.name} (${source.url})`).join(", ")}.${memeSection.fallback ? " The live Patriot Post page was unavailable today, so saved Patriot Post memes were used." : ""} Saved memes from Facebook and X are used with acknowledgement. Click a meme or pun to open its source.`);
  out.push("");

  startSection("ministry");
  out.push(`${issue.article.title} - ${issue.article.sourceName}${issue.article.author ? " (" + issue.article.author + ")" : ""}`);
  out.push(wrap(issue.article.excerpt || "Open today's newest article from The Biblical Man."));
  out.push(`Read the full article: ${issue.article.url}`);
  out.push("");

  startSection("sites");
  issue.sites.forEach((site) => {
    out.push(`${site.title} - ${site.sourceName}${site.author ? " (" + site.author + ")" : ""}`);
    if (site.excerpt) out.push(wrap(site.excerpt));
    out.push(`Read at ${site.sourceName}: ${site.url}`);
    out.push("");
  });
  out.push(wrap(`Newest posts from ${issue.sites.map((site) => site.sourceName).join(", ")}. Short excerpts are shown for reference; opinions are those of the authors.`));
  out.push("");

  startSection("quotes");
  let lastQuoteGroup = "";
  issue.quotes.forEach((q) => {
    const group = q.group || q.attribution;
    if (group !== lastQuoteGroup) {
      out.push("");
      out.push(`[${group.toUpperCase()}]`);
      lastQuoteGroup = group;
    }
    out.push(`"${q.text}"`);
    out.push(`- ${q.detail}`);
    out.push("");
  });
  out.push("KJV text: https://www.biblegateway.com  |  Spurgeon: Morning and Evening and Faith's Checkbook - https://ccel.org (public domain)");
  out.push("Puritan citations: Reformation Heritage Books (https://heritagebooks.org/blogs/blog/30-puritan-quotes-about-the-bible) and Wikiquote (https://en.wikiquote.org/wiki/Thomas_Watson_%28Puritan%29)");
  out.push("Baptist citations: CCEL (https://ccel.org), Project Gutenberg (https://www.gutenberg.org/ebooks/131), and the Andrew Fuller Center (https://andrewfullercenter.org/media/category/Great+Quotes)");
  out.push("Rushdoony: A Word in Season, cited by the Chalcedon Foundation - https://chalcedon.edu/resources/articles/words-for-this-season-rushdoony-speaks-to-our-times");
  out.push("");

  const xSection = issue.xPosts || { quotes: [], history: [] };
  startSection("xposts");
  if (xSection.quotes.length) out.push("Quotes from X");
  xSection.quotes.forEach((q) => {
    out.push(/^[“"']/.test(q.text) ? q.text : `"${q.text}"`);
    out.push(`- ${q.author}${q.handle ? " (" + q.handle + ")" : ""}, on X: ${q.url}`);
    out.push("");
  });
  if (xSection.history.length) out.push("History from X");
  xSection.history.forEach((h) => {
    out.push(wrap(h.text));
    out.push(`- ${h.author}${h.handle ? " (" + h.handle + ")" : ""}, on X: ${h.url}`);
    out.push("");
  });
  out.push(`Saved posts from the X accounts ${name} named, gathered January 1, 2027. Quotes and history excerpts are shown for reference; follow the links to view each post on X.`);
  out.push("");

  out.push("--");
  out.push("The Kingdom Watch - Reformed Baptist Edition");
  out.push(dailyTitle);
  out.push("Faithful in Doctrine. Firm in Duty. Free in Christ.");
  out.push(`Sent daily at 6:00 AM ${timezoneLabel}. Scripture quotations are from the King James Version (public domain).`);
  out.push(`Prepared for ${name}. Soli Deo gloria.`);
  return out.join("\n");
}
