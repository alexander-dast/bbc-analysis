/* Children and learning page. Figures checked 8 December 2026. Badge kinds: counted, bbc, advocacy, industry, judgement. */
window.TOPIC = {
  state: {
    on: "BBC funding is on: Bitesize, CBeebies, CBBC, Newsround and the BBC's school projects carry on as now.",
    off: "BBC funding is off: these are the children's and learning services that would need a new payer, and what the market did last time public money for children's TV ran out."
  },
  src: {
    kids26: ["BBC economists' report on children's content, via Advanced Television, 3 Mar 2026", "https://www.advanced-television.com/2026/03/03/bbc-report-highlights-steep-decline-in-uk-childrens-content/"],
    ofcomBBC26: ["Ofcom, Annual Report on the BBC 2025/26, 19 Nov 2026", "https://www.ofcom.org.uk/tv-radio-and-on-demand/bbc/bbc-continues-to-deliver-for-audiences-but-tests-around-transformation-and-trust-remain"],
    ar2021: ["BBC Annual Report 2020/21", "https://assets.publishing.service.gov.uk/media/60e85629e90e0764cfc22937/BBC_Annual_Report_and_Accounts_2020-21.pdf"],
    lock21: ["Advanced Television, 21 Jan 2021", "https://advanced-television.com/2021/01/21/record-numbers-for-bbc-lockdown-learning/"],
    sw20: ["Schools Week, 2020", "https://schoolsweek.co.uk/calls-to-end-bbcs-lockdown-lessons-will-hit-poor-hardest/"],
    ons21: ["ONS, remote schooling 2020 to 2021", "https://www.ons.gov.uk/peoplepopulationandcommunity/educationandchildcare/articles/remoteschoolingthroughthecoronaviruscovid19pandemicengland/april2020tojune2021"],
    cmf: ["Children's Media Foundation, The Future of the BBC, 2026", "https://www.thechildrensmediafoundation.org/archives/18965/the-future-of-the-bbc"],
    yacf: ["BFI, Young Audiences Content Fund final evaluation, Jan 2023", "https://www.bfi.org.uk/news/final-evaluation-findings-young-audiences-content-fund"],
    yacfEnd: ["BFI, closure of the fund", "https://www.bfi.org.uk/get-funding-support/create-films-tv-or-new-formats-storytelling/young-audiences-content-fund/closure-young-audiences-content-fund"],
    microbit: ["Micro:bit Educational Foundation, next gen case study", "https://microbit.org/about/impact/case-studies/bbc-microbit-the-next-gen/"],
    chm: ["Computer History Museum, The BBC Micro", "https://www.computerhistory.org/atchm/the-bbc-micro/"],
    ou: ["Open University, 50 years with the BBC", "https://www.open.ac.uk/blogs/news/around-ou/bbc-honours-ou-in-50th-anniversary-celebrations"],
    schoolsRadio: ["Wikipedia, BBC School Radio", "https://en.wikipedia.org/wiki/BBC_School_Radio"],
    alevel: ["Ofcom letter on A-level Bitesize, 7 Sep 2026", "https://www.ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/information-for-industry/a-level-bbc-bitesize-ma-letter.pdf"],
    bookseller: ["The Bookseller", "https://www.thebookseller.com/news/bbc-bitesize-app-promotion-will-kills-start-ups-and-destroy-jobs-329902"],
    jam: ["The Register, 16 Mar 2007", "https://www.theregister.com/2007/03/16/bbc_jam_shut_down/"],
    jamKs: ["Kidscreen, 2007", "https://kidscreen.com/?p=9156"],
    kids2026: ["Advanced Television, 5 Feb 2026", "https://www.advanced-television.com/2026/02/05/bbc-childrens-education-expanding-reach/"]
  },
  blocks: {
    "learn-stats": { type: "stats", items: [
      { fig: "Over half", label: "of all 4 to 15 year olds use Bitesize each week, the BBC says.", badge: "bbc", src: ["kids26"],
        off: "Bitesize has no paying customer to fall back on. Schools and parents would need a paid service or nothing." },
      { fig: "4x", label: "the children's TV hours the BBC commissions, compared with every other UK broadcaster and streamer put together.", badge: "bbc", src: ["kids26"],
        off: "The biggest commissioner of new UK children's TV goes. What remains is mostly pre-school shows on Channel 5." },
      { fig: "3.5m", label: "children watch Newsround each week in term time.", badge: "bbc", src: ["kids26"],
        off: "No other UK broadcaster makes a daily news programme for children." },
      { fig: "86%", label: "of Bitesize users say it helps them, according to Ofcom's latest report on the BBC.", badge: "counted", src: ["ofcomBBC26"] }
    ] },
    "market-list": { type: "status", title: "Who still pays for new UK children's TV", badge: "bbc", items: [
      { name: "BBC (CBeebies, CBBC)", on: "Commissions about four times the hours of everyone else combined, with 85% of the money spent outside London.", off: "Gone with the funding.", s: "yes", sOff: "no", src: ["kids26"] },
      { name: "ITV", on: "Closed its children's channel and stopped commissioning.", s: "no", src: ["kids26"] },
      { name: "Sky Kids", on: "Ended original children's commissioning.", s: "no", src: ["kids26"] },
      { name: "Channel 4", on: "Has not commissioned children's programmes for decades.", s: "no", src: ["kids26"] },
      { name: "Channel 5 (Milkshake!)", on: "Still commissions, but less than the BBC and mostly for pre-school children.", s: "some", src: ["kids26"] },
      { name: "Netflix, Disney+ and other streamers", on: "Commission some UK children's shows, but not steadily.", s: "some", src: ["kids26"] }
    ], note: "This list comes from a report written by the BBC's own economists, so it is badged as the BBC's figure. The Children's Media Foundation, an independent campaign group, describes the same retreat." },
    "yacf-stats": { type: "stats", items: [
      { fig: "£44.1m", label: "of public money over a three-year pilot, from 2019, for children's TV on channels other than the BBC.", badge: "counted", src: ["yacf"] },
      { fig: "287", label: "hours of new UK children's programmes, across 61 productions, for Sky Kids, Channel 4, ITVX, Milkshake! and others.", badge: "counted", src: ["yacf"] },
      { fig: "0", label: "new rounds since the pilot ended. The government did not renew the fund.", badge: "counted", src: ["yacfEnd"] }
    ] },
    "decline": { type: "bars", title: "Children's TV on public service channels, 2002 to now", badge: "advocacy",
      cap: "Index: 2002 = 100. Figures from the Children's Media Foundation, a campaign group for children's media. The BBC is included in these totals.",
      rows: [
        { label: "Hours of children's TV, 2002", v: 100, fmt: "100" },
        { label: "Hours of children's TV, now", v: 19, fmt: "19" },
        { label: "Real-terms spending, now", v: 50, fmt: "under 50" }
      ], src: ["cmf"] },
    "lockdown-stats": { type: "stats", items: [
      { fig: "5.8m", label: "people used Bitesize in one week of January 2021, during the second school closure.", badge: "bbc", src: ["lock21"] },
      { fig: "5 hours", label: "of lessons every weekday on CBBC and BBC Two from 11 January 2021, for children with no laptop or broadband.", badge: "bbc", src: ["ar2021"],
        off: "Oak National Academy, set up by government in 2020, was online only. No other broadcaster gave its daytime schedule to lessons." },
      { fig: "1.5m+", label: "5 to 16 year olds watched Lockdown Learning on TV.", badge: "bbc", src: ["ar2021"] },
      { fig: "2x", label: "the share of pupils with little or no access to IT in the poorest schools, compared with the best-off.", badge: "counted", src: ["ons21"] }
    ] },
    "history-tl": { type: "timeline", items: [
      { y: "1924", t: "Schools radio begins", d: "BBC broadcasts for schools start, two years after the BBC itself.", src: ["schoolsRadio"] },
      { y: "1971", t: "The Open University goes on air", d: "OU lectures run on BBC Two and radio. The two still make about 35 series a year together, including Blue Planet II and More or Less.", src: ["ou"] },
      { y: "1981", t: "The BBC Micro", d: "The BBC's Computer Literacy Project picks Acorn's computer. Over a million are sold and more than 80% of schools get one. Its designers go on to design the first ARM chip.", src: ["chm"] },
      { y: "2007", t: "BBC Jam closes", d: "The BBC Trust suspends a £150m online learning service after commercial education companies complain to the European Commission.", src: ["jam", "jamKs"], bad: true },
      { y: "2016", t: "The micro:bit", d: "A pocket-sized computer for Year 7 pupils, led by the BBC with partners, later handed to an independent foundation.", src: ["microbit"] },
      { y: "2020", t: "Bitesize Daily", d: "Lessons online every school day from 20 April 2020, nearly 2,000 by the end of the summer term.", src: ["ar2021", "sw20"] },
      { y: "2024", t: "micro:bit for every primary", d: "Free class packs for 8 to 11 year olds. Over 90% of UK primary schools signed up. In an independent evaluation, 87% of teachers said it made them more confident teaching computing.", src: ["microbit"] },
      { y: "2026", t: "A-level Bitesize", d: "Ofcom let the BBC add A-level pages from its archive, after the BBC dropped quizzes and limited science subjects to avoid competing with publishers.", src: ["alevel"] }
    ] },
    "crit": { type: "crit", items: [
      { h: "Most of these numbers are the BBC's own", p: "Bitesize reach, Newsround reach and the 4x figure come from BBC research or a report by its in-house economists. No independent body publishes Bitesize use.", src: ["kids26"] },
      { h: "Publishers say the BBC crowds them out", p: "Commercial education suppliers fought BBC Jam, asked for lockdown lessons to be taken down once schools reopened, and warned Bitesize promotion would hurt start-ups. Supporters of the BBC say poorer pupils would lose most.", src: ["sw20", "bookseller"] },
      { h: "The BBC has cut children's TV too", p: "The 81% fall in children's hours since 2002 includes the BBC's own channels. Ofcom says CBBC and CBeebies reach is only holding steady, and much of children's viewing has moved to YouTube, where the BBC is now putting more of its shows.", src: ["cmf", "ofcomBBC26", "kids2026"] },
      { h: "There are other ways to pay", p: "The Young Audiences Content Fund showed public money can buy children's TV on other channels. The Children's Media Foundation wants a protected children's budget inside the BBC instead. Either needs someone to keep paying.", src: ["yacf", "cmf"] }
    ] }
  }
};
