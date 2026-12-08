/* Encore: the BBC's orchestras, choirs and music support.
   Facts come from the sources on each entry (checked December 2026).
   Every "without" line is this site's own judgement, not a measured fact.
   kind: bbc = owned and paid for by the BBC; partner = independent, part-paid by the BBC; gone = disbanded by the BBC */
window.SRC = {
  nao2223: ["NAO, BBC overview 2022-23, p.8", "https://www.nao.org.uk/wp-content/uploads/2023/10/BBC-DO-2022-23.pdf"],
  nao2324: ["NAO, DCMS and BBC overview 2023-24, p.19", "https://nao.org.uk/wp-content/uploads/2024/12/culture-media-sport-bbc-overview-2023-24.pdf"],
  nao2425: ["NAO, DCMS and BBC overview 2024-25, p.22", "https://www.nao.org.uk/wp-content/uploads/2026/01/DCMSBBC-2024-25.pdf"],
  nao2526: ["NAO, DCMS and BBC overview 2025-26, p.24", "https://www.nao.org.uk/wp-content/uploads/2026/12/dcms-bbc-2025-26.pdf"],
  abo: ["ABO, State of the UK's Orchestras, April 2025", "https://files.abo.org.uk/production/files/Publications/Championing/Key-Facts-The-State-of-the-UKs-Orchestras-April-2025-Report.pdf"],
  bop: ["BOP Consulting, BBC Classical Music Review, 2022", "https://files.abo.org.uk/production/files/News-and-Press/BBC-Classical-Music-Review-BOP-Consulting-March-May-2022.pdf"],
  ukm: ["UK Music, evidence to Parliament on the BBC Charter", "https://committees.parliament.uk/writtenevidence/166310/pdf/"],
  proms26: ["TV Blighty, Proms 2026 figures", "https://tvblighty.co.uk/news/2026-09-17-bbc-proms-reports-record-digital-reach"],
  slipped: ["Slippedisc, Proms attendance, Oct 2026", "https://slippedisc.com/2026/10/what-was-the-bbcs-real-proms-attendance/"],
  proms25: ["Advanced Television, Proms 2025 figures", "https://www.advanced-television.com/2025/09/18/record-digital-audience-for-bbc-proms/"],
  promsWiki: ["Wikipedia: BBC Proms", "https://en.wikipedia.org/wiki/BBC_Proms"],
  hansard80: ["Hansard, BBC orchestras (disbandment), 27 June 1980", "https://api.parliament.uk/historic-hansard/commons/1980/jun/27/bbc-orchestras-disbandment"],
  strike80: ["BBC Music Magazine: the 1980 Proms strike", "https://www.classical-music.com/bbc-proms/how-striking-musicians-brought-the-bbc-proms-to-a-standstill"],
  sixmusic: ["RadioToday, BBC Trust saves 6 Music, 2010", "https://radiotoday.co.uk/2010/07/bbc-trust-saves-6-music/"],
  intro: ["Wikipedia: BBC Music Introducing", "https://en.wikipedia.org/wiki/BBC_Music_Introducing"],
  introCut: ["RadioToday, Introducing cut to 20 shows, Feb 2023", "https://radiotoday.co.uk/2023/02/bbc-music-introducing-local-service-cut-to-20-regional-shows/"],
  introCut32: ["Music Week, 20 shows down from 32", "https://www.musicweek.com/talent/read/bbc-to-air-20-regional-bbc-introducing-shows-down-from-32-with-greater-focus-on-sounds-app/087364"],
  introLive: ["RadioToday, Introducing Live 2025", "https://radiotoday.co.uk/2025/09/bbc-introducing-live-to-be-broadcast-on-local-and-national-radio/"],
  review23: ["Classical Music, BBC rethinks orchestra cuts, April 2023", "https://classical-music.com/news/bbc-will-look-at-alternatives-to-reducing-its-orchestral-posts"],
  voces8: ["Classical Music UK, BBC Singers and VOCES8, Feb 2024", "https://www.classical-music.uk/articles/bbc-partners-with-voces8-foundation-to-maintain-bbc-singers"],
  cbso: ["Classic FM, CBSO loses council funding, Feb 2024", "https://www.classicfm.com/artists/city-birmingham-symphony-orchestra/devastated-loses-arts-funding-birmingham-cuts/"],
  eastbank: ["Queen Elizabeth Olympic Park: BBC Music Studios", "https://www.queenelizabetholympicpark.co.uk/east-bank/bbc-music-studios"],
  tg26: ["Thoroughly Good, June 2026", "https://blog.thoroughlygood.me/2026/06/18/opinion-the-bbc-cuts-are-coming-how-can-they-not-be/"],
  co21: ["The Scotsman, Concert Orchestra move dropped", "https://www.scotsman.com/read-this/bbc-concert-orchestra-london-davie-4527387"]
};

window.ENSEMBLES = [
  {
    id: "bbcso", name: "BBC Symphony Orchestra", kind: "bbc", city: "London", nation: "England", since: 1930,
    size: "Full symphony orchestra", plus: "With the amateur BBC Symphony Chorus",
    does: "The Proms' house orchestra: about a dozen concerts a season, First and Last Nights included, and a lot of new music. It is leaving Maida Vale for new BBC studios at East Bank in Stratford.",
    without: "London has four other big orchestras, so the city would still hear symphonies. What goes is the Proms' house band and the steady supply of premieres that nobody else pays to rehearse.",
    src: [["Wikipedia: BBC Symphony Orchestra", "https://en.wikipedia.org/wiki/BBC_Symphony_Orchestra"], "eastbank"]
  },
  {
    id: "singers", name: "BBC Singers", kind: "bbc", city: "London", nation: "England", since: 1924,
    size: "About 20 professional singers",
    does: "Started life as the Wireless Chorus. On 7 March 2023 the BBC said it would close the choir. After protests, it changed its mind on 24 March. Since February 2024 the VOCES8 Foundation has helped keep it going.",
    without: "We nearly found out. Full-time professional choirs are rare in the UK, and the Singers now get by only because a partner shares the cost.",
    src: [["Wikipedia: BBC Singers", "https://en.wikipedia.org/wiki/BBC_Singers"], "voces8"]
  },
  {
    id: "bbcco", name: "BBC Concert Orchestra", kind: "bbc", city: "London", nation: "England", since: 1952,
    size: "Around 50 players",
    does: "The BBC's lighter-music orchestra, playing for Radio 2 as well as Radio 3. It ran a three-year residency in Great Yarmouth. A 2021 plan to move it out of London was dropped.",
    without: "Film, musicals and pop-orchestral work would go to freelance session players. A town like Great Yarmouth would not get a resident orchestra for three years.",
    src: [["Wikipedia: BBC Concert Orchestra", "https://en.wikipedia.org/wiki/BBC_Concert_Orchestra"], "ukm", "co21"]
  },
  {
    id: "phil", name: "BBC Philharmonic", kind: "bbc", city: "Salford", nation: "England", since: 1922,
    size: "Full symphony orchestra",
    does: "Began in 1922 as the orchestra of 2ZY, the Manchester radio station. Now based at MediaCityUK, it gives most of its concerts at the Bridgewater Hall and has made over 150 recordings.",
    without: "The Hallé and the Royal Liverpool Philharmonic would carry on. But the North West would lose one of its three full-time symphony orchestras, and the BBC its biggest music base outside London.",
    src: [["Wikipedia: BBC Philharmonic", "https://en.wikipedia.org/wiki/BBC_Philharmonic"]]
  },
  {
    id: "bbcsso", name: "BBC Scottish Symphony Orchestra", kind: "bbc", city: "Glasgow", nation: "Scotland", since: 1935,
    size: "Full symphony orchestra",
    does: "Scotland's first full-time orchestra, based at Glasgow's City Halls. It plays the Edinburgh International Festival and the St Magnus Festival in Orkney. In 1980 the BBC put it on the closure list, with 69 jobs, and it survived.",
    without: "Scotland would be left with one full-time national symphony orchestra, paid for by the Scottish Government, and far less broadcast classical music made in Scotland.",
    src: [["Wikipedia: BBC SSO", "https://en.wikipedia.org/wiki/BBC_Scottish_Symphony_Orchestra"], "hansard80"]
  },
  {
    id: "bbcnow", name: "BBC National Orchestra of Wales", kind: "bbc", city: "Cardiff", nation: "Wales", since: 1928,
    size: "78 players (88 before 2014)", plus: "With the BBC National Chorus of Wales",
    does: "Grew out of the Cardiff Station Orchestra of 1924, and plays from Hoddinott Hall. BBC savings took 10 posts in 2014.",
    without: "Wales would lose its only full-time symphony orchestra that is not tied to an opera house.",
    src: [["Wikipedia: BBC NOW", "https://en.wikipedia.org/wiki/BBC_National_Orchestra_of_Wales"]]
  },
  {
    id: "ulster", name: "Ulster Orchestra", kind: "partner", city: "Belfast", nation: "Northern Ireland", since: 1966,
    size: "63 full-time musicians",
    does: "A charity, independent of the BBC. It took in players from the BBC Northern Ireland Orchestra when the BBC closed that in 1981. The BBC pays it for a set number of broadcast recordings, which the orchestra describes as essential to its funding. In 2014 it lost 28% of its public funding and nearly closed.",
    without: "It would lose its broadcast fees and its national airtime on Radio 3. The near-collapse in 2014 showed how little room it has.",
    src: [["Wikipedia: Ulster Orchestra", "https://en.wikipedia.org/wiki/Ulster_Orchestra"]]
  }
];

window.GONE = [
  { name: "BBC Midland Radio Orchestra", city: "Birmingham", y: "1980", note: "32 jobs. Closed after the 1980 cuts." },
  { name: "BBC Northern Ireland Orchestra", city: "Belfast", y: "1981", note: "30 jobs. Players moved to the Ulster Orchestra." }
];

/* £m, NAO overviews. 2025/26 is no longer split out: it is inside "Listen" (£553m). */
window.SPEND = [
  { y: "2022/23", m: 31, src: "nao2223" },
  { y: "2023/24", m: 29, src: "nao2324" },
  { y: "2024/25", m: 32, src: "nao2425" }
];

/* 2022/23, the same year in both sources. ABO figures exclude the BBC. */
window.COMPARE = {
  money: [
    { k: "bbc", label: "BBC spend on its own orchestras and choirs", v: 31, fmt: "£31m", src: "nao2223" },
    { k: "acgov", label: "Arts Council and government funding for 48 other UK orchestras", v: 52.7, fmt: "£52.7m", src: "abo" },
    { k: "la", label: "Local council funding for those 48 orchestras", v: 3.9, fmt: "£3.9m", src: "abo" }
  ],
  people: [
    { k: "bbc", label: "Musicians on BBC orchestra contracts", v: 400, fmt: "400+", src: "bop" },
    { k: "other", label: "Salaried musicians at 53 other UK orchestras", v: 949, fmt: "949", src: "abo" }
  ]
};

/* PPL and PRS data for 2024, as cited by UK Music */
window.BREADTH = [
  { label: "Different recordings played in 2024", a: ["All BBC radio", 180000], b: ["All commercial radio", 147000] },
  { label: "Different recordings played by one station", a: ["BBC 6 Music", 38000], b: ["Average commercial station", 2500] }
];

window.TIMELINE = [
  { d: "1927", t: "The BBC takes on the Proms", p: "The concerts had run since 1895. The BBC stepped in after their founder died. It stepped back at the start of the war, and private backers kept them going.", src: ["promsWiki"] },
  { d: "1980", t: "Five orchestras cut, 20 Proms lost", p: "With £130m to save, the BBC planned to close five of its orchestras and cut 172 jobs. Musicians went on strike and the Proms opened three weeks late. Three of the five orchestras survived.", src: ["hansard80", "strike80"] },
  { d: "2010", t: "6 Music saved", p: "The BBC proposed closing 6 Music, which cost about £9m a year. It drew nearly 48,000 online responses, and the BBC Trust said the case for closing it had not been made.", src: ["sixmusic"] },
  { d: "2014", t: "Wales loses 10 players", p: "The BBC National Orchestra of Wales was cut from 88 to 78 players as part of BBC savings.", src: [["Wikipedia: BBC NOW", "https://en.wikipedia.org/wiki/BBC_National_Orchestra_of_Wales"]] },
  { d: "2023", t: "Singers axed, then saved", p: "The BBC announced the closure of the BBC Singers and a 20% cut to salaried posts in its three English orchestras. It also cut local Introducing shows from 32 to 20. After protests it kept the Singers and looked for other savings.", src: ["review23", "introCut32"] },
  { d: "2026", t: "£500m more savings", p: "The BBC has to save £500m by March 2029. Commentators expect music to come under review once the 2027 Proms, which mark 100 years of BBC Proms, are over.", src: ["tg26"] }
];
