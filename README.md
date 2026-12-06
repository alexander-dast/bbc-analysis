# Switch Off: the BBC, explained (independent, unofficial)

A static website with several pages that share one **BBC funding ON/OFF switch**:

- `index.html` (**Landscape**): what BBC funding pays for across UK media, and what is lost or changes when it is switched off. It also shows a viewing-share chart and an "it isn't working perfectly either" section.
- `news.html` (**On the Record**): landmark BBC journalism from 1984 to 2025, grouped by decade, with the BBC's own failures alongside. Each story has what happened next, a "without the BBC" judgement and source links. Switching the BBC off greys out or hides the stories.
- `money.html` (**The money**): where the £180 licence fee goes, line by line, from the BBC Annual Report 2025/26 (via the NAO), with a TV genre split, money passed outside the BBC (World Service, S4C, local democracy reporters), what each licence fee deal since 2010 added, and the BBC's older per-month splits. Every figure is linked to its source on the page. Figures live in `assets/money.js`.
- `tv.html` (**Rewind**): a streaming-style browser of the UK's top 10 most-watched programmes for every year from 1981 to 2025, using Barb data. Switching the BBC off greys out (or hides) every show the BBC was involved in.
- `studios.html` (**Knock-On**): 18 UK production companies and four hubs that grew from BBC commissions, with their big break, later work for other broadcasters and streamers, and who owns them now. Switching the BBC off shrinks the companies built on BBC commissions and strikes out BBC shows. Data: `data/studios.js` (sources on each entry; dependence labels are our judgement).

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

The involvement labels are this project's own research:
- `bbc`: made or commissioned for the BBC
- `acquired`: bought in and shown on BBC One (films, *Neighbours*)
- `shared`: simulcast with ITV or other channels
- `origin`: started at the BBC and moved channel (*Bake Off* on Channel 4)
- `none`: no BBC involvement

Producer notes and genres are in `tools/make_data.py`. To correct a show's label, edit that file or `barb_raw.txt` and rerun the script.

Landscape figures are written into `index.html`, with their sources on each card. Anything marked "estimate" is modelled or self-reported. The "without the BBC" view is an illustration, not a forecast.

## Not affiliated
This is an independent explainer. It uses a red, black and white palette so it reads as being about the BBC, but it carries a "Not an official BBC website" banner on every page, does not use BBC logos or fonts, and the poster tiles are generated patterns rather than programme artwork.

### Journalism stories
`data/stories.js` holds the stories for `news.html`. Each has a `role`: `led` (the BBC broke or drove it), `shared` (one of several outlets or partners) or `failure` (the BBC got it wrong). The `without` line is this project's own judgement. Add a story by appending an object with the same fields, including at least one source link.
