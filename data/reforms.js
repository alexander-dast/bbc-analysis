/* Data for "What needs fixing" on index.html: real problems, the figure behind each, and a fix
   someone has proposed. proposer_kind "this_site" marks this site's own proposals.
   Figures from docs/research/what-the-uk-loses.md. Checked December 2026. */
(function () {
  window.REFORMS = [
    { problem: "A flat fee is unfair to poorer homes, and not paying is a criminal offence", figure: "Licences fell by more than 500,000 in 2025/26", confidence: "counted",
      fix: "A household levy, as in Germany, or taking non-payment out of the criminal courts", proposed_by: "Patrick Barwise, London Business School", proposer_kind: "independent",
      sources: [{ label: "Barwise (2024)", url: "https://lbsresearch.london.edu/id/eprint/3675/1/Political%20Quarterly%20-%202024%20-%20Barwise%20-%20BBC%20Funding%20%20Much%20Ado%20about%20the%20Cost%20of%20a%20Coffee%20a%20Week.pdf" },
        { label: "ITV News, Dec 2026", url: "https://www.itv.com/news/2026-12-03/burnham-hints-bbc-licence-fee-may-be-reduced-after-streaming-extension-backlash" }] },
    { problem: "Trust is slipping, fastest among the young and C2DE households", figure: "Rated trustworthy by 55%, down from 63%; trust among 16 to 34s down from 73% to 61%", confidence: "counted",
      fix: "Tougher standards, kept under an outside regulator. Ofcom caught the Gaza documentary breach, and the Panorama edit led to resignations", proposed_by: "Ofcom; the public's top priority in DCMS/Ipsos research", proposer_kind: "independent",
      sources: [{ label: "Ofcom, Trust in BBC News 2026", url: "https://www.ofcom.org.uk/siteassets/resources/documents/tv-radio-and-on-demand/bbc/bbc-annual-report/2026/trust-in-bbc-news-report.pdf" },
        { label: "DCMS/Ipsos, Value of BBC News", url: "https://www.gov.uk/government/publications/value-of-bbc-news/value-of-bbc-news" }] },
    { problem: "UK-made children's TV is disappearing", figure: "Public service children's hours down 81% since 2002", confidence: "advocacy",
      fix: "A dedicated children's purpose in the next Charter", proposed_by: "Children's Media Foundation", proposer_kind: "advocacy",
      sources: [{ label: "Children's Media Foundation", url: "https://www.thechildrensmediafoundation.org/archives/18965/the-future-of-the-bbc" }] },
    { problem: "The BBC cut its own local radio", figure: "Weekly reach fell from 5.3m to 4.7m after the 2023 cuts", confidence: "counted",
      fix: "Firm local radio commitments, because MPs found the cuts hit older and offline listeners", proposed_by: "Commons Public Accounts Committee", proposer_kind: "independent",
      sources: [{ label: "Telegraph via Yahoo", url: "https://www.yahoo.com/news/bbc-local-radio-cuts-harming-050000733.html" }] },
    { problem: "Arts output is turning into repeats", figure: "Repeats in \"at risk\" genres reached 89%", confidence: "counted",
      fix: "A first-run quota for arts and specialist programmes, not just total hours", proposed_by: "This site's proposal, based on Ofcom data", proposer_kind: "this_site",
      sources: [{ label: "Arts Professional citing Ofcom", url: "https://www.artsprofessional.co.uk/node/218467" }] },
    { problem: "The World Service is shrinking", figure: "Budget down 21% in real terms; weekly audience down from 365m to 313m; 85 years of Arabic radio closed", confidence: "counted",
      fix: "Pay for the World Service from the Foreign Office, not the licence fee", proposed_by: "Tim Davie, former Director-General", proposer_kind: "bbc",
      sources: [{ label: "NAO (Nov 2025)", url: "https://www.nao.org.uk/wp-content/uploads/2025/11/bbc-world-service-saving-programmes-summary.pdf" }] },
    { problem: "Gaelic broadcasting is underfunded", figure: "A £95m a year gap between Gaelic and Welsh-language funding", confidence: "counted",
      fix: "An inflation-linked funding framework for Gaelic", proposed_by: "Commons Scottish Affairs Committee", proposer_kind: "independent",
      sources: [{ label: "Evening Standard via AOL", url: "https://www.aol.co.uk/articles/now-never-gaelic-broadcasting-funding-000100000.html" }] },
    { problem: "Commercial publishers say the BBC crowds them out", figure: "The BBC already funds 165 local democracy reporters employed by outside publishers", confidence: "bbc",
      fix: "Redirect part of the money, through an independent board, to local journalism and creative media", proposed_by: "This site's proposal", proposer_kind: "this_site",
      sources: [{ label: "BBC Annual Report 2025/26", url: "https://assets.publishing.service.gov.uk/media/6a55f7fca4890e65cce64ea2/BBC_Annual_Report___Accounts_25_26_accessible__3_.pdf" }] }
  ];
})();
