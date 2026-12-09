/* World Service page. Figures checked 8 December 2026. Badge kinds: counted, bbc, advocacy, industry, judgement. */
window.TOPIC = {
  state: {
    on: "BBC funding on. Licence fee payers cover about 62% of the World Service, and the Foreign Office pays the rest.",
    off: "BBC funding off. Only the Foreign Office grant is left, about 38% of today's budget, unless the government found more."
  },
  src: {
    nao: ["National Audit Office, World Service savings programmes, Nov 2025", "https://www.nao.org.uk/wp-content/uploads/2025/11/bbc-world-service-saving-programmes-summary.pdf"],
    naoPr: ["NAO press release, 19 Nov 2025", "https://www.nao.org.uk/press-releases/bbc-world-service-achieved-savings-but-sees-a-fall-in-audiences/"],
    gam26: ["Advanced Television on the BBC's global audience figures, 8 Jul 2026", "https://www.advanced-television.com/2026/07/08/bbc-grows-global-audience-to-over-half-a-billion/"],
    aib26: ["AIB, 9 Jul 2026", "https://aib.org.uk/?p=27425"],
    lib: ["House of Commons Library, CDP-2025-0132", "https://commonslibrary.parliament.uk/research-briefings/cdp-2025-0132/"],
    pa26: ["PA via AOL, Mar 2026", "https://www.aol.com/lifestyle/government-increases-bbc-world-funding-220009928.html"],
    national: ["The National, 14 Oct 2024", "https://thenationalnews.com/news/2024/10/14/bbcs-tim-davie-warns-cuts-to-world-service-has-left-a-gap-for-propaganda"],
    arabic: ["Al Jazeera, 27 Jan 2023", "https://www.aljazeera.com/news/2023/1/27/bbc-world-services-ends-arabic-radio-after-85-years"],
    pac: ["The Register on the Public Accounts Committee report, 17 Mar 2026", "https://www.theregister.com/2026/03/17/bbc_world_service_digital_pivot/"],
    polska: ["Advanced Television, May 2025", "https://www.advanced-television.com/2025/05/22/bbc-world-service-to-launch-polish-offering/"]
  },
  blocks: {
    "reach-stats": { type: "stats", items: [
      { fig: "355m", label: "people a week used the World Service in 2025/26, up 14% on the year before, the BBC says.", badge: "bbc", src: ["gam26", "aib26"],
        off: "The Foreign Office grant alone pays for about 38% of today's budget. A service cut to that size could not reach anything like this many people. That is our judgement." },
      { fig: "76%", label: "of its audience lives in countries with little press freedom.", badge: "bbc", src: ["gam26"] },
      { fig: "43", label: "language services, including English, in 2025. 18 of them are now online only, up from 11 in 2022.", badge: "counted", src: ["nao"] }
    ] },
    "reach-bars": { type: "bars", title: "Weekly audience, millions", badge: "counted",
      cap: "2021/22 to 2024/25 from the National Audit Office. 2025/26 is the BBC's own figure. The NAO gives a 47m fall in 2022/23, so that year is about 318m. We found no figure for 2023/24.",
      rows: [
        { label: "2021/22", v: 365, fmt: "365m" },
        { label: "2022/23", v: 318, fmt: "about 318m" },
        { label: "2024/25", v: 313, fmt: "313m" },
        { label: "2025/26 (BBC figure)", v: 355, fmt: "355m" }
      ], max: 400, src: ["nao", "naoPr", "gam26"] },
    "budget": { type: "stack", title: "World Service budget, 2025/26: £358m", badge: "counted",
      parts: [
        { label: "from the licence fee", v: 221, fmt: "£221m", bbc: true },
        { label: "from the Foreign Office", v: 137, fmt: "£137m" }
      ],
      on: "The licence fee pays for 62% and the Foreign Office for 38%.",
      off: "Only the Foreign Office's £137m is left: 38% of the budget. The government has since added £11m a year, which would still leave well under half.",
      src: ["nao", "pa26"] },
    "money-stats": { type: "stats", items: [
      { fig: "21%", label: "real-terms fall in the World Service budget between 2021/22 and 2025/26.", badge: "counted", src: ["nao"] },
      { fig: "+£33m", label: "over three years from April 2026, announced by the Foreign Secretary in March 2026: £11m a year, 8% more than before.", badge: "counted", src: ["pa26"] },
      { fig: "About 80%", label: "of the government's share reportedly comes from the aid budget, which is being cut from 0.5% to 0.3% of national income by 2027.", badge: "counted", src: ["lib"] }
    ] },
    "cuts-tl": { type: "timeline", items: [
      { y: "2014", t: "Moved onto the licence fee", d: "The Foreign Office stops paying and the licence fee takes over. Later the government starts paying part of it again.", src: ["national"], bad: true },
      { y: "2022/23", t: "Radio and TV closures", d: "Radio ends in 13 languages, including Arabic and Indonesian, and TV in 6, including Urdu and Somali. Weekly audience falls 47m, 30m of it from the closures.", src: ["nao"], bad: true },
      { y: "Jan 2023", t: "BBC Arabic radio ends", d: "After 85 years on air.", src: ["arabic"], bad: true },
      { y: "Jan 2025", t: "130 more jobs", d: "Cut to save about £6m a year. By September 2025 about 480 posts had gone altogether.", src: ["lib", "nao"], bad: true },
      { y: "2025", t: "A new language", d: "BBC News Polska opens, the first new language service in seven years.", src: ["polska", "aib26"] },
      { y: "Mar 2026", t: "More government money", d: "An extra £33m over three years from the Foreign Office.", src: ["pa26"] },
      { y: "Jul 2026", t: "Audience grows back", d: "The BBC reports 355m a week, helped by the Ukrainian and Persian services, and by Brazilian and Spanish-language news on TikTok and Instagram.", src: ["gam26"] }
    ] },
    "rivals-bars": { type: "bars", title: "Yearly spending on news for foreign audiences", badge: "bbc",
      cap: "£ million. The Russia and China figure is an estimate given to MPs by Jonathan Munro of BBC News in December 2024, so it is the BBC's own figure.",
      rows: [
        { label: "Russia and China, combined", v: 8000, fmt: "about £8bn" },
        { label: "BBC World Service", v: 358, fmt: "£358m", bbc: true, vOff: 137, fmtOff: "£137m" }
      ], src: ["lib", "national"] },
    "crit": { type: "crit", items: [
      { h: "Cuts by closing things", p: "The National Audit Office found most savings came from closing output. Weak monitoring made it hard to tell what the cuts did to audiences.", src: ["nao"] },
      { h: "Going online only lost viewers", p: "Language services moved online only lost 63% of their audience, MPs on the Public Accounts Committee found.", src: ["pac"] },
      { h: "Why should licence payers fund it?", p: "The World Service serves UK foreign policy and people abroad. Even the BBC's former Director-General Tim Davie said the case is strong for the government to take back responsibility for paying for it.", src: ["national"] },
      { h: "The latest audience figure is the BBC's own", p: "The NAO's checked figures stop at 313m in 2024/25. The 355m for 2025/26 has not yet been checked by anyone outside the BBC.", src: ["naoPr", "gam26"] }
    ] }
  }
};
