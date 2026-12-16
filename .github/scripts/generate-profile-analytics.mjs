import fs from "node:fs/promises";

const username = "Satyam-k-jha";
const token = process.env.GITHUB_TOKEN;

async function github(path) {
  const response = await fetch("https://api.github.com" + path, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: "Bearer " + token } : {})
    }
  });
  if (!response.ok) throw new Error("GitHub API " + response.status + " for " + path);
  return response.json();
}

async function getAllRepositories() {
  const all = [];
  for (let page = 1; page <= 10; page += 1) {
    const batch = await github("/users/" + username + "/repos?visibility=public&type=owner&per_page=100&page=" + page + "&sort=updated");
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all;
}

const [profile, repositories] = await Promise.all([
  github("/users/" + username),
  getAllRepositories()
]);

const originals = repositories.filter(repo => !repo.fork && !repo.archived);
const stars = originals.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
const forks = originals.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
const languages = new Map();

for (const repo of originals) {
  if (repo.language) languages.set(repo.language, (languages.get(repo.language) || 0) + 1);
}

const topLanguages = [...languages.entries()].sort((a,b) => b[1] - a[1]).slice(0,5);
const max = Math.max(1, ...topLanguages.map(item => item[1]));
const esc = value => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const rows = topLanguages.map(([name,count],index) => {
  const y = 190 + index * 27;
  const width = Math.round(480 * count / max);
  return [
    '<text x="45" y="' + (y+12) + '" fill="#DCE8F6" font-family="Segoe UI,Arial" font-size="13">' + esc(name) + '</text>',
    '<rect x="180" y="' + y + '" width="500" height="14" rx="7" fill="#263D59"/>',
    '<rect x="180" y="' + y + '" width="' + width + '" height="14" rx="7" fill="url(#bar)"/>',
    '<text x="700" y="' + (y+12) + '" fill="#DCE8F6" font-family="Segoe UI,Arial" font-size="12">' + count + ' repos</text>'
  ].join("");
}).join("\n");

const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="360" viewBox="0 0 1000 360" role="img" aria-labelledby="title desc">',
  '<title id="title">GitHub public repository analytics — ' + esc(username) + '</title>',
  '<desc id="desc">Daily snapshot of public original repositories, stars, forks, followers and primary languages from GitHub public API.</desc>',
  '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0B1F36"/><stop offset="1" stop-color="#172D4D"/></linearGradient><linearGradient id="bar" x1="0" x2="1"><stop stop-color="#2563EB"/><stop offset="1" stop-color="#60A5FA"/></linearGradient></defs>',
  '<rect width="1000" height="360" rx="18" fill="url(#bg)"/><rect x="1" y="1" width="998" height="358" rx="17" fill="none" stroke="#29496C"/>',
  '<text x="32" y="38" fill="#F8FAFC" font-family="Segoe UI,Arial" font-size="21" font-weight="700">GITHUB PUBLIC REPOSITORY SNAPSHOT</text>',
  '<text x="968" y="38" fill="#9FB6D2" font-family="Segoe UI,Arial" font-size="11" text-anchor="end">UPDATED ' + new Date().toISOString().slice(0,10) + ' UTC</text>',
  '<g font-family="Segoe UI,Arial">',
  '<g><rect x="30" y="57" width="220" height="86" rx="12" fill="#102A49" stroke="#29496C"/><text x="48" y="84" fill="#AFC3DB" font-size="11">PUBLIC REPOSITORIES</text><text x="48" y="124" fill="#FFFFFF" font-size="32" font-weight="700">' + originals.length + '</text></g>',
  '<g><rect x="270" y="57" width="220" height="86" rx="12" fill="#102A49" stroke="#29496C"/><text x="288" y="84" fill="#AFC3DB" font-size="11">TOTAL STARS</text><text x="288" y="124" fill="#FFFFFF" font-size="32" font-weight="700">' + stars + '</text></g>',
  '<g><rect x="510" y="57" width="220" height="86" rx="12" fill="#102A49" stroke="#29496C"/><text x="528" y="84" fill="#AFC3DB" font-size="11">TOTAL FORKS</text><text x="528" y="124" fill="#FFFFFF" font-size="32" font-weight="700">' + forks + '</text></g>',
  '<g><rect x="750" y="57" width="220" height="86" rx="12" fill="#102A49" stroke="#29496C"/><text x="768" y="84" fill="#AFC3DB" font-size="11">FOLLOWERS</text><text x="768" y="124" fill="#FFFFFF" font-size="32" font-weight="700">' + (profile.followers || 0) + '</text></g>',
  '</g>',
  '<text x="32" y="171" fill="#F8FAFC" font-family="Segoe UI,Arial" font-size="15" font-weight="700">TOP LANGUAGES BY PUBLIC REPOSITORY COUNT</text>',
  rows || '<text x="40" y="210" fill="#DCE8F6" font-family="Segoe UI,Arial" font-size="13">No language metadata found yet.</text>',
  '<line x1="30" y1="335" x2="970" y2="335" stroke="#29496C"/>',
  '<text x="32" y="350" fill="#91A9C4" font-family="Segoe UI,Arial" font-size="10">Source: GitHub public REST API · Original non-fork, non-archived repositories · Languages counted by repository metadata</text>',
  '</svg>'
].join("\n");

await fs.mkdir("assets", { recursive: true });
await fs.writeFile("assets/github-analytics.svg", svg);
console.log("Wrote assets/github-analytics.svg");
