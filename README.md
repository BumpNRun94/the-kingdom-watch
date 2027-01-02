# The Kingdom Watch

A daily email paper built from a Reformed Baptist viewpoint. Each issue has:

1. Two church history facts for today's date, each with a short lesson
2. One reflection on Christ
3. Thirty-three quotes: eight King James Version verses, three readings from Charles Spurgeon (*Morning and Evening* and *Faith's Checkbook*), eight from R. J. Rushdoony's *A Word in Season*, seven from Puritan writers, and seven from Baptist writers
4. One Christian anthropology note
5. Two American history facts, each with a short lesson
6. One pastoral and ministry article: today's newest post from *The Biblical Man* on Substack
7. Site highlights: the newest posts from Liberty Action Network, News With Views, Psephizo, Coach Dave Live, Nicki Truesdell, The Homeschool Historian, Florilegium, The Reese Report, Raymond Ibrahim, Bill Evans, Lennox Kalifungwa, Saving God's Children, and Wisconsin Christian News, plus seven saved website articles rotating daily from a 13-article pool
8. A rotating daily selection from saved quotes, articles, and history from Kingdom Crusader's Facebook feed and named friends and pages, including Dr. Douglas J. Pietersma, T.J. Moe, H.B. Charles Jr., John Moody, Tait Zimmerman, and Virginia is for Huguenots (8 quotes, 4 articles, and 5 history items shown each day from larger saved pools)
9. Twelve memes and puns: five from The Patriot Post (`patriotpost.us/memes`), two from The Bible is Funny, one each from The Best Christian Memes, Hebrew Hahas, and The Babylon Bee on Facebook, and one meme plus one pun from Christian Memes and Puns on X
10. Eight saved quotes and eight saved history posts from X accounts Kingdom Crusader named (rotating daily selection from 44 quotes and 41 history posts)
11. Today's readings from Robert Murray M’Cheyne’s daily Bible reading plan: two Family readings and two Private readings, with two short commentary notes from two different public-domain commentators each day on the first Family and first Private readings
12. One church history reading and one quotation from the Church History Library, arranged through the year (public-domain works from Kingdom Crusader's Google Drive folder)
13. One Baptist history reading and one Baptist quote for "This Day in Baptist History" (day-by-day index from the International Baptist Calendar, checked against public-domain Baptist histories from Kingdom Crusader's BAPTIST HISTORY Google Drive folder)
14. One reading and three quotes for "This Day in America's Christian Heritage" (primary documents and events from the Avalon Project, the Library of Congress, the National Archives, Founders Online, the Spiritual Foundations of America project, and Kingdom Crusader's US HISTORY Google Drive folder)
15. Today's gold and silver spot prices per troy ounce from APMEX, with the daily change and update time

Each issue carries a rotating alliterative daily title, alliterative section headings, and a short thematic phrase for every section to make the paper memorable and engaging.

The paper is prepared for **Kingdom Crusader**. It sends one email each day at **6:00 AM Eastern** to the address in `PAPER_TO`. Each day's banner shows a different crusader flag.

## What is in this folder

- `content/` — the 31-day library of reflections, anthropology notes, and KJV verses; the Rushdoony, Puritan, and Baptist quote pools; saved Facebook posts; saved X posts; saved website articles (`website-articles.mjs`); the M’Cheyne daily Bible reading plan and its short commentary notes; the Church History Library readings and quotes; the Baptist history readings for "This Day in Baptist History"; the American Christian heritage readings and quote pool for "This Day in America's Christian Heritage"; saved APMEX gold and silver prices; saved Patriot Post memes; saved community memes and puns (`community-memes.mjs` with images in `meme-images/`); archive history facts; and the history lesson tables.
- `lib/sources.mjs` — fetches live sources, loads the quote pools and saved Facebook and X posts, and builds the issue.
- `lib/render.mjs` — makes the mobile-friendly HTML email and plain-text version, with the daily crusader flag in the banner, rotating alliterative daily titles, alliterative section headings and thematic phrases, the "Pages in Preview" jump menu, grouped quotes, lessons, source status, "Read in browser" link, and a "Keep & Share" panel with download, print, email, and copy-link options in both the email and web editions. In the web edition, every numbered section is collapsible: all 15 sections start closed with an Expand button, the button changes to Collapse when open, and links in the "Pages in Preview" menu open and scroll to the chosen section. The email and downloadable copies remain fully expanded so they work without scripts.
- `lib/flags.mjs` — makes 365 distinct heraldic crusader flag images in a crimson, charcoal, and ivory palette (no royal blue or gold) and writes them to `public/flags/` for the paper and its archive.
- `lib/smtp.mjs` — sends the email through Gmail.
- `paper.mjs` — the main program, including the duplicate-send guard and the self-contained offline HTML and text copies in `public/download/`.
- `public/today.html` and `public/today.txt` — today's issue, also published at `https://bumpnrun94.github.io/the-kingdom-watch/`.
- `send-daily.ps1` — the Windows scheduled script.
- `setup-windows-task.ps1` — creates the 6:00 AM Windows task.
- `.github/workflows/morning-paper.yml` — cloud schedule and GitHub Pages deployment.
- `.state/last-sent.json` — records the last successful send so the same issue is not emailed twice.

## Sources used each day

- **Church history:** Christian History Institute, *Today in Christian History* (`christianhistoryinstitute.org/today/M/D`), with a short lesson added to each fact.
- **Quotes:** King James Version (public domain); C. H. Spurgeon, *Morning and Evening* and *Faith's Checkbook* (public domain, `ccel.org`); R. J. Rushdoony, *A Word in Season*, as cited by the Chalcedon Foundation; Puritan quotations cited from Reformation Heritage Books, Wikiquote, the Commonplace Archive (`commonplace.study`, saved from Kingdom Crusader's Google Drive quote folder), and public-domain books in Kingdom Crusader's shared Google Drive archives (Christian Open Library and Monergism Christian Classics), including Joseph Alleine, Richard Alleine, Isaac Ambrose, William Bates, William Perkins, John Preston, Thomas Hooker, Samuel Willard, Henry Smith, Richard Greenham, Henry Scudder, John Howe, Thomas Case, Robert Bolton, William Fenner, John Downame, Arthur Dent, and the earlier Puritan authors; Baptist quotations from John Bunyan, Benjamin Keach, John Gill, Andrew Fuller, Adoniram Judson, J. P. Boyce, John L. Dagg, Isaac Backus, John Clarke, Thomas Helwys, J. M. Pendleton, Abraham Booth, John A. Broadus, Octavius Winslow, A. H. Strong, Nehemiah Coxe, William Kiffin, A. W. Pink, William Carey, E. Y. Mullins, and Hanserd Knollys, cited to public-domain texts, CCEL, Project Gutenberg, the Andrew Fuller Center, the Commonplace Archive, and public-domain books in the two shared Google Drive archives. Full citations appear with every quote.
  - Each day has 8 KJV verses, 3 Spurgeon readings, 8 Rushdoony quotes, 7 Puritan quotes, and 7 Baptist quotes. Puritan and Baptist selections are capped at two quotes per author each day.
  - If a *Morning and Evening* reading is unavailable, another KJV verse takes its place so the total stays at 33. If *Faith's Checkbook* is unavailable, a checked saved reading is used.
- **Sites and commentary:** the newest post from Liberty Action Network (`thelibertyactionnetwork.com/feed/`), News With Views (`newswithviews.com/feed/`), Psephizo (`psephizo.com/feed/`), Coach Dave Live (`coachdavelive.com/category/articles/feed/`), Nicki Truesdell (`nickitruesdell.com`, WordPress posts), The Homeschool Historian (`thehomeschoolhistorian.com/feed/`), Florilegium by George Grant (`georgegrant.substack.com/feed`), The Reese Report by Greg Reese (`gregreese.substack.com/feed`), Raymond Ibrahim (`raymondibrahim.substack.com/feed`), Bill Evans (`truckdrivertheologian.substack.com/feed`), Lennox Kalifungwa (`lennoxkalifungwa.substack.com/feed`), Saving God's Children (`savinggodschildren.com/category/news-articles/`, article listing because its RSS feed is disabled), and Wisconsin Christian News (`wisconsinchristiannews.com/rss.php`), with a short excerpt and a link. The paper also adds seven saved articles each day in a rotating selection from `content/website-articles.mjs` (13 articles from 10 sites, gathered from their public RSS feeds on January 2, 2027). Opinions are those of the authors.
- **Facebook:** saved quote, article, and history posts from Kingdom Crusader's Facebook feed and from the friends and pages Kingdom Crusader named (including quotes and linked articles from Jason Garwood, Dr. Douglas J. Pietersma, T.J. Moe, H.B. Charles Jr., John Moody, Tait Zimmerman, and Virginia is for Huguenots), captured on January 1–2, 2027, and expanded on January 2, 2027. Facebook does not give the cloud runner access to Kingdom Crusader's logged-in browser session, so the paper uses these saved posts. Each day it shows 8 of 36 saved quotes, 4 of 8 saved articles, and 5 of 9 saved history posts in a daily rotation. The 8 daily quotes come from 8 different authors so the section stays shorter and varied. To refresh them, sign in to Facebook in the browser panel and ask Freebuff to collect new quote, article, and history posts.
- **Memes:** twelve items each day: five from *The Patriot Post* (`patriotpost.us/memes`), two from *The Bible is Funny* on Facebook, one each from *The Best Christian Memes*, *Hebrew Hahas*, and *The Babylon Bee* on Facebook, and one meme plus one pun from *Christian Memes and Puns* on X. The Bible is Funny memes were gathered from its Facebook photo album on January 2, 2027. The saved community memes from The Best Christian Memes, Hebrew Hahas, The Babylon Bee, and Christian Memes and Puns were gathered on January 2, 2027. Facebook and X do not give the cloud runner access to the logged-in session, so the paper rotates these saved memes daily. To refresh them, sign in to Facebook in the browser panel and ask Freebuff to collect new memes. The paper links to The Patriot Post images on its server and to each meme page. Saved Facebook and X images are stored in `content/meme-images/` and copied to `public/memes/` at build time, so they do not depend on expiring CDN links. It does not make its own memes. If the live Patriot Post page is unavailable, it uses a rotating selection from the saved set in `content/memes.mjs`. Saved community items rotate from `content/community-memes.mjs`. Scripture memes that are not King James Version are skipped.
- **X:** saved quote and history posts from Echoes of War, Barnaby Breaks History, Raymond Ibrahim, Ayaan Hirsi Ali, History Arc, Stephen R. C. Hicks, History Calendar, Kurt Mahlburg, Humble Flow, Josh Barzon, Dr. Maalouf, Farai Mazhindu, Krzysztof Szczawinski, Old Stock Appalachian, Julie Behling, and Will Durant (quotes), gathered on January 1, 2027, and expanded on January 2, 2027. The cloud runner cannot sign in to X, so the paper keeps this saved pool in `content/x-posts.mjs` (44 quotes and 41 history items) and shows a rotating daily selection of eight quotes and eight history items. Opinions and historical claims are those of the authors. To refresh the pool, sign in to X in the browser panel and ask Freebuff to collect new quote and history posts.
- **Bible reading plan:** Robert Murray M’Cheyne's daily Bible reading plan (`content/mcheyne.mjs`), from *A Plan for Bible Reading, developed by Robert Murray M’Cheyne*. Each issue shows the two Family readings and two Private readings for that calendar day, plus two short commentary notes (`content/mcheyne-commentary.mjs`) from two different public-domain commentators each day, lightly abridged, on the first Family reading and the first Private reading. The notes rotate through John Gill's *An Exposition of the Old and New Testaments*; Matthew Henry's *An Exposition of the Old and New Testament*; Jamieson, Fausset, and Brown's *A Commentary, Critical, Experimental, and Practical on the Old and New Testaments*; John Trapp's *A Commentary or Exposition upon All the Books of the Old and New Testament*; and John Calvin's *Commentaries*. Each note names its author, work, and reference. The plan has no reading for February 29.
- **Church History Library:** one church history reading and one quotation each day (`content/church-history.mjs`) from a public-domain collection in Kingdom Crusader's Google Drive folder, including Andrew Miller, *Short Papers on Church History*; E. H. Broadbent, *The Pilgrim Church*; J. C. Robertson, *Sketches of Church History*; Philip Schaff, *History of the Christian Church*; Eusebius; J. H. Merle d'Aubigné; Thomas M'Crie; George Smith; Edward Judson; Andrew A. Bonar; J. C. Ryle; James Hamilton; and Jonathan Edwards. Readings run in historical order through the year. Each reading and quote names its source and links to the book in the library. There is no reading for February 29.
- **This Day in Baptist History:** one Baptist history reading each day (`content/baptist-history.mjs`), following the day-by-day index of the public-domain *International Baptist Calendar* (*Baptist Quarterly* 3.8, October 1927: 378-389). Each reading is drawn from the calendar or from public-domain Baptist histories in Kingdom Crusader's BAPTIST HISTORY Google Drive folder, including Thomas Armitage, John T. Christian, David Benedict, J. M. Cramp, Joseph Ivimey, Isaac Backus, J. M. Cook, and others. Some corrected dates and replacement readings come from other historical sources linked with the reading. Each reading names its source and links to the source used. A Baptist quote from the paper's verified Baptist quotation pool is shown with each reading. There is no reading for February 29.
- **This Day in America's Christian Heritage:** one reading and three quotes each day (`content/american-heritage.mjs`, `content/american-quotes.mjs`). Readings highlight primary documents, events, and people that show Christianity's influence on American founding, government, law, education, culture, and religious movements. Sources include the Avalon Project at Yale Law School, the Library of Congress, the National Archives, Founders Online, official state and university archives, the Spiritual Foundations of America project (`bumpnrun94.github.io/Spiritual-Foundations-of-America/`), and the US HISTORY library in Kingdom Crusader's shared Google Drive folder (`1pDIDNwkVdNcIxrt-sTrvT9XuxS4ENaTS`). The three daily quotes rotate through a pool drawn from the Spiritual Foundations quote catalog, with founding fathers, presidents, ministers, theologians, and other influential Americans, plus verified primary-source quotations from colonial and American ministers and theologians. Each reading and quote names its source and links to it. There is no reading for February 29.
- **Gold and silver prices:** daily spot prices for gold and silver per troy ounce from APMEX's gold and silver price charts (`https://www.apmex.com/gold-and-silver-price-charts`), with the daily change and update time. The paper gets live prices from APMEX's spot price feed; if the feed is unavailable, it shows the saved prices in `content/metals.mjs` and adds a Source Notice. Prices are shown for reference, not as investment advice.
- **Anthropology:** original notes written for this paper from a Christian view.
- **American history:** William J. Federer, *American Minute* (`amerisearch.net`), used with acknowledgement, with a short lesson added to each fact.
- **Pastoral and ministry article:** *The Biblical Man* by Adam Johnson (`biblicalman.substack.com`), newest feed post. The email shows a short excerpt and links to the full article.

If a live source is down, the paper uses a checked archive fact so the email still arrives. A visible **Source Notice** near the top of the email lists any failed live sources and explains that archive material filled the gaps.

## Step 1: Create your Gmail app password

Do not send the password in chat.

1. Go to `https://myaccount.google.com/security` and turn on **2-Step Verification**.
2. Go to `https://myaccount.google.com/apppasswords`.
3. Name the app password **The Kingdom Watch** and create it.
4. Copy the 16-character password.
5. Open the folder `.env` in this project and replace `your_16_character_app_password` with that password. Save the file.
6. Put your Gmail address in `GMAIL_ADDRESS` and the delivery address in `PAPER_TO`.

The `.env` file is listed in `.gitignore`, so it is not uploaded to GitHub. Use the same password for the GitHub Actions secret in Step 3.

## Step 2: Test the email on this computer

In this folder, run:

```powershell
node paper.mjs --send
```

Or run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\send-daily.ps1
```

The log is saved to `.state/last-run.log`. To resend the same date on purpose, add `--force`:

```powershell
node paper.mjs --send --force
```

## Step 3: Daily schedule

Use **one** schedule, not both, or you may get two emails.

### Option A: Cloud delivery with GitHub Actions (recommended)

The project is in the public GitHub repository `https://github.com/BumpNRun94/the-kingdom-watch`. It is public so the free GitHub Pages plan can host the "Read in browser" pages. No passwords or tokens are stored in the repository; `.env` is not committed.

1. Open the repository on GitHub: **Settings → Secrets and variables → Actions**.
2. Under **Repository secrets**, add:
   - `GMAIL_ADDRESS` = your Gmail address
   - `GMAIL_APP_PASSWORD` = your 16-character Gmail app password
   - `PAPER_TO` = the delivery address (optional; defaults to the sender)
3. The workflow `.github/workflows/morning-paper.yml` runs from the cloud. It has two UTC schedule entries to cover 6:17 AM Eastern in daylight and standard time. It allows a short catch-up window through 8:59 AM Eastern and skips any second send for the same date.
4. Until `GMAIL_APP_PASSWORD` is added, the workflow still builds and publishes the issue to GitHub Pages but does not send email.
5. After adding the secrets, test with **Actions → The Kingdom Watch → Run workflow**. A manual run sends immediately and also updates the public page.
6. When cloud delivery works, remove the local Windows task so only one schedule is active:

```powershell
Unregister-ScheduledTask -TaskName "The Kingdom Watch" -Confirm:$false
```

The browser version of each issue is at:

- Today: `https://bumpnrun94.github.io/the-kingdom-watch/today.html`
- Archive: `https://bumpnrun94.github.io/the-kingdom-watch/archive/YYYY-MM-DD.html`

### Option B: This Windows computer

The task **The Kingdom Watch** is set to run every day at **6:00 AM local time** (Eastern on this computer). It runs only while you are signed in, and if the computer is asleep at 6:00 AM, it runs when the computer wakes. Its log is `.state/last-run.log`.

Check it:

```powershell
Get-ScheduledTask -TaskName "The Kingdom Watch" | Get-ScheduledTaskInfo
```

To recreate it:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\setup-windows-task.ps1
```

## Duplicate-send guard

After each successful send, the program writes `.state/last-sent.json` with the issue date and recipient. Any later run for the same date skips sending and logs `Already sent ...`. Use `--force` (or run the GitHub workflow manually) when you really want to resend. The GitHub workflow caches `.state` between runs so the guard also works in the cloud.

## Phone reminder

Turn on notifications for the Gmail app. The paper arrives as an email from your own Gmail account with the subject `The Kingdom Watch - [daily title] - [date]`.
