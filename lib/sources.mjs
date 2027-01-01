import {
  reflections, anthropology, verses, rushdoony, puritans, baptists, xPosts, churchFallback, americaFallback
} from "../content/index.mjs";
import { archiveLesson, liveLesson } from "../content/lessons.mjs";
import {
  oneLine, stripHtml, decodeEntities, wordCount, truncateWords,
  splitSentences, fetchText, daysSinceStart, dateKey, formatLongDate, formatShortDate
} from "./util.mjs";

const CHI_BASE = "https://christianhistoryinstitute.org/today";
const AM_BASE = "https://www.amerisearch.net/index.php";
const CCEL_BASE = "https://ccel.org/ccel/spurgeon/morneve/morneve";
const CHECKBOOK_BASE = "https://ccel.org/ccel/spurgeon/checkbook/checkbook";
const CHECKBOOK_MONTH_PAGES = ["iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv"];
const SUBSTACK_FEED = "https://biblicalman.substack.com/feed";

const SITE_FEEDS = [
  {
    key: "liberty",
    sourceName: "Liberty Action Network",
    siteUrl: "https://thelibertyactionnetwork.com/",
    feedUrl: "https://thelibertyactionnetwork.com/feed/",
    fallbackTitle: "Liberty Action Network",
    fallbackExcerpt: "Local action, kingdom impact: a network of Christian members, leaders, and influencers pursuing liberty and action together."
  },
  {
    key: "newswithviews",
    sourceName: "News With Views",
    siteUrl: "https://newswithviews.com/",
    feedUrl: "https://newswithviews.com/feed/",
    fallbackTitle: "News With Views",
    fallbackExcerpt: "Where reality shatters illusion: daily commentary and news from a conservative viewpoint."
  }
];

const pad2 = (n) => String(n).padStart(2, "0");
const mod = (n, m) => ((n % m) + m) % m;

function displayYear(year) {
  const raw = String(year ?? "").trim();
  if (/^\d+$/.test(raw) && Number(raw) < 1000) return `A.D. ${raw}`;
  return raw;
}

/* ------------------------------ Church history ----------------------------- */

function parseChurchHistory(html) {
  const items = [];
  const blocks = [...html.matchAll(/<div class="today-history-list-block">([\s\S]*?)<\/div>/g)];
  for (const match of blocks) {
    const block = match[1];
    const yearMatch = block.match(/<h3>([\s\S]*?)<\/h3>/);
    const textMatch = block.match(/<p>([\s\S]*?)<\/p>/);
    const year = yearMatch ? oneLine(yearMatch[1]) : "";
    const text = textMatch ? oneLine(textMatch[1]) : "";
    if (!text || text.length < 25) continue;
    if (year && !/^[0-9]{1,4}$|^c\.\s*\d/i.test(year)) continue;
    items.push({ year: displayYear(year), title: "", text });
    if (items.length === 2) break;
  }
  return items;
}

function churchArchiveFallback(serial) {
  const len = churchFallback.length;
  const start = mod(serial * 2, len);
  const items = [churchFallback[start], churchFallback[(start + 1) % len]].map((x) => ({
    year: displayYear(x.year), title: x.title, text: x.text,
    lesson: archiveLesson("church", x.title, x.text)
  }));
  return {
    items,
    sourceName: "The Kingdom Watch archive",
    sourceUrl: "",
    fallback: true
  };
}

async function getChurchHistory({ y, m, d }, serial, offline, warnings) {
  if (offline) return churchArchiveFallback(serial);
  const url = `${CHI_BASE}/${m}/${d}`;
  try {
    const html = await fetchText(url);
    const items = parseChurchHistory(html);
    if (items.length < 2) throw new Error("fewer than two entries found");
    items.forEach((item) => { item.lesson = liveLesson(item.text, "church"); });
    return {
      items,
      sourceName: "Christian History Institute, Today in Christian History",
      sourceUrl: url,
      fallback: false
    };
  } catch (err) {
    warnings.push(`Church history source unavailable (${err.message}); used archive facts.`);
    return churchArchiveFallback(serial);
  }
}

/* ------------------------------ American Minute ---------------------------- */

function extractAmericanMinute(rawHtml) {
  const full = stripHtml(rawHtml);
  const startMarker = "American Minute with Bill Federer";
  let start = full.indexOf(startMarker);
  if (start < 0) throw new Error("article marker not found");
  let body = full.slice(start + startMarker.length);
  for (const marker of ["Past American Minutes", "Follow us on Facebook"]) {
    const end = body.indexOf(marker);
    if (end > 500) body = body.slice(0, end);
  }
  body = body.replace(/^[\s:–—-]+/, "").replace(/\s+/g, " ").trim();
  if (body.length < 300) throw new Error("article body too short");

  // Turn a dash before a dated clause into a sentence break so the headline
  // and the first historical fact do not run together.
  const normalized = body.replace(
    /\s+[-–—]\s+(?=(?:On|In)\s+(?:January|February|March|April|May|June|July|August|September|October|November|December|JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER)\s+\d{1,2})/g,
    ". "
  );
  const sentences = splitSentences(normalized);
  const yearRe = /\b(1[5-9]\d{2}|20[0-2]\d)\b/;

  const candidates = [];
  sentences.forEach((sentence, index) => {
    if (!yearRe.test(sentence) || wordCount(sentence) < 9) return;
    if (/^(Daily Reading|Receive American Minute|Click here|Support|Donate)/i.test(sentence)) return;
    const parts = [sentence];
    let used = 1;
    let words = wordCount(sentence);
    while (words < 26 && used < 3 && index + used < sentences.length) {
      const next = sentences[index + used];
      const nextWords = wordCount(next);
      if (words + nextWords > 60) break;
      parts.push(next);
      words += nextWords;
      used += 1;
    }
    let text = parts.join(" ");
    if (wordCount(text) > 68) text = truncateWords(text, 64);
    if (((text.match(/"/g) || []).length % 2) === 1) text += '"';
    const year = (text.match(yearRe) || [""])[0];
    candidates.push({ text, year, start: index, end: index + used });
  });

  const chosen = [];
  for (const candidate of candidates) {
    if (!chosen.length) {
      chosen.push(candidate);
      continue;
    }
    const last = chosen[chosen.length - 1];
    if (candidate.start >= last.end + 1 && candidate.year !== last.year) {
      chosen.push(candidate);
      break;
    }
  }
  if (chosen.length < 2 && candidates.length >= 2) {
    for (const candidate of candidates) {
      if (candidate.start >= chosen[0].end + 2) {
        chosen.push(candidate);
        break;
      }
    }
  }
  if (chosen.length < 2) throw new Error("could not find two dated facts");

  const firstYearIndex = sentences.findIndex((s) => yearRe.test(s) && wordCount(s) >= 9);
  let headline = "";
  if (firstYearIndex > 0) {
    headline = sentences.slice(0, firstYearIndex).join(" ").replace(/[\s:–—-]+$/, "");
    if (wordCount(headline) > 16) headline = truncateWords(headline, 15);
  }

  return {
    headline,
    items: chosen.map((c) => ({ year: c.year, title: "", text: c.text }))
  };
}

function americaArchiveFallback(serial) {
  const len = americaFallback.length;
  const start = mod(serial * 2, len);
  const items = [americaFallback[start], americaFallback[(start + 1) % len]].map((x) => ({
    year: x.year, title: x.title, text: x.text,
    lesson: archiveLesson("america", x.title, x.text)
  }));
  return {
    headline: "",
    items,
    sourceName: "The Kingdom Watch archive",
    sourceUrl: "",
    fallback: true
  };
}

async function getAmericanHistory({ m, d }, serial, offline, warnings) {
  const url = `${AM_BASE}?date=${pad2(m)}-${pad2(d)}&view=View`;
  if (offline) return { ...americaArchiveFallback(serial), sourceUrl: url };
  try {
    const html = await fetchText(url);
    const parsed = extractAmericanMinute(html);
    parsed.items.forEach((item) => { item.lesson = liveLesson(item.text, "america"); });
    return {
      ...parsed,
      sourceName: "American Minute with Bill Federer",
      sourceUrl: url,
      fallback: false
    };
  } catch (err) {
    warnings.push(`American Minute source unavailable (${err.message}); used archive facts.`);
    return { ...americaArchiveFallback(serial), sourceUrl: url };
  }
}

/* ------------------------------ Spurgeon quotes ---------------------------- */

const SPURGEON_KEYWORDS = /\b(Christ|Jesus|Lord|God|Saviour|Savior|grace|faith|hope|love|mercy|promise|cross|salvation|Spirit|heaven|peace|rest|pardon|sinner|blood|righteousness|glory|prayer)\b/gi;
const ABBREV_END = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Rev|Gen|Sen|Rep|Pres|Gov|Lt|Col|Capt|Sgt|Jr|Sr|vs|etc|No|Vol|p|pp|ch|cf|e\.g|i\.e)|(?:\b[A-Z]\.){2,}|(?:\b[A-Z]\.))$/;

function splitSentencesForQuote(text) {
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
  for (const part of raw) {
    if (out.length && ABBREV_END.test(out[out.length - 1])) out[out.length - 1] += " " + part;
    else out.push(part);
  }
  return out;
}

function pickSpurgeonQuote(paragraphs) {
  const sentences = paragraphs.flatMap((p) => splitSentencesForQuote(p));
  const usable = sentences.filter((s) => {
    const w = wordCount(s);
    if (w < 10 || w > 46) return false;
    if (/^\[/.test(s) || /^(Go To|Next|Previous)/i.test(s)) return false;
    return true;
  });
  if (!usable.length) {
    return truncateWords(paragraphs[0] || "", 42);
  }
  let best = null;
  for (let i = 0; i < usable.length; i += 1) {
    let candidate = usable[i];
    let words = wordCount(candidate);
    if (words < 22 && i + 1 < usable.length) {
      const next = usable[i + 1];
      const nw = wordCount(next);
      if (nw <= 28 && words + nw <= 46) {
        candidate = `${candidate} ${next}`;
        words += nw;
      }
    }
    const keywordHits = (candidate.match(SPURGEON_KEYWORDS) || []).length;
    let score = keywordHits * 3 + (words >= 20 && words <= 42 ? 2 : 0);
    if (words > 48) score -= 5;
    if (/^(And|But|Yet|So|For|Therefore|Wherefore),?\s/.test(candidate)) score -= 1;
    if (/^["“].*\(\d+:\d+\)/.test(candidate)) score -= 2;
    if (!best || score > best.score) best = { text: candidate, score };
  }
  return best.text;
}

function parseSpurgeon(html) {
  const start = html.indexOf('class="book-content"');
  const section = start >= 0 ? html.slice(start) : html;
  const paragraphs = [...section.matchAll(/<p class="normal"[^>]*>([\s\S]*?)<\/p>/g)]
    .slice(0, 4)
    .map((m) => oneLine(m[1]))
    .filter((p) => p && p.length > 40);
  if (!paragraphs.length) throw new Error("reading paragraphs not found");
  return pickSpurgeonQuote(paragraphs);
}

async function getSpurgeonQuotes(date, offline, warnings) {
  const { m, d } = date;
  const stamp = `${pad2(m)}${pad2(d)}`;
  const result = [];
  const parts = [
    { suffix: "am", label: "Morning Reading" },
    { suffix: "pm", label: "Evening Reading" }
  ];
  for (const part of parts) {
    const url = `${CCEL_BASE}.d${stamp}${part.suffix}.html`;
    if (offline) {
      result.push({ ...fallbackSpurgeon(part.label), unavailable: true });
      continue;
    }
    try {
      const html = await fetchText(url);
      const text = parseSpurgeon(html);
      result.push({
        text,
        label: part.label,
        attribution: "Charles H. Spurgeon",
        detail: `Morning and Evening · ${part.label}`,
        sourceUrl: url
      });
    } catch (err) {
      warnings.push(`Spurgeon ${part.label.toLowerCase()} unavailable (${err.message}).`);
      result.push(fallbackSpurgeon(part.label));
    }
  }

  const cbUrl = `${CHECKBOOK_BASE}.${CHECKBOOK_MONTH_PAGES[m - 1]}.html`;
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" })
    .format(new Date(Date.UTC(2027, m - 1, 1)));
  if (offline) {
    result.push(fallbackCheckbook());
  } else {
    try {
      const html = await fetchText(cbUrl);
      const text = parseCheckbookDay(html, d);
      result.push({
        text,
        label: "Faith's Checkbook",
        attribution: "Charles H. Spurgeon",
        detail: `Faith's Checkbook · ${monthName} ${d}`,
        sourceUrl: cbUrl
      });
    } catch (err) {
      warnings.push(`Spurgeon Faith's Checkbook unavailable (${err.message}); used a saved reading.`);
      result.push(fallbackCheckbook());
    }
  }
  return result;
}

function fallbackSpurgeon(label) {
  return {
    text: "The Lord's mercy is fresh every morning, and his faithfulness is the ground of our hope.",
    label,
    attribution: "Charles H. Spurgeon",
    detail: `Morning and Evening · ${label} (archive fallback)`,
    sourceUrl: "https://ccel.org/ccel/spurgeon/morneve.toc.html",
    unavailable: true
  };
}

function parseCheckbookDay(html, day) {
  const blocks = html.split(/<h3[^>]*>/i).slice(1);
  const block = blocks[day - 1];
  if (!block) throw new Error("day reading not found");
  const paragraphs = [...block.matchAll(/<p([^>]*)>([\s\S]*?)<\/p>/gi)]
    .filter((m) => !/VerseQuote/i.test(m[1]))
    .map((m) => oneLine(m[2]))
    .filter((p) => p && p.length > 40);
  if (!paragraphs.length) throw new Error("reading paragraphs not found");
  return pickSpurgeonQuote(paragraphs.slice(0, 3));
}

function fallbackCheckbook() {
  return {
    text: "This is the first promise to fallen man. It contains the whole gospel, and the essence of the covenant of grace.",
    label: "Faith's Checkbook",
    attribution: "Charles H. Spurgeon",
    detail: "Faith's Checkbook · saved reading (archive fallback)",
    sourceUrl: "https://ccel.org/ccel/spurgeon/checkbook/checkbook.iii.html",
    fallback: true
  };
}

/* ------------------------------ The Biblical Man --------------------------- */

function unwrapCdata(value) {
  const s = String(value ?? "").trim();
  const m = s.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return m ? m[1] : decodeEntities(s);
}

function rssTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const m = block.match(re);
  return m ? m[1] : "";
}

function makeArticleExcerpt(description, contentHtml) {
  let source = oneLine(unwrapCdata(description));
  if (!source || source.length < 45) {
    const beforeHr = String(contentHtml).split(/<hr\s*\/?>/i)[0];
    const paragraphs = [...beforeHr.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => oneLine(m[1]))
      .filter((p) => p && !/^(Subscribe|Share|Leave a comment|Comments)/i.test(p));
    if (paragraphs.length) source = paragraphs[0];
  }
  if (!source) return "";
  const chosen = [];
  for (const sentence of splitSentences(source)) {
    const trial = chosen.concat(sentence).join(" ");
    if (!chosen.length) chosen.push(sentence);
    else if (wordCount(trial) <= 48) chosen.push(sentence);
    else break;
  }
  let excerpt = chosen.join(" ");
  if (wordCount(excerpt) > 48) excerpt = truncateWords(excerpt, 46);
  return excerpt;
}

function parseBiblicalMan(xml) {
  const itemMatch = xml.match(/<item>([\s\S]*?)<\/item>/i);
  if (!itemMatch) throw new Error("no items in feed");
  const block = itemMatch[1];
  const title = oneLine(unwrapCdata(rssTag(block, "title")));
  const link = decodeEntities(unwrapCdata(rssTag(block, "link"))).trim();
  const description = rssTag(block, "description");
  const content = unwrapCdata(rssTag(block, "content:encoded"));
  const date = oneLine(unwrapCdata(rssTag(block, "pubDate")));
  if (!title || !/^https?:\/\//.test(link)) throw new Error("incomplete feed item");
  const excerpt = makeArticleExcerpt(description, content);
  return {
    title,
    url: link,
    excerpt,
    published: date,
    sourceName: "The Biblical Man",
    author: "Adam Johnson"
  };
}

async function getBiblicalManArticle(offline, warnings) {
  const fallback = {
    title: "The Biblical Man",
    url: "https://biblicalman.substack.com/",
    excerpt: "Open today's newest article from The Biblical Man.",
    published: "",
    sourceName: "The Biblical Man",
    author: "Adam Johnson",
    fallback: true
  };
  if (offline) return fallback;
  try {
    const xml = await fetchText(SUBSTACK_FEED);
    return parseBiblicalMan(xml);
  } catch (err) {
    warnings.push(`The Biblical Man feed unavailable (${err.message}); linked to the homepage.`);
    return fallback;
  }
}

/* --------------------------- Liberty Action Network ------------------------ */

function parseFirstFeedItem(xml) {
  const match = xml.match(/<item>([\s\S]*?)<\/item>/i);
  if (!match) throw new Error("no items in feed");
  const block = match[1];
  return {
    title: oneLine(unwrapCdata(rssTag(block, "title"))),
    link: decodeEntities(unwrapCdata(rssTag(block, "link"))).trim(),
    author: oneLine(unwrapCdata(rssTag(block, "dc:creator"))),
    date: oneLine(unwrapCdata(rssTag(block, "pubDate"))),
    description: unwrapCdata(rssTag(block, "description")),
    content: unwrapCdata(rssTag(block, "content:encoded"))
  };
}

function plainParagraphs(html) {
  const broken = String(html ?? "")
    .replace(/<(?:br|\/p|\/div|\/h[1-6]|\/li|\/blockquote)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decodeEntities(broken)
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function siteExcerpt(item) {
  let paragraphs = [];
  for (const source of [item.content, item.description]) {
    const candidates = plainParagraphs(source).filter((p) => {
      if (p.length < 55) return false;
      if (/^The post .* appeared first on/i.test(p)) return false;
      if (/^(Subscribe|Support|Donate|Share|Comments?|Read more|Action:|Click here)/i.test(p)) return false;
      if (/^https?:\/\//.test(p)) return false;
      // Require a real sentence so headings and address lines are skipped.
      if (wordCount(p) < 12) return false;
      if (!/[.!?][)"']?(?:\s|$)/.test(p)) return false;
      if (p === p.toUpperCase()) return false;
      return true;
    });
    if (candidates.length) {
      paragraphs = candidates;
      break;
    }
  }
  const raw = paragraphs[0] || oneLine(item.description);
  if (!raw) return "";
  const chosen = [];
  for (const sentence of splitSentences(raw)) {
    if (!chosen.length) chosen.push(sentence);
    else if (wordCount(chosen.concat(sentence).join(" ")) <= 34) chosen.push(sentence);
    else break;
  }
  return truncateWords(chosen.join(" "), 36);
}

async function getSiteHighlights(offline, warnings) {
  return Promise.all(SITE_FEEDS.map(async (site) => {
    const fallback = {
      key: site.key,
      sourceName: site.sourceName,
      siteUrl: site.siteUrl,
      title: site.fallbackTitle,
      url: site.siteUrl,
      author: "",
      excerpt: site.fallbackExcerpt,
      fallback: true
    };
    if (offline) return fallback;
    try {
      const xml = await fetchText(site.feedUrl);
      const item = parseFirstFeedItem(xml);
      if (!item.title || !/^https?:\/\//.test(item.link)) throw new Error("incomplete feed item");
      return {
        key: site.key,
        sourceName: site.sourceName,
        siteUrl: site.siteUrl,
        title: item.title,
        url: item.link,
        author: item.author,
        excerpt: siteExcerpt(item),
        fallback: false
      };
    } catch (err) {
      warnings.push(`${site.sourceName} feed unavailable (${err.message}); linked to the site homepage.`);
      return fallback;
    }
  }));
}

/* ----------------------------------- X ------------------------------------- */

const X_API_BASE = "https://api.x.com/2";
const X_DEFAULT_QUOTE_ACCOUNTS = ["SpurgeonBooks", "Scruton_Quotes", "alfredsparks", "dailyspurgeon", "mljquotes"];
const X_DEFAULT_HISTORY_ACCOUNTS = ["IntrFactsGuy", "HistoricalRook"];
const X_WINDOW_MS = 24 * 60 * 60 * 1000;

function xAccountsFromEnv(envName, defaults) {
  const raw = (process.env[envName] || "").trim();
  const parsed = raw
    .split(",")
    .map((s) => s.trim().replace(/^@/, ""))
    .filter((s) => /^[A-Za-z0-9_]{1,15}$/.test(s));
  return parsed.length ? [...new Set(parsed)] : defaults;
}

function selectXArchive(serial) {
  const quotes = [];
  const handles = new Set();
  const len = xPosts.quotes.length;
  for (let step = 0; step < len && quotes.length < 3; step += 1) {
    const item = xPosts.quotes[mod(serial + step, len)];
    if (handles.has(item.handle)) continue;
    handles.add(item.handle);
    quotes.push({ ...item, category: "quote", fallback: true });
  }
  for (let step = 0; step < len && quotes.length < 3; step += 1) {
    const item = xPosts.quotes[mod(serial + step, len)];
    if (quotes.some((q) => q.url === item.url)) continue;
    quotes.push({ ...item, category: "quote", fallback: true });
  }
  const history = xPosts.history.map((item) => ({ ...item, category: "history", fallback: true }));
  return { quotes, history };
}

function cleanXText(text) {
  return String(text ?? "")
    .replace(/https?:\/\/t\.co\/[A-Za-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const QUOTE_TOPIC_RE = /\b(God|Christ|Jesus|Lord|Scripture|Scriptures|Bible|gospel|grace|faith|hope|love|mercy|sin|sinner|soul|salvation|cross|Saviour|Savior|Spirit|heaven|prayer|church|truth|wisdom|virtue|providence|holiness|repentance|duty|liberty|freedom|justice|knowledge|reason|life|death|man|men|woman|children|family|history|inheritance|country|home|peace|joy|sorrow|suffering|glory|praise|worship)\b/i;
const QUOTE_REJECT_RE = /\b(NFL|NBA|MLB|NHL|sports?|football|basketball|baseball|score|game recap|giveaway|sale|discount|coupon|promo code|tickets?|register now|sign up|livestream|watch live)\b/i;

export function looksLikeQuote(text) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  const words = wordCount(clean);
  if (words < 6 || words > 85) return false;
  if (!QUOTE_TOPIC_RE.test(clean)) return false;
  if (QUOTE_REJECT_RE.test(clean)) return false;
  const hasQuoteMarks = /[“”]/.test(clean) || /"[^"\n]{8,}"/.test(clean);
  const hasAttribution = /(?:—|–|\s-\s)\s*[A-Z][A-Za-z.'’-]+/.test(clean);
  return (hasQuoteMarks && (hasAttribution || words >= 8)) || (hasAttribution && words >= 8);
}

const HISTORY_RE = /\b(A\.?D\.?|B\.?C\.?|\d{3,4}s?|century|ancient|archaeolog\w*|archeolog\w*|excavat\w*|discover(?:ed|y)?|artifact|manuscript|scroll|empire|dynasty|king|queen|emperor|pharaoh|pope|council|creed|church fathers?|reformation|puritan\w*|revolution|war|battle|treaty|founded|invented|published|translated|Gospel|Bible|Scripture|Jerusalem|Rome|Roman|Greek|Egypt\w*)\b/i;
const HISTORY_REJECT_RE = /^(Watch|Listen|Subscribe|New episode|Podcast|Join us|Sign up|Register|Get tickets|Sale|Giveaway)\b/i;

export function looksLikeHistory(text) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  const words = wordCount(clean);
  if (words < 8 || words > 85) return false;
  if (HISTORY_REJECT_RE.test(clean)) return false;
  if (/\b(giveaway|sale|discount|tickets?|promo code|sign up)\b/i.test(clean)) return false;
  return HISTORY_RE.test(clean);
}

async function fetchXPostsForAccount(handle, sinceIso, token) {
  const params = new URLSearchParams({
    query: `from:${handle} -is:retweet -is:reply`,
    max_results: "10",
    start_time: sinceIso,
    "tweet.fields": "created_at,note_tweet",
    "note_tweet.fields": "text"
  });
  const url = `${X_API_BASE}/tweets/search/recent?${params.toString()}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "User-Agent": "TheKingdomWatch/1.0 (personal daily digest)"
    },
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.json();
      detail = body?.detail || body?.title || body?.errors?.[0]?.message || "";
    } catch {
      // Ignore a non-JSON error body.
    }
    throw new Error(`HTTP ${res.status}${detail ? `: ${detail}` : ""}`);
  }
  const body = await res.json();
  return (body.data || [])
    .map((post) => ({
      id: String(post.id || ""),
      handle: `@${handle}`,
      text: truncateWords(cleanXText(post.note_tweet?.text || post.text || ""), 70),
      createdAt: String(post.created_at || ""),
      url: `https://x.com/${handle}/status/${post.id}`
    }))
    .filter((post) => post.id && wordCount(post.text) >= 4);
}

function fillXCategory(liveItems, archiveItems, limit) {
  const chosen = liveItems.slice(0, limit);
  let usedArchive = false;
  const add = (item) => {
    if (chosen.length >= limit) return;
    if (chosen.some((c) => c.url === item.url)) return;
    chosen.push({ ...item, fallback: true });
    usedArchive = true;
  };
  // Prefer saved posts from another account so the section stays varied.
  for (const item of archiveItems) {
    if (!chosen.some((c) => c.handle === item.handle)) add(item);
  }
  for (const item of archiveItems) add(item);
  return { chosen, usedArchive };
}

async function getXPosts(serial, offline, warnings) {
  const archive = selectXArchive(serial);
  const fallbackOnly = () => ({
    quotes: archive.quotes,
    history: archive.history,
    fallback: true
  });
  if (offline) return fallbackOnly();

  const token = (process.env.X_BEARER_TOKEN || "").trim().replace(/^Bearer\s+/i, "");
  if (!token || /^your_/i.test(token)) {
    warnings.push("X_BEARER_TOKEN is not set; used saved X posts.");
    return fallbackOnly();
  }

  try {
    const quoteAccounts = xAccountsFromEnv("X_QUOTE_ACCOUNTS", X_DEFAULT_QUOTE_ACCOUNTS);
    const historyAccounts = xAccountsFromEnv("X_HISTORY_ACCOUNTS", X_DEFAULT_HISTORY_ACCOUNTS);
    const sinceIso = new Date(Date.now() - X_WINDOW_MS).toISOString().replace(/\.\d{3}Z$/, "Z");
    const fetchFiltered = async (handle, kind) => {
      const list = await fetchXPostsForAccount(handle, sinceIso, token);
      list.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return list.filter((post) => (kind === "history" ? looksLikeHistory(post.text) : looksLikeQuote(post.text)));
    };
    const [quoteLists, historyLists] = await Promise.all([
      Promise.all(quoteAccounts.map((handle) => fetchFiltered(handle, "quote"))),
      Promise.all(historyAccounts.map((handle) => fetchFiltered(handle, "history")))
    ]);
    const pickRotated = (lists, limit) => {
      const tops = lists.map((list) => list[0]).filter(Boolean);
      if (!tops.length) return [];
      const start = mod(serial, tops.length);
      const picks = [];
      for (let i = 0; i < tops.length && picks.length < limit; i += 1) {
        picks.push(tops[(start + i) % tops.length]);
      }
      return picks;
    };
    const liveQuotes = pickRotated(quoteLists, 3).map((item) => ({ ...item, category: "quote" }));
    const liveHistory = pickRotated(historyLists, 2).map((item) => ({ ...item, category: "history" }));
    const quotes = fillXCategory(liveQuotes, archive.quotes, 3);
    const history = fillXCategory(liveHistory, archive.history, 2);
    if (quotes.usedArchive || history.usedArchive) {
      warnings.push("Some X accounts had no new matching posts in the last 24 hours; saved X posts filled the gaps.");
    }
    return {
      quotes: quotes.chosen,
      history: history.chosen,
      fallback: quotes.usedArchive || history.usedArchive
    };
  } catch (err) {
    warnings.push(`X API unavailable (${err.message}); used saved X posts.`);
    return fallbackOnly();
  }
}

/* --------------------------------- Collect --------------------------------- */

function rotatePool(pool, serial, count) {
  // Group by author, then take one quote from each author in a rotating
  // round-robin. With 11 Puritans and 8 Baptists in the pools, this gives
  // seven different authors each day instead of clustering one writer.
  const groups = new Map();
  for (const q of pool) {
    if (!groups.has(q.attribution)) groups.set(q.attribution, []);
    groups.get(q.attribution).push(q);
  }
  const authors = [...groups.keys()];
  const chosen = [];
  const authorStart = mod(serial, authors.length);
  for (let round = 0; round < count + 2 && chosen.length < count; round += 1) {
    for (let i = 0; i < authors.length && chosen.length < count; i += 1) {
      const author = authors[(authorStart + i) % authors.length];
      const list = groups.get(author);
      const q = list[mod(serial + round, list.length)];
      if (chosen.includes(q)) continue;
      chosen.push(q);
    }
  }
  return chosen;
}

export async function collectIssue(date, { offline = false } = {}) {
  const serial = daysSinceStart(date);
  const idx = mod(serial, 31);
  const warnings = [];

  const reflection = { ...reflections[idx] };
  const anthro = { ...anthropology[idx] };

  const [church, america, spurgeon, article, sites, xSection] = await Promise.all([
    getChurchHistory(date, serial, offline, warnings),
    getAmericanHistory(date, serial, offline, warnings),
    getSpurgeonQuotes(date, offline, warnings),
    getBiblicalManArticle(offline, warnings),
    getSiteHighlights(offline, warnings),
    getXPosts(serial, offline, warnings)
  ]);

  const quotes = [];
  let verseCursor = 0;
  const addVerse = () => {
    const v = verses[mod(idx + verseCursor, verses.length)];
    verseCursor += 1;
    quotes.push({
      kind: "kjv",
      text: v.text,
      attribution: "King James Version",
      group: "King James Version",
      detail: v.ref,
      sourceUrl: "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(v.ref) + "&version=KJV"
    });
  };

  // Eight KJV verses each day. If a Morning and Evening reading is unavailable,
  // another KJV verse takes its place so the total stays at thirty-three.
  for (let i = 0; i < 8; i += 1) addVerse();
  const spurgeonQuotes = [];
  for (const reading of spurgeon) {
    if (reading && !reading.unavailable) {
      spurgeonQuotes.push({
        kind: "spurgeon",
        text: reading.text,
        attribution: "Charles H. Spurgeon",
        group: "Charles H. Spurgeon",
        detail: reading.detail,
        sourceUrl: reading.sourceUrl
      });
    } else {
      addVerse();
    }
  }
  quotes.push(...spurgeonQuotes);

  // Seven Puritan and seven Baptist quotations, with no more than two from
  // one author each day, rotated through the wider verified pool.
  const dailyPuritans = rotatePool(puritans, serial, 7)
    .sort((a, b) => a.attribution.localeCompare(b.attribution));
  for (const q of dailyPuritans) {
    quotes.push({ ...q, kind: "puritan", group: `${q.attribution} · Puritan` });
  }
  const dailyBaptists = rotatePool(baptists, serial, 7)
    .sort((a, b) => a.attribution.localeCompare(b.attribution));
  for (const q of dailyBaptists) {
    quotes.push({ ...q, kind: "baptist", group: `${q.attribution} · Baptist` });
  }

  // Eight Rushdoony quotes each day, rotating through 37 verified quotations.
  const rStart = mod(serial * 8, rushdoony.length);
  for (let offset = 0; offset < 8; offset += 1) {
    const q = rushdoony[(rStart + offset) % rushdoony.length];
    quotes.push({
      kind: "rushdoony",
      text: q.text,
      attribution: "R. J. Rushdoony",
      group: "R. J. Rushdoony · A Word in Season",
      detail: q.detail,
      sourceUrl: q.sourceUrl
    });
  }

  return {
    date,
    dateKey: dateKey(date),
    longDate: formatLongDate(date),
    shortDate: formatShortDate(date),
    issueNo: serial + 1,
    dayNumber: serial,
    church,
    reflection,
    quotes,
    anthropology: anthro,
    america,
    article,
    sites,
    x: xSection,
    warnings
  };
}
