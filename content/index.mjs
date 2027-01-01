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
import memes from "./memes.mjs";
import churchFallback from "./church-a.mjs";
import americaFallback from "./america-a.mjs";
import { lessonTable } from "./lessons.mjs";

export const reflections = [...reflectionsA, ...reflectionsB];
export const anthropology = [...anthropologyA, ...anthropologyB];
export const verses = kjvVerses;
export { rushdoony, puritans, baptists, facebookPosts, xPosts, memes, churchFallback, americaFallback };

if (reflections.length !== 31) throw new Error("Expected 31 reflections");
if (anthropology.length !== 31) throw new Error("Expected 31 anthropology notes");
if (verses.length !== 31) throw new Error("Expected 31 verses");
if (rushdoony.length !== 37) throw new Error("Expected 37 Rushdoony quotes");
if (puritans.length < 24) throw new Error("Expected at least 24 Puritan quotes");
if (baptists.length < 24) throw new Error("Expected at least 24 Baptist quotes");
if (!facebookPosts.quotes?.length || !facebookPosts.articles?.length || !facebookPosts.history?.length) throw new Error("Expected saved Facebook quotes, articles, and history");
if (!xPosts.quotes?.length || !xPosts.history?.length) throw new Error("Expected saved X quotes and history");
if (memes.political?.length !== 5 || memes.religious?.length !== 5) throw new Error("Expected five political memes and five religious memes");

for (const [kind, items] of [["church", churchFallback], ["america", americaFallback]]) {
  const table = lessonTable(kind);
  for (const item of items) {
    if (!table[item.title]) throw new Error(`Missing ${kind} lesson for: ${item.title}`);
  }
}
