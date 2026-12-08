/* Data for debate.html ("Who wants what") and the #debate section of index.html.
   From docs/research/interests-pushing-to-end.md (December 2026). "leverage" and "vs_switch_off"
   are this site's own judgement; positions are as reported in the sources given. */
(function () {
  function s(label, url) { return { label: label, url: url }; }
  window.DEMANDS = [
    { id: "close", title: "Close or privatise the BBC", who: "The IEA, Defund the BBC, some GB News columnists, petitions and US conservative commentators",
      summary: "No leader of a major UK party proposed this between 2024 and 2026. It lives on the fringes, loudly." },
    { id: "fee", title: "Scrap the compulsory licence fee", who: "Reform UK, the IEA and Defund the BBC",
      summary: "Replace it with subscription, voluntary membership or advertising. The BBC would survive, smaller, paid for only by people who choose to. That changes the funding; it doesn't close anything." },
    { id: "fence", title: "Keep public funding, but fence the BBC in", who: "Commercial radio, ITV, newspaper publishers and the Conservatives' current line",
      summary: "Keep the money coming, but stop the BBC competing so hard. That means no adverts on BBC audio, limits on BBC online and local news, tougher rules for its music radio, and no fee on streaming households." }
  ];
  window.ACTORS = [
    { actor: "Reform UK", wants: "Abolish the licence fee. Hinted at a \"subscription type model\" in 2024, but has published no replacement.", abolish: "No pledge found to close the BBC",
      leverage: "Medium: third in the polls at about 21.5%, but sets the agenda", demand: "fee", vs_switch_off: "further", confidence: "counted",
      sources: [s("GB News", "https://www.gbnews.com/politics/tory-minister-casts-doubt-reform-pledge-abolish-bbc-licence-fee"), s("PollCheck", "https://www.pollcheck.co.uk/gb-polls")] },
    { actor: "Conservatives", wants: "Block the streaming levy, which Kemi Badenoch calls a \"Netflix poll tax\", and rethink what the BBC must do.", abolish: "No",
      leverage: "Medium: the official opposition, with no abolition policy", demand: "fence", vs_switch_off: "further", confidence: "counted",
      sources: [s("AOL", "https://www.aol.co.uk/articles/tories-oppose-absurd-licence-fee-072323000.html")] },
    { actor: "Labour government", wants: "Widen the funding base, through a fee on streaming households or a household levy (both reported).", abolish: "No: says it will not weaken the BBC",
      leverage: "Decisive: it writes the next Charter", demand: "fence", vs_switch_off: "opposite", confidence: "counted",
      sources: [s("Broadband TV News", "https://www.broadbandtvnews.com/2026/11/30/netflix-viewers-could-face-bbc-licence-fee-under-charter-review-plans/"), s("BBC via Yahoo", "https://www.yahoo.com/news/politics/articles/bbc-licence-fee-netflix-tax-052650922.html")] },
    { actor: "Defund the BBC", wants: "Voluntary subscription, advertising, iPlayer only for payers, and a phased end to the fee.", abolish: "In effect, a much smaller BBC",
      leverage: "Low directly, amplified by MPs and media", demand: "fee", vs_switch_off: "further", confidence: "advocacy",
      sources: [s("Yahoo", "https://www.yahoo.com/news/bbc-must-adapt-die-warn-220000663.html"), s("GoFundMe", "https://www.gofundme.com/f/defund-the-bbc")] },
    { actor: "IEA and free-market think tanks", wants: "End the compulsory fee; a voluntary, National Trust-style membership, or privatisation.", abolish: "Some of its output, yes",
      leverage: "Low to medium: a source of ideas, with opaque funding", demand: "close", vs_switch_off: "further", confidence: "counted",
      sources: [s("IEA", "https://iea.org.uk/media/government-must-now-legislate-to-scrap-the-bbc-licence-fee-says-iea-director-general/")] },
    { actor: "GB News and some Telegraph and Mail coverage", wants: "An editorial campaign against the fee and against BBC \"bias\".", abolish: "Some columnists",
      leverage: "Medium: sets the agenda", demand: "close", vs_switch_off: "further", confidence: "counted",
      sources: [s("GB News", "https://www.gbnews.com/opinion/bbc-licence-fee-cost-rise")] },
    { actor: "News UK, the News Media Association and local publishers", wants: "Curb BBC online and local news, and rule out advertising around BBC audio.", abolish: "No",
      leverage: "Medium to high on the detail of the Charter", demand: "fence", vs_switch_off: "further", confidence: "industry",
      sources: [s("NMA response", "https://newsmediauk.org/wp-content/uploads/2026/09/26.08.31-News-Media-Association-Response-to-the-Media-Green-Paper.pdf"), s("Industry letter, Aug 2026", "https://www.radiocentre.org/wp-content/uploads/2026/08/FINAL-Industry-letter-re-BBC-advertising-on-third-party-platforms-August-2026.pdf")] },
    { actor: "Radiocentre and ITV", wants: "Keep the licence fee, with no advertising on the BBC. Radiocentre opposes subscription.", abolish: "No: they defend a licence-funded BBC",
      leverage: "High on commercial limits", demand: "fence", vs_switch_off: "opposite", confidence: "industry",
      sources: [s("Radiocentre submission", "https://www.radiocentre.org/wp-content/uploads/2026/04/Radiocentre-submission-to-BBC-Charter-Review-Green-Paper-FINAL.pdf")] },
    { actor: "Donald Trump and the White House", wants: "Damages and an apology over the Panorama edit; officials have urged people to \"watch GB News\".", abolish: "Rhetorically, yes",
      leverage: "Medium: lawsuit costs and trade pressure", demand: "close", vs_switch_off: "further", confidence: "counted",
      sources: [s("Al Jazeera, 11 Nov 2026", "https://www.aljazeera.com/news/2026/11/11/judge-rules-trumps-10bn-bbc-defamation-suit-can-proceed"), s("CJR", "https://www.cjr.org/the_media_today/the-plan-to-bring-down-a-giant.php")] },
    { actor: "Streaming services", wants: "Avoid a licence charge on their subscribers.", abolish: "No",
      leverage: "Emerging", demand: "fence", vs_switch_off: "further", confidence: "counted",
      sources: [s("Irish News/PA", "https://www.irishnews.com/news/uk/trump-administration-concerned-streamers-could-be-charged-bbc-licence-fee-34EVZZP3NBPRBIT7EGPX4CF57U/")] },
    { actor: "Russia, Iran and Belarus", wants: "Block the World Service's reach in their countries.", abolish: "Abroad only",
      leverage: "Censorship power at home", demand: "close", vs_switch_off: "matches", confidence: "counted",
      sources: [s("AIB", "https://aib.org.uk/?p=27194"), s("CPJ", "https://cpj.org/2025/06/iran-escalates-harassment-of-bbc-persian-journalists-families/")] }
  ];
})();
