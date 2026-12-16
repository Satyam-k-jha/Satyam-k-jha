import fs from "node:fs/promises";

const USER = "Satyam-k-jha";
const TOKEN = process.env.GITHUB_TOKEN;
if (!TOKEN) throw new Error("GITHUB_TOKEN is required");

const to = new Date();
const from = new Date(to.getTime() - 364 * 24 * 60 * 60 * 1000);
const query = {
  query: "query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}",
  variables: { login: USER, from: from.toISOString(), to: to.toISOString() }
};
const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json", "User-Agent": "profile-observatory" },
  body: JSON.stringify(query)
});
if (!response.ok) throw new Error("GitHub GraphQL " + response.status);
const payload = await response.json();
if (payload.errors?.length) throw new Error(payload.errors.map(error => error.message).join("; "));
const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) throw new Error("Contribution calendar unavailable");

const palette = { NONE:"#172B42", FIRST_QUARTILE:"#245D55", SECOND_QUARTILE:"#2B8A68", THIRD_QUARTILE:"#45C58A", FOURTH_QUARTILE:"#9AF2C4" };
const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const cell = 11, gap = 4, step = cell + gap, left = 65, top = 66;
let squares = "", labels = "", lastMonth = -1;

calendar.weeks.forEach((week,weekIndex) => {
  week.contributionDays.forEach((day,dayIndex) => {
    const date = new Date(day.date + "T00:00:00Z");
    const x = left + weekIndex * step;
    const y = top + dayIndex * step;
    const color = palette[day.contributionLevel] || palette.NONE;
    squares += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" rx="2.5" fill="' + color + '"><title>' + day.contributionCount + ' contributions · ' + day.date + '</title></rect>';
    if (dayIndex === 0 && date.getUTCMonth() !== lastMonth) {
      labels += '<text x="' + x + '" y="53" fill="#91A9C4" font-size="9" font-family="Segoe UI,Arial">' + months[date.getUTCMonth()] + '</text>';
      lastMonth = date.getUTCMonth();
    }
  });
});

const total = Number(calendar.totalContributions).toLocaleString("en-US");
const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="190" viewBox="0 0 1100 190" role="img" aria-labelledby="t d">',
  '<title id="t">GitHub contribution field — rolling 52 weeks</title>',
  '<desc id="d">' + total + ' contributions in the rolling 52-week GitHub contribution calendar. Each square represents a day.</desc>',
  '<rect width="1100" height="190" rx="16" fill="#0B1F36" stroke="#29496C"/>',
  '<text x="28" y="29" fill="#F8FAFC" font-family="Segoe UI,Arial" font-size="14" font-weight="700">ACTIVITY FIELD / LAST 52 WEEKS</text>',
  '<text x="1070" y="29" fill="#A9C2DD" font-family="Segoe UI,Arial" font-size="11" text-anchor="end">' + total + ' CONTRIBUTIONS</text>',
  labels, squares,
  '<text x="28" y="178" fill="#91A9C4" font-family="Segoe UI,Arial" font-size="9">LESS</text>',
  '<rect x="58" y="168" width="10" height="10" rx="2" fill="' + palette.NONE + '"/><rect x="73" y="168" width="10" height="10" rx="2" fill="' + palette.FIRST_QUARTILE + '"/><rect x="88" y="168" width="10" height="10" rx="2" fill="' + palette.SECOND_QUARTILE + '"/><rect x="103" y="168" width="10" height="10" rx="2" fill="' + palette.THIRD_QUARTILE + '"/><rect x="118" y="168" width="10" height="10" rx="2" fill="' + palette.FOURTH_QUARTILE + '"/>',
  '<text x="137" y="178" fill="#91A9C4" font-family="Segoe UI,Arial" font-size="9">MORE</text>',
  '<text x="1070" y="178" fill="#91A9C4" font-family="Segoe UI,Arial" font-size="9" text-anchor="end">GITHUB CONTRIBUTION CALENDAR API</text>',
  '</svg>'
].join("\n");
await fs.writeFile("assets/contribution-field.svg", svg);
console.log("Generated contribution field: " + total + " contributions");
