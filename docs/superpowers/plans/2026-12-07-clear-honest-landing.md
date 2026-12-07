# Clear, Honest Landing Page and "Who Wants What" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `index.html` so it leads with what people would actually lose without the BBC, gives the fair criticisms equal weight, and explains who really wants the BBC changed (and how), with a new `debate.html` page for the detail.

**Architecture:** Plain static site, no build step. New landing-page content is data-driven: small `data/*.js` files set `window.*` globals (the existing convention), and `assets/home.js` renders them into empty containers in `index.html`, re-rendering through `BBC.onChange`. A shared `assets/badges.js` renders a confidence badge on every figure. Deep-dive material moves off the landing page onto `money.html` and `competition.html`.

**Tech Stack:** HTML, CSS, vanilla ES5-style JS (match existing files). Tests: Node 22 built-in test runner (`node --test`) driving the pre-installed Playwright Chromium against a tiny Node static server. No new dependencies, no `package.json` needed.

**Spec:** `docs/research/what-the-uk-loses.md` (primary: message, pillars, landing-page plan, claims to verify) and `docs/research/interests-pushing-to-end.md` (who wants what). Copies of the project research files dated 7 Dec 2026.

**Out of scope (separate plans later):** the sister pages `learning.html`, `safety.html`, `world.html` and `nations.html` from the first report's "Sister pages worth adding", and the phase-5 scenario selector that re-tints the grid. The `#dark` tiles link to existing pages until those exist.

## Global Constraints

- Positive first, honest always: every section that states a benefit carries a one-line "fair criticism" beside it (pillars, tiles). Criticism is never in a footnote only.
- `#honest` ("What needs fixing") renders **identically** with the switch ON and OFF, with the line "These problems exist either way."
- Every figure on the landing page and `debate.html` shows a confidence badge of one of these kinds: `counted` → "Independent", `bbc` → "BBC's own figure", `advocacy` → "Campaign group", `industry` → "Industry-funded", `judgement` → "Our judgement".
- Banned words in copy: "treasure", "world-class", "iconic". BBC self-reported figures never appear in the H1, lede or state line.
- Claims from the spec's "Claims to verify" table follow the verdicts recorded in `docs/research/claims-check.md` (Task 1). Never use: the Bitesize "£80m", micro:bit "one million devices", Blue Planet "changed behaviour", the cricket participation link, CBeebies on Netflix, Sara Cox £9m, Shipping Forecast/Met Office history, "BBC subtitles 100%".
- Attribution rules (verbatim from spec): deprivation study → "BBC-commissioned study"; children's hours down 81% → "Children's Media Foundation"; US station losses → Free Press "an advocacy group", prefer CJR; 59% "cannot continue" → "poll commissioned by Defund the BBC"; SMF £3.7–6bn → "sponsored by 38 Degrees"; Radiocentre 31% → "industry-funded modelling"; openDemocracy's $9m → "none of that money has been tied specifically to anti-BBC work".
- Political facts (Prime Minister, Culture Secretary, White Paper, Director-General, Trump suit dates) are worded "reported" unless `claims-check.md` marks them confirmed, and `#context` carries "Checked <date>".
- Never encode state (on/off, replacement status) by colour alone; always a text label too.
- Do not invent replacement prices or advert-frequency figures. Where no sourced alternative exists: "no equivalent service found".
- Every grid uses `minmax(min(Npx,100%),1fr)`. No page may scroll sideways at 320px or 390px.
- Keep the "Not an official BBC website" banner, no BBC logos or fonts, red/black/white palette.
- One page, one JS and one CSS file; new menu link added to every page.
- Copy style: plain British English, full sentences, no em dashes in new copy.

## Review Focus

1. **Switch toggled repeatedly or loaded with `?bbc=off`**: every new section must render correctly from either starting state, with no duplicated tiles and the tally/summary matching the data. (Tests in Tasks 4, 5.)
2. **Narrow phones (320px) after the menu grows to 10 links**: no sideways scroll on any page, menu scrolls inside its own row, current page scrolled into view. (Test in Task 2, rerun across all pages in Task 9.)
3. **Moved charts on their new pages**: `money.html` and `competition.html` must draw the fee, licence, pay and viewing charts, and `index.html` must not throw now that those containers are gone. (Test in Task 8.)
4. **Screen-reader and keyboard users**: tile titles are `h3`, the switch change is announced once through a polite live region, `<details>` tiles open with Enter. (Tests in Tasks 4, 5.)
5. **A reader looking for spin**: banned words absent, every figure badged, the criticism line present on every tile and pillar, `#honest` unchanged by the switch. (Copy test in Task 1, badge/criticism assertions in Tasks 4–7.)

---

## File Structure

| File | Status | Responsibility |
|---|---|---|
| `tests/harness.js` | Create | Static server + Playwright helpers shared by all tests |
| `tests/*.test.js` | Create | One test file per task area |
| `docs/research/claims-check.md` | Create | Verdict for every flagged claim, with source and date |
| `assets/badges.js` | Create | `window.Badge` confidence-badge renderer |
| `data/domains.js` | Create | 13 "What goes dark" domains |
| `data/touchpoints.js` | Create | 10 "A day with the BBC" moments |
| `data/reforms.js` | Create | Problems and proposed fixes for `#honest` |
| `data/precedents.js` | Create | 5 country stories |
| `data/actors.js` | Create | Who wants what (11 actors, 3 demands) |
| `assets/home.js`, `assets/home.css` | Create | Render and style all new index sections |
| `debate.html`, `assets/debate.js`, `assets/debate.css` | Create | "Who wants what" page |
| `assets/viewing.js` | Create (moved from `landscape.js`) | Viewing-share bar, now on `competition.html` |
| `assets/fee-pay.js` | Create (moved from `landscape.js`) | Licence fee lines + presenter pay bars, now on `money.html` |
| `assets/landscape.js` | Delete | Split into the two files above |
| `index.html` | Modify | New section order and copy |
| `assets/style.css` | Modify | Overflow, contrast, scroll-margin, menu row |
| all 9 existing `*.html` | Modify | 10-link menu, renamed first link |
| `README.md` | Modify | New page, new data files, tests |

---

### Task 1: Test harness, copy guard and claim verification

**Files:**
- Create: `tests/harness.js`, `tests/copy.test.js`, `docs/research/claims-check.md`

**Interfaces:**
- Produces:
  - `startServer(): Promise<{ base: string, close(): Promise<void> }>` serves the repo root on a random port.
  - `openPage(browser, base, path, { width = 1280, bbc = "on" } = {}): Promise<Page>` sets viewport `width x 900`, navigates to `${base}/${path}?bbc=${bbc}`, waits for `load`.
  - `hasSideScroll(page): Promise<boolean>` → `document.documentElement.scrollWidth > window.innerWidth`.
  - `PAGES: string[]` – every top-level `*.html` in the repo, read from disk.
  - `docs/research/claims-check.md`: table `| Claim | Verdict (confirmed / reported / changed / drop) | Use on site as | Source | Checked |`.

- [ ] **Step 1: Write the failing copy test** in `tests/copy.test.js`

```js
const BANNED = [/treasure/i, /world-class/i, /iconic/i, /£80m/, /one million (micro|devices)/i,
  /changed behaviour/i, /Sara Cox/, /Shipping Forecast/i, /subtitles 100%/i];
test("landing and debate copy avoid banned claims", ...) // for index.html, debate.html: visible text matches none
test("claims-check covers every flagged claim", ...)     // file exists; rows for: Burnham, Nandy, White Paper, Brittin,
  // S4C, Newsround, under-16 reach, BBC Commercial, Swiss vote, Jenrick, Trump deposition, Black Sky, archive size;
  // every Verdict cell is one of confirmed|reported|changed|drop
```
`debate.html` does not exist yet: skip it when missing (`fs.existsSync`).

- [ ] **Step 2: Run** `node --test tests/copy.test.js`. Expected: FAIL on missing `claims-check.md`.

- [ ] **Step 3: Implement `tests/harness.js`** with Node `http` + `fs` (MIME map for html/js/css/png/jpg/svg) and `require("playwright").chromium`.

- [ ] **Step 4: Verify each flagged claim with web search and write `claims-check.md`.** Rows (from the spec tables): Andy Burnham as PM; Lisa Nandy as Culture Secretary; White Paper published or not; Matt Brittin as DG (second source); S4C licence-fee figure (site £100.7m vs £88.8m); Newsround 3.4m vs 3.5m; under-16 weekly reach 69% vs 70%; BBC Commercial £2.2bn vs £2.13bn; Swiss March 2026 vote (rejected halving; the vote share); Robert Jenrick's party and role; Trump deposition (due 11 Dec 2026) and trial date; Black Sky plan; archive size (15m items, against BBC Archive pages). One dated source per row. Where unresolved, verdict `reported` or `drop`.

- [ ] **Step 5: Run** `node --test tests/copy.test.js`. Expected: PASS.

- [ ] **Step 6: Commit** `test: add Playwright harness, copy guard and claims check`

---

### Task 2: Layout and accessibility fixes

**Files:**
- Modify: `assets/style.css` (`.share-row` lines 127 and 286, `.twocol` line 115, `.card .src`, `.card .cat::after`)
- Test: `tests/layout.test.js`

**Interfaces:**
- Consumes: `startServer`, `openPage`, `hasSideScroll`, `PAGES` (Task 1).

- [ ] **Step 1: Write the failing tests**

```js
for (const w of [320, 390]) for (const p of PAGES) for (const s of ["on","off"])
  test(`${p} at ${w}px (${s}) has no sideways scroll`, async () => assert.equal(await hasSideScroll(page), false));
test("section headings clear the sticky header after a jump link", ...)
  // at 390px open index.html#honest; h2.getBoundingClientRect().top >= header.getBoundingClientRect().bottom
```

- [ ] **Step 2: Run** `node --test tests/layout.test.js`. Expected: FAIL for `index.html` at 390px (scrollWidth about 588).

- [ ] **Step 3: Fix in `assets/style.css`:** `.share-row` tracks `140px minmax(0,1fr)`, and `minmax(0,1fr)` at ≤760px; `.twocol` → `minmax(min(340px,100%),1fr)`; `section{scroll-margin-top:var(--hdr,120px)}`; off-state `.card .src` text `#555` on `#ececec`; `.bbc-off .card .cat::after` colour `#ddd`.

- [ ] **Step 4: Run** `node --test tests/layout.test.js`. Expected: PASS. Fix any other page that fails in the same step.

- [ ] **Step 5: Commit** `fix: remove 390px overflow, raise contrast, add scroll margin`

---

### Task 3: Confidence badges and the new hero

**Files:**
- Create: `assets/badges.js`, `assets/home.js`, `assets/home.css`
- Modify: `index.html` (hero lines 33–50, `<head>`, script tags)
- Test: `tests/home.test.js`

**Interfaces:**
- Produces:
  - `window.Badge.html(kind: "counted"|"bbc"|"advocacy"|"industry"|"judgement"): string` → `<span class="badge conf conf-${kind}">${label}</span>`; throws on unknown kind.
  - `window.Home.render(on: boolean): void` in `assets/home.js`, called on load and from `BBC.onChange`. Later tasks add one `renderX(on)` each and call it from `render`.
  - Script order on index: `common.js`, `badges.js`, `data/*.js`, `home.js`.

- [ ] **Step 1: Write the failing tests**

```js
test("hero headline and state lines", ...)
  // h1 text === "Fix the BBC. Don't switch off what you'd miss by breakfast."
  // ON .state-line visible text contains "About 49p a day per household" and "81% of adults"
  // OFF contains "You keep 49p a day. Here's what goes with it."
test("jump nav has at most 8 links, each at least 44px tall", ...)
test("Badge.html renders labels and rejects unknown kinds", ...)  // page.evaluate
```

- [ ] **Step 2: Run** `node --test tests/home.test.js`. Expected: FAIL on the h1.

- [ ] **Step 3: Rewrite the hero.** H1 as above. Lede is the spec's three-sentence core message, verbatim (spec "The message"). State lines as in the test. Jump nav links: `#day` A day with the BBC, `#dark` What goes dark, `#miss` What people miss, `#honest` What needs fixing, `#debate` Who wants what, `#precedents` Other countries, `#future` Funding futures, `#explore` Explore. Add the badge legend under the hero: one line listing the five badge labels with "Every figure says where it comes from."

- [ ] **Step 4: Implement `assets/badges.js`** and the `Home` skeleton; badge styles in `home.css` (black-on-white outline for `counted`, grey for `bbc`, dashed border for `advocacy` and `industry`, italic for `judgement`; label text always present).

- [ ] **Step 5: Run** `node --test tests/home.test.js`. Expected: PASS.

- [ ] **Step 6: Commit** `feat: new hero message and confidence badges`

---

### Task 4: "What goes dark" grid (replaces the 15 cards)

**Files:**
- Create: `data/domains.js`
- Modify: `index.html` (replace `#landscape` lines 66–163 with `<section id="dark">` holding `<div id="dark-grid">` and `<p id="dark-summary" aria-live="polite">`), `assets/home.js`, `assets/home.css`
- Test: `tests/home.test.js`

**Interfaces:**
- Produces: `window.DOMAINS: Array<{ id, title, figure_on, label_on, confidence, off_line, who_loses_first, replacement: "none"|"partial"|"yes", criticism, sources: [{label,url}], page }>`; `Home.renderDark(on)`.

**Domain content (figures and sources from the spec's connection table):**

| id | title | figure_on (confidence) | replacement | criticism line | page |
|---|---|---|---|---|---|
| children | Children and education | 4x the children's TV hours of all other UK broadcasters and streamers combined (bbc) | none | Children's hours have still fallen 81% since 2002 (Children's Media Foundation) | tv.html |
| news | News you can check | 77% of adults use BBC news; regional news rated 78% accurate vs 45% for social media (counted) | partial | Trust among 16–34s fell from 73% to 61% | news.html |
| emergencies | When it goes wrong | 82% used the BBC for COVID information in the first week of lockdown (counted) | none | The "Black Sky" plan is reported, not published | news.html |
| moments | Moments we share | Queen's funeral: 26.2m average, 12.9m on BBC One (counted) | partial | ITV carries many of the same events | tv.html |
| sport | Free sport | Free 2005 Ashes peaked at 7.4m; Sky-only 2009 Test drew 1.9m (counted, secondary source) | partial | The BBC has lost many rights itself | competition.html |
| older | Older and offline listeners | Local radio reaches 4.7m a week (counted) | none | The BBC's own 2023 cuts cut reach from 5.3m | local.html |
| access | Subtitles, signing, description | All broadcast channels met access quotas; on-demand services describe ~22% and sign ~4% (counted) | partial | iPlayer access figures are not published separately | money.html |
| nations | Welsh and Gaelic | Funds S4C; about £10m to BBC Alba (counted; S4C figure per claims-check) | none | Gaelic funding gap is £95m a year | locations.html |
| culture | Arts on TV | BBC Two and Four: 290 and 229 prime-time arts hours vs 175 required (counted) | partial | Repeats in at-risk genres reached 89% | music.html |
| science | Science and nature | Natural history is 44% of Bristol's £288m screen turnover (bbc) | partial | Figures partly from BBC-commissioned studies | studios.html |
| archive | The national archive | About 15m items, 1m hours playable (per claims-check) | none | Much of it is not publicly viewable | tv.html |
| world | Britain abroad | World Service: 313m a week, 43 languages, £358m (counted) | none | Budget down 21% in real terms; Arabic radio closed | money.html |
| economy | Jobs and production | £6.7bn GVA, about 79,000 jobs (bbc) | partial | Critics ask who BBC-led growth benefits (BCU) | studios.html |

`off_line` and `who_loses_first` are taken from the spec's "Without the BBC" column; `confidence` on the replacement status is always `judgement`. Fold the existing money, training, exports and high-end drama cards into `economy` and `culture` sources.

- [ ] **Step 1: Write the failing tests**

```js
test("13 tiles, each with h3 title, badge, criticism and source link", ...)
test("summary is computed from data", ...)
  // #dark-summary text === `${n} of 13 areas have no commercial replacement` where n = DOMAINS.filter(d=>d.replacement==="none").length
test("OFF shows off_line and a text replacement label; ON hides them", ...)  // labels "No replacement" / "Partial replacement"
test("toggling three times leaves exactly 13 tiles", ...)
test("at 390px tiles are <details> that open with Enter", ...)
```

- [ ] **Step 2: Run** `node --test tests/home.test.js`. Expected: FAIL, no `#dark-grid`.

- [ ] **Step 3: Implement `data/domains.js` and `Home.renderDark(on)`.** Render once into `#dark-grid`; on toggle, change classes and text only. Each tile is `<details class="tile" open>` on wide screens (the `open` attribute removed below 600px via `matchMedia`), `<summary><h3>title</h3></summary>`. OFF: add `.dark` with a 40ms-per-tile stagger via `setTimeout`, skipped when `matchMedia("(prefers-reduced-motion: reduce)").matches`. `none` tiles go black, `partial` mid-grey, and the text label is always shown.

- [ ] **Step 4: Run** `node --test tests/home.test.js`. Expected: PASS.

- [ ] **Step 5: Commit** `feat: What goes dark grid driven by domains data`

---

### Task 5: "A day with the BBC" and "What people miss"

**Files:**
- Create: `data/touchpoints.js`
- Modify: `index.html` (insert `<section id="day">` before `#dark` and `<section id="miss">` after it), `assets/home.js`, `assets/home.css`
- Test: `tests/home.test.js`

**Interfaces:**
- Produces: `window.TOUCHPOINTS: Array<{ id, time, service, on_text, off_text, replacement, replacement_note, figure, confidence, sources }>`; `Home.renderDay(on)`.

**Touchpoints:**

| time | service | figure (confidence) | replacement |
|---|---|---|---|
| 07:00 | Weather and breakfast radio | BBC radio reaches almost 31m adults a week (bbc) | partial |
| 07:45 | CBeebies, no adverts | Sky Kids and ITV stopped commissioning originals after the £44m fund closed (counted) | partial |
| 13:00 | Local radio | 4.7m listeners a week (counted) | none |
| 16:30 | Bitesize homework | 5.8m users in one lockdown week (bbc) | partial |
| 18:30 | Regional news | 78% rate it accurate on local elections (counted) | partial |
| 19:30 | Free sport | 7.4m watched the free 2005 Ashes (counted) | partial |
| 21:00 | Drama | £2.55bn spent on content in 2025/26 (bbc) | partial |
| 22:00 | National news | 77% of adults use BBC news (counted) | yes |
| Storm night | FM radio in a power cut | 61,500 lost power in the 2015 Lancaster floods (counted); Black Sky plan "reported" | none |
| Abroad | World Service | 313m people a week (counted) | none |

`off_text` names the replacement, or "No equivalent service found". `#miss` holds three blocks: the nine-day study (about 70% changed their minds; "BBC-commissioned study"; weather and CBeebies most missed); "about 10p an hour" (Barwise: 2+ hours a day); collection cost 14% vs 20–25% for adverts and 20%+ for subscription (Barwise, counted). `#miss` is switch-neutral except that OFF adds `.highlight` to the "most missed" list.

- [ ] **Step 1: Write the failing tests**

```js
test("day is an <ol> of 10 items with time, service and badge", ...)
test("tally is computed and announced", ...)
  // OFF: #day-tally text === `${n} of 10 moments have no free, ad-free replacement`, n = count(replacement !== "yes"); element has aria-live="polite"
test("OFF items show a text replacement label, never colour alone", ...)
test("footer reads 'Cost of today: about 49p'", ...)
test("#miss names the study as BBC-commissioned", ...)
```

- [ ] **Step 2: Run** `node --test tests/home.test.js`. Expected: FAIL.

- [ ] **Step 3: Implement** `data/touchpoints.js`, `Home.renderDay(on)` and the static `#miss` markup. Vertical list at every width.

- [ ] **Step 4: Run** `node --test tests/home.test.js`. Expected: PASS.

- [ ] **Step 5: Commit** `feat: A day with the BBC and What people miss`

---

### Task 6: "What needs fixing" with reforms

**Files:**
- Create: `data/reforms.js`
- Modify: `index.html` (`#honest` lines 229–250), `assets/home.js`, `assets/home.css`
- Test: `tests/home.test.js`

**Interfaces:**
- Produces: `window.REFORMS: Array<{ problem, figure, confidence, fix, proposed_by, proposer_kind: "independent"|"bbc"|"advocacy"|"this_site", sources }>`; `Home.renderReforms()` (no switch argument).

**Rows:** flat fee hits poorer homes, criminal non-payment → household levy or decriminalisation (Barwise, independent); trust "trustworthy" 63%→55%, 16–34s 73%→61%, C2DE 72%→61% → tougher standards, external regulation already caught Panorama and Gaza (Ofcom, independent); children's hours down → dedicated children's purpose (CMF, advocacy); local radio cut, reach 5.3m→4.7m → restore local radio commitments (PAC, independent); arts repeats 89% → first-run arts quota (Ofcom data, our framing: this_site); World Service −21% real, 365m→313m, Arabic radio closed → fund it from the FCDO (Tim Davie, bbc); Gaelic gap £95m → inflation-indexed Gaelic framework (Scottish Affairs Committee, independent); crowding-out complaints → redirect part of the money to independent journalism and creative media, as the 165 local democracy reporters already show (this_site).

Keep the four existing stats. Move the scandals timeline into `<details><summary>Scandals that shaped the BBC (8)</summary>`. Keep one licence-fee line: "−26% real-terms licence income since 2016/17 (full charts on The money)" and one presenter-pay line linking to `money.html#pay`. Section title "What needs fixing", sub "These problems exist either way."

- [ ] **Step 1: Write the failing tests**

```js
test("#honest is identical ON and OFF", ...)  // innerText equal after toggling
test("reform table has 8 rows, each with proposer and kind label", ...)
test("rows proposed by this site say 'This site's proposal'", ...)
test("scandals are inside a closed <details>", ...)
```

- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.** Stack rows as cards below 600px. Equal visual weight: same band size and heading style as `#dark`.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: What needs fixing with sourced reform table`

---

### Task 7: "Who wants what" section and `debate.html`

**Files:**
- Create: `data/actors.js`, `debate.html`, `assets/debate.js`, `assets/debate.css`
- Modify: `index.html` (new `<section id="debate">` after `#honest`), all 9 existing pages' `<nav class="nav">`, `assets/style.css` (menu block line 343 onwards)
- Test: `tests/debate.test.js`

**Interfaces:**
- Consumes: `Badge.html` (Task 3).
- Produces: `window.DEMANDS: Array<{ id: "close"|"fee"|"fence", title, who, summary }>`; `window.ACTORS: Array<{ actor, wants, abolish, leverage, demand, vs_switch_off: "further"|"matches"|"opposite", confidence, sources }>`.

**Content (from `interests-pushing-to-end.md`):**
- Headline: "Few want the BBC gone. Many want it smaller."
- Three demands: **Close or privatise it** (no major party leader proposed it in 2024–26; IEA, Defund the BBC fringe, GB News columnists, US commentators); **Scrap the compulsory fee** (Reform UK, IEA, Defund the BBC; would leave a smaller BBC paid for by those who choose to); **Keep funding but fence it in** (commercial radio, ITV, newspapers, Conservatives' current line).
- `ACTORS`: the 11 rows of the spec's "Who wants what" table, verbatim fields. `vs_switch_off` (judgement): Russia/Iran/Belarus "matches" abroad only; Radiocentre/ITV and Labour government "opposite"; everyone else "further".
- On `debate.html` also: "Who would gain" (Enders 2015: TV revenue about 9% lower, first-run UK content 25–50% lower, pay and global channels gain most; SMF £3.7–6bn and 18,000–29,000 jobs, "sponsored by 38 Degrees"); "Washington" (Trump suit at least $5bn, defamation claim proceeding, per claims-check; State Department objection to the streaming plan is trade pressure, not funding of UK campaigners; Musk/USAID went to BBC Media Action, £2.61m); "Funding transparency" (Defund the BBC about £99,000 from about 4,800 donations; openDemocracy grades plus the mandatory "not tied to anti-BBC work" line); "Still open" list: White Paper content, Trump deposition, Reform's replacement model, think-tank funding links.
- Switch OFF on `debate.html` adds a column "If the BBC were switched off" showing "Goes further than they ask" / "What they ask" / "The opposite of what they ask".
- Index `#debate`: the headline, the three demand cards, the line "The government, which writes the next Charter, wants to widen the funding base, not shrink it (reported).", and a link "See who wants what →" to `debate.html`.
- Menu: 10 links in this order on every page: What we'd lose (index), The money, Local news, TV top 10s, Journalism, Studios, Locations, Competition, Music, Who wants what. The nav sits on its own row at every width; rename the CSS comment to "ten-page menu".

- [ ] **Step 1: Write the failing tests**

```js
test("every page has the same 10-link menu with one aria-current", ...)  // for PAGES
test("debate.html lists 3 demands and 11 actors, each badged", ...)
test("OFF adds the switched-off column with text labels", ...)
test("debate.html carries the openDemocracy and 38 Degrees caveats", ...)
test("index #debate links to debate.html with data-keep-state", ...)
```

- [ ] **Step 2: Run** `node --test tests/debate.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement** the data, page (copy the topbar, disclaimer and footer from `competition.html`) and menu changes.
- [ ] **Step 4: Run** `node --test tests/debate.test.js tests/layout.test.js tests/copy.test.js`. Expected: PASS, including 320px for `debate.html`.
- [ ] **Step 5: Commit** `feat: Who wants what page and ten-link menu`

---

### Task 8: Move deep-dive charts off the landing page

**Files:**
- Create: `assets/viewing.js` (share-bar IIFE from `landscape.js`), `assets/fee-pay.js` (fee lines and pay bars from `landscape.js`)
- Delete: `assets/landscape.js`
- Modify: `index.html` (remove `#spend`, `#fee`, `#viewing`, `#journalism`, `#pay`, the CTA band), `money.html` (add `<section id="fee">` and `<section id="pay">` before `#sources`), `competition.html` (add `<section id="viewing">` after `#size`; load `viewing.js`), `assets/style.css` (share/pay styles stay global)
- Test: `tests/moved.test.js`

**Interfaces:**
- Produces: `viewing.js` and `fee-pay.js` each return early when their container (`#bar-now`; `#ch-fee`/`#pay-bars`) is missing. `fee-pay.js` reads the chart label from the `h3` inside the `.chart` parent, not `previousElementSibling`.

- [ ] **Step 1: Write the failing tests**

```js
test("money.html draws two fee lines and the pay bars", ...)       // #ch-fee svg, #ch-lic svg, #pay-bars children > 0
test("competition.html draws both viewing bars and callouts", ...)
test("index.html has no console errors ON or OFF", ...)           // page.on("pageerror")
test("index.html no longer contains #fee, #pay or #viewing", ...)
```

- [ ] **Step 2: Run** `node --test tests/moved.test.js`. Expected: FAIL.
- [ ] **Step 3: Move markup and code** with their source notes unchanged.
- [ ] **Step 4: Run** `node --test tests/moved.test.js tests/layout.test.js`. Expected: PASS.
- [ ] **Step 5: Commit** `refactor: move fee, pay and viewing charts to their topic pages`

---

### Task 9: Where things stand, other countries, funding futures and the explore hub

**Files:**
- Create: `data/precedents.js`
- Modify: `index.html` (`#context` moved below `#debate` and trimmed to 4 cards; `#europe` replaced by `#precedents`; `#future`; new `#explore` before the footer), `assets/home.js`, `assets/home.css`, `README.md`
- Test: `tests/home.test.js`

**Interfaces:**
- Produces: `window.PRECEDENTS: Array<{ country, broadcaster, years, framed_as, what_happened, reversed: boolean, reversed_note, uk_equivalent, lesson, confidence, sources }>`; `Home.renderPrecedents(on)`.

**Content:**
- `#context`: 4 cards (Charter ends 31 Dec 2027; White Paper status; streaming-fee plan and backlash, 65–70% oppose in YouGov; fewer payers, over 500,000 a year). Names and dates follow `claims-check.md`. First line: "Checked 7 December 2026" (or the verification date).
- `PRECEDENTS`: US (2025, $1.1bn rescinded, CPB dissolved Jan 2026, 423 jobs; uk_equivalent "local radio and the nations"); Switzerland (2018 abolition rejected 71.6%; 2026 halving rejected; SRG still loses about 900 posts; lesson "a broad coalition won, and winning still meant change"); Greece (ERT shut 2013, restored 2015, foreign-language service never returned); Israel (IBA closed 2017, 440 of about 1,500 rehired); Denmark (20% cut 2018, five of eight radio stations closed). The existing Europe funding table follows the cards with its content unchanged, restyled as stacked cards below 600px. OFF shows each `uk_equivalent` line.
- `#future`: under each of the four options add "What it would take away:" (licence: the payer base keeps shrinking; streaming extension: public goodwill, US trade friction; household levy: the choice not to pay; general taxation: distance from ministers). Add "D. Switched off" to the scenarios, visible OFF only: £0 to the BBC, £0 to the fund, "everything in What goes dark loses its main funder". Cite Barwise's collection-cost comparison.
- `#explore`: one card per page (9 pages besides index) with its hook and one stat already on that page; `data-keep-state` on every link; grey tiles OFF.
- README: describe the new landing order, `debate.html`, the five data files, badges, and "Run the tests: `node --test tests/`".

- [ ] **Step 1: Write the failing tests**

```js
test("#context has 4 cards and a 'Checked' date", ...)
test("5 precedent cards, each badged; OFF shows a UK equivalent on each", ...)
test("at 390px the Europe table rows stack with no sideways scroll", ...)
test("scenario D is visible only when OFF", ...)
test("explore hub links to all 9 other pages and keeps ?bbc state", ...)
test("section order", ...)  // ids in DOM order: day, dark, miss, honest, debate, context, precedents, future, explore
```

- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run the full suite** `node --test tests/`. Expected: all PASS.
- [ ] **Step 5: Screenshot check** at 320, 390, 768, 1280px ON and OFF for `index.html` and `debate.html` (scale 1, for review only) and read them for clipped text and colour-only states.
- [ ] **Step 6: Commit** `feat: precedents, funding futures, explore hub; update README`
