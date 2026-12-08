/* Data for "A day with the BBC" on index.html. Figures come from the research report
   (docs/research/what-the-uk-loses.md). "replacement" and every off_text line are this site's
   own judgement; where no sourced alternative exists the text says "No equivalent service found".
   Checked December 2026. */
(function () {
  var AR = { label: "BBC Annual Report 2025/26", url: "https://assets.publishing.service.gov.uk/media/6a55f7fca4890e65cce64ea2/BBC_Annual_Report___Accounts_25_26_accessible__3_.pdf" };
  var OFCOM = { label: "Ofcom, News consumption in the UK 2026", url: "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/online-research/adult-and-childrens-news-consumption-survey-2026/news-consumption-in-the-uk-2026_research-findings.pdf" };
  window.TOUCHPOINTS = [
    { id: "breakfast", criticism: "Radio 1 and Radio 2 overlap heavily with commercial stations, which say 66 to 70% of daytime artist plays are the same.", time: "07:00", service: "Weather and breakfast radio", on_text: "The forecast and the morning headlines while the kettle boils. No adverts.",
      figure: "BBC radio reaches almost 31m adults a week.", confidence: "bbc", replacement: "partial",
      off_text: "Commercial radio and weather apps, with adverts.", sources: [AR] },
    { id: "cbeebies", criticism: "The BBC itself has cut back: public service children's hours have fallen 81% since 2002 (Children's Media Foundation, an advocacy group).", time: "07:45", service: "CBeebies, no adverts", on_text: "UK-made programmes for under-sixes, with nothing to sell them.",
      figure: "After a £44m public fund for children's TV closed, Sky Kids and ITV stopped commissioning new UK shows.", confidence: "counted", replacement: "partial",
      off_text: "YouTube Kids and paid streaming apps, mostly not made in the UK.", sources: [
        { label: "BFI evaluation of the Young Audiences Content Fund", url: "https://www.bfi.org.uk/news/final-evaluation-findings-young-audiences-content-fund" },
        { label: "Advanced Television, Mar 2026", url: "https://www.advanced-television.com/2026/03/03/bbc-report-highlights-steep-decline-in-uk-childrens-content/" }] },
    { id: "localradio", criticism: "The BBC's own 2023 cuts took local radio reach down from 5.3m to 4.7m.", time: "13:00", service: "Local radio", on_text: "Company over lunch for older listeners, plus the local news and which roads are shut.",
      figure: "BBC local radio reaches 4.7m people a week.", confidence: "counted", replacement: "none",
      off_text: "No equivalent service found. Commercial stations are mostly networked music.", sources: [
        { label: "Behind Local News (RAJAR)", url: "https://medium.com/behind-local-news-uk/bbc-local-radio-listener-figures-slump-as-thousands-switch-off-following-drastic-cuts-bbb8c6d4968a" }] },
    { id: "bitesize", criticism: "Education publishers say free BBC lessons undercut their business once schools reopened.", time: "16:30", service: "Bitesize homework help", on_text: "Free revision and homework help for every school year.",
      figure: "5.8m people used Bitesize in one week of the 2021 lockdown.", confidence: "bbc", replacement: "partial",
      off_text: "Paid tutoring apps and free videos of mixed quality.", sources: [
        { label: "Advanced Television, Jan 2021", url: "https://advanced-television.com/2021/01/21/record-numbers-for-bbc-lockdown-learning/" }] },
    { id: "regional", criticism: "Local publishers say BBC local news competes with them for readers and search traffic.", time: "18:30", service: "Regional news", on_text: "News about where you live, from reporters based there.",
      figure: "78% rate BBC regional news accurate on local elections, against 45% for social media.", confidence: "counted", replacement: "partial",
      off_text: "ITV regional news in most areas, and social media feeds.", sources: [OFCOM] },
    { id: "sport", criticism: "The BBC has lost many sports rights, and these cricket figures come from a secondary source.", time: "19:30", service: "Free sport", on_text: "Wimbledon, the Olympics and the big football nights, free to watch.",
      figure: "7.4m watched the free 2005 Ashes at its peak; a Sky-only Test in 2009 drew 1.9m.", confidence: "counted", replacement: "partial",
      off_text: "Some events on ITV, many more behind paywalls.", sources: [
        { label: "The Full Toss (secondary source)", url: "https://www.thefulltoss.com/england-cricket-blog/lost-key-crown-jewels/" }] },
    { id: "drama", criticism: "Many big BBC dramas are now co-funded with streamers, and critics ask who BBC-led growth really benefits.", time: "21:00", service: "Drama", on_text: "British drama, made by British crews, with no ad breaks.",
      figure: "The BBC spent £2.55bn on content in 2025/26.", confidence: "bbc", replacement: "partial",
      off_text: "Streamers and ITV, with fewer UK stories and more adverts or fees.", sources: [AR] },
    { id: "news", criticism: "The Panorama edit was a real failure. Trust in BBC TV news among 16 to 34 year olds fell from 73% to 61%.", time: "22:00", service: "National news", on_text: "The ten o'clock news, checked and regulated.",
      figure: "77% of adults use BBC news.", confidence: "counted", replacement: "yes",
      off_text: "ITV, Channel 4 and Sky News are free to watch.", sources: [OFCOM] },
    { id: "storm", criticism: "The Black Sky plan has been reported but never published, so nobody outside the BBC can check it.", time: "Storm night", service: "FM radio in a power cut", on_text: "When the power and the internet go down, a battery radio still works.",
      figure: "61,500 people lost power in the 2015 Lancaster floods; landlines and FM radio kept working. The BBC reportedly has a \"Black Sky\" plan to keep FM on air.", confidence: "judgement", replacement: "none",
      off_text: "No equivalent service found. Nobody else is obliged to stay on air.", sources: [
        { label: "Security Affairs (reported)", url: "https://securityaffairs.com/202667/cyber-warfare-2/the-bbc-has-a-plan-for-a-black-sky-event-and-it-runs-on-fm-radio.html" }] },
    { id: "world", criticism: "The World Service budget fell 21% in real terms, and savings came mostly from closing language services.", time: "Abroad", service: "World Service", on_text: "Trusted news in more than 40 languages, including where news is censored.",
      figure: "313m people used the World Service each week in 2024/25.", confidence: "counted", replacement: "none",
      off_text: "No equivalent service found. Russian and Chinese state broadcasters move in.", sources: [
        { label: "NAO, World Service savings (Nov 2025)", url: "https://www.nao.org.uk/wp-content/uploads/2025/11/bbc-world-service-saving-programmes-summary.pdf" }] }
  ];
})();
