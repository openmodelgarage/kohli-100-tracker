// ONLY file to edit after each match. Every value needs a source and a date (evidence-first rule).
window.KOHLI_DATA = {
  updated: "2026-12-20",
  target: 100,
  // International hundreds by format. Total must equal the Wikipedia list total (88 on 2026-12-20).
  hundreds: { test: 30, odi: 57, t20i: 1 },
  latestCentury: { date: "2026-12-19", opponent: "Sri Lanka", venue: "Ahmedabad", score: "107*", format: "ODI" },
  centuriesSource: "Wikipedia list of international centuries by Virat Kohli (88 total, edited 2026-12-19) + ICC match report for the 57th ODI hundred",
  // Only ODIs can add hundreds from here (he has retired from Tests and T20Is: CHECK with the director before the video).
  // ODI career matches and runs are NOT shown until a verified source is added.

  // 2027 ODI World Cup: 2 Oct to 21 Nov 2027 (Wikipedia 2027 Cricket World Cup page, read 2026-12-20).
  // India's first match is reported as 7 Oct 2027 v Australia, Cape Town: UNVERIFIED (summary only), not used.
  worldCup: { label: "ODI World Cup 2027, South Africa", start: "2027-10-02", approximate: false },

  // India ODIs from 21 Dec 2026 to the World Cup (research 2026-12-20, Wikipedia pages below; bcci.tv fixtures page would not load).
  // confirmed:true = the source says the fixtures are announced/scheduled. matches:null = India's match count not published yet.
  upcomingOdis: [
    { series: "Zimbabwe in India", matches: 3, when: "3, 6, 9 Jan 2027 (Kolkata, Hyderabad, Mumbai)", confirmed: true,
      source: "https://en.wikipedia.org/wiki/Zimbabwean_cricket_team_in_India_in_2026%E2%80%9327" },
    { series: "Asia Cup, Bangladesh (ODI format)", matches: null, when: "18 Jun to 4 Jul 2027, India's matches TBC", confirmed: true,
      source: "https://en.wikipedia.org/wiki/2027_Asia_Cup" }
  ]
};
