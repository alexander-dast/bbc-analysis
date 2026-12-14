# Switch Off: the BBC, explained (independent, unofficial)

A static website with several pages that share one **BBC funding ON/OFF switch**:

- `index.html` (**What we'd lose**): the landing page. It leads with the message "Fix the BBC. Don't switch off what you'd miss by breakfast.", a two-sentence summary and an "In short" strip (what the BBC does, what's wrong with it, what this site suggests), then: a day with the BBC (10 everyday moments, two columns on wide screens), what goes dark (13 areas of national life, each with a fair criticism; sources fold away under each tile, followed by a numbered "Start with these" list of six headlines), what people miss, what needs fixing (identical in both switch states; the first three problems and fixes show, the rest are one tap away), a short summary of who wants what, where things stand (date-stamped, newest story leading), what happens next (three tabs: other countries, how they pay, options for the UK; `?tab=paying` or a link to `#future` opens a tab), and "Every topic, in more depth": every page as a news-style story card, grouped like the menu, each group with a lead story, photo cards and headline-only cards. Headlines, teasers, layout and photos live in `STORIES`, `FRONT` and `PHOTOS` in `tools/make_nav.py`. Photos are from Geograph (CC BY-SA 2.0, credited under the section) and hotlinked until `python3 tools/fetch_story_photos.py` saves local copies to `assets/stories/`; run `make_nav.py` after. Content lives in `data/touchpoints.js`, `data/domains.js`, `data/reforms.js`, `data/actors.js` and `data/precedents.js`, rendered by `assets/home.js`. The "Start with these" list and the topic cards are written by `tools/make_nav.py`.
- `debate.html` (**Who wants what**): the three different demands behind "end the BBC", eleven groups pushing for change with what each actually asks for and how much influence it has, who would gain from a smaller BBC, the pressure from Washington, who funds the campaigns, and what is still unknown. Switching the BBC off shows whether that goes further than each group asks. Data: `data/actors.js`.
- `news.html` (**On the Record**): landmark BBC journalism from 1984 to 2025, grouped by decade, with the BBC's own failures alongside. Each story has what happened next, a "without the BBC" judgement and source links. Switching the BBC off greys out or hides the stories.
- `money.html` (**The money**): where the £180 licence fee goes, line by line, from the BBC Annual Report 2025/26 (via the NAO), with a TV genre split, money passed outside the BBC (World Service, S4C, local democracy reporters), what each licence fee deal since 2010 added, and the BBC's older per-month splits. It also covers where the BBC's money comes from (licence fee, BBC Studios, the Foreign Office grant), who pays and who doesn't (licences, evasion, collection, prosecutions), and the funding options for the next Charter with a European comparison. A "mixed model" section (`#hybrid`) sets out a household levy for the core, an optional paid extra on iPlayer and free news, with a calculator in `assets/hybrid.js` (our sums, marked as estimates). Two sections cover the BBC as an organisation: whether BBC Studios could pay for the BBC, and who works there (gender pay gap since 2017 against the UK, equal pay history, class, freelancers and the Salford move). Those charts are drawn by `assets/money-org.js`. Every figure is linked to its source on the page. Figures live in `assets/money.js` and `assets/money-more.js`.
- `funding.html` (**Fair Share**, menu: Other ways to pay): could streamers and big tech help pay for the BBC and local news? Streaming levies abroad (France, Denmark, Switzerland, Germany, Canada, Ireland) and the UK's rejected 5% proposal, what Australia, Canada and the UK competition regulator do to make platforms pay for news, a "Build a news levy" calculator that splits a big-tech and streamer levy between BBC News and independent local news (`assets/funding.js`, our sums marked as estimates), how this sits with the mixed model on `money.html#hybrid`, and the catches. Switching the BBC off sends the whole fund to independent news. Styles: `assets/funding.css` on top of `assets/accountability.css`. Research notes: `docs/research/levies-news-fund.md`.
- `accountability.html` (**Held to Account**): is the BBC biased, and who checks? How a complaint travels from the BBC to Ofcom ("BBC First"), complaint volumes, what Ofcom has ruled since 2017, the failures from Bashir to the Panorama Trump edit and what changed after each, the bias studies from both sides with who did each, and what the public thinks. Content is in the page itself; research notes are in the project's `research/notes/impartiality_accountability.md`.
- `trust.html` (**Common Ground**): how the BBC could win back trust and calm division. Who trusts it by vote, age and class, why people say they distrust it (Ofcom), a filterable set of research findings on what reduces division (and what backfires), balance weighed by evidence (seesaw versus wagon wheel, and the climate false-balance story), depth versus clickbait, letters instead of comments, funds for independent journalism in the UK, Ireland, Canada and New Zealand, and five ranked fixes, each with its catch. Content is in the page; `assets/trust.js` runs the filter and state line, `assets/trust.css` styles it on top of `assets/accountability.css`. Research notes: the project's `research/notes/depth_viewpoints_balance.md`.
- `local.html` (**Close to Home**): how UK local news is funded and how fast it has shrunk, the BBC-funded Local Democracy Reporting Service (165 reporters, who employs them, its history), the BBC's own local radio, TV and online news, the argument that the BBC crowds local publishers out, the evidence on why local news matters, and the proposals for the next Charter. Figures live in `assets/local.js`; `assets/charts.js` holds the small bar-chart helpers it shares with `money.html`.
- `tv.html` (**Rewind**): a streaming-style browser of the UK's top 10 most-watched programmes for every year from 1981 to 2025, using Barb data. Switching the BBC off greys out (or hides) every show the BBC was involved in.
- `studios.html` (**Knock-On**): 18 UK production companies and four hubs that grew from BBC commissions, with their big break, later work for other broadcasters and streamers, and who owns them now. Switching the BBC off shrinks the companies built on BBC commissions and strikes out BBC shows. Data: `data/studios.js` (sources on each entry; dependence labels are our judgement).
- `locations.html` (**On Location**): a UK map of BBC production bases (Salford, Cardiff, Glasgow, Belfast, Bristol, Birmingham, Borehamwood) next to the big international studios (Leavesden, Pinewood, Shepperton, Sky Studios Elstree, Shinfield and others), with a London and South East inset, plus nations spend and stage-space charts. Switching the BBC off hollows out the BBC sites. Data: `data/locations.js` (sources on each entry); map outline `data/ukmap.js`, built by `tools/make_ukmap.py` from Natural Earth.
- `music.html` (**Encore**): the BBC's five orchestras and the BBC Singers, its support for the Ulster Orchestra, what it spends next to other UK orchestras' public funding, the Proms, how much more varied BBC radio is than commercial radio, BBC Introducing, local orchestra funding and past BBC music cuts. Switching the BBC off greys out the BBC groups and shows what each would lose. Data: `data/music.js` (sources on each entry; "without" lines are our judgement).
- `engineering.html` (**Signal**): eleven things BBC engineers built or helped build, from the LS3/5A speaker and Ceefax to DAB, Freeview HD, iPlayer, HLG HDR pictures, the micro:bit and C2PA, each saying how much was the BBC's work and who else deserves credit; what BBC R&D works on now; the £98m Digital Media Initiative failure; and what we can't say. Switching the BBC off greys the cards and shows what might have happened instead (our judgement). Data: `data/engineering.js` (sources on each entry).
- `competition.html` (**Fair Play**): how the BBC is kept from squeezing commercial media (independent quota, Terms of Trade, Ofcom's public interest tests), the evidence for crowding in and crowding out in six markets (independent producers, streamers, ITV/Channel 4/5, national news online, commercial radio, local news), a chart of the estimated ad revenue rivals lose, local news page-view shares, and a table of the studies with who paid for each. Switching the BBC off shows what the research suggests would change in each market. Data: `data/competition.js` (sources on every figure; the dial positions, verdicts and "without" lines are our judgement).
- `radio.html` (**On Air**), `online.html` (**Next Up**) and `sport.html` (**Free to Air**): BBC radio and BBC Sounds against commercial radio (RAJAR), the BBC's share of viewing by age against YouTube and Netflix and what that means for the licence fee (Ofcom), and the sports rights the BBC holds and has lost, the listed events law and what sport costs. Each benefit has a fair criticism beside it. Content is plain HTML; `assets/audiences.js` sizes the bars and `assets/audiences.css` styles all three. Research notes: `docs/research/radio-sounds.md`, `iplayer-young.md`, `sport.md`.

- `learning.html` (**Homework**): children and learning. Bitesize, CBeebies, CBBC and Newsround, who else still commissions UK children's TV, what happened when the Young Audiences Content Fund ended, lockdown lessons, a century of BBC learning (schools radio, the Open University, the BBC Micro, micro:bit) and fair criticism. Data: `data/learning.js`.
- `safety.html` (**Lifeline**): emergencies and elections. COVID news use, the reported "Black Sky" blackout plan, storms on local radio and the BBC's own local radio cuts, election night audiences, news reach, BBC Verify, falling trust, and fair criticism. Data: `data/safety.js`.
- `world.html` (**Abroad**): the World Service. Weekly audience 2021/22 to 2025/26, the budget split between the licence fee and the Foreign Office, closures and job cuts, Russian and Chinese state media spending, and fair criticism. Switching off removes the licence fee share. Data: `data/world.js`.

These three pages share one renderer, `assets/topic.js`, and one stylesheet, `assets/topic.css`. Each data file lists its sources once and gives every figure a badge.

- `nations.html` (**Every Corner**): what the licence fee pays for in Welsh, Gaelic, Irish and Ulster-Scots (S4C, BBC ALBA, Radio Cymru, Radio nan Gàidheal, BBC NI's Irish output), the Welsh-Gaelic funding gap, what Scotland, Wales and Northern Ireland each get, and what each wants from the next Charter. A fair criticism sits beside each service.
- `appeals.html` (**Appeal Night**): Children in Need's night totals since 2018, where the money goes and what it costs to run, its history since 1927, the BBC's part in Comic Relief and disaster appeals, and the criticisms.
- `history.html` (**By Royal Charter**): how the BBC began, every Charter and what it changed, the inquiries that shaped it, the licence fee over time, clashes with government, and where the current Charter review stands.
- Charts for these three pages are in `assets/depth.js`, styles in `assets/depth.css`, and research notes in `docs/research/notes/`.

It is plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Run it locally
Open `index.html` directly in a browser. Or serve the folder:

    cd site
    python3 -m http.server 8000
    # then visit http://localhost:8000

## Put it online
Any static host works. Upload the whole folder.
- **GitHub Pages**: push the folder to a repository, then go to Settings → Pages → deploy from branch.
- **Netlify or Cloudflare Pages**: drag and drop the folder, or connect the repository. There is no build command, and the publish directory is the folder root.

## Confidence badges
Every figure on the landing page and `debate.html` carries a badge saying where it comes from: **Independent** (regulators, official statistics, independent research), **BBC's own figure**, **Campaign group**, **Industry-funded**, or **Our judgement**. `assets/badges.js` renders them. Claims the research flagged for checking, and the verdict on each, are in `docs/research/claims-check.md`.

## Tests
Run `node --test` from the repo root. The tests use Node's built-in test runner and Playwright's Chromium (no `package.json` needed if Playwright is installed globally). They check every page for sideways scrolling at 320px and 390px, the landing page sections in both switch states, the menu on every page, and banned or unverified claims in the copy.

## About page and glossary
`about.html` says who made the site and why, what the switch does, what each source label means, how figures are checked, the photo rules, and the glossary. Every footer links to it (written by `tools/make_nav.py`).

`data/glossary.js` holds about 20 terms (Charter, Ofcom, Terms of Trade, real terms and so on), each with the exact phrases to look for. After a page loads, `assets/common.js` gives the first use of each term on that page a dotted underline; tapping it shows the explanation with a link to the full list. Headings, links, buttons, source lines and figures are skipped.

## Sharing a page's main point
Every page heading has a Share button. Its image card uses the heading and the switch line for the current state (or the page intro), so people can share the page's main point in one tap (`assets/common.js`).

## Keeping figures consistent
`tests/figures.test.js` reads every page and checks that figures used in more than one place (local democracy reporters, 49p a day, the World Service budget and Foreign Office grant, the £180 fee) say the same thing everywhere. When a figure starts appearing on a second page, add a rule there.

## Checks to run before publishing
These aren't part of `node --test` because they need extra software or the network:
- `node tools/check_a11y.js`: runs axe-core over every page, switch on and off, at desktop and phone widths. Install axe-core first (`npm install --no-save axe-core`). On 8 December 2026 it found no serious or critical issues.
- `python3 tools/check_links.py`: checks every source link and lists broken ones. Run it on a normal internet connection; locked-down networks make most links show as "couldn't check".
- `node tools/check_readability.js`: lists sentences over 30 words and paragraphs over 80 words, to review by hand.

## Menu
The menu has five items: **What we'd lose** (the landing page) and four groups, ordered to put what people would miss first, each link with a one-line description:
- **What you get**: TV top 10s, Children and learning, Emergencies and elections, Radio, Sport, Music, Nations and languages, Children in Need
- **News and trust**: Journalism, Bias and complaints, Local news, World Service
- **Jobs and industry**: Studios, Locations, Engineering, Competition
- **Money and the future**: The money, Who wants what, Young audiences, A short history

On phones the groups shorten to You get, News, Industry and Future. The landing page has a "Start with" row of the six strongest pages (`STARTERS` in `tools/make_nav.py`) and, at the end, every page in the same four groups. Every topic page ends with "Where next" (the `NEXT` table) and a "Share this page" button.

The menu is written into every page by `python3 tools/make_nav.py`, which is the one place to add or rename a page.

### Finding your way around
- **Where next**: every topic page ends with two or three related pages and a link back to the landing page. The pairings are the `NEXT` table in `tools/make_nav.py`, which writes the block between the `<!-- where-next -->` markers.
- **On this page**: pages with a `nav.jump` list get a copy of it that hangs under the menu once the original scrolls away, with the section you are reading underlined. `assets/common.js` builds it; no per-page code needed. Journalism lists decades, TV top 10s lists decades too (those links clear any decade filter).
- **Page headings**: every page has one `h1` that says what the page is about. On Journalism and TV top 10s the featured story or show is an `h2` below it.
- **Back to top** appears after two screens, and a reading time sits under each page heading (TV top 10s opts out with `data-readtime="off"` on `<body>`). The same script writes each page's social preview tags (`og:` and `twitter:`), taken from its `<title>` and description.

## Sharing
Every section heading gets a **Share** button (an icon on phones), added by `assets/common.js`. On phones it opens the system share sheet; elsewhere it copies a link. The link keeps the BBC switch state and opens at that section (`money.html?bbc=off#receipt`). Single items have their own share buttons and links too: the "What goes dark" tiles (`index.html#dark-weather`), each studio (`studios.html#st-…`), each competition market (`competition.html#mk-…`), each year of the TV top 10s (`tv.html#y1990`), each show in the TV top 10s (`tv.html#show-1996-only-fools-and-horses`, which opens that show's panel, with its own Copy link and Image card buttons), the TV page's 45-year summary, and each decade of journalism.

Filters and selections stay in the URL, so a shared link opens the same view:
- `locations.html?nation=scotland&site=pq` picks a nation (whole UK, England, Scotland, Wales or Northern Ireland) and a site. Picking a nation dims the other sites and shows a card with that nation's sites, its share of UK stage space and, for Scotland, Wales and Northern Ireland, its share of BBC and all public service broadcasters' network spend.
- `studios.html?dep=core&owner=…`, `competition.html?studies=out`, `locations.html?show=bbc`
- `index.html?hours=20` sets the "What does it cost you per hour?" slider.

### Image cards for Instagram and other apps
The Share button opens a small menu: **Copy link** (or **Share link** on phones) and **Image card**. The image card is drawn in the browser by `assets/cards.js` (loaded only when someone asks for one) in three sizes: square post 1080 × 1080, portrait post 1080 × 1350 and story 1080 × 1920. It follows the BBC switch: red when funding is on, black when it is off. Every card carries the "Not an official BBC website" label, its source and the site's address once the site is hosted. The dialog can download the PNG, share it straight to apps on phones that support sharing files, and copy a caption with the link, because Instagram doesn't make links in posts clickable.

What goes on a card is read from the page (section heading and intro, or an item's heading, figure and first paragraph). Pages can register better content in `window.CardSpecs[id]`: the landing page does for the "What goes dark" tiles (figure, what is lost, who loses first, fair criticism, sources), `studios.js` for each studio and `competition.js` for each market.

### Card design
Cards come in four colours (match the switch, red, black, white) and draw the number as a picture where the data allows: a ring for a share ("77%"), blocks for "4x", bars to compare, the £180 split as a stacked bar, a UK map with the sites (and one nation picked out) on the Locations page, and a fact table for each studio. Stories keep text clear of the top and bottom 150–190px where Instagram puts its own controls.

### Other controls
- Cards draw `spec.image` ({ src, credit }, an openly licensed CORS-enabled photo or a local file) as a banner with its credit.
- `money.html?per=day`: the receipt can show each line per year, month, week or day.
- `index.html?dark=none`: the "What goes dark" tiles can be filtered by whether anything would replace them.
- Every page has a reading-progress line under the menu, and big figures count up when they scroll into view (not with reduced motion).

Social previews are per page: link previews can't show a single section, because crawlers ignore the part after `#`.

## How the switch works
`assets/common.js` stores the state in `localStorage`, so it carries between pages, and in the URL (`?bbc=off`), so a link opens in the same state.

## Data
| File | What it is |
|---|---|
| `data/barb_raw.txt` | Top 10 by year in the format `rank\|title\|channel\|TV-set audience/four-screen audience` (millions), compiled from Barb |
| `data/top10.js`, `data/top10.csv` | Generated from the file above with `python3 tools/make_data.py` |
| `data/screens_data.py` → `data/screens.js` | All-screens top 10s for 2022–2025 from Ofcom Media Nations (best episode per title, counted over 28 days or the whole year, including catch-up, iPlayer and, from 2024, Netflix and Disney+), plus BBC iPlayer stream totals for 2018–2022 |
| `data/notable_bbc.py` → `data/notable.js` | Hand-picked landmark shows for each year: BBC ones (`NOTABLE`) and ones from ITV, Channel 4, Sky and streamers (`OTHERS`). A selection, not a ranking |
| `data/art.js`, `assets/art/` | Photos from Wikimedia Commons and their credits, made by `python3 tools/build_art.py` from the hand-checked list in `tools/art_picks.json` |

### Rankings
Barb's yearly lists rank **single broadcasts**, so series watched mostly on catch-up or streaming (Peaky Blinders, Bridgerton, Normal People) never appear. The TV page defaults to **all screens** where Ofcom publishes it (2022 onwards) and falls back to single broadcasts before that, saying which on each row. No source publishes whole-series totals across every service for every year.

### Images
`tools/art_picks.json` is a hand-checked list of about 195 Commons photos, one per show: cast, presenters, judges, performers or filming locations, each under CC0, CC BY, CC BY-SA, public domain or the Open Government Licence. Logos, title cards, posters and broadcaster publicity photos are left out. `python3 tools/build_art.py` turns it into `data/art.js`; photos load from Wikimedia only when their tile scrolls into view. Run `python3 tools/build_art.py --download` to save copies to `assets/art/` and serve them from the site instead. Every photo is credited on its tile, in the programme panel (which says who or what is pictured) and in the "Image credits" list at the foot of the page, as the licences require. To change a photo, edit its row in `art_picks.json` and rerun the script. `tools/fetch_art.py` is the older automatic search that found the first 17.

The involvement labels are this project's own research:
- `bbc`: made or commissioned for the BBC
- `acquired`: bought in and shown on BBC One (films, *Neighbours*)
- `shared`: simulcast with ITV or other channels
- `origin`: started at the BBC and moved channel (*Bake Off* on Channel 4)
- `none`: no BBC involvement

Producer notes and genres are in `tools/make_data.py`. To correct a show's label, edit that file or `barb_raw.txt` and rerun the script.

Landing-page figures live in the `data/` files named above, each with its sources and a confidence badge. The "without the BBC" lines and replacement ratings are this site's own judgement, not a forecast. The licence fee and presenter pay charts now live on `money.html` (`assets/fee-pay.js`) and the viewing-share chart on `competition.html` (`assets/viewing.js`).

## Not affiliated

### Journalism stories
`data/stories.js` holds the stories for `news.html`. Each has a `role`: `led` (the BBC broke or drove it), `shared` (one of several outlets or partners) or `failure` (the BBC got it wrong). The `without` line is this project's own judgement. Add a story by appending an object with the same fields, including at least one source link.
This is an independent explainer. It uses a red, black and white palette so it reads as being about the BBC, but it carries a "Not an official BBC website" banner on every page, and does not use BBC logos or fonts. Tiles are generated patterns or freely licensed photos, never official programme artwork.
