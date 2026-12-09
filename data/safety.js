/* Emergencies and elections page. Figures checked 8 December 2026. Badge kinds: counted, bbc, advocacy, industry, judgement. */
window.TOPIC = {
  state: {
    on: "BBC funding on. Radio, TV and news stay on air through storms, blackouts and election nights.",
    off: "BBC funding off. No other broadcaster is required to do these jobs, and these audiences would have to go somewhere else."
  },
  src: {
    pg20: ["Press Gazette citing Ofcom, 5 Aug 2020", "https://pressgazette.co.uk/news/demand-for-news-drove-surge-in-tv-viewing-at-start-of-uk-lockdown-ofcom-finds/"],
    ofcomNews: ["Ofcom, News consumption in the UK 2026", "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/online-research/adult-and-childrens-news-consumption-survey-2026/news-consumption-in-the-uk-2026_research-findings.pdf"],
    ofcomTrust: ["Ofcom, Trust in BBC News 2026", "https://www.ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/bbc-annual-report/2026/trust-in-bbc-news-report.pdf"],
    dcms: ["DCMS and Ipsos, Value of BBC News, Dec 2025", "https://www.gov.uk/government/publications/value-of-bbc-news/value-of-bbc-news"],
    blacksky: ["Security Affairs, 9 Nov 2026, summarising BBC News reporting", "https://securityaffairs.com/202667/cyber-warfare-2/the-bbc-has-a-plan-for-a-black-sky-event-and-it-runs-on-fm-radio.html"],
    ads: ["ADS Advance on the Black Sky plan", "https://www.adsadvance.co.uk/bbc-black-sky-emergency-plans/"],
    prepare: ["UK government, Prepare: get ready for emergencies", "https://prepare.campaign.gov.uk/get-prepared-for-emergencies"],
    cabinet: ["Digital Radio Action Plan report on emergency communications, Feb 2013", "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/136351/Emergency_Communications_1_.pdf"],
    whaley: ["RadioToday, Aug 2019", "https://radiotoday.co.uk/2019/08/how-bbc-local-radio-covered-the-whaley-bridge-incident/"],
    dennis: ["RadioToday, Feb 2020", "https://radiotoday.co.uk/2020/02/extra-hours-at-bbc-local-radio-during-storm-dennis/"],
    christoph: ["RadioToday, Jan 2021", "https://radiotoday.co.uk/2021/01/bbc-radio-manchester-stays-local-for-storm-christoph/"],
    lrcuts: ["RadioToday, 31 Oct 2022", "https://radiotoday.co.uk/2022/10/major-cuts-in-jobs-and-local-shows-planned-for-local-bbc-radio/"],
    yp: ["Yorkshire Post, Dec 2011", "https://www.yorkshirepost.co.uk/news/politics/radio-cuts-could-affect-crisis-plans-1913048"],
    abu: ["ABU, 22 Dec 2011", "https://www.abu.org.my/2011/12/22/bbc-cuts-may-threaten-emergency-advice-messages/"],
    election24: ["Press Gazette, 5 Jul 2024", "https://pressgazette.co.uk/publishers/broadcast/election-tv-ratings-bbc-is-clear-winner-but-channel-4-doubles-2019-audience/"],
    verify: ["NewscastStudio, May 2023", "https://www.newscaststudio.com/2023/05/23/bbc-verify-launch"],
    unherd: ["UnHerd, Nov 2024", "https://unherd.com/2024/11/who-verifies-bbc-verify/"],
    fullfact: ["Full Fact on the Southport misinformation", "https://fullfact.org/news/misinformation-southport-stabbings/"],
    dnr26: ["Reuters Institute, Digital News Report 2026, UK", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/united-kingdom"],
    aj: ["Al Jazeera, 10 Nov 2025", "https://www.aljazeera.com/news/2025/11/10/why-have-bbc-bosses-resigned-over-a-trump-speech-edit"],
    gaza: ["Ofcom, 17 Oct 2025", "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards/ofcom-investigation-finds-bbc-gaza-documentary-in-breach-of-broadcasting-code"],
    yougov: ["YouGov, 10 Nov 2025", "https://yougov.com/en-gb/articles/53363-is-the-bbc-biased-what-the-public-think-following-the-davie-and-turness-resignations"]
  },
  blocks: {
    "crisis-stats": { type: "stats", items: [
      { fig: "82%", label: "of people used the BBC for news about COVID-19 in the first week of lockdown in 2020, more than any other source.", badge: "counted", src: ["pg20"],
        off: "People would still find news, scattered across more places, with no one broadcaster everybody knows to turn to." },
      { fig: "18.7m", label: "watched the Prime Minister's lockdown address on BBC One on 23 March 2020, out of 28m across seven channels.", badge: "counted", src: ["pg20"] },
      { fig: "81%", label: "of people say BBC News responds quickly to events. In focus groups, people said they turn to it when a big story breaks.", badge: "counted", src: ["dcms"] }
    ] },
    "blackout-list": { type: "status", title: "What still works if the power goes for days", badge: "judgement", items: [
      { name: "A battery or wind-up radio", on: "The government tells every household to keep one for updates during a power cut.", s: "yes", src: ["prepare"] },
      { name: "The BBC's reported \"Black Sky\" plan", on: "About 100 staff, an emergency studio with fuel, water and food for at least three days, and FM transmitters on diesel generators. Reported, not published.", off: "No BBC plan. We found no report of a plan like this from any commercial broadcaster.", s: "yes", sOff: "no", src: ["blacksky", "ads"] },
      { name: "Government emergency messages", on: "The BBC \"has always had a key role\" in telling the public what to do in an emergency, says a 2013 government report. That means national and local radio.", off: "The government would need another broadcaster willing and able to do it.", s: "yes", sOff: "some", src: ["cabinet"] },
      { name: "Copper landlines", on: "Kept working in past floods because they carry their own power. The copper network is due to close on 31 January 2027.", s: "some", src: ["blacksky"] }
    ], note: "BBC journalists described the Black Sky plan in November 2026. It has not been published, so nobody outside can check it. The dots are our judgement." },
    "storms-tl": { type: "timeline", items: [
      { y: "2011", t: "Councils warn about local radio cuts", d: "The Local Government Association warned that BBC plans to cut local radio could put flood, snow and accident warnings at risk.", src: ["yp", "abu"], bad: true },
      { y: "2019", t: "Whaley Bridge dam", d: "BBC Radio Manchester, Derby and Sheffield broadcast through the night as the town was evacuated.", src: ["whaley"] },
      { y: "2020", t: "Storm Dennis", d: "From Cumbria to Kent, BBC local stations ripped up their schedules or stayed on late with flood updates.", src: ["dennis"] },
      { y: "2021", t: "Storm Christoph", d: "BBC Radio Manchester stayed live and local all night while people were offered shelter from the floods. Normally it would have handed over to 5 Live.", src: ["christoph"] },
      { y: "2023", t: "Afternoons shared", d: "This time the cut is the BBC's own. From 2pm to 6pm, its 39 local stations in England now share 18 regional shows.", src: ["lrcuts"], bad: true }
    ] },
    "election-bars": { type: "bars", title: "General election night, 4 July 2024", badge: "counted",
      cap: "Average viewers from about 9.50pm to 2am, millions. Sky News drew 2.5m across the night, counted differently, so it isn't shown.",
      rows: [
        { label: "BBC One", v: 2.9, fmt: "2.9m", bbc: true, fmtOff: "gone" },
        { label: "ITV", v: 0.84, fmt: "0.84m" },
        { label: "Channel 4", v: 0.664, fmt: "0.66m" }
      ], src: ["election24"] },
    "election-stats": { type: "stats", items: [
      { fig: "74%", label: "rated election news on the BBC's main TV bulletin accurate, against 45% for election news on social media (local elections, 2026).", badge: "counted", src: ["ofcomNews"] },
      { fig: "7.3m", label: "people watched election news across all channels at 10pm in 2024, down from 9.9m in 2019. More of the night has moved online.", badge: "counted", src: ["election24"] }
    ] },
    "reach-bars": { type: "bars", title: "Who people get news from", badge: "counted",
      cap: "Share of UK adults using each provider's news, 2026. BBC rises to 80% if BBC clips seen on social media are counted.",
      rows: [
        { label: "BBC", v: 77, fmt: "77%", bbc: true, fmtOff: "0%" },
        { label: "ITV", v: 50, fmt: "50%" },
        { label: "Sky", v: 32, fmt: "32%" },
        { label: "Global (LBC and others)", v: 32, fmt: "32%" }
      ], max: 100, src: ["ofcomNews"] },
    "verify-stats": { type: "stats", items: [
      { fig: "About 60", label: "journalists in BBC Verify, set up in May 2023 to check claims, video and satellite images.", badge: "bbc", src: ["verify"] },
      { fig: "77%", label: "of UK adults worry about what is real and fake online, and 73% distrust news on social media.", badge: "counted", src: ["dnr26"] },
      { fig: "80%", label: "of 12 to 15 year olds trust BBC news, against 45% for news on TikTok. Small sample.", badge: "counted", src: ["ofcomNews"] }
    ] },
    "trust-bars": { type: "bars", title: "Trust is slipping", badge: "counted",
      cap: "Share of all adults rating BBC News highly, from the BBC's own tracking as reported by Ofcom, 2021/22 and 2025/26.",
      rows: [
        { label: "Accurate, 2021/22", v: 63, fmt: "63%" },
        { label: "Accurate, 2025/26", v: 56, fmt: "56%" },
        { label: "Trustworthy, 2021/22", v: 63, fmt: "63%" },
        { label: "Trustworthy, 2025/26", v: 55, fmt: "55%" },
        { label: "Impartial, 2021/22", v: 51, fmt: "51%" },
        { label: "Impartial, 2025/26", v: 45, fmt: "45%" }
      ], max: 100, note: "Trust in BBC TV news among 16 to 34 year olds fell from 73% in 2018 to 61% in 2026, and among C2DE adults from 72% to 61%. Other public service broadcasters fell too.", src: ["ofcomTrust"] },
    "crit": { type: "crit", items: [
      { h: "Serious editorial failures", p: "A Panorama edit of a Donald Trump speech, which the BBC accepted was misleading, led to the resignations of the Director-General and the head of BBC News in November 2025. Weeks earlier Ofcom found a BBC Gaza documentary \"materially misleading\".", src: ["aj", "gaza"] },
      { h: "Trust depends on politics", p: "73% of Reform UK voters and 52% of Conservative voters told YouGov the BBC is too left-wing. 31% of Labour voters said it is too right-wing.", src: ["yougov"] },
      { h: "The BBC cut its own local radio", p: "The afternoon programmes that covered storms locally are now shared across whole regions. Councils warned about exactly this in 2011.", src: ["lrcuts", "yp"] },
      { h: "Hard to check", p: "The Black Sky plan is reported, not published. We found no independent study of what BBC Verify achieves, and critics ask who checks its work.", src: ["blacksky", "unherd"] }
    ] }
  }
};
