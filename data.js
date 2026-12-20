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

  // 2027 ODI World Cup. Official start date not confirmed in our sources: "October 2027".
  worldCup: { label: "ODI World Cup 2027, South Africa", start: "2027-10-01", approximate: true },

  // India ODIs before the World Cup. confirmed:true only when checked on bcci.tv or icc-cricket.com.
  upcomingOdis: [
    { series: "Zimbabwe in India", matches: 3, when: "Jan 2027", confirmed: false },
    { series: "Asia Cup (Bangladesh)", matches: null, when: "2027, date unclear", confirmed: false },
    { series: "Proposed South Africa series", matches: null, when: "2027", confirmed: false }
  ]
};
