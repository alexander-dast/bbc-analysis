# Plan: a clearer, easier-to-navigate site, and what to research next

Written 8 December 2026, from the site as it is on `main` (commit 443488b, after PRs 12 to 18). This is a plan only. Nothing here is built yet.

Part 1 is the navigation and clarity work, split into tasks that can each be done on their own. Part 2 is a list of parts of the BBC worth researching to give the site more depth, with why each matters and where the evidence is.

---

## What the site looks like today

I loaded every page at desktop (1280px) and phone (390px) width and measured them.

| Page | Desktop, screens tall | Phone, screens tall | Words | Has an "on this page" bar | Links onward at the end |
|---|---|---|---|---|---|
| Landing (What we'd lose) | 16.6 | 26.2 | 4,111 | Yes, but it scrolls away | Yes, at the very bottom |
| The money | 13.1 | 22.2 | 2,796 | Yes | None |
| Journalism | 3.7 | 4.8 | 676 | No | None |
| TV top 10s | 43.6 | 49.9 | 10,272 | No | None |
| Who wants what | 6.6 | 12.0 | 1,650 | Yes | None |
| Local news | 9.3 | 16.7 | 2,305 | Yes | None |
| Competition | 9.6 | 19.2 | 2,771 | Yes | None |
| Studios | 11.3 | 26.1 | 3,207 | Yes | None |
| Locations | 6.0 | 8.7 | 1,082 | Yes | None |
| Music | 9.6 | 17.2 | 2,256 | Yes | None |

What works: the four-item menu, the badges on every figure, the fair criticism beside each claim, the share buttons, and the plain wording from the last pass.

What gets in the way:

1. **The landing page is long and front-loads detail.** 26 phone screens. The hero paragraph is about 90 words before the switch. Each of the 13 "What goes dark" tiles carries a figure, a claim, a criticism and two or three source links at the same weight, so nothing stands out.
2. **The way into the deeper pages is at the bottom.** "Explore the evidence" is the last thing on a 17-screen page. Most visitors who arrive from a shared link never see it.
3. **The "on this page" bar disappears.** It sits under the hero and scrolls off, so after the first screen there is no way to see where you are or jump ahead.
4. **Every topic page is a dead end.** None of the nine topic pages has a "where next" link at the end. A reader who finishes Music has to scroll back up to the menu.
5. **Two pages have no page title.** On Journalism and TV top 10s, the main heading is the featured story or show ("Al Fayed: Predator at Harrods", "KPop Demon Hunters"), so the page never says what it is about. This also confuses screen readers and search engines.
6. **Page names don't match.** The menu says "Journalism", the page wordmark says "On the Record". Studios is "Knock-On", Music is "Encore", Competition is "Fair Play". On phones the menu groups shorten to "Money", "News", "Culture" while desktop says "Money and power" and "TV, film and music". The wordmarks are fun but a new reader can't tell where they are.
7. **Jargon isn't explained where it appears.** Charter, PSB, Ofcom, LDRS, Terms of Trade, Barb, "real terms", indie quota. There is no glossary.
8. **Method and sourcing notes are scattered** across page footers. There is no single "how this site works, how we check figures, how to report a mistake" page.
9. **Some content repeats.** The landing page's "Few want the BBC gone" section is a short version of the Who wants what page, and "What other countries learned", "How other countries pay" and "Funding futures" are three separate sections on one theme.

---

## Part 1: the navigation and clarity workload

Each task below can be its own thread or pull request. They are grouped into four phases, in the order I would do them. Sizes are rough: S is under a couple of hours of work, M is half a day, L is a day or more.

### Phase 1: quick wins that help every page

**1.1 Give Journalism and TV top 10s a real page heading (S)**
Add a page-level heading and a one-line answer above the featured item, in the same style as the other pages ("What has BBC journalism uncovered, and where has it failed?" and "What did the UK watch, year by year?"). The featured story or show drops to a smaller heading.
Done when: every page's first heading says what the page is about, and a test checks it.

**1.2 Add "Where next" to the end of every page (S)**
A short block at the foot of each topic page: two or three related pages with their one-line descriptions, plus "Back to What we'd lose". Generate it from `tools/make_nav.py` so it stays in step with the menu. Suggested pairings: Money → Competition, Who wants what. Local news → Journalism, Competition. Studios → Locations, TV top 10s. Music → Studios, The money.
Done when: no page ends without an onward link.

**1.3 Keep the "on this page" bar on screen (S)**
Make the jump bar stick under the header once its top reaches it, and highlight the section you are reading. On phones it stays one row that scrolls sideways. Add it to Journalism and TV top 10s (TV gets a decade picker: 1980s, 1990s, 2000s, 2010s, 2020s).
Done when: from any point on a long page you can see where you are and jump in one tap.

**1.4 Back to top, and reading time (S)**
A small "Back to top" button after two screens, and "About 6 minutes to read" under each page heading. The reading-progress line already exists, so this is mostly wiring.

### Phase 2: a shorter, layered landing page

Target: under 10 screens on desktop and about 16 on a phone, with nothing removed from the site. Detail moves into "show more" panels or onto the topic pages, it doesn't disappear.

**2.1 Shorten the hero and add "In short" (M)**
Cut the hero text to two sentences (about 35 words). Under it, three short boxes, each linking into the page:
- What the BBC does that nobody else would
- What's wrong with it
- What this site suggests
The honesty stays in the first screen, just shorter.

**2.2 Move the topic pages up (S)**
Put a compact "Pick a topic" row (the nine page cards, smaller) straight after "What goes dark", and keep the full "Explore the evidence" block at the bottom. People who arrive curious about one thing can go there early.

**2.3 Layer the "What goes dark" tiles (M)**
Each tile shows the figure, the title, one line on what is lost, and the one-line fair criticism, which stays visible because honesty is the point. Sources and the longer text sit behind a "Sources and detail" toggle. The image cards still read the full text, so sharing is not affected. Do the same for the "A day with the BBC" timeline.

**2.4 Merge the three "other countries and the future" sections (M)**
Combine "What other countries learned", "How other countries pay" and "Funding futures" into one section, "What happens next", with three tabs: Other countries, How they pay, Options for the UK. The share link for each tab still works.

**2.5 Shrink the "Few want the BBC gone" block to a teaser (S)**
Keep the three demands as one line each with a link to Who wants what. The full version lives there already.

### Phase 3: site-wide systems

**3.1 One opening pattern for every topic page (M)**
Each page opens the same way: the question as the heading, "The short answer" in two sentences, up to three key numbers with badges, then the "on this page" bar. Most pages already have the question heading, so this is about adding the short answer and making the layout match.

**3.2 Plain page names, wordmarks as decoration (S)**
Use the same plain name everywhere a reader looks for it: menu, page heading area, browser tab and share card. Keep "On the Record", "Encore" and the rest as a small kicker above the heading. Make the phone menu group names match desktop, or pick one set of short names for both ("Money", "News", "Culture") and use it everywhere.

**3.3 Say what the switch does on each page (S)**
Next to the switch on each topic page, one line: "On this page, switching off greys out the shows the BBC made" and so on. Some pages say this in their intro, some don't. Audit all ten and make it consistent.

**3.4 Glossary with in-line explanations (M)**
A `data/glossary.js` file with about 20 terms, each with a one-sentence plain explanation and a source. The first use of a term on each page gets a dotted underline that opens the explanation on tap. Also a short glossary section on the new About page.

**3.5 An "About this site" page (M)**
Who made it and why, that it is independent and unofficial, how figures are chosen and checked, what each badge means, when each page was last checked, and how to report a mistake. Collect the scattered footer method notes here and link to it from every footer. Linked from the menu as a small item, not a fifth group.

**3.6 One home for repeated figures (M)**
Figures such as 49p a day, 81% weekly reach and the £180 fee appear on several pages. Put each repeated figure in one shared file with its source and date, have the pages read from it, and add a test that fails if two pages disagree. This stops figures drifting apart as they are updated.

**3.7 Plan the menu for new pages (S)**
The menu has four items, built by `tools/make_nav.py`. If the pages in Part 2 are built, regroup to five items at most:
- What we'd lose
- Money and power: The money, Competition, Who wants what
- News and democracy: Journalism, Local news, Emergencies and elections, World Service
- Culture: TV top 10s, Studios, Locations, Music, Radio, Sport
- For everyone: Children and learning, Nations and languages, Access
Check it fits beside the switch at 1280px and on phones before adding the fifth group.

### Phase 4: checks that keep it clear

**4.1 A readability test (S)**
Extend `tests/copy.test.js` to flag sentences over about 30 words and paragraphs over about 80, on every page. Not a hard rule, a list to review.

**4.2 Dead source links (S)**
A script that checks every source link on the site and lists the broken ones. Run it by hand before each release rather than in every test run, because it needs the network.

**4.3 Accessibility check (M)**
Run an automated accessibility checker (axe) over every page in both switch states, and fix what it finds: heading order, colour contrast on the red, focus order in the menus and the image-card dialog.

**4.4 Long pages on phones (M)**
TV top 10s is 50 phone screens and Studios is 26. For TV, show the decade picker and collapse years outside the chosen decade. For Studios, show each company as a short card with "More" for the detail.

**4.5 Leftovers from the last plan**
The seven minor review points deferred from PR 12 should be checked and closed or done here.

---

## Part 2: parts of the BBC to research next

### What the site already covers

- Topic pages: TV top 10s, journalism, studios, locations, music, competition, local news, the money, who wants what.
- On the landing page only, as tiles: children and education, news, emergencies, shared moments, sport, older listeners, subtitles and signing, Welsh and Gaelic, arts, science and nature, the archive, Britain abroad, jobs.
- Research notes already in `research/notes/`: democracy and safety, culture and science and soft power, cohesion and access and nations, education and children, precedents.
- Checked against the research files, there is nothing yet on BBC research and engineering, BBC Sounds and speech radio, iPlayer and young audiences, how the BBC is regulated and handles complaints, impartiality studies, pay gaps and staff diversity, Children in Need, or the BBC's history.

### First: the three pages the last plan promised

These were planned on 7 December and deferred. The research notes exist, so they need a fresh check of figures rather than new research.

**A. Children and learning.** Bitesize, CBeebies and CBBC, Newsround, the micro:bit, and the decline of UK-made children's TV elsewhere. Why it adds depth: it is the clearest case of something the market stopped making. Sources: Ofcom's Children's Media Lives and Media Nations, BBC Annual Report, the Young Audiences Content Fund evaluation, the Children's Media Foundation, Department for Education material from the 2021 lockdown.

**B. Emergencies and elections.** Local radio in storms and power cuts, the emergency broadcast arrangements, election nights, BBC Verify and misinformation, trust over time. Why: it is the "you'd miss it in a crisis" argument, and it needs care because some claims (the Black Sky plan) are reported but not published. Sources: Ofcom news consumption survey, Reuters Institute Digital News Report, Cabinet Office resilience documents, Electoral Commission, BBC Verify's own published methods.

**C. World Service.** Reach, language services closed, who pays for it (licence fee and Foreign Office), and spending by Russian and Chinese state media. Why: it is where cuts are already happening, and the funding split is often misunderstood. Sources: National Audit Office, Foreign Affairs Committee reports, Foreign Office grant figures, BBC World Service annual review, British Council soft-power research.

### Next: real gaps, most useful first

**1. Impartiality and how the BBC is held to account.**
How complaints work, what Ofcom has ruled since it took over regulation in 2017, the independent reviews (Dyson, Serota), the 2025 Panorama edit and its fallout, and what academic studies actually find about bias from left and right. Why: this is the main argument against the BBC and the site currently handles it only in a short scandals table. Treating it fully makes the whole site more credible. Sources: Ofcom's annual reports on the BBC and its broadcast bulletins, BBC complaints data, Dyson and Serota reports, Cardiff University and Loughborough election coverage studies, think-tank studies from both sides (badged as campaign or think tank).

**2. Radio, podcasts and BBC Sounds.**
Radio 4, 5 Live, Radio 1 and 2, the Asian Network, local radio, speech radio and radio drama, and comedy that started on radio before moving to TV. Why: radio is a huge part of BBC use and the site only covers it through music. Sources: RAJAR listening figures, Ofcom's Audio and Media Nations reports, BBC Annual Report, Radio Academy.

**3. iPlayer, online and young audiences.**
How iPlayer compares with Netflix and YouTube, the BBC website and app, and the drop in use among 16 to 34 year olds. Why: it is the honest weak spot, where the BBC is losing a generation, and it bears directly on whether a licence fee tied to live TV makes sense. Sources: Ofcom Media Nations and its public service media review, Barb, Ipsos iris online audience data, Reuters Institute.

**4. Research and engineering.**
What BBC Research and Development has built or helped build: Ceefax, the BBC Micro and its link to ARM, Freeview, digital radio (DAB), iPlayer, high-definition and HDR standards shared with Japan's NHK. Why: it is an invisible benefit few people know about, and it suits the switch well. Sources: BBC R&D white papers and blog, the Science Museum and the Centre for Computing History, IET and standards bodies' records, Hermann Hauser and Acorn histories. Claims that the BBC "invented" things need careful wording.

**5. Sport.**
Rights the BBC still holds and has lost, the listed events rules that keep some events free to watch, women's sport audiences, Match of the Day and Olympics coverage. Why: free sport is a tile on the landing page but has no depth, and lost rights are a fair point against the BBC as well as for it. Sources: DCMS and Ofcom on listed events, Barb audience figures, BBC Annual Report rights spend, sports governing bodies' broadcast deals.

**6. Nations and languages.**
BBC Scotland, BBC Wales and S4C, BBC Northern Ireland, BBC Alba and Gaelic, Irish and Ulster Scots, spending in each nation compared with what it raises. Why: Locations covers production bases, but not what people in each nation get. Sources: Ofcom's nations reports, BBC Annual Report nations spend, S4C and MG Alba annual reports, the devolved governments' committee reports.

**7. BBC Studios and the money it earns.**
Formats sold abroad (Strictly as Dancing with the Stars), co-productions such as Bluey, UKTV, and how much profit comes back to the BBC. Why: it answers "why can't the BBC just pay for itself?" with figures. Sources: BBC Studios annual review, BBC Annual Report, Pact's export reports, Ofcom on the BBC's commercial activities.

**8. Pay, staff and training.**
Gender and ethnicity pay gaps, class background of staff, the move to Salford and its results, apprenticeships and the BBC Academy, Writersroom. Why: it builds on the presenter pay chart and the Studios page, and has both good and bad findings. Sources: BBC pay gap reports, BBC Annual Report, Ofcom diversity in broadcasting reports, ScreenSkills, Creative Industries Council.

**9. Children in Need and other appeals.**
What has been raised over the years, what it funds, and the BBC's part in Comic Relief. Why: it is a concrete, local benefit that the switch can show, and its spending is public. Sources: Children in Need annual accounts, Charity Commission register, Comic Relief annual reports.

**10. A short history and the Charter.**
From 1922 to now: how each Charter and licence fee deal changed the BBC, and the key moments of crisis. Why: it gives context for "Where things stand" and makes the 2027 decision easier to understand. Sources: the BBC's own history pages, the Charters and Agreements themselves, House of Lords Communications Committee reports, published histories (Asa Briggs, David Hendy).

### Lower priority, mention only

- Religious and ethics programming (Songs of Praise, Thought for the Day): a duty under the Charter, but a narrower audience.
- Weather: already a landing page moment. A short piece on the Met Office contract change in 2016 and the public weather warnings could sit in the Emergencies page instead.

### How to run the research

For each area, the same shape as the existing notes in `research/notes/`: takeaway, cited findings, our inferences labelled as such, gaps, and a fair criticism. Every figure gets a source, a date and a badge type before it goes near the site. I'd suggest doing the research for one area and building its page before starting the next, rather than researching all of them up front, so figures are fresh when they go live.

---

## Suggested order overall

1. Phase 1 (quick wins), as one small pull request.
2. Phase 2 (landing page), as one pull request.
3. Research and build area 1 (impartiality and accountability), because it strengthens the honest side of the whole site.
4. Phase 3 (site systems), including the menu regroup, before more pages are added.
5. Pages A, B and C from the last plan.
6. Then Part 2 areas 2 to 10 in order, one at a time.
7. Phase 4 checks alongside, and before any public launch.
