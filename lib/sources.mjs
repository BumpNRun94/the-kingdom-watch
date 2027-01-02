import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  reflections, anthropology, verses, rushdoony, puritans, baptists, facebookPosts, xPosts, websiteArticles, mcheyne, mcheyneCommentary, churchHistory, baptistHistory, americanHeritage, americanQuotes, memes, metals, churchFallback, americaFallback
} from "../content/index.mjs";
import communityMemes from "../content/community-memes.mjs";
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
const APMEX_CHARTS_URL = "https://www.apmex.com/gold-and-silver-price-charts";
const APMEX_SPOT_API = "https://mobileapi.apmex.com/api/app/getspotprices";
const APMEX_MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const execFileAsync = promisify(execFile);

const SITE_FEEDS = [
  {
    key: "liberty",
    sourceName: "Liberty Action Network",
    siteUrl: "https://thelibertyactionnetwork.com/",
    feedUrl: "https://thelibertyactionnetwork.com/feed/",
    author: "",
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
  },
  {
    key: "psephizo",
    sourceName: "Psephizo",
    siteUrl: "https://psephizo.com/",
    feedUrl: "https://psephizo.com/feed/",
    fallbackTitle: "Psephizo",
    fallbackExcerpt: "Scholarship, serving, and ministry: biblical scholarship and church commentary from Ian Paul."
  },
  {
    key: "coachdave",
    sourceName: "Coach Dave Live",
    siteUrl: "https://coachdavelive.com/",
    feedUrl: "https://coachdavelive.com/category/articles/feed/",
    author: "",
    fallbackTitle: "Coach Dave Live",
    fallbackExcerpt: "Commentary and encouragement from Coach Dave Daubenmire and Pass the Salt Ministries."
  },
  {
    key: "nickitruesdell",
    sourceName: "Nicki Truesdell",
    siteUrl: "https://nickitruesdell.com/",
    feedUrl: "https://nickitruesdell.com/wp-json/wp/v2/posts?per_page=1&_embed=1",
    feedType: "wp-json",
    author: "",
    fallbackTitle: "Nicki Truesdell",
    fallbackExcerpt: "Homeschooling, parenting, history, and cultural commentary from Nicki Truesdell."
  },
  {
    key: "homeschoolhistorian",
    sourceName: "The Homeschool Historian",
    siteUrl: "https://thehomeschoolhistorian.com/",
    feedUrl: "https://thehomeschoolhistorian.com/feed/",
    fallbackTitle: "The Homeschool Historian",
    fallbackExcerpt: "Chronology, context, and critical thinking for home educators."
  },
  {
    key: "florilegium",
    sourceName: "Florilegium",
    siteUrl: "https://georgegrant.substack.com/",
    feedUrl: "https://georgegrant.substack.com/feed",
    author: "George Grant",
    fallbackTitle: "Florilegium",
    fallbackExcerpt: "Essays and reflections from George Grant on faith, history, and culture."
  },
  {
    key: "reesereport",
    sourceName: "The Reese Report",
    siteUrl: "https://gregreese.substack.com/",
    feedUrl: "https://gregreese.substack.com/feed",
    author: "Greg Reese",
    fallbackTitle: "The Reese Report",
    fallbackExcerpt: "News and analysis from Greg Reese."
  },
  {
    key: "raymondibrahim",
    sourceName: "Raymond Ibrahim",
    siteUrl: "https://raymondibrahim.substack.com/",
    feedUrl: "https://raymondibrahim.substack.com/feed",
    author: "",
    fallbackTitle: "Raymond Ibrahim",
    fallbackExcerpt: "Commentary on Islam, the Middle East, and the persecuted church from Raymond Ibrahim."
  },
  {
    key: "billevans",
    sourceName: "Bill Evans",
    siteUrl: "https://truckdrivertheologian.substack.com/",
    feedUrl: "https://truckdrivertheologian.substack.com/feed",
    author: "",
    fallbackTitle: "Bill Evans",
    fallbackExcerpt: "Theological commentary from Bill Evans, the Truckdriver Theologian."
  },
  {
    key: "lennoxkalifungwa",
    sourceName: "Lennox Kalifungwa",
    siteUrl: "https://lennoxkalifungwa.substack.com/",
    feedUrl: "https://lennoxkalifungwa.substack.com/feed",
    author: "",
    fallbackTitle: "Lennox Kalifungwa",
    fallbackExcerpt: "Faith, culture, and the Christian mind from Lennox Kalifungwa."
  },
  {
    key: "savinggodschildren",
    sourceName: "Saving God's Children",
    siteUrl: "https://savinggodschildren.com/",
    feedUrl: "https://savinggodschildren.com/category/news-articles/",
    feedType: "html",
    author: "",
    fallbackTitle: "Saving God's Children",
    fallbackExcerpt: "News, awareness, and action to protect children from trafficking and exploitation."
  },
  {
    key: "wisconsinchristiannews",
    sourceName: "Wisconsin Christian News",
    siteUrl: "https://wisconsinchristiannews.com/",
    feedUrl: "https://wisconsinchristiannews.com/rss.php",
    author: "",
    fallbackTitle: "Wisconsin Christian News",
    fallbackExcerpt: "Christian news, commentary, and features from Wisconsin Christian News."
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

function parseWpJsonPost(json) {
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error("invalid post data");
  }
  const post = Array.isArray(data) ? data[0] : null;
  if (!post || !post.title || !post.link) throw new Error("incomplete feed item");
  return {
    title: oneLine(post.title.rendered ?? post.title ?? ""),
    link: String(post.link).trim(),
    author: oneLine(post._embedded?.author?.[0]?.name ?? ""),
    date: oneLine(post.date ?? ""),
    description: post.excerpt?.rendered ?? "",
    content: post.content?.rendered ?? ""
  };
}

function parseArticleListing(html) {
  const match = html.match(/<article[^>]*class="[^"]*dp-dfg-item[^"]*"[\s\S]*?<\/article>/i);
  const block = match ? match[0] : "";
  const titleMatch = block.match(/<h2[^>]*class="[^"]*entry-title[^"]*"[^>]*>([\s\S]*?)<\/h2>/i);
  const linkMatch = block.match(/<a[^>]*href="([^"]+)"[^>]*class="[^"]*(?:dp-dfg-image-link|dp-dfg-more-button)[^"]*"/i)
    || block.match(/<a[^>]*class="[^"]*(?:dp-dfg-image-link|dp-dfg-more-button)[^"]*"[^>]*href="([^"]+)"/i);
  const summaryMatch = block.match(/<div[^>]*class="[^"]*entry-summary[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const title = oneLine(titleMatch ? titleMatch[1] : "");
  const link = decodeEntities(linkMatch ? linkMatch[1] : "").trim();
  if (!title || !/^https?:\/\//.test(link)) throw new Error("incomplete article listing");
  return {
    title,
    link,
    author: "",
    date: "",
    description: summaryMatch ? summaryMatch[1] : "",
    content: ""
  };
}

const JINA_READER = "https://r.jina.ai/";

function markdownText(value) {
  return oneLine(
    String(value ?? "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`~]{1,3}/g, "")
  );
}

function parseJinaFeed(markdown) {
  const lines = String(markdown ?? "").split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const match = /^### \[(.+)\]\((https?:\/\/[^)]+)\)/.exec(lines[i].trim());
    if (!match) continue;
    const description = [];
    let date = "";
    for (let j = i + 1; j < lines.length; j += 1) {
      const line = lines[j].trim();
      if (!line) continue;
      if (/^### /.test(line)) break;
      if (/^\[https?:\/\/[^\]]+\]\(https?:\/\/[^)]+\)$/.test(line)) continue;
      if (/^https?:\/\/\S+$/.test(line)) continue;
      if (/^[A-Z][a-z]{2}, \d{1,2} [A-Z][a-z]{2} \d{4} /.test(line)) { date = line; break; }
      description.push(line);
    }
    return {
      title: markdownText(match[1]),
      link: match[2].trim(),
      author: "",
      date,
      description: markdownText(description.join(" ")),
      content: ""
    };
  }
  throw new Error("incomplete reader feed item");
}

function parseJinaArticle(markdown) {
  const bodyMatch = /Markdown Content:\s*([\s\S]*)/i.exec(String(markdown ?? ""));
  const body = bodyMatch ? bodyMatch[1] : String(markdown ?? "");
  const skip = /^(?:The full episode is only available|Paid episode|This conversation with|Get more from|Share|Subscribe|Read more|Support|Donate|Leave a comment|Comments?)\b/i;
  return body.split(/\n{2,}/)
    .map((block) => block.split(/\n+/)
      .map((line) => line.trim())
      .filter((line) => line && !/^!\[/.test(line) && !/^\[!\[/.test(line) && !/^\[https?:\/\//.test(line) && !/^\d+:\d+/.test(line) && !/^#/.test(line) && !/^[*_-]{3,}$/.test(line) && !/^\[.*\]\(.*\)\s*$/.test(line))
      .join(" "))
    .map(markdownText)
    .filter((text) => text && wordCount(text) >= 5 && /[.!?…]["'”’)]?$/.test(text) && !skip.test(text))
    .join("\n\n");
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

const SITE_BOILERPLATE_START = /^(?:by\s+\S|posted by|written by|subscribe|support|donate|share|comments?|read more|action:|click here|the post .* appeared first|related|more about us|take a stand|learn how to email|share this article|office of the|dear\b|phone:|email:|fax:)/i;
const SITE_BOILERPLATE_ANY = /all rights reserved|copyright\s+\d{4}|phone:|donate now|p\.?o\.? box|substack app|share this article|related posts/i;
const SITE_DATE_PREFIX = /^(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}\s+/i;

function cleanExcerptParagraph(value) {
  return oneLine(value)
    .replace(/([“"'‘])\s+/g, "$1")
    .replace(/\s+([”"'’])/g, "$1")
    .replace(SITE_DATE_PREFIX, "")
    .trim();
}

function looksTruncated(text) {
  const clean = oneLine(text);
  return /\[(?:…|\.\.\.)\]/.test(clean) || /(?:…|\.\.\.)$/.test(clean);
}

function completeExcerptFallback(text) {
  if (!looksTruncated(text)) return text;
  const clean = cleanExcerptParagraph(text).replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "").replace(/\s*(?:…|\.\.\.)\s*$/, "");
  const sentences = splitSentences(clean).filter((sentence) => /[.!?…]["'”’)]?$/.test(sentence) && !looksTruncated(sentence));
  const chosen = [];
  for (const sentence of sentences) {
    if (chosen.length && wordCount(chosen.concat(sentence).join(" ")) > 34) break;
    chosen.push(sentence);
  }
  return truncateWords(chosen.join(" "), 36).replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "").trim();
}

function siteExcerpt(item) {
  for (const source of [item.content, item.description]) {
    const paragraphs = plainParagraphs(source)
      .map(cleanExcerptParagraph)
      .filter((p) => p && p.length >= 25 && wordCount(p) >= 4 && !/^https?:\/\//.test(p) && !/^(?:Re|Ref|Regarding|From|To|Date|Subject):/i.test(p) && !/^\d+[.)]\s/.test(p) && p !== p.toUpperCase() && !SITE_BOILERPLATE_START.test(p) && !SITE_BOILERPLATE_ANY.test(p));
    if (!paragraphs.length) continue;
    const sentences = splitSentences(paragraphs.slice(0, 8).join(" ")).filter((sentence) => {
      if (!/[.!?…]["'”’)]?$/.test(sentence)) return false;
      if (/^(?:Office of\b|Re:\s|Dear\b|\d+[.)]\s)/i.test(sentence)) return false;
      if (SITE_BOILERPLATE_START.test(sentence) || SITE_BOILERPLATE_ANY.test(sentence)) return false;
      return true;
    });
    const start = sentences.findIndex((sentence) => wordCount(sentence) >= 5);
    if (start < 0) continue;
    const chosen = [sentences[start]];
    for (let i = start + 1; i < sentences.length; i += 1) {
      if (wordCount(chosen.concat(sentences[i]).join(" ")) <= 34) chosen.push(sentences[i]);
      else break;
    }
    const result = truncateWords(chosen.join(" "), 36).replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "").trim();
    if (result) return result;
  }
  const raw = cleanExcerptParagraph(item.description);
  if (!raw || /^https?:\/\/\S+$/.test(raw) || SITE_BOILERPLATE_START.test(raw) || SITE_BOILERPLATE_ANY.test(raw)) return "";
  const sentences = splitSentences(raw).filter((sentence) => /[.!?…]["'”’)]?$/.test(sentence) && wordCount(sentence) >= 5 && !looksTruncated(sentence));
  if (sentences.length) {
    const chosen = [sentences[0]];
    for (let i = 1; i < sentences.length; i += 1) {
      if (wordCount(chosen.concat(sentences[i]).join(" ")) <= 34) chosen.push(sentences[i]);
      else break;
    }
    return truncateWords(chosen.join(" "), 36);
  }
  return raw.length >= 20 && raw.length <= 180 && !looksTruncated(raw) ? truncateWords(raw, 36) : "";
}

const TITLE_SMALL_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "nor", "of", "on", "or", "the", "to", "up", "via", "with", "yet"]);

function cleanSiteTitle(value) {
  let title = oneLine(value).replace(/\s+/g, " ").trim();
  if (!title) return "";
  title = title.replace(/([A-Za-z])-\s+([a-z])/g, (_, before, after) => `${before} – ${after.toUpperCase()}`);
  if (/[^.!?]\.$/.test(title) && wordCount(title) <= 12) title = title.replace(/\.$/, "");
  const words = title.split(/\s+/);
  const capitalWords = words.filter((word) => /^[“"'‘(]?[A-Z]/.test(word)).length;
  const letters = title.replace(/[^A-Za-z]/g, "");
  const upperRatio = letters ? (title.match(/[A-Z]/g) || []).length / letters.length : 0;
  if (upperRatio > 0.85 || /^[a-z]/.test(title) || (capitalWords <= 2 && letters.length >= 10)) {
    title = title.toLowerCase().replace(/(^|[\s–—-])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());
    const parts = title.split(" ");
    for (let i = 1; i < parts.length; i += 1) {
      const core = parts[i].replace(/^[“"'‘(]+|[”"'’).,:;!?]+$/g, "").toLowerCase();
      if (TITLE_SMALL_WORDS.has(core) && !/[–—-]$/.test(parts[i - 1])) parts[i] = parts[i].toLowerCase();
    }
    title = parts.join(" ").replace(/\b(Ex|Anti|Pro|Post|Pre|Co|Non|Re)-\s+/g, (_, prefix) => `${prefix.charAt(0).toUpperCase()}${prefix.slice(1).toLowerCase()}-`);
  }
  return title;
}

function cleanSiteLink(link) {
  const value = String(link ?? "").trim();
  if (/^http:\/\/(?:www\.)?wisconsinchristiannews\.com\//i.test(value)) return value.replace(/^http:\/\//i, "https://");
  return value;
}

function metaDescription(html) {
  const text = String(html ?? "");
  const patterns = [
    /<meta[^>]+(?:property|name)=["']og:description["'][^>]*content=["']([^"']*)["']/i,
    /<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']og:description["']/i
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match) return oneLine(match[1]);
  }
  return "";
}

function htmlParagraphs(html) {
  return [...String(html ?? "").matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => oneLine(match[1]))
    .filter((text) => text && wordCount(text) >= 5)
    .join("\n");
}

async function youtubeVideoExcerpt(html) {
  const text = String(html ?? "");
  const match = /youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)([A-Za-z0-9_-]{11})/i.exec(text)
    || /youtu\.be\/([A-Za-z0-9_-]{11})/i.exec(text);
  if (!match) return "";
  try {
    const watchUrl = `https://www.youtube.com/watch?v=${match[1]}`;
    const json = await fetchText(`https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`, { timeout: 15000, headers: { Accept: "application/json" } });
    const data = JSON.parse(json);
    const title = oneLine(data.title || "");
    const author = oneLine(data.author_name || "");
    if (!title) return "";
    return `${author ? `Video report from ${author}: ` : "Video report: "}“${title}”.`;
  } catch (err) {
    return "";
  }
}

async function fetchSiteItem(site) {
  if (site.feedType === "wp-json") return parseWpJsonPost(await fetchText(site.feedUrl));
  if (site.feedType === "html") return parseArticleListing(await fetchText(site.feedUrl));
  try {
    return parseFirstFeedItem(await fetchText(site.feedUrl));
  } catch (err) {
    if (/^https:\/\/[^/]+\.substack\.com\//i.test(site.feedUrl)) {
      try {
        const markdown = await fetchText(`${JINA_READER}${site.feedUrl}`, { timeout: 30000, headers: { Accept: "text/plain, text/markdown, */*" } });
        return parseJinaFeed(markdown);
      } catch (readerErr) {
        throw new Error(`${err.message}; reader fallback failed (${readerErr.message})`);
      }
    }
    throw err;
  }
}

async function enrichSiteItem(site, item, excerpt) {
  const isSubstack = /^https:\/\/[^/]+\.substack\.com\//i.test(site.feedUrl);
  if (isSubstack && wordCount(oneLine(item.description)) < 12) {
    try {
      const markdown = await fetchText(`${JINA_READER}${item.link}`, { timeout: 30000, headers: { Accept: "text/plain, text/markdown, */*" } });
      const content = parseJinaArticle(markdown);
      if (content) {
        const enriched = siteExcerpt({ ...item, content });
        if (enriched && !looksTruncated(enriched)) return enriched;
      }
    } catch (err) {}
  }
  if (!isSubstack && !excerpt) {
    try {
      const html = await fetchText(item.link, { timeout: 20000 });
      const video = await youtubeVideoExcerpt(html);
      if (video) return video;
    } catch (err) {}
  }
  const sourceTruncated = looksTruncated(item.description) || looksTruncated(item.content);
  if (!isSubstack && excerpt && (looksTruncated(excerpt) || (sourceTruncated && wordCount(excerpt) < 18))) {
    try {
      const html = await fetchText(item.link, { timeout: 20000 });
      const og = metaDescription(html);
      const paragraphs = htmlParagraphs(html);
      const options = [];
      if (paragraphs) options.push(siteExcerpt({ ...item, content: paragraphs, description: "" }));
      if (og) options.push(siteExcerpt({ ...item, content: "", description: og }));
      const good = options.find((text) => text && !looksTruncated(text) && !/^https?:\/\//.test(text));
      if (good) return good;
      const video = await youtubeVideoExcerpt(html);
      if (video) return video;
    } catch (err) {}
  }
  return excerpt;
}

async function getSiteHighlights(offline, warnings, serial) {
  const sites = await Promise.all(SITE_FEEDS.map(async (site) => {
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
      const item = await fetchSiteItem(site);
      if (!item.title || !/^https?:\/\//.test(item.link)) throw new Error("incomplete feed item");
      const title = cleanSiteTitle(item.title);
      const url = cleanSiteLink(item.link);
      let excerpt = siteExcerpt(item);
      excerpt = await enrichSiteItem(site, item, excerpt);
      if (excerpt && looksTruncated(excerpt)) excerpt = completeExcerptFallback(excerpt);
      if (!excerpt) excerpt = site.fallbackExcerpt || "";
      if (excerpt && !/[.!?…]["'”’)]?$/.test(excerpt)) excerpt += ".";
      return {
        key: site.key,
        sourceName: site.sourceName,
        siteUrl: site.siteUrl,
        title,
        url,
        author: site.author !== undefined ? site.author : item.author,
        excerpt,
        fallback: false
      };
    } catch (err) {
      warnings.push(`${site.sourceName} feed unavailable (${err.message}); linked to the site homepage.`);
      return fallback;
    }
  }));
  const savedPerDay = 7;
  const usedUrls = new Set(sites.map((site) => site.url));
  const start = mod(serial * savedPerDay, websiteArticles.length);
  let added = 0;
  for (let i = 0; i < websiteArticles.length && added < savedPerDay; i += 1) {
    const article = websiteArticles[(start + i) % websiteArticles.length];
    if (usedUrls.has(article.url)) continue;
    usedUrls.add(article.url);
    sites.push({
      key: article.key,
      sourceName: article.sourceName,
      siteUrl: article.siteUrl,
      title: article.title,
      url: article.url,
      author: article.author || "",
      excerpt: article.excerpt,
      saved: true
    });
    added += 1;
  }
  return sites;
}

/* ------------------------------ Facebook posts ------------------------------ */

function getSavedFacebookPosts(serial) {
  // Show a rotating subset each day so the saved pools last longer and the
  // Facebook section changes daily.
  const pick = (pool, perDay, category) => {
    const count = Math.min(perDay, pool.length);
    const start = mod(serial * perDay, pool.length);
    return Array.from({ length: count }, (_, i) => ({
      ...pool[(start + i) % pool.length],
      category,
      fallback: true
    }));
  };
  const pickQuotes = (pool, perDay) => {
    const groups = new Map();
    for (const item of pool) {
      if (!groups.has(item.author)) groups.set(item.author, []);
      groups.get(item.author).push(item);
    }
    const authors = [...groups.keys()];
    const count = Math.min(perDay, pool.length);
    const start = mod(serial, authors.length);
    const chosen = [];
    for (let offset = 0; offset < authors.length && chosen.length < count; offset += 1) {
      const list = groups.get(authors[(start + offset) % authors.length]);
      chosen.push(list[mod(serial, list.length)]);
    }
    return chosen.map((item) => ({ ...item, category: "quote", fallback: true }));
  };
  return {
    quotes: pickQuotes(facebookPosts.quotes, 8),
    articles: pick(facebookPosts.articles, 4, "article"),
    history: pick(facebookPosts.history, 5, "history"),
    quoteTotal: facebookPosts.quotes.length,
    articleTotal: facebookPosts.articles.length,
    historyTotal: facebookPosts.history.length,
    fallback: true
  };
}

/* ----------------------------- M’Cheyne plan ------------------------------ */

const MCHEYNE_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function getMcCheyneReading({ m, d }) {
  const readings = mcheyne[m - 1]?.[d - 1];
  const notes = mcheyneCommentary[m - 1]?.[d - 1];
  const commentary = readings && notes
    ? notes.map((note, i) => ({
        ...note,
        label: i === 0 ? "Family reading" : "Private reading",
        reading: readings[i === 0 ? 0 : 2]
      }))
    : [];
  return {
    dateLabel: `${MCHEYNE_MONTHS[m - 1]} ${d}`,
    readings: readings ? [...readings] : null,
    commentary
  };
}

/* --------------------------- The Patriot Post memes ------------------------ */

const PATRIOT_POST_MEMES_URL = "https://patriotpost.us/memes";
const SCRIPTURE_REFERENCE = /\b(?:1|2|3|I|II|III)?\s?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation)\s+\d+:\d+/i;

function isScriptureMeme(title, href) {
  // The Patriot Post's Sunday Scripture images use a non-KJV translation.
  return /closed-sunday|word-became-flesh/i.test(href) || SCRIPTURE_REFERENCE.test(title);
}

function parsePatriotPostMemes(html) {
  const items = [];
  const anchors = /<a class="media-tile[^"]*" href="(\/memes\/[^"]+)">([\s\S]*?)<\/a>/g;
  for (const match of html.matchAll(anchors)) {
    const href = match[1];
    const imageMatch = match[2].match(/<img src="([^"]+)" alt="([^"]*)"/);
    if (!imageMatch) continue;
    const title = oneLine(imageMatch[2]);
    const image = imageMatch[1].replace("/width=1200,", "/width=800,");
    if (!title || !/^https:\/\/cdn\.patriotpost\.us\//.test(image)) continue;
    if (isScriptureMeme(title, href)) continue;
    const sourceUrl = `https://patriotpost.us${href}`;
    if (items.some((item) => item.sourceUrl === sourceUrl)) continue;
    items.push({
      caption: title,
      alt: `${title} — a meme from The Patriot Post`,
      image,
      sourceUrl
    });
  }
  return items;
}

function savedPatriotPostMemes(serial, count = 10) {
  const take = Math.min(count, memes.length);
  const start = mod(serial, memes.length);
  const items = [];
  for (let i = 0; i < take; i += 1) {
    items.push({ ...memes[(start + i) % memes.length], sourceName: "The Patriot Post" });
  }
  return items;
}

async function getPatriotPostMemes(serial, offline, warnings, count = 10) {
  if (offline) {
    return { items: savedPatriotPostMemes(serial, count), sourceName: "The Patriot Post", sourceUrl: PATRIOT_POST_MEMES_URL, fallback: true };
  }
  try {
    const html = await fetchText(PATRIOT_POST_MEMES_URL);
    const items = parsePatriotPostMemes(html)
      .slice(0, count)
      .map((item) => ({ ...item, sourceName: "The Patriot Post" }));
    if (items.length < count) throw new Error(`fewer than ${count} memes found`);
    return { items, sourceName: "The Patriot Post", sourceUrl: PATRIOT_POST_MEMES_URL, fallback: false };
  } catch (err) {
    warnings.push(`The Patriot Post memes unavailable (${err.message}); used saved memes.`);
    return { items: savedPatriotPostMemes(serial, count), sourceName: "The Patriot Post", sourceUrl: PATRIOT_POST_MEMES_URL, fallback: true };
  }
}

function pickCommunityMeme(group, serial) {
  if (!group || !group.items || !group.items.length) return null;
  const item = group.items[mod(serial, group.items.length)];
  return {
    ...item,
    kind: item.image ? "meme" : "pun",
    sourceName: group.sourceName,
    sourceNote: group.sourceNote,
    sourceUrl: item.sourceUrl || group.sourceUrl
  };
}

async function getDailyMemes(serial, offline, warnings) {
  const patriot = await getPatriotPostMemes(serial, offline, warnings, 5);
  const p = patriot.items;
  const bibleIsFunny = communityMemes.bibleIsFunny;
  const items = [
    p[0], pickCommunityMeme(bibleIsFunny, serial),
    p[1], pickCommunityMeme(communityMemes.bestChristian, serial),
    p[2], pickCommunityMeme(bibleIsFunny, serial + 5),
    p[3], pickCommunityMeme(communityMemes.babylonBee, serial + 1),
    p[4], pickCommunityMeme(communityMemes.hebrewHahas, serial + 2),
    pickCommunityMeme(communityMemes.xMemes, serial + 3),
    pickCommunityMeme(communityMemes.xPuns, serial + 4)
  ].filter(Boolean);
  return {
    items,
    sourceName: "The Patriot Post",
    sourceUrl: PATRIOT_POST_MEMES_URL,
    fallback: patriot.fallback,
    sources: [
      { name: "The Patriot Post", url: PATRIOT_POST_MEMES_URL },
      { name: "The Bible is Funny", url: bibleIsFunny.sourceUrl },
      { name: "The Best Christian Memes", url: communityMemes.bestChristian.sourceUrl },
      { name: "Hebrew Hahas", url: communityMemes.hebrewHahas.sourceUrl },
      { name: "Christian Memes and Puns", url: communityMemes.xMemes.sourceUrl },
      { name: "The Babylon Bee", url: communityMemes.babylonBee.sourceUrl }
    ]
  };
}

/* -------------------------- Church History Library ------------------------- */

function getChurchHistoryLibrary({ m, d }) {
  const day = churchHistory[m - 1]?.[d - 1];
  if (!day) return null;
  return {
    history: { ...day.history },
    quote: { ...day.quote }
  };
}

/* -------------------------- This Day in Baptist History -------------------- */

function getBaptistHistory({ m, d }, serial, dailyBaptists = []) {
  const day = baptistHistory[m - 1]?.[d - 1];
  if (!day) return null;
  const used = new Set(dailyBaptists);
  const remaining = baptists.filter((q) => !used.has(q));
  const pool = remaining.length ? remaining : baptists;
  const quote = pool[mod(serial, pool.length)];
  return {
    history: { ...day.history },
    quote: { ...quote }
  };
}

/* -------------------- This Day in America's Christian Heritage ------------- */

const AMERICAN_QUOTE_GROUPS = ["cl", "ff", "pr", "st"];

function americanAuthorRoundRobin(pool) {
  // Take one quote per author in a round-robin so consecutive quotes from the
  // same group do not all come from one writer.
  const byAuthor = new Map();
  for (const quote of pool) {
    if (!byAuthor.has(quote.attribution)) byAuthor.set(quote.attribution, []);
    byAuthor.get(quote.attribution).push(quote);
  }
  const authors = [...byAuthor.keys()];
  const out = [];
  for (let round = 0; out.length < pool.length; round += 1) {
    for (const author of authors) {
      const list = byAuthor.get(author);
      if (round < list.length) out.push(list[round]);
    }
  }
  return out;
}

const americanQuoteQueues = Object.fromEntries(
  AMERICAN_QUOTE_GROUPS.map((group) => [
    group,
    americanAuthorRoundRobin(americanQuotes.filter((quote) => quote.group === group))
  ])
);

function buildAmericanTriplePattern() {
  // Daily quotes come from American figures: ministers and theologians (cl),
  // founding fathers (ff), presidents (pr), and other statesmen, jurists, and
  // educators (st). Public documents and non-American writers stay in the
  // source pool but are not used for the three daily quotes.
  //
  // Target counts per 365 days: clergy 360, founders 360, presidents 320,
  // statesmen 55. That gives 310 clergy+founders+presidents days, 45
  // clergy+founders+statesmen days, and 5 each of the other two triples.
  // The statesmen group has only five quotes, so keeping it near 5% of slots
  // lets each statesman quote appear about eleven times a year without
  // repeating too soon. Smooth weighted round-robin spreads those days evenly.
  const specs = [
    { groups: ["cl", "ff", "pr"], weight: 310 },
    { groups: ["cl", "ff", "st"], weight: 45 },
    { groups: ["cl", "pr", "st"], weight: 5 },
    { groups: ["ff", "pr", "st"], weight: 5 }
  ];
  const credit = specs.map(() => 0);
  const pattern = [];
  for (let day = 0; day < 365; day += 1) {
    let pick = 0;
    specs.forEach((spec, index) => {
      credit[index] += spec.weight;
      if (credit[index] > credit[pick]) pick = index;
    });
    credit[pick] -= 365;
    pattern.push(specs[pick].groups);
  }
  return pattern;
}

const AMERICAN_TRIPLE_PATTERN = buildAmericanTriplePattern();

// The schedule starts at January 1, 2027. Each group rotates through its own
// queue in order. If the front quote shares an author with another quote that
// day or the day before (Washington, Adams, and Jefferson appear in both the
// founder and president groups), the queue takes the next quote by a different
// author and keeps the skipped quote for the next use. This keeps three
// distinct groups and speakers daily, and avoids back-to-back repeat authors,
// without skipping any quote.
const americanScheduleState = {
  queues: Object.fromEntries(
    AMERICAN_QUOTE_GROUPS.map((group) => [group, [...americanQuoteQueues[group]]])
  ),
  days: [],
  previousAuthors: new Set()
};

function ensureAmericanQuoteSchedule(serial) {
  while (americanScheduleState.days.length <= serial) {
    const dayIndex = americanScheduleState.days.length;
    const groups = AMERICAN_TRIPLE_PATTERN[mod(dayIndex, AMERICAN_TRIPLE_PATTERN.length)];
    const usedAuthors = new Set(americanScheduleState.previousAuthors);
    const dayQuotes = [];
    for (const group of groups) {
      const queue = americanScheduleState.queues[group];
      let index = queue.findIndex((quote) => !usedAuthors.has(quote.attribution));
      if (index < 0) index = 0;
      const [picked] = queue.splice(index, 1);
      queue.push(picked);
      dayQuotes.push({ ...picked });
      usedAuthors.add(picked.attribution);
    }
    americanScheduleState.days.push(dayQuotes);
    americanScheduleState.previousAuthors = new Set(dayQuotes.map((quote) => quote.attribution));
  }
}

function getAmericanHeritage({ m, d }, serial) {
  const day = americanHeritage[m - 1]?.[d - 1];
  if (!day) return null;
  const scheduleIndex = serial < 0 ? mod(serial, 365) : serial;
  ensureAmericanQuoteSchedule(scheduleIndex);
  const quotes = americanScheduleState.days[scheduleIndex].map((quote) => ({ ...quote }));
  return { history: { ...day.history }, quotes };
}

/* -------------------------- Gold and silver prices ------------------------- */

function normalizeApmexMetal(rows, name, symbol) {
  const row = rows.find((item) => item && String(item.MetalName || "").toLowerCase() === name.toLowerCase());
  if (!row) throw new Error(`${name} spot price not found`);
  const price = Number(row.Ask ?? row.Last);
  const bid = Number(row.Bid);
  const change = Number(row.Change);
  const changePct = Number(row.ChangePct);
  if (!Number.isFinite(price) || price <= 0) throw new Error(`Invalid ${name} spot price`);
  return {
    metal: name,
    symbol,
    price,
    bid: Number.isFinite(bid) ? bid : null,
    change: Number.isFinite(change) ? change : 0,
    changePct: Number.isFinite(changePct) ? changePct : 0,
    updated: String(row.PostedDate || "")
  };
}

async function fetchApmexSpotPrices() {
  // curl is used because APMEX's Cloudflare challenge rejects Node's TLS fingerprint.
  const { stdout } = await execFileAsync("curl", [
    "-fsSL",
    "--max-time", "20",
    "-A", APMEX_MOBILE_UA,
    "-H", "Accept: application/json",
    "-H", "Origin: https://www.apmex.com",
    "-H", "Referer: https://www.apmex.com/",
    APMEX_SPOT_API
  ], { timeout: 25000, maxBuffer: 1024 * 1024, windowsHide: true });
  let data;
  try {
    data = JSON.parse(stdout);
  } catch {
    throw new Error("APMEX returned invalid JSON");
  }
  if (!Array.isArray(data)) throw new Error("APMEX returned unexpected price data");
  return [normalizeApmexMetal(data, "Gold", "XAU"), normalizeApmexMetal(data, "Silver", "XAG")];
}

function savedMetalsPrices() {
  return metals.map((item) => ({ ...item }));
}

async function getMetalsPrices(offline, warnings) {
  if (offline) {
    return { items: savedMetalsPrices(), sourceName: "APMEX", sourceUrl: APMEX_CHARTS_URL, fallback: true };
  }
  try {
    const items = await fetchApmexSpotPrices();
    return { items, sourceName: "APMEX", sourceUrl: APMEX_CHARTS_URL, fallback: false };
  } catch (err) {
    const message = String(err?.message || err).replace(/\s+/g, " ").slice(0, 160);
    warnings.push(`APMEX gold and silver prices unavailable (${message}); used saved prices.`);
    return { items: savedMetalsPrices(), sourceName: "APMEX", sourceUrl: APMEX_CHARTS_URL, fallback: true };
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

function selectXPosts(quotes, history, serial) {
  // Choose 8 quotes and 8 history items from different accounts each day so
  // every saved X account appears in each issue. Accounts with both kinds of
  // posts trade slots daily; items rotate within each account's pool.
  const groupBy = (pool) => {
    const groups = new Map();
    for (const item of pool) {
      const key = item.handle || item.author;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return groups;
  };
  const quoteGroups = groupBy(quotes);
  const historyGroups = groupBy(history);
  const quoteAuthors = [...quoteGroups.keys()];
  const historyAuthors = [...historyGroups.keys()];
  const quoteOnly = quoteAuthors.filter((author) => !historyGroups.has(author));
  const historyOnly = historyAuthors.filter((author) => !quoteGroups.has(author));
  const dual = quoteAuthors.filter((author) => historyGroups.has(author));
  const quoteSlots = 8;
  const historySlots = 8;
  const quoteDualCount = Math.max(0, quoteSlots - quoteOnly.length);
  const historyDualCount = Math.max(0, historySlots - historyOnly.length);
  const dualStart = mod(serial, dual.length);
  const orderedDual = dual.map((_, i) => dual[(dualStart + i) % dual.length]);
  const quoteDual = orderedDual.slice(0, quoteDualCount);
  const historyDual = orderedDual.slice(quoteDualCount, quoteDualCount + historyDualCount);
  const pick = (groups, author) => {
    const list = groups.get(author) || [];
    return list.length ? { ...list[mod(serial, list.length)] } : null;
  };
  return {
    quotes: [...quoteOnly, ...quoteDual].map((a) => pick(quoteGroups, a)).filter(Boolean).slice(0, quoteSlots),
    history: [...historyOnly, ...historyDual].map((a) => pick(historyGroups, a)).filter(Boolean).slice(0, historySlots)
  };
}

export async function collectIssue(date, { offline = false } = {}) {
  const serial = daysSinceStart(date);
  const idx = mod(serial, 31);
  const warnings = [];

  const reflection = { ...reflections[idx] };
  const anthro = { ...anthropology[idx] };

  const [church, america, spurgeon, article, sites, facebookSection, dailyMemes, metalsPrices] = await Promise.all([
    getChurchHistory(date, serial, offline, warnings),
    getAmericanHistory(date, serial, offline, warnings),
    getSpurgeonQuotes(date, offline, warnings),
    getBiblicalManArticle(offline, warnings),
    getSiteHighlights(offline, warnings, serial),
    Promise.resolve(getSavedFacebookPosts(serial)),
    getDailyMemes(serial, offline, warnings),
    getMetalsPrices(offline, warnings)
  ]);

  const xSelection = selectXPosts(xPosts.quotes, xPosts.history, serial);
  const xPostsSection = {
    quotes: xSelection.quotes,
    history: xSelection.history,
    fallback: true
  };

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
    facebook: facebookSection,
    xPosts: xPostsSection,
    mcheyne: getMcCheyneReading(date),
    historyLibrary: getChurchHistoryLibrary(date),
    baptistHistory: getBaptistHistory(date, serial, dailyBaptists),
    americanHeritage: getAmericanHeritage(date, serial),
    memes: dailyMemes,
    metals: metalsPrices,
    warnings
  };
}
