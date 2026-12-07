/* On Location: where the BBC makes programmes, and where the big international studios are.
   Facts are compiled from the sources on each entry (checked December 2026).
   kind "bbc"  = a BBC base, or a place where a flagship BBC programme is made.
   kind "intl" = a studio owned, leased or mainly used by US or other international companies.
   se: true = inside the London and South East studio belt (drawn in the inset map).
   status "closed" = no longer used for that production. */
window.LOCATIONS = [
  /* ---------- BBC ---------- */
  {
    id: "salford", kind: "bbc", name: "MediaCityUK", place: "Salford", region: "North West",
    lat: 53.4725, lon: -2.2975,
    since: "BBC staff moved in from May 2011",
    what: "BBC Breakfast, CBBC, CBeebies, BBC Sport, Radio 5 Live, the BBC Philharmonic",
    fact: "About 2,700 BBC staff work here (2023). ITV followed in 2013, and moved Coronation Street to a new set next door.",
    src: [["Wikipedia: MediaCityUK", "https://en.wikipedia.org/wiki/MediaCityUK"]]
  },
  {
    id: "roath", kind: "bbc", name: "Roath Lock", place: "Cardiff", region: "Wales",
    lat: 51.4665, lon: -3.1640,
    since: "Drama studios opened September 2011",
    what: "Casualty, Pobol y Cwm (for S4C), and Doctor Who until 2022",
    fact: "A purpose-built BBC drama village in Cardiff Bay. In 2025, 9.1% of BBC network TV spend went to programmes made in Wales.",
    src: [["Wikipedia: Roath Lock", "https://en.wikipedia.org/wiki/Roath_Lock"], ["Ofcom, Media Nations 2026: Wales", "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2026/media-nations-2026-wales-report.pdf"]]
  },
  {
    id: "pq", kind: "bbc", name: "Pacific Quay", place: "Glasgow", region: "Scotland",
    lat: 55.8585, lon: -4.2945,
    since: "BBC Scotland HQ, opened September 2007 (£72m)",
    what: "Reporting Scotland, Mrs Brown's Boys, Richard Osman's House of Games, The Weakest Link",
    fact: "In 2025, 10.4% of BBC network TV spend went to programmes made in Scotland, against 7.4% for all public service broadcasters together.",
    src: [["Wikipedia: BBC Pacific Quay", "https://en.wikipedia.org/wiki/BBC_Pacific_Quay"], ["Ofcom, Media Nations 2026: Scotland", "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2026/media-nations-2026-scotland-report.pdf"]]
  },
  {
    id: "dumbarton", kind: "bbc", name: "River City set", place: "Dumbarton", region: "Scotland", status: "closed",
    lat: 55.9440, lon: -4.5660,
    since: "Home of River City from 2002 until 2026",
    what: "River City, BBC Scotland's soap",
    fact: "Filming ended on 24 April 2026 and the last episode aired on 31 August 2026. The BBC blamed audiences moving away from long-running series. The set was cleared in July 2026.",
    src: [["Wikipedia: River City", "https://en.wikipedia.org/wiki/River_City_(TV_series)"], ["STV News: River City axed", "https://news.stv.tv/entertainment/scottish-soap-river-city-axed-by-bbc-scotland-after-two-decades-on-screen"]]
  },
  {
    id: "ardross", kind: "bbc", name: "Ardross Castle", place: "Highlands, near Inverness", region: "Scotland",
    lat: 57.7330, lon: -4.3360,
    since: "Filmed here since 2022",
    what: "The Traitors and The Celebrity Traitors, made by Studio Lambert Scotland for the BBC",
    fact: "A BBC-published report estimated a £21.8m boost to Scotland's economy and more than 750 jobs since 2022. Studio Lambert is now part of the French-run Banijay group.",
    src: [["STV News: Traitors boosted Scotland's economy by £21.8m", "https://news.stv.tv/scotland/traitors-franchise-boosted-scotlands-economy-by-21-8m-says-bbc"]]
  },
  {
    id: "belfast", kind: "bbc", name: "BBC Northern Ireland", place: "Belfast", region: "Northern Ireland",
    lat: 54.5925, lon: -5.9325,
    since: "Broadcasting House, Ormeau Avenue",
    what: "Blue Lights (BBC One, filmed in Belfast since 2022), local news and Radio Ulster",
    fact: "In 2025, 3.2% of BBC network TV spend went to programmes made in Northern Ireland, down from 4.0% in 2024 because fewer BBC dramas aired.",
    src: [["RTÉ: Blue Lights begins filming in Belfast", "https://www.rte.ie/entertainment/2022/0215/1281073-belfast-police-drama-series-blue-lights-begins-filming"], ["Ofcom, Media Nations 2026: Northern Ireland", "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2026/media-nations-2026-northern-ireland-report.pdf"]]
  },
  {
    id: "bristol", kind: "bbc", name: "Natural History Unit", place: "Bristol", region: "South West",
    lat: 51.4655, lon: -2.6105,
    since: "Making wildlife films in Bristol since 1957",
    what: "Planet Earth III, Frozen Planet II, Wild Isles, The Green Planet",
    fact: "Natural history made up 44.2% (£127.2m) of Bristol's £288m screen production turnover in 2022, and the BBC held 45% of the city's production jobs.",
    src: [["Advanced Television: BBC Bristol economic impact report", "https://www.advanced-television.com/2024/04/23/bbcs-the-green-planet-boosted-uk-economy-by-7-4m/"]]
  },
  {
    id: "digbeth", kind: "bbc", name: "Digbeth", place: "Birmingham", region: "West Midlands",
    lat: 52.4755, lon: -1.8810,
    since: "BBC Midlands HQ, The Tea Factory, due to be finished in 2027",
    what: "MasterChef (moving from London, its first move since 2001), Silent Witness and Father Brown",
    fact: "Work on MasterChef's Digbeth studios began in December 2023. BBC Studios said Silent Witness, Father Brown and Sister Boniface Mysteries would relocate to the area in 2024.",
    src: [["Express & Star: MasterChef to leave London", "https://www.expressandstar.com/uk-news/masterchef-production-to-leave-london-for-first-time-since-2001-5934076"], ["Express & Star: work begins on MasterChef studios", "https://expressandstar.com/entertainment/birmingham-entertainment/2023/12/05/work-begins-on-new-masterchef-studios-in-birmingham"], ["IBC: BBC begins building The Tea Factory", "https://ibc.org/news/bbc-begins-construction-on-midlands-hq-the-tea-factory/10710.article"]]
  },
  {
    id: "elstree-bbc", kind: "bbc", name: "BBC Elstree Centre", place: "Borehamwood", region: "East of England", se: true,
    lat: 51.6605, lon: -0.2745,
    since: "EastEnders has been made here since 1985",
    what: "EastEnders; Holby City until 2021; Children in Need from Studio D",
    fact: "EastEnders began filming on its rebuilt Albert Square, reported at £87m, in January 2022.",
    src: [["Wikipedia: BBC Elstree Centre", "https://en.wikipedia.org/wiki/BBC_Elstree_Centre"]]
  },
  {
    id: "elstree-studios", kind: "bbc", name: "Elstree Studios", place: "Borehamwood", region: "East of England", se: true,
    lat: 51.6565, lon: -0.2670,
    since: "BBC Studioworks runs TV stages here",
    what: "Strictly Come Dancing, The Voice, A League of Their Own",
    fact: "A short walk from both the EastEnders lot and Sky's new studios. Borehamwood is where BBC and US money sit side by side.",
    src: [["Wikipedia: BBC Studioworks", "https://en.wikipedia.org/wiki/BBC_Studioworks"]]
  },
  {
    id: "tvc", kind: "bbc", name: "Television Centre", place: "White City, London", region: "London", se: true,
    lat: 51.5100, lon: -0.2265,
    since: "BBC's TV home from 1960; studios reopened in 2017",
    what: "Studios run by BBC Studioworks for BBC and other channels",
    fact: "Studios 1, 2 and 3 reopened in 2017. ITV's daytime shows, long based here, left in January 2026.",
    src: [["Wikipedia: BBC Studioworks", "https://en.wikipedia.org/wiki/BBC_Studioworks"]]
  },

  /* ---------- International ---------- */
  {
    id: "leavesden", kind: "intl", name: "Warner Bros. Studios Leavesden", place: "Watford", region: "East of England", se: true,
    lat: 51.6920, lon: -0.4180, owner: "Warner Bros. Discovery (US)",
    since: "Bought by Warner Bros. in 2010",
    what: "Every Harry Potter film, Barbie (2023), Wicked (2024)",
    fact: "Warner Bros. said it would invest more than £100m when it bought the site. It also runs the Harry Potter studio tour here.",
    src: [["Wikipedia: Warner Bros. Studios Leavesden", "https://en.wikipedia.org/wiki/Warner_Bros._Studios,_Leavesden"]]
  },
  {
    id: "pinewood", kind: "intl", name: "Pinewood Studios", place: "Iver, Buckinghamshire", region: "South East", se: true,
    lat: 51.5495, lon: -0.5345, owner: "Pinewood Group; most of it leased to Disney (US)",
    since: "James Bond has been based here since 1962",
    what: "Marvel's Avengers: Doomsday and Fantastic Four: First Steps; Star Wars",
    fact: "In September 2019 Disney announced a 10-year lease of most of Pinewood, starting in 2020.",
    src: [["Wikipedia: Pinewood Studios", "https://en.wikipedia.org/wiki/Pinewood_Studios"], ["Lambert Smith Hampton, Film studios report 2026", "https://www.lsh.co.uk/-/media/files/lsh/research/2026/film%20studios%20research%20report%202026"]]
  },
  {
    id: "shepperton", kind: "intl", name: "Shepperton Studios", place: "Surrey", region: "South East", se: true,
    lat: 51.4070, lon: -0.4630, owner: "Pinewood Group; leased to Netflix and Amazon (US)",
    since: "Netflix hub since 2019; expanded in 2024",
    what: "Netflix and Amazon MGM productions",
    fact: "After a 2024 expansion Shepperton has 31 stages. Netflix leases 22 of them and Amazon 9.",
    src: [["IBC: Pinewood opens Shepperton expansion", "https://ibc.org/news/pinewood-opens-expansion-of-shepperton-studios/10812.article"]]
  },
  {
    id: "sky-elstree", kind: "intl", name: "Sky Studios Elstree", place: "Borehamwood", region: "East of England", se: true,
    lat: 51.6450, lon: -0.2560, owner: "Sky, owned by Comcast (US)",
    since: "13 stages, about 265,000 sq ft",
    what: "Wicked, Paddington in Peru, Jurassic World Rebirth, The Day of the Jackal",
    fact: "Comcast also owns NBCUniversal, so the stages serve Universal's films as well as Sky's own series.",
    src: [["Wikipedia: Sky Studios", "https://en.wikipedia.org/wiki/Sky_Studios_Elstree"], ["Lambert Smith Hampton, Film studios report 2026", "https://www.lsh.co.uk/-/media/files/lsh/research/2026/film%20studios%20research%20report%202026"]]
  },
  {
    id: "longcross", kind: "intl", name: "Longcross Studios", place: "Chertsey, Surrey", region: "South East", se: true,
    lat: 51.3830, lon: -0.5940, owner: "Netflix (US)",
    since: "Netflix's base since 2021",
    what: "Netflix productions",
    fact: "Netflix won planning permission in March 2026 to add new stages, workshops and a permanent backlot on the 64-acre site.",
    src: [["TVBEurope: Netflix approval for Longcross upgrade", "https://www.tvbeurope.com/production-post/netflix-receives-approval-for-longcross-studios-upgrade"]]
  },
  {
    id: "bray", kind: "intl", name: "Bray Film Studios", place: "Windsor, Berkshire", region: "South East", se: true,
    lat: 51.4950, lon: -0.6740, owner: "Amazon (US)",
    since: "Bought by Amazon in July 2024",
    what: "The Lord of the Rings: The Rings of Power; Citadel season 2",
    fact: "Five stages. The old home of Hammer horror is now Amazon's own UK studio.",
    src: [["Amazon: Prime Video acquires Bray Film Studios", "https://www.aboutamazon.co.uk/news/entertainment/amazon-prime-video-bray-film-studios"]]
  },
  {
    id: "shinfield", kind: "intl", name: "Shinfield Studios", place: "Reading, Berkshire", region: "South East", se: true,
    lat: 51.4140, lon: -0.9550, owner: "Shadowbox Studios (US-based)",
    since: "Fully completed in spring 2024",
    what: "Avengers: Doomsday, The Acolyte, Queen Charlotte, Squid Game: The Challenge",
    fact: "18 stages, 433,649 sq ft: the UK's biggest new-build studio. Shadowbox, from Atlanta, took a $500m investment from Silver Lake in 2022.",
    src: [["Wikipedia: Shinfield Studios", "https://en.wikipedia.org/wiki/Shinfield_Studios"], ["Silver Lake: investment in Shadowbox", "https://www.silverlake.com/shadowbox-studios-formerly-blackhall-studios-announces-500-million-strategic-investment-from-silver-lake-to-support-over-1-5-billion-premium-soundstage-platform-and-unveils-corporate-rebranding/"]]
  },
  {
    id: "wolf", kind: "intl", name: "Wolf Studios Wales", place: "Cardiff", region: "Wales",
    lat: 51.4800, lon: -3.1300, owner: "Bad Wolf, owned by Sony Pictures Television (US/Japan)",
    since: "Opened 2017; Sony took control in 2021",
    what: "His Dark Materials (BBC One / HBO), Doctor Who 2023–2025 (BBC / Disney+)",
    fact: "Bad Wolf was founded by two former BBC drama executives. Its biggest shows are BBC commissions, now made in a Sony-owned studio.",
    src: [["Wikipedia: Bad Wolf", "https://en.wikipedia.org/wiki/Wolf_Studios_Wales"]]
  },
  {
    id: "titanic", kind: "intl", name: "Titanic Studios", place: "Belfast", region: "Northern Ireland",
    lat: 54.6075, lon: -5.9085, owner: "Run by Northern Ireland Screen; mainly used by HBO",
    since: "Sound stages since 2007",
    what: "All 8 seasons of Game of Thrones (HBO), A Knight of the Seven Kingdoms (2024)",
    fact: "The old Harland and Wolff paint hall became the base for HBO's biggest series.",
    src: [["TV Studio History: Northern Ireland studios", "https://tvstudiohistory.co.uk/the-rest-of-the-uk-today/independent-regional-studios-northern-ireland/"]]
  },
  {
    id: "harbour", kind: "intl", name: "Belfast Harbour Studios", place: "Belfast", region: "Northern Ireland",
    lat: 54.6190, lon: -5.8930, owner: "Belfast Harbour; mainly used by US productions",
    since: "First production 2017; two more stages in 2024",
    what: "Krypton (Syfy), The Northman, Netflix's The School for Good and Evil and Lift",
    fact: "Built on a former landfill site. Four stages, two of them 32,000 sq ft.",
    src: [["TV Studio History: Northern Ireland studios", "https://tvstudiohistory.co.uk/the-rest-of-the-uk-today/independent-regional-studios-northern-ireland/"]]
  },
  {
    id: "wardpark", kind: "intl", name: "Wardpark Studios", place: "Cumbernauld", region: "Scotland",
    lat: 55.9625, lon: -3.9545, owner: "Hackman Capital and Square Mile Capital (US)",
    since: "Sold to US investors in 2021",
    what: "Every season of Outlander (Sony / Left Bank for Starz)",
    fact: "Five stages on a 14-acre site, about 200,000 sq ft of studio space.",
    src: [["Hollywood Reporter: Wardpark studios sold", "https://www.hollywoodreporter.com/business/business-news/wardpark-film-studios-sold-1235052763"]]
  }
];

/* Region-level figures */
window.LOC_FIGURES = {
  /* Share of qualifying first-run network TV spend made in each nation, 2025 (Ofcom Media Nations 2026) */
  nations: [
    { n: "Scotland", bbc: 10.4, all: 7.4 },
    { n: "Wales", bbc: 9.1, all: 5.6 },
    { n: "Northern Ireland", bbc: 3.2, all: 2.5 }
  ],
  /* Share of UK studio stage space by region, June 2023 (Knight Frank) */
  stages: [
    { r: "South East", v: 47.2 }, { r: "London", v: 23.7 }, { r: "Scotland", v: 6.0 },
    { r: "North West", v: 5.9 }, { r: "Wales", v: 4.8 }, { r: "Yorkshire & Humber", v: 4.3 },
    { r: "Northern Ireland", v: 4.0 }, { r: "South West", v: 3.0 }, { r: "West Midlands", v: 0.4 },
    { r: "North East", v: 0.4 }, { r: "East", v: 0.2 }, { r: "East Midlands", v: 0.1 }
  ],
  /* Regions with a major BBC base on this page */
  bbcRegions: ["Scotland", "North West", "Wales", "Northern Ireland", "South West", "West Midlands", "London"]
};
