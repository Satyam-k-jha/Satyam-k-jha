import fs from "node:fs/promises";

const USER = "Satyam-k-jha";
const TOKEN = process.env.GITHUB_TOKEN;
const HEADERS = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(TOKEN ? { Authorization: "Bearer " + TOKEN } : {})
};

async function api(path) {
  const response = await fetch("https://api.github.com" + path, { headers: HEADERS });
  if (!response.ok) throw new Error("GitHub API " + response.status + " for " + path);
  return response.json();
}

async function allPublicRepositories() {
  const all = [];
  for (let page = 1; page <= 10; page += 1) {
    const batch = await api("/users/" + USER + "/repos?visibility=public&type=owner&per_page=100&page=" + page + "&sort=updated");
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all.filter(repo => !repo.fork && !repo.archived);
}

const [profile, repos] = await Promise.all([api("/users/" + USER), allPublicRepositories()]);
const stars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
const forks = repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
const languageCount = new Map();
for (const repo of repos) if (repo.language) languageCount.set(repo.language, (languageCount.get(repo.language) || 0) + 1);
const langs = [...languageCount.entries()].sort((a,b) => b[1] - a[1]).slice(0,5);
const max = Math.max(1, ...langs.map(([,n]) => n));
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const rows = langs.map(([name,count],i) => {
  const y = 190 + i * 16;
  const w = Math.max(4, Math.round(290 * count / max));
  return '<text x="30" y="' + (y+10) + '">' + esc(name) + '</text>' +
    '<rect x="180" y="' + y + '" width="300" height="8" rx="4" fill="#273F5B"/>' +
    '<rect x="180" y="' + y + '" width="' + w + '" height="8" rx="4" fill="url(#bar)"/>' +
    '<text x="496" y="' + (y+10) + '" fill="#AFC6DF">' + count + '</text>';
}).join("");

let svg = await fs.readFile("assets/github-analytics.template.svg", "utf8");
const values = {
  "{{REPOS}}": repos.length.toLocaleString("en-US"),
  "{{STARS}}": stars.toLocaleString("en-US"),
  "{{FORKS}}": forks.toLocaleString("en-US"),
  "{{FOLLOWERS}}": (profile.followers || 0).toLocaleString("en-US"),
  "{{LANGUAGES}}": languageCount.size.toLocaleString("en-US"),
  "{{LANGUAGE_ROWS}}": rows || '<text x="30" y="210">No language metadata available.</text>',
  "{{UPDATED}}": new Date().toISOString().slice(0,10)
};
for (const [key,value] of Object.entries(values)) svg = svg.replace(key,value);
if (svg.includes("{{")) throw new Error("An analytics template placeholder remains unresolved");
await fs.writeFile("assets/github-analytics.svg", svg);
console.log("Generated public GitHub analytics for " + USER);
