import fs from "node:fs";
import path from "node:path";

export function loadEnv(root) {
  const envPath = path.join(root, ".env");
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf8").replace(/^\uFEFF/, "");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m) continue;
    let value = m[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

export function localDateParts(date = new Date(), tz = "America/New_York") {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    y: Number(get("year")),
    m: Number(get("month")),
    d: Number(get("day")),
    hour: Number(get("hour"))
  };
}

export function parseDateArg(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  if (!m) throw new Error("--date must use YYYY-MM-DD");
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) {
    throw new Error(`Invalid date: ${value}`);
  }
  return { y, m: mo, d };
}

export function dateKey({ y, m, d }) {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function daysSinceStart({ y, m, d }) {
  return Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(2027, 0, 1)) / 86400000);
}

export function formatLongDate({ y, m, d }) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}

export function formatShortDate({ y, m, d }) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—",
  hellip: "…", copy: "©", reg: "®", trade: "™", eacute: "é", egrave: "è",
  oacute: "ó", aacute: "á", iacute: "í", uacute: "ú", ntilde: "ñ", ccedil: "ç",
  uuml: "ü", ouml: "ö", auml: "ä", szlig: "ß", pound: "£", deg: "°"
};

export function decodeEntities(value) {
  return String(value ?? "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      try { return String.fromCodePoint(parseInt(hex, 16)); } catch { return _; }
    })
    .replace(/&#(\d+);/g, (_, num) => {
      try { return String.fromCodePoint(Number(num)); } catch { return _; }
    })
    .replace(/&([a-zA-Z][a-zA-Z0-9]+);/g, (match, name) => {
      const v = NAMED_ENTITIES[name] ?? NAMED_ENTITIES[name.toLowerCase()];
      return v !== undefined ? v : match;
    });
}

export function stripHtml(value) {
  const spaced = String(value ?? "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|tr)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decodeEntities(spaced)
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

export function oneLine(value) {
  return stripHtml(value).replace(/\s+/g, " ").trim();
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function wordCount(text) {
  const t = String(text ?? "").trim();
  return t ? t.split(/\s+/).length : 0;
}

export function truncateWords(text, maxWords) {
  const words = String(text ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return words.slice(0, maxWords).join(" ").replace(/[,;:.\-–—]+$/, "") + "…";
}

export function splitSentences(text) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const raw = [];
  const boundary = /([.!?][”"'’)]?)\s+(?=[“"'(]?[A-Z0-9])/g;
  let last = 0;
  let hit;
  while ((hit = boundary.exec(clean)) !== null) {
    raw.push(clean.slice(last, hit.index + hit[1].length));
    last = hit.index + hit[0].length;
  }
  raw.push(clean.slice(last));
  const out = [];
  const abbreviation = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Rev|Gen|Sen|Rep|Pres|Gov|Lt|Col|Capt|Sgt|Jr|Sr|vs|etc|No|Vol|pp|p|ch|cf|e\.g|i\.e)|(?:\b[A-Z]\.){2,}|(?:\b[A-Z]\.))$/;
  for (const part of raw) {
    if (out.length && abbreviation.test(out[out.length - 1])) {
      out[out.length - 1] += " " + part;
    } else {
      out.push(part);
    }
  }
  return out;
}

export async function fetchText(url, { timeout = 20000, headers = {} } = {}) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: {
      "User-Agent": "TheKingdomWatch/1.0 (personal daily digest)",
      "Accept": "text/html,application/xhtml+xml,application/xml,text/xml;q=0.9,*/*;q=0.8",
      ...headers
    },
    signal: AbortSignal.timeout(timeout)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return await res.text();
}
