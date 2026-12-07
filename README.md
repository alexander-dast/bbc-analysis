# Switch Off: the BBC, explained (independent, unofficial)

A static website with several pages that share one **BBC funding ON/OFF switch**:

- `index.html` (**Landscape**): what BBC funding pays for across UK media, and what is lost or changes when it is switched off. It also shows a viewing-share chart and an "it isn't working perfectly either" section.
- `news.html` (**On the Record**): landmark BBC journalism from 1984 to 2025, grouped by decade, with the BBC's own failures alongside. Each story has what happened next, a "without the BBC" judgement and source links. Switching the BBC off greys out or hides the stories.
- `money.html` (**The money**): where the £180 licence fee goes, line by line, from the BBC Annual Report 2025/26 (via the NAO), with a TV genre split, money passed outside the BBC (World Service, S4C, local democracy reporters), what each licence fee deal since 2010 added, and the BBC's older per-month splits. It also covers where the BBC's money comes from (licence fee, BBC Studios, the Foreign Office grant), who pays and who doesn't (licences, evasion, collection, prosecutions), and the funding options for the next Charter with a European comparison. Every figure is linked to its source on the page. Figures live in `assets/money.js` and `assets/money-more.js`.
- `local.html` (**Close to Home**): how UK local news is funded and how fast it has shrunk, the BBC-funded Local Democracy Reporting Service (165 reporters, who employs them, its history), the BBC's own local radio, TV and online news, the argument that the BBC crowds local publishers out, the evidence on why local news matters, and the proposals for the next Charter. Figures live in `assets/local.js`; `assets/charts.js` holds the small bar-chart helpers it shares with `money.html`.
- `tv.html` (**Rewind**): a streaming-style browser of the UK's top 10 most-watched programmes for every year from 1981 to 2025, using Barb data. Switching the BBC off greys out (or hides) every show the BBC was involved in.
- `studios.html` (**Knock-On**): 18 UK production companies and four hubs that grew from BBC commissions, with their big break, later work for other broadcasters and streamers, and who owns them now. Switching the BBC off shrinks the companies built on BBC commissions and strikes out BBC shows. Data: `data/studios.js` (sources on each entry; dependence labels are our judgement).
- `locations.html` (**On Location**): a UK map of BBC production bases (Salford, Cardiff, Glasgow, Belfast, Bristol, Birmingham, Borehamwood) next to the big international studios (Leavesden, Pinewood, Shepperton, Sky Studios Elstree, Shinfield and others), with a London and South East inset, plus nations spend and stage-space charts. Switching the BBC off hollows out the BBC sites. Data: `data/locations.js` (sources on each entry); map outline `data/ukmap.js`, built by `tools/make_ukmap.py` from Natural Earth.
- `music.html` (**Encore**): the BBC's five orchestras and the BBC Singers, its support for the Ulster Orchestra, what it spends next to other UK orchestras' public funding, the Proms, how much more varied BBC radio is than commercial radio, BBC Introducing, local orchestra funding and past BBC music cuts. Switching the BBC off greys out the BBC groups and shows what each would lose. Data: `data/music.js` (sources on each entry; "without" lines are our judgement).
- `competition.html` (**Fair Play**): how the BBC is kept from squeezing commercial media (independent quota, Terms of Trade, Ofcom's public interest tests), the evidence for crowding in and crowding out in six markets (independent producers, streamers, ITV/Channel 4/5, national news online, commercial radio, local news), a chart of the estimated ad revenue rivals lose, local news page-view shares, and a table of the studies with who paid for each. Switching the BBC off shows what the research suggests would change in each market. Data: `data/competition.js` (sources on every figure; the dial positions, verdicts and "without" lines are our judgement).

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

## How the switch works
`assets/common.js` stores the state in `localStorage`, so it carries between pages, and in the URL (`?bbc=off`), so a link opens in the same state.

## Data
| File | What it is |
|---|---|
| `data/barb_raw.txt` | Top 10 by year in the format `rank\|title\|channel\|TV-set audience/four-screen audience` (millions), compiled from Barb |
| `data/top10.js`, `data/top10.csv` | Generated from the file above with `python3 tools/make_data.py` |
| `data/screens_data.py` → `data/screens.js` | All-screens top 10s for 2022–2025 from Ofcom Media Nations (best episode per title, counted over 28 days or the whole year, including catch-up, iPlayer and, from 2024, Netflix and Disney+), plus BBC iPlayer stream totals for 2018–2022 |
| `data/notable_bbc.py` → `data/notable.js` | Hand-picked landmark shows for each year: BBC ones (`NOTABLE`) and ones from ITV, Channel 4, Sky and streamers (`OTHERS`). A selection, not a ranking |
| `data/art.js`, `assets/art/` | Photos from Wikimedia Commons and their credits, made by `python3 tools/fetch_art.py` |

### Rankings
Barb's yearly lists rank **single broadcasts**, so series watched mostly on catch-up or streaming (Peaky Blinders, Bridgerton, Normal People) never appear. The TV page defaults to **all screens** where Ofcom publishes it (2022 onwards) and falls back to single broadcasts before that, saying which on each row. No source publishes whole-series totals across every service for every year.

### Images
`tools/fetch_art.py` looks each title up on Wikidata and English Wikipedia, keeps only Commons files under CC0, CC BY, CC BY-SA or public domain, and rejects logos, title cards, posters and files credited to broadcasters. Most free images are cast, location or set photos, so only some titles get one; the rest keep the generated pattern. Every photo is credited on its tile, in the programme dialog and in the "Image credits" list at the foot of the page, as the licences require. To drop a bad match, add the title to `OVERRIDES` in the script and rerun it.

The involvement labels are this project's own research:
- `bbc`: made or commissioned for the BBC
- `acquired`: bought in and shown on BBC One (films, *Neighbours*)
- `shared`: simulcast with ITV or other channels
- `origin`: started at the BBC and moved channel (*Bake Off* on Channel 4)
- `none`: no BBC involvement

Producer notes and genres are in `tools/make_data.py`. To correct a show's label, edit that file or `barb_raw.txt` and rerun the script.

Landscape figures are written into `index.html`, with their sources on each card. Anything marked "estimate" is modelled or self-reported. The "without the BBC" view is an illustration, not a forecast.

## Not affiliated

### Journalism stories
`data/stories.js` holds the stories for `news.html`. Each has a `role`: `led` (the BBC broke or drove it), `shared` (one of several outlets or partners) or `failure` (the BBC got it wrong). The `without` line is this project's own judgement. Add a story by appending an object with the same fields, including at least one source link.
This is an independent explainer. It uses a red, black and white palette so it reads as being about the BBC, but it carries a "Not an official BBC website" banner on every page, and does not use BBC logos or fonts. Tiles are generated patterns or freely licensed photos, never official programme artwork.
