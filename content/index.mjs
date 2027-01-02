import reflectionsA from "./reflections-a.mjs";
import reflectionsB from "./reflections-b.mjs";
import anthropologyA from "./anthropology-a.mjs";
import anthropologyB from "./anthropology-b.mjs";
import kjvVerses from "./quotes.mjs";
import rushdoony from "./rushdoony.mjs";
import puritans from "./puritans.mjs";
import baptists from "./baptists.mjs";
import facebookPosts from "./facebook-posts.mjs";
import xPosts from "./x-posts.mjs";
import websiteArticles from "./website-articles.mjs";
import mcheyne from "./mcheyne.mjs";
import mcheyneCommentary from "./mcheyne-commentary.mjs";
import churchHistory from "./church-history.mjs";
import baptistHistory from "./baptist-history.mjs";
import americanHeritage from "./american-heritage.mjs";
import americanQuotes from "./american-quotes.mjs";
import memes from "./memes.mjs";
import metals from "./metals.mjs";
import churchFallback from "./church-a.mjs";
import americaFallback from "./america-a.mjs";
import { lessonTable } from "./lessons.mjs";

export const reflections = [...reflectionsA, ...reflectionsB];
export const anthropology = [...anthropologyA, ...anthropologyB];
export const verses = kjvVerses;
export { rushdoony, puritans, baptists, facebookPosts, xPosts, websiteArticles, mcheyne, mcheyneCommentary, churchHistory, baptistHistory, americanHeritage, americanQuotes, memes, metals, churchFallback, americaFallback };

if (reflections.length !== 31) throw new Error("Expected 31 reflections");
if (anthropology.length !== 31) throw new Error("Expected 31 anthropology notes");
if (verses.length !== 31) throw new Error("Expected 31 verses");
if (rushdoony.length !== 37) throw new Error("Expected 37 Rushdoony quotes");
if (puritans.length < 24) throw new Error("Expected at least 24 Puritan quotes");
if (baptists.length < 24) throw new Error("Expected at least 24 Baptist quotes");
if (!facebookPosts.quotes?.length || !facebookPosts.articles?.length || !facebookPosts.history?.length) throw new Error("Expected saved Facebook quotes, articles, and history");
if (!xPosts.quotes?.length || !xPosts.history?.length) throw new Error("Expected saved X quotes and history");
if (!Array.isArray(websiteArticles) || websiteArticles.length < 7) throw new Error("Expected at least seven saved website articles");
if (!Array.isArray(memes) || memes.length < 10) throw new Error("Expected at least ten saved Patriot Post memes");
if (memes.some((meme) => !meme.caption || !meme.alt || !/^https:\/\/cdn\.patriotpost\.us\//.test(meme.image || "") || !/^https:\/\/patriotpost\.us\/memes\//.test(meme.sourceUrl || ""))) throw new Error("Expected each saved meme to link to The Patriot Post");
if (mcheyne.length !== 12) throw new Error("Expected 12 months of M'Cheyne readings");
const mcheyneDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
if (mcheyne.some((month, i) => month.length !== mcheyneDays[i])) throw new Error("Expected 365 days of M'Cheyne readings");
if (mcheyne.some((month) => month.some((day) => !Array.isArray(day) || day.length !== 4 || day.some((reading) => !reading)))) throw new Error("Expected four M'Cheyne readings each day");
if (mcheyneCommentary.length !== 12) throw new Error("Expected 12 months of M'Cheyne commentary");
if (mcheyneCommentary.some((month, i) => month.length !== mcheyneDays[i])) throw new Error("Expected 365 days of M'Cheyne commentary");
if (mcheyneCommentary.some((month) => month.some((day) => !Array.isArray(day) || day.length !== 2 || day.some((note) => !note?.reference || !note?.author || !note?.work || !note?.text)))) throw new Error("Expected two fully cited M'Cheyne commentary notes each day");
if (mcheyneCommentary.some((month) => month.some((day) => day[0]?.author === day[1]?.author))) throw new Error("Expected two different M'Cheyne commentary authors each day");
if (churchHistory.length !== 12) throw new Error("Expected 12 months of Church History Library readings");
if (churchHistory.some((month, i) => month.length !== mcheyneDays[i])) throw new Error("Expected 365 days of Church History Library readings");
if (churchHistory.some((month) => month.some((day) => !day?.history?.year || !day.history.text || !day.history.source || !day.history.sourceUrl || !day.quote?.text || !day.quote.attribution || !day.quote.detail || !day.quote.sourceUrl))) throw new Error("Expected a history reading and quote each day");
if (baptistHistory.length !== 12) throw new Error("Expected 12 months of Baptist history readings");
if (baptistHistory.some((month, i) => month.length !== mcheyneDays[i])) throw new Error("Expected 365 days of Baptist history readings");
if (baptistHistory.some((month) => month.some((day) => !day?.history?.year || !day.history.text || !day.history.source || !day.history.sourceUrl))) throw new Error("Expected a Baptist history reading each day");
if (americanHeritage.length !== 12) throw new Error("Expected 12 months of American Christian heritage readings");
if (americanHeritage.some((month, i) => month.length !== mcheyneDays[i])) throw new Error("Expected 365 days of American Christian heritage readings");
if (americanHeritage.some((month) => month.some((day) => !day?.history?.year || !day.history.title || !day.history.theme || !day.history.text || !day.history.source || !day.history.sourceUrl || !["Founding", "Government", "Law", "Education", "Culture", "Religious Movements"].includes(day.history.theme)))) throw new Error("Expected a titled American Christian heritage reading each day");
if (!Array.isArray(americanQuotes) || americanQuotes.length < 100) throw new Error("Expected at least 100 American heritage quotes");
if (americanQuotes.some((q) => !q?.text || !q.attribution || !q.detail || !q.source || !q.sourceUrl)) throw new Error("Expected a full citation for each American heritage quote");
if (!Array.isArray(metals) || metals.length !== 2 || metals[0]?.metal !== "Gold" || metals[1]?.metal !== "Silver") throw new Error("Expected saved APMEX gold and silver prices");
if (metals.some((m) => !m.symbol || !Number.isFinite(m.price) || m.price <= 0 || !Number.isFinite(m.change) || !Number.isFinite(m.changePct) || !m.updated)) throw new Error("Expected complete saved APMEX gold and silver prices");

for (const [kind, items] of [["church", churchFallback], ["america", americaFallback]]) {
  const table = lessonTable(kind);
  for (const item of items) {
    if (!table[item.title]) throw new Error(`Missing ${kind} lesson for: ${item.title}`);
  }
}
