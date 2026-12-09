/* Knock-on: UK production companies and hubs, and how much they grew from BBC commissions.
   Facts are compiled from the sources listed on each entry (checked Dec 2026).
   "dep" and the "without" line are this site's own judgement, not a measured fact:
     core  = breakthrough and core hits were BBC commissions, or the founders were built by the BBC
     big   = the BBC was one of its biggest clients or gave it a signature hit, but it began or grew elsewhere too
     small = started and mostly grew on other channels; the BBC is one client among several
   Show "bbc": true means a BBC commission or BBC-led co-production. */
window.STUDIOS = [
  {
    id: "kudos", name: "Kudos", founded: 1992, city: "London", dep: "core",
    who: "Founded by Stephen Garrett.",
    brk: "Spooks, BBC One, 2002",
    shows: [
      { t: "Spooks", y: 2002, ch: "BBC One", bbc: true },
      { t: "Life on Mars", y: 2006, ch: "BBC One", bbc: true },
      { t: "Broadchurch", y: 2013, ch: "ITV" },
      { t: "Humans", y: 2015, ch: "Channel 4" },
      { t: "Utopia", y: 2013, ch: "Channel 4" },
      { t: "Tin Star", y: 2017, ch: "Sky Atlantic" }
    ],
    owner: "Banijay", ownerGroup: "banijay",
    ownerNote: "Sold to Shine in 2006 (about £35m), then News Corp (2011), Endemol Shine (2015) and Banijay (2020).",
    without: "Spooks and Life on Mars made Kudos's name. The ITV, Channel 4 and Sky hits came a decade later. Another channel might have backed it, but its break was BBC money.",
    src: [["Wikipedia: Kudos", "https://en.wikipedia.org/wiki/Kudos_(production_company)"]]
  },
  {
    id: "bad-wolf", name: "Bad Wolf", founded: 2015, city: "Cardiff", dep: "core",
    who: "Founded by Jane Tranter and Julie Gardner, the BBC drama executives who relaunched Doctor Who in 2005.",
    brk: "His Dark Materials, BBC One with HBO, 2019",
    shows: [
      { t: "His Dark Materials", y: 2019, ch: "BBC One / HBO", bbc: true },
      { t: "Doctor Who", y: 2023, ch: "BBC One / Disney+", bbc: true },
      { t: "Industry", y: 2020, ch: "BBC Two / HBO", bbc: true },
      { t: "A Discovery of Witches", y: 2018, ch: "Sky One" },
      { t: "I Hate Suzie", y: 2020, ch: "Sky Atlantic" },
      { t: "Lady in the Lake", y: 2024, ch: "Apple TV+" }
    ],
    owner: "Sony Pictures Television", ownerGroup: "sony",
    ownerNote: "Sony took a majority stake in October 2021 and bought out HBO and Sky that December. Runs Wolf Studios Wales, opened in Cardiff in 2017.",
    without: "Its founders learned their trade running BBC drama, and its biggest shows are BBC co-productions. Without that, the Cardiff studio and its crews would most likely not exist in this form.",
    src: [["Wikipedia: Bad Wolf", "https://en.wikipedia.org/wiki/Bad_Wolf_(production_company)"], ["Hollywood Reporter, 2021", "https://www.hollywoodreporter.com/tv/tv-news/sony-buys-bad-wolf-his-dark-materials-1235055400/"]]
  },
  {
    id: "left-bank", name: "Left Bank Pictures", founded: 2007, city: "London", dep: "core",
    who: "Founded by Andy Harries, Francis Hopkinson and Marigo Kehoe. BBC Worldwide paid £1m for a 25% stake at launch.",
    brk: "Wallander, BBC One, 2008",
    shows: [
      { t: "Wallander", y: 2008, ch: "BBC One", bbc: true },
      { t: "Strike Back", y: 2010, ch: "Sky One" },
      { t: "Outlander", y: 2014, ch: "Starz" },
      { t: "The Crown", y: 2016, ch: "Netflix" }
    ],
    owner: "Sony Pictures Television", ownerGroup: "sony",
    ownerNote: "Sony bought a majority in 2012. BBC Worldwide's stake fell to 12.2%.",
    without: "The BBC was its first investor and its first client. The Crown, Netflix's flagship British drama, came from a company the licence fee helped start.",
    src: [["Wikipedia: Left Bank Pictures", "https://en.wikipedia.org/wiki/Left_Bank_Pictures"]]
  },
  {
    id: "love", name: "Love Productions", founded: 2004, city: "London", dep: "core",
    who: "Founded by Richard McKerrow and Anna Beattie.",
    brk: "The Great British Bake Off, BBC Two, 2010",
    shows: [
      { t: "The Great British Bake Off", y: 2010, ch: "BBC Two, then BBC One", bbc: true },
      { t: "The Great British Sewing Bee", y: 2013, ch: "BBC Two", bbc: true },
      { t: "The Great Pottery Throw Down", y: 2015, ch: "BBC Two", bbc: true },
      { t: "Benefits Street", y: 2014, ch: "Channel 4" },
      { t: "Bake Off (after the move)", y: 2017, ch: "Channel 4" },
      { t: "The Piano", y: 2023, ch: "Channel 4" }
    ],
    owner: "Sky (Comcast)", ownerGroup: "comcast",
    ownerNote: "Sky bought 70% in 2014 and the rest in 2020.",
    without: "The BBC grew Bake Off from a BBC Two cookery show to the biggest show on TV. Because the producer, not the BBC, owned the format, it moved to Channel 4 in 2017. That is the Terms of Trade working as designed.",
    src: [["Wikipedia: Love Productions", "https://en.wikipedia.org/wiki/Love_Productions"], ["The Conversation, 2016", "https://theconversation.com/the-bbc-helped-great-british-bake-off-to-rise-but-it-doesnt-own-the-recipe-66239"]]
  },
  {
    id: "world", name: "World Productions", founded: 1990, city: "London", dep: "core",
    who: "Founded by Tony Garnett, who produced Cathy Come Home at the BBC in 1966.",
    brk: "Ballykissangel, BBC One, 1996",
    shows: [
      { t: "Ballykissangel", y: 1996, ch: "BBC One", bbc: true },
      { t: "Line of Duty", y: 2012, ch: "BBC Two, then BBC One", bbc: true },
      { t: "Bodyguard", y: 2018, ch: "BBC One (Netflix abroad)", bbc: true },
      { t: "Vigil", y: 2021, ch: "BBC One", bbc: true }
    ],
    owner: "ITV Studios", ownerGroup: "itv",
    ownerNote: "ITV bought a majority in 2017.",
    without: "Almost every hit it has had was a BBC commission. The company would be a fraction of its size, and ITV would have bought something smaller.",
    src: [["Wikipedia: World Productions", "https://en.wikipedia.org/wiki/World_Productions"]]
  },
  {
    id: "silverback", name: "Silverback Films", founded: 2012, city: "Bristol", dep: "core",
    who: "Founded by Alastair Fothergill and Keith Scholey. Fothergill joined the BBC Natural History Unit in 1983, ran it from 1992 to 1998, and produced The Blue Planet and Planet Earth.",
    brk: "Its founders' BBC series, then The Hunt, BBC One, 2015",
    shows: [
      { t: "The Blue Planet (founder, at the BBC)", y: 2001, ch: "BBC One", bbc: true },
      { t: "Planet Earth (founder, at the BBC)", y: 2006, ch: "BBC One", bbc: true },
      { t: "The Hunt", y: 2015, ch: "BBC One", bbc: true },
      { t: "Our Planet", y: 2019, ch: "Netflix" },
      { t: "A Life on Our Planet", y: 2020, ch: "Netflix" },
      { t: "The Dinosaurs", y: 2026, ch: "Netflix" }
    ],
    owner: "Banijay", ownerGroup: "banijay",
    ownerNote: "All3Media from 2020; part of Banijay since the 2026 merger.",
    without: "The skills, the people and Bristol's wildlife-filming cluster were built inside the BBC Natural History Unit. Netflix's Our Planet hired that expertise ready-made.",
    src: [["Wikipedia: Silverback Films", "https://en.wikipedia.org/wiki/Silverback_Films"], ["Wikipedia: Alastair Fothergill", "https://en.wikipedia.org/wiki/Alastair_Fothergill"]]
  },
  {
    id: "hartswood", name: "Hartswood Films", founded: 1979, city: "London and Cardiff", dep: "big",
    who: "Founded by Beryl Vertue. Opened a Cardiff office in 2009, next to the BBC's drama studios.",
    brk: "Men Behaving Badly: ITV in 1992, then BBC One from 1994",
    shows: [
      { t: "Men Behaving Badly (series 1-2)", y: 1992, ch: "ITV" },
      { t: "Men Behaving Badly (series 3-6)", y: 1994, ch: "BBC One", bbc: true },
      { t: "Coupling", y: 2000, ch: "BBC Two", bbc: true },
      { t: "Sherlock", y: 2010, ch: "BBC One", bbc: true },
      { t: "Dracula", y: 2020, ch: "BBC One / Netflix", bbc: true }
    ],
    owner: "ITV Studios", ownerGroup: "itv",
    ownerNote: "ITV bought a majority in July 2024.",
    without: "Men Behaving Badly became a hit after it moved to BBC One. Sherlock, its biggest global seller, was a BBC Wales commission. Hartswood would exist, but much smaller.",
    src: [["Wikipedia: Hartswood Films", "https://en.wikipedia.org/wiki/Hartswood_Films"], ["Wikipedia: Men Behaving Badly", "https://en.wikipedia.org/wiki/Men_Behaving_Badly"]]
  },
  {
    id: "tiger", name: "Tiger Aspect", founded: 1993, city: "London", dep: "big",
    who: "Founded by Peter Bennett-Jones (as Tiger Television in 1988, merged with Aspect in 1993).",
    brk: "Mr Bean on ITV (1990), then The Vicar of Dibley, BBC One, 1994",
    shows: [
      { t: "Mr Bean", y: 1990, ch: "ITV" },
      { t: "The Vicar of Dibley", y: 1994, ch: "BBC One", bbc: true },
      { t: "Charlie and Lola", y: 2005, ch: "CBeebies", bbc: true },
      { t: "Peaky Blinders", y: 2013, ch: "BBC Two, then BBC One", bbc: true },
      { t: "Fortitude", y: 2015, ch: "Sky Atlantic" },
      { t: "Travels with My Father", y: 2017, ch: "Netflix" }
    ],
    owner: "Banijay", ownerGroup: "banijay",
    ownerNote: "IMG bought it in 2006, then Endemol in 2009. Part of Banijay since 2020.",
    without: "It started on ITV, so it would probably exist. But its longest-running sitcom and its biggest drama, Peaky Blinders, were both BBC commissions.",
    src: [["Wikipedia: Tiger Aspect", "https://en.wikipedia.org/wiki/Tiger_Aspect_Productions"]]
  },
  {
    id: "hat-trick", name: "Hat Trick Productions", founded: 1986, city: "London", dep: "big",
    who: "Founded by Rory McGrath, Jimmy Mulville and Denise O'Donoghue.",
    brk: "Chelmsford 123 on Channel 4 (1988), then Have I Got News For You, BBC Two, 1990",
    shows: [
      { t: "Have I Got News For You", y: 1990, ch: "BBC Two, then BBC One", bbc: true },
      { t: "Father Ted", y: 1995, ch: "Channel 4" },
      { t: "Derry Girls", y: 2018, ch: "Channel 4" },
      { t: "Trigger Point", y: 2022, ch: "ITV" }
    ],
    owner: "Independent", ownerGroup: "indie",
    ownerNote: "Still founder-controlled. Sale talks with All3Media and Fremantle were reported in 2022.",
    without: "Channel 4 gave it its first commission and its best-known sitcoms. Have I Got News For You, its longest runner, has been on the BBC for over 35 years.",
    src: [["Wikipedia: Hat Trick", "https://en.wikipedia.org/wiki/Hat_Trick_Productions"], ["Deadline, Dec 2022", "https://uk.news.yahoo.com/hat-trick-productions-courts-sale-075900066.html"]]
  },
  {
    id: "mammoth", name: "Mammoth Screen", founded: 2007, city: "London", dep: "big",
    who: "Founded by Michele Buck and Damien Timmer.",
    brk: "Bonekickers (BBC One) and Lost in Austen (ITV), both 2008",
    shows: [
      { t: "Bonekickers", y: 2008, ch: "BBC One", bbc: true },
      { t: "Lost in Austen", y: 2008, ch: "ITV" },
      { t: "Poldark", y: 2015, ch: "BBC One", bbc: true },
      { t: "Victoria", y: 2016, ch: "ITV" },
      { t: "The Serpent", y: 2021, ch: "BBC One / Netflix", bbc: true }
    ],
    owner: "ITV Studios", ownerGroup: "itv",
    ownerNote: "ITV bought it in 2015.",
    without: "Split between BBC and ITV from day one. Poldark was its biggest hit, but it could have grown on ITV alone.",
    src: [["Wikipedia: Mammoth Screen", "https://en.wikipedia.org/wiki/Mammoth_Screen"]]
  },
  {
    id: "wall-to-wall", name: "Wall to Wall", founded: 1987, city: "London", dep: "big",
    who: "Co-founded by Jane Root, who later ran BBC Two.",
    brk: "Who Do You Think You Are? and New Tricks, BBC One, 2004",
    shows: [
      { t: "Who Do You Think You Are?", y: 2004, ch: "BBC One", bbc: true },
      { t: "New Tricks", y: 2004, ch: "BBC One", bbc: true },
      { t: "The Voice UK", y: 2012, ch: "BBC One", bbc: true },
      { t: "Long Lost Family", y: 2011, ch: "ITV" },
      { t: "Child Genius", y: 2013, ch: "Channel 4" }
    ],
    owner: "Warner Bros. Discovery", ownerGroup: "wbd",
    ownerNote: "Joined Shed Media in 2007, now Warner Bros. Television Studios UK.",
    without: "Its formats sold abroad on the back of BBC One runs. It also makes for ITV, Channel 4 and US networks, so it would survive smaller.",
    src: [["Wikipedia: Wall to Wall", "https://en.wikipedia.org/wiki/Wall_to_Wall_(production_company)"]]
  },
  {
    id: "lambert", name: "Studio Lambert", founded: 2008, city: "London and Manchester", dep: "big",
    who: "Founded by Stephen Lambert.",
    brk: "Gogglebox, Channel 4, 2013",
    shows: [
      { t: "Gogglebox", y: 2013, ch: "Channel 4" },
      { t: "Race Across the World", y: 2019, ch: "BBC Two, then BBC One", bbc: true },
      { t: "The Traitors", y: 2022, ch: "BBC One", bbc: true },
      { t: "Squid Game: The Challenge", y: 2023, ch: "Netflix" }
    ],
    owner: "Banijay", ownerGroup: "banijay",
    ownerNote: "All3Media from 2012; part of Banijay since the 2026 merger.",
    without: "Its break came on Channel 4. The Traitors, now its biggest show, was a BBC One gamble on a Dutch format.",
    src: [["Wikipedia: Studio Lambert", "https://en.wikipedia.org/wiki/Studio_Lambert"]]
  },
  {
    id: "aardman", name: "Aardman", founded: 1972, city: "Bristol", dep: "big",
    who: "Founded by Peter Lord and David Sproxton. Their first work was animation for the BBC children's series Vision On.",
    brk: "Morph on the BBC's Take Hart (1977), then Wallace & Gromit",
    shows: [
      { t: "Vision On animations", y: 1972, ch: "BBC", bbc: true },
      { t: "Morph", y: 1977, ch: "BBC (Take Hart)", bbc: true },
      { t: "The Wrong Trousers", y: 1993, ch: "BBC Two", bbc: true },
      { t: "Chicken Run", y: 2000, ch: "Cinema (DreamWorks)" },
      { t: "Chicken Run: Dawn of the Nugget", y: 2023, ch: "Netflix" },
      { t: "Vengeance Most Fowl", y: 2024, ch: "BBC One / Netflix", bbc: true }
    ],
    owner: "Employee-owned", ownerGroup: "employee",
    ownerNote: "The founders handed majority ownership to staff in 2018. About 230 staff in 2025.",
    without: "BBC children's TV paid for its first work and gave Morph and Wallace & Gromit a home. Hollywood studios and Netflix came later.",
    src: [["Wikipedia: Aardman", "https://en.wikipedia.org/wiki/Aardman_Animations"]]
  },
  {
    id: "ragdoll", name: "Ragdoll", founded: 1984, city: "Oxfordshire", dep: "big",
    who: "Founded by Anne Wood, an ITV children's producer.",
    brk: "Rosie and Jim on ITV, then Teletubbies, BBC Two, 1997",
    shows: [
      { t: "Rosie and Jim", y: 1990, ch: "ITV" },
      { t: "Teletubbies", y: 1997, ch: "BBC Two", bbc: true },
      { t: "In the Night Garden", y: 2007, ch: "CBeebies", bbc: true }
    ],
    owner: "WildBrain (catalogue)", ownerGroup: "wildbrain",
    ownerNote: "DHX Media, now Canada's WildBrain, bought most of the catalogue, including Teletubbies, for £17.4m in 2013.",
    without: "Teletubbies sold around the world after the BBC commissioned it. The rights now earn money for a Canadian company.",
    src: [["Wikipedia: Ragdoll Productions", "https://en.wikipedia.org/wiki/Ragdoll_Productions"]]
  },
  {
    id: "red", name: "Red Production Company", founded: 1998, city: "Manchester", dep: "big",
    who: "Founded by Nicola Shindler.",
    brk: "Queer as Folk, Channel 4, 1999",
    shows: [
      { t: "Queer as Folk", y: 1999, ch: "Channel 4" },
      { t: "Last Tango in Halifax", y: 2012, ch: "BBC One", bbc: true },
      { t: "Happy Valley", y: 2014, ch: "BBC One", bbc: true },
      { t: "It's a Sin", y: 2021, ch: "Channel 4" }
    ],
    owner: "StudioCanal (closed)", ownerGroup: "canal",
    ownerNote: "StudioCanal, part of France's Canal+, bought a majority in 2013 and shut the company in 2025.",
    without: "Channel 4 launched it. Its biggest BBC hits, Happy Valley and Last Tango, came later. A foreign owner closed it anyway. BBC commissions are no guarantee that a company survives.",
    src: [["Wikipedia: Red Production Company", "https://en.wikipedia.org/wiki/Red_Production_Company"], ["Screen Daily, 2025", "https://www.screendaily.com/news/studiocanal-shuts-its-a-sin-producer-red-production-company/5205690.article"]]
  },
  {
    id: "sid-gentle", name: "Sid Gentle Films", founded: null, city: "London", dep: "big",
    who: "Founded by Sally Woodward Gentle.",
    brk: "The Durrells (ITV), then Killing Eve, BBC America, 2018",
    shows: [
      { t: "The Durrells", y: 2016, ch: "ITV" },
      { t: "Killing Eve", y: 2018, ch: "BBC America / BBC One", bbc: true },
      { t: "Rain Dogs", y: 2023, ch: "BBC One / HBO", bbc: true },
      { t: "Extraordinary", y: 2023, ch: "Disney+" }
    ],
    owner: "BBC Studios", ownerGroup: "bbcs",
    ownerNote: "BBC Studios bought 51% in 2018 and the rest in 2022.",
    without: "Now owned by the BBC's commercial arm, so profits from its Disney+ and ITV shows flow back to the BBC.",
    src: [["Hollywood Reporter, 2022", "https://www.hollywoodreporter.com/tv/tv-news/sid-gentle-bbc-studios-buy-1235242649/"]]
  },
  {
    id: "clerkenwell", name: "Clerkenwell Films", founded: 1998, city: "London", dep: "small",
    who: "Founded by Murray Ferguson and actor John Hannah.",
    brk: "Misfits, E4, 2009",
    shows: [
      { t: "Misfits", y: 2009, ch: "E4" },
      { t: "The End of the F***ing World", y: 2017, ch: "Channel 4 / Netflix" },
      { t: "Baby Reindeer", y: 2024, ch: "Netflix" }
    ],
    owner: "BBC Studios", ownerGroup: "bbcs",
    ownerNote: "BBC Studios bought all of it in 2021.",
    without: "The BBC played no part in its rise, which came on E4 and Netflix. But BBC Studios now owns it, so Baby Reindeer's profits help fund the BBC.",
    src: [["Wikipedia: Clerkenwell Films", "https://en.wikipedia.org/wiki/Clerkenwell_Films"], ["Wikipedia: BBC Studios", "https://en.wikipedia.org/wiki/BBC_Studios"]]
  },
  {
    id: "lime", name: "Lime Pictures", founded: 1982, city: "Liverpool", dep: "small",
    who: "Founded as Mersey Television by Phil Redmond, who had created the BBC's Grange Hill in 1978.",
    brk: "Brookside, Channel 4, 1982",
    shows: [
      { t: "Grange Hill (Redmond as writer)", y: 1978, ch: "BBC One", bbc: true },
      { t: "Brookside", y: 1982, ch: "Channel 4" },
      { t: "Hollyoaks", y: 1995, ch: "Channel 4" },
      { t: "Grange Hill (made in Liverpool)", y: 2003, ch: "BBC One", bbc: true }
    ],
    owner: "Banijay", ownerGroup: "banijay",
    ownerNote: "All3Media bought it in 2005 and renamed it in 2006; part of Banijay since 2026.",
    without: "A Channel 4 company through and through. We include it because the BBC is not the only launchpad. Channel 4 was built to commission independents.",
    src: [["Wikipedia: Lime Pictures", "https://en.wikipedia.org/wiki/Lime_Pictures"]]
  }
];

window.OWNERS = {
  banijay: { label: "Banijay", where: "France", foreign: true },
  sony: { label: "Sony Pictures Television", where: "Japan / US", foreign: true },
  comcast: { label: "Sky / Comcast", where: "US", foreign: true },
  wbd: { label: "Warner Bros. Discovery", where: "US", foreign: true },
  wildbrain: { label: "WildBrain", where: "Canada", foreign: true },
  canal: { label: "Canal+ / StudioCanal", where: "France", foreign: true },
  itv: { label: "ITV Studios", where: "UK", foreign: false },
  bbcs: { label: "BBC Studios", where: "UK, owned by the BBC", foreign: false },
  indie: { label: "Independent", where: "UK", foreign: false },
  employee: { label: "Employee-owned", where: "UK", foreign: false }
};

window.HUBS = [
  {
    id: "salford", name: "Salford, MediaCityUK", since: "2011",
    big: "4,600", bigWhat: "new jobs at MediaCityUK from 2011 to 2016. About 2,000 were BBC staff who moved; about 1,400 were net new jobs.",
    detail: "BBC Sport, Children's, Breakfast and Radio 5 Live moved in from 2011. About 2,700 BBC staff work there (2023). ITV followed, moving Coronation Street to the site in 2013, and dock10 runs eight TV studios.",
    off: "The BBC was the anchor tenant. Without it, ITV and the service companies would have had less reason to come, and the site would likely be much smaller.",
    src: [["Wikipedia: MediaCityUK (Centre for Cities 2017)", "https://en.wikipedia.org/wiki/MediaCityUK"]]
  },
  {
    id: "cardiff", name: "Cardiff, Roath Lock", since: "2011",
    big: "500–600", bigWhat: "people the BBC's Roath Lock drama studios were built to hold, across about 16,300 m² of stages.",
    detail: "Opened in September 2011. Home to Casualty and S4C's Pobol y Cwm, and to Doctor Who until 2022. Hartswood opened a Cardiff office in 2009 for Sherlock, and Bad Wolf opened Wolf Studios Wales in 2017.",
    off: "Cardiff's drama cluster grew around BBC Wales and Doctor Who. Bad Wolf and Hartswood came because the crews were already there.",
    src: [["Wikipedia: Roath Lock", "https://en.wikipedia.org/wiki/Roath_Lock"]]
  },
  {
    id: "bristol", name: "Bristol, natural history", since: "1957",
    big: "44%", bigWhat: "of Bristol's £288m screen production turnover came from BBC natural history in 2022 (£127m). The BBC also held 45% of the city's production jobs.",
    detail: "The BBC Natural History Unit trained the people who now run Silverback and other wildlife companies that make films for Netflix, Apple and Disney. Aardman is here too. The figures come from a report the BBC itself published, so treat them with some caution.",
    off: "This is the clearest case of a cluster that grew out of one BBC department. The streamers now hire it, but they didn't build it.",
    src: [["BBC Bristol Economic Impact Report, via Señal News (2024)", "https://senalnews.com/en/content/bbc-generated-442-of-the-bristol-screen-production-industrys-turnover"]]
  },
  {
    id: "nations", name: "Outside London", since: "",
    big: "63%", bigWhat: "of public service broadcaster hours are made outside London. That covers BBC, ITV, Channel 4 and Channel 5 together.",
    detail: "Public service broadcasters gave early commissions to 602 new independent labels in the past decade. 79 of those now turn over more than £10m a year. In the nations and regions, UK broadcasters paid for 58% of indie primary commissions in 2025.",
    off: "These figures cover all the public service broadcasters. The BBC is the biggest of them, so it accounts for the largest single share.",
    src: [["Everyone TV, PSBs and the Production Pipeline (2026)", "https://www.everyonetv.co.uk/sites/default/files/2026-08/PSBs%20and%20the%20Production%20Pipeline.pdf"], ["Pact Census 2026", "https://www.pact.co.uk/resource/2026-pact-census-shows-overall-revenue-growth-but-psb-and-linear-multichannel-spend-down.html"]]
  }
];
