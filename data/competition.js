/* Data for competition.html ("Fair Play"). Every figure carries its source.
   "lean" (-2 = clearly crowds in, +2 = clearly crowds out) and every "verdict" and
   "without" line are this site's own reading of the evidence, not a finding of any study.
   Checked December 2026. */
(function () {
  var S = {
    ofcomAnnex: ["Ofcom annual report on the BBC 2025/26, annex 1 (p.10, p.12)", "https://www.ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/bbc-annual-report/2026/bbc-annual-report-2025-26-annex-1-4.pdf"],
    ofcomAR: ["Ofcom annual report on the BBC 2025/26 (Nov 2026)", "https://www.ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/bbc-annual-report/2026/bbc-annual-report-2025-26.pdf"],
    pipeline: ["Oliver & Ohlbaum for Everyone TV, PSBs and the Production Pipeline (2026, p.11, p.25)", "https://www.everyonetv.co.uk/sites/default/files/2026-08/PSBs%20and%20the%20Production%20Pipeline.pdf"],
    enders: ["Enders & Barwise, What if there were no BBC TV? (LSE, 2015)", "https://researchonline.lse.ac.uk/id/eprint/80911/1/What%20if%20there%20were%20no%20BBC%20TV_%20_%20LSE%20Media%20Policy%20Project.pdf"],
    oo2016: ["Oliver & Ohlbaum and Oxera for DCMS, BBC market impact assessment (2016, p.8, pp.17–22)", "https://assets.publishing.service.gov.uk/media/5a80a6a840f0b62305b8c5f6/FINAL_-_BBC_market_impact_assessment.pdf"],
    mn26: ["Ofcom Media Nations 2026 (pp.5, 14, 21)", "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2026/media-nations-2026-uk-report.pdf"],
    iplayer: ["Ofcom, BBC iPlayer case study (2020)", "https://www.ofcom.org.uk/tv-radio-and-on-demand/bbc/public-funding-commercial-investment-iplayer-case-study"],
    dab: ["Ofcom decision on new BBC DAB+ stations (2 July 2025)", "https://www.ofcom.org.uk/tv-radio-and-on-demand/bbc/three-new-bbc-dab-stations-given-final-go-ahead--but-not-radio-2-spin-off-or-extended-radio-5-sports-extra"],
    local24: ["Ofcom, Review of local media in the UK, part 2 (29 Nov 2024, pp.3, 9–17)", "https://ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/bbc-annual-report/2024/review-of-local-media-in-the-uk-part-2-report.pdf"],
    pgLocal: ["Press Gazette on Ofcom's local media review (Dec 2024)", "https://pressgazette.co.uk/publishers/regional-newspapers/ofcom-says-bbc-has-become-hindrance-to-local-news-commercial-sector/"],
    ldrs: ["HoldTheFrontPage, BBC Local Democracy Reporting funding", "https://www.holdthefrontpage.co.uk/2024/news/bbc-unveils-6-5pc-funding-increase-for-local-news-scheme"],
    lv2008: ["HoldTheFrontPage, BBC Trust rejects local video plan (Nov 2008)", "https://www.holdthefrontpage.co.uk/2008/news/bbc-trust-rejects-local-video-plan/"],
    kpmg: ["KPMG for the BBC Trust, Does the BBC crowd out private activity? (Oct 2015)", "https://assets.kpmg.com/content/dam/kpmgsites/uk/pdf/2017/02/bbccrowdingwebaccess.pdf"],
    sehl: ["Sehl, Fletcher & Picard, European Journal of Communication (2020)", "https://users.ox.ac.uk/~polf0572/publication/crowding-out/"],
    udris: ["Reuters Institute on Udris et al. (Nov 2024)", "https://reutersinstitute.politics.ox.ac.uk/news/does-public-service-media-crowd-out-private-news-publishers-new-research-says-it-doesnt"],
    news26: ["Ofcom, News consumption in the UK (15 Sept 2026)", "https://www.ofcom.org.uk/media-use-and-attitudes/attitudes-to-news/one-in-five-brits-using-ai-to-keep-up-with-news"],
    bbcEcon: ["BBC, The BBC and creative industries growth (in-house, 2026, p.12)", "https://northeastscreen.org/wp-content/uploads/2026/07/bbc-and-creative-industries-growth-economic-impact-report.pdf"],
    ofcomComp: ["Ofcom, Monitoring the BBC's impact on competition", "https://www.ofcom.org.uk/tv-radio-and-on-demand/bbc/competition"],
    midterm: ["Kent Online on the BBC mid-term review (22 Jan 2024)", "https://www.kentonline.co.uk/kent/news/amp/bbc-ordered-to-work-more-closely-with-local-news-publishers-300456/"],
    green: ["DCMS, BBC Charter Review Green Paper (16 Dec 2025)", "https://www.gov.uk/government/consultations/britains-story-the-next-chapter-the-bbc-royal-charter-review-green-paper-and-public-consultation/britains-story-the-next-chapter-bbc-royal-charter-review-green-paper-and-public-consultation"]
  };

  window.COMP_SRC = S;

  /* Markets, ordered from "crowds in" to "crowds out" on our reading. */
  window.MARKETS = [
    {
      id: "indies", name: "Independent TV producers", lean: -2,
      verdict: "Crowds in",
      stat: { v: "36.3%", l: "of BBC TV hours made by independents in 2025, against a legal minimum of 25%", s: "ofcomAnnex" },
      stat2: { v: "85%", l: "of all UK original TV hours in 2025 were commissioned by public service broadcasters", s: "pipeline" },
      inn: [
        ["The 25% quota and the Terms of Trade mean BBC money flows to outside companies that keep their rights.", "ofcomAnnex"],
        ["By 2025/26, 87% of BBC TV hours were open to competition, up from 77% a year earlier. The target is 100% by the end of 2027.", "ofcomAnnex"],
        ["In a BBC-commissioned survey, 63% of suppliers said they would invest less without a steady stream of BBC work.", "bbcEcon"]
      ],
      out: [
        ["BBC Studios, the BBC's own commercial producer, competes with independents for the same BBC slots. Opening those slots to competition was the answer to that complaint, and the process isn't finished.", "ofcomAnnex"]
      ],
      without: "Analysts estimate first-run UK content spending would fall 25–50% without BBC TV. For every £1 cut from the BBC, at least 49p less would go on new UK programmes. Producers would be chasing fewer commissions, most of them from abroad.",
      withoutS: "enders"
    },
    {
      id: "streamers", name: "Streamers and on-demand", lean: -0.5,
      verdict: "Mostly neutral",
      stat: { v: "15%", l: "of UK original TV hours in 2025 came from streaming services and pay channels combined", s: "pipeline" },
      stat2: { v: "18%", l: "of all in-home video viewing in 2025 went to the BBC (ITV: 11%)", s: "mn26" },
      inn: [
        ["BBC commissions help bring in streamer money. HBO's Industry was financed after a BBC greenlight.", "pipeline"],
        ["Ofcom found iPlayer was unlikely to affect investment by Netflix or Amazon. The pressure runs the other way.", "iplayer"]
      ],
      out: [
        ["The same Ofcom study found a bigger iPlayer could cut revenue at smaller UK services such as All4 and My5. Ofcom allowed the changes, with conditions, because of their public value.", "iplayer"]
      ],
      without: "Global streamers would barely notice. ITV and Channel 4's on-demand services would gain some viewing. The UK-made share of what's on offer would fall, because streamers commission few UK hours.",
      withoutS: "iplayer"
    },
    {
      id: "tv", name: "ITV, Channel 4 and 5", lean: 0.5,
      verdict: "Some crowding out",
      stat: { v: "£33–40m", l: "a year: estimated ad revenue commercial broadcasters lose to BBC One's scheduling, about 1% of their ad income", s: "oo2016" },
      stat2: { v: "£5.2bn", l: "UK TV advertising market in 2025. The BBC takes none of it", s: "mn26" },
      inn: [
        ["Because the BBC carries no adverts, it leaves the whole £5.2bn TV ad market to commercial channels.", "mn26"],
        ["If BBC TV vanished, commercial public service channels' revenue would rise only about 7%, because more airtime would push ad prices down.", "enders"]
      ],
      out: [
        ["A DCMS study found BBC One's mainstream scheduling cost commercial channels £33–40m a year in ad revenue, and could reach £50–60m.", "oo2016"],
        ["Commercial broadcasters' revenues fell from £4.98bn to £4.83bn in 2025, while the BBC kept 18% of viewing.", "mn26"]
      ],
      without: "ITV and Channel 4 would win some viewers and some revenue. But analysts estimate total TV industry revenue would still be about 9% lower, because the licence fee isn't replaced.",
      withoutS: "enders"
    },
    {
      id: "national-news", name: "National news online", lean: 0.5,
      verdict: "Small, disputed",
      stat: { v: "0.2–1.9%", l: "estimated rise in commercial publishers' online revenue if BBC news traffic fell 10%", s: "oo2016" },
      stat2: { v: "80%", l: "of UK adults saw BBC news in the past month, on its own services or on social media", s: "news26" },
      inn: [
        ["A study of all 28 EU countries found \"little to no support\" for the idea that public service media harm commercial news or TV.", "sehl"],
        ["A 2024 Swiss study found people who use public service news read more commercial news, not less.", "udris"]
      ],
      out: [
        ["Publishers argue a free, ad-free BBC site makes it harder to charge for news. The DCMS study couldn't put a number on that effect.", "oo2016"],
        ["Closing the BBC news site entirely might raise commercial online revenue 12–23% (£46–89m), though the authors said that likely overstates it.", "oo2016"]
      ],
      without: "Commercial sites would pick up some traffic and a little revenue. The UK would lose the news source that reaches the most people, leaving more of the field to big platforms and a few commercial groups.",
      withoutS: "news26"
    },
    {
      id: "radio", name: "Commercial radio", lean: 1.2,
      verdict: "Crowds out",
      stat: { v: "4.5–8%", l: "of commercial radio's ad income: what Radio 1, 2 and 5 Live are estimated to cost rivals (£22–38m a year)", s: "oo2016" },
      stat2: { v: "£674m", l: "commercial radio revenue in 2025, up from £651m", s: "mn26" },
      inn: [
        ["Commercial radio is growing anyway. Its revenue rose 3.5% in 2025.", "mn26"],
        ["Ofcom let three new BBC digital stations launch (Radio 1 Dance, Radio 1 Anthems, Radio 3 Unwind), finding limited harm to rivals.", "dab"]
      ],
      out: [
        ["Radio 2 is the clearest overlap, because its mainstream pop is what commercial stations play too. Of all six markets, the evidence of crowding out is strongest in radio.", "oo2016"],
        ["In July 2025 Ofcom blocked a Radio 2 oldies spin-off and longer hours for 5 Sports Extra, saying the harm to commercial rivals, including talkSPORT, outweighed the public value.", "dab"]
      ],
      without: "Commercial stations would gain listeners and ad money, especially from Radio 2. The evidence doesn't say who would replace Radio 3, Radio 4 or local speech radio, and that's our biggest doubt about a pure market.",
      withoutS: "oo2016"
    },
    {
      id: "local", name: "Local news", lean: 1,
      verdict: "Contested",
      stat: { v: "37%", l: "of local news page views went to the BBC in early 2024, up from 26% in 2022", s: "local24" },
      stat2: { v: "165", l: "local democracy reporters funded by the BBC, whose stories go to more than 1,100 outlets", s: "ldrs" },
      inn: [
        ["The BBC pays for 165 local democracy reporters who work inside commercial newsrooms and share their council coverage.", "ldrs"],
        ["Ofcom found \"no significant evidence\" that BBC page views were displacing commercial ones. The decline began before the BBC expanded.", "local24"],
        ["Back in 2008, regulators blocked a £68m BBC local video service for 65 areas because of the harm to local papers.", "lv2008"]
      ],
      out: [
        ["Ofcom called the BBC's online growth part of the \"headwinds\" for local publishers, and said it may be displacing them in some areas.", "pgLocal"],
        ["The BBC's share is over 90% of local page views in Shropshire and the Channel Islands, and under 20% in Kent or Merseyside.", "local24"],
        ["Government now makes Ofcom report every year on the BBC's effect on local news.", "midterm"]
      ],
      without: "Commercial local sites would get more clicks. But the 165 shared reporters would go, and in places with few local titles left there may be nothing to click on.",
      withoutS: "local24"
    }
  ];

  /* Estimated ad revenue lost by rivals, DCMS study (2016). % of each market's ad income. */
  window.CROWD = [
    { k: "TV", lo: 0.9, hi: 1.1, m: "£33–40m a year", note: "BBC One's scheduling" },
    { k: "Radio", lo: 4.5, hi: 8, m: "£22–38m a year", note: "Radio 1, Radio 2 and 5 Live" },
    { k: "News online (BBC traffic down 10%)", lo: 0.2, hi: 1.9, m: "£0.8–7.3m a year", note: "a 10% cut in BBC online traffic" },
    { k: "News online (BBC site closed)", lo: 12, hi: 23, m: "£46–89m a year", note: "closing the whole site; the authors say this likely overstates it" }
  ];

  /* BBC share of local online news page views, UK (Ipsos iris, via Ofcom). */
  window.LOCALSHARE = [
    { y: "2022", v: 26 }, { y: "2023", v: 32 }, { y: "H1 2024", v: 37 }
  ];

  /* The studies, who paid, and what they found. */
  window.STUDIES = [
    { y: 2015, who: "KPMG", paid: "BBC Trust", find: "No clear evidence that BBC changes cut commercial TV viewing, revenue or local newspaper sales. Papers fell 10% a year (2007–14) because of the economy and the internet.", lean: "in", s: "kpmg" },
    { y: 2015, who: "Enders Analysis and Patrick Barwise", paid: "Independent", find: "Without BBC TV, UK first-run content spending would be 25–50% lower. Rivals' gains wouldn't come close to replacing it.", lean: "in", s: "enders" },
    { y: 2016, who: "Oliver & Ohlbaum with Oxera", paid: "DCMS (government)", find: "Modest crowding out: rivals lose about £58–86m a year in ad revenue across TV, radio and online. Radio is hit hardest.", lean: "out", s: "oo2016" },
    { y: 2020, who: "Ofcom economists", paid: "Ofcom (regulator)", find: "A bigger iPlayer could cut revenue at small UK on-demand services, but not at Netflix or Amazon.", lean: "mixed", s: "iplayer" },
    { y: 2020, who: "Sehl, Fletcher and Picard", paid: "Academic (peer-reviewed)", find: "Across all 28 EU countries, \"little to no support\" for public service media crowding out commercial TV or online news.", lean: "in", s: "sehl" },
    { y: 2024, who: "Ofcom", paid: "Ofcom (regulator)", find: "No significant evidence the BBC is displacing local publishers overall, but it is one of their \"headwinds\" and may displace them in some areas.", lean: "mixed", s: "local24" },
    { y: 2024, who: "Udris and others, University of Zurich", paid: "Academic", find: "In Switzerland, public service news users read more commercial news and are no less willing to pay for it.", lean: "in", s: "udris" },
    { y: 2025, who: "Ofcom", paid: "Ofcom (regulator)", find: "A Radio 2 spin-off and longer 5 Sports Extra hours would harm commercial radio more than they'd add. Blocked.", lean: "out", s: "dab" },
    { y: 2026, who: "BBC economists, with a CBI Economics survey", paid: "BBC (in-house)", find: "6 in 10 suppliers say BBC work enabled them to invest, and 63% say they'd invest less without it.", lean: "in", s: "bbcEcon" }
  ];
})();
