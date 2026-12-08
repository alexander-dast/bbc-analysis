/* Data for "What other countries learned" on index.html. From docs/research/what-the-uk-loses.md and
   interests-pushing-to-end.md. The "lesson" and "uk_equivalent" lines are this site's own judgement.
   Checked December 2026. */
(function () {
  function s(label, url) { return { label: label, url: url }; }
  window.PRECEDENTS = [
    { country: "United States", broadcaster: "Public broadcasting (CPB, PBS, NPR)", years: "2025–26",
      framed_as: "Cutting wasteful, biased spending", what_happened: "Congress took back $1.1bn in July 2025. The Corporation for Public Broadcasting voted to dissolve itself in January 2026. Rural and tribal stations that relay storm and tsunami warnings lost up to 96% of their budgets, and 423 jobs had gone by October 2025.",
      reversed: false, reversed_note: "Not reversed. Donations covered only part of the gap.", uk_equivalent: "Local radio and the services in Wales, Scotland and Northern Ireland would go first.",
      lesson: "The small, remote stations took the first and worst of it.", confidence: "counted",
      sources: [s("CJR", "https://www.cjr.org/news/public-radio-stations-funding-cuts-rescission.php"), s("Free Press (an advocacy group)", "https://www.freepress.net/blog/defunding-public-media-hitting-local-stations-hardest")] },
    { country: "Switzerland", broadcaster: "SRG SSR", years: "2018 and 2026",
      framed_as: "Letting people choose what they pay for", what_happened: "Voters rejected abolishing the fee by 71.6% in 2018, and rejected halving it by about 62% in March 2026, with no canton in favour. The case was made by a broad coalition rather than SRG itself: parties from left to liberal, sport, culture and about 1,000 professors.",
      reversed: true, reversed_note: "Cuts rejected, but the government still trimmed the fee and SRG must lose about 900 posts by 2029.", uk_equivalent: "A reformed BBC could win the public over, if people outside the BBC make the case for it.",
      lesson: "The coalition won the vote. SRG still had to shrink.", confidence: "counted",
      sources: [s("RSF", "https://rsf.org/en/news/swiss-voters-reject-no-billag-initiative-save-public-broadcasting"), s("blue News", "https://www.bluewin.ch/en/news/international/people-and-cantons-clearly-reject-srg-fee-halving-li.3131887")] },
    { country: "Greece", broadcaster: "ERT", years: "2013–15",
      framed_as: "Ending waste in a debt crisis", what_happened: "The government pulled ERT off air overnight in 2013. A new law brought it back in 2015.",
      reversed: true, reversed_note: "Restored, but some services, including the Voice of Greece's foreign-language programmes, never came back.", uk_equivalent: "The World Service's language services would be the hardest to rebuild.",
      lesson: "Closing it took one night. Bringing it back took two years, and some services never returned.", confidence: "counted",
      sources: [s("Wikipedia, Closure of ERT", "https://en.wikipedia.org/wiki/Closure_of_ERT")] },
    { country: "Israel", broadcaster: "IBA, now Kan", years: "2017",
      framed_as: "Reform of a failing broadcaster", what_happened: "IBA was closed and a smaller successor rehired 440 of about 1,500 staff, amid criticism of political motives. Privatising Kan's news division is now being advanced.",
      reversed: false, reversed_note: "Not reversed.", uk_equivalent: "Who appoints the BBC's leaders matters as much as how it is paid for.",
      lesson: "\"Reform\" can be a way to change who controls the news.", confidence: "counted",
      sources: [s("NBC News", "https://www.nbcnews.com/news/world/israeli-flagship-newscast-suddenly-shut-down-over-netanyahu-s-concerns-n757651"), s("Times of Israel", "https://www.timesofisrael.com/ministerial-committee-gives-thumbs-up-to-bill-aimed-at-selling-off-kan-news-division/")] },
    { country: "Denmark", broadcaster: "DR", years: "2018",
      framed_as: "A leaner public broadcaster", what_happened: "A 20% budget cut halved DR's TV channels and closed five of its eight radio stations.",
      reversed: false, reversed_note: "Not reversed.", uk_equivalent: "A cut on that scale here would mean closing channels outright.",
      lesson: "Take away a fifth of the money and you lose far more than a fifth of the channels and stations.", confidence: "counted",
      sources: [s("DigitalTVEurope", "https://digitaltveurope.com/2018/09/21/ebu-speaks-out-over-cuts-to-danish-public-broadcaster-dr")] }
  ];
})();
