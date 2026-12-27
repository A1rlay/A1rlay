// Builds assets/stats.svg from the GitHub GraphQL API. No dependencies.
// Usage: GITHUB_TOKEN=... node scripts/stats.mjs [login]
import { writeFileSync } from "node:fs";

const login = process.argv[2] ?? "A1rlay";
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is required");

const query = `query($login: String!) {
  user(login: $login) {
    pullRequests { totalCount }
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { contributionCount date } } }
    }
    repositories(ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, first: 100) {
      totalCount
      nodes { name languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name } } } }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
  body: JSON.stringify({ query, variables: { login } }),
});
const { data, errors } = await res.json();
if (errors) throw new Error(JSON.stringify(errors));
const u = data.user;

// --- numbers
const cal = u.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays);
const bestDay = Math.max(0, ...days.map((d) => d.contributionCount));
const langTotals = {};
for (const r of u.repositories.nodes.filter((r) => r.name !== login)) // the profile repo holds an old template
  if (r.languages.edges[0]) langTotals[r.languages.edges[0].node.name] = (langTotals[r.languages.edges[0].node.name] ?? 0) + 1;
const langSum = Object.values(langTotals).reduce((a, b) => a + b, 0) || 1;
const langs = Object.entries(langTotals).sort((a, b) => b[1] - a[1]).slice(0, 6);

// --- drawing
const C = { bg: "#0a1d27", dark: "#050e14", line: "#24485a", fg: "#fcfcfa", dim: "#9fb1b7" };
const palette = ["#ff8a5c", "#ffd866", "#a9dc76", "#78dce8", "#ab9df2", "#9fb1b7"];
const FONT = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const tiles = [
  ["contributions", cal.totalContributions, "#ff8a5c", "last 12 months"],
  ["best day", bestDay, "#ffd866", "contributions"],
  ["public repos", u.repositories.totalCount, "#fcfcfa", "owned, no forks"],
  ["pull requests", u.pullRequests.totalCount, "#fcfcfa", "all time"],
];
const tileSvg = tiles.map(([label, val, col, sub], i) => {
  const x = 28 + i * 118;
  return `<text x="${x}" y="92" font-size="12" fill="${C.dim}">${label}</text>
  <text x="${x}" y="124" font-size="26" font-weight="800" fill="${col}">${esc(val)}</text>
  <text x="${x}" y="144" font-size="12" fill="${C.dim}">${sub}</text>`;
}).join("\n  ");

// heatmap: last 26 weeks
const weeks = cal.weeks.slice(-26);
// shade by quartile of this user's non-zero days, so the map reads well at any activity level
const nz = days.map((d) => d.contributionCount).filter((n) => n > 0).sort((a, b) => a - b);
const q = (p) => nz[Math.floor(p * (nz.length - 1))] ?? 1;
const [q1, q2, q3] = [q(0.25), q(0.5), q(0.75)];
const shade = (n) =>
  n === 0 ? "#122a36" : n <= q1 ? "#5e3527" : n <= q2 ? "#a4573a" : n <= q3 ? "#ff8a5c" : "#ffd866";
const cell = 11, gap = 3, hx = 28, hy = 176;
const heat = weeks.map((w, wi) => w.contributionDays.map((d) => {
  const dow = new Date(d.date + "T00:00:00Z").getUTCDay();
  return `<rect x="${hx + wi * (cell + gap)}" y="${hy + dow * (cell + gap)}" width="${cell}" height="${cell}" rx="2" fill="${shade(d.contributionCount)}"><title>${d.date}: ${d.contributionCount}</title></rect>`;
}).join("")).join("");

// languages
const lx = 560, barW = 410;
let off = 0;
const bar = langs.map(([, size], i) => {
  const w = (size / langSum) * barW;
  const r = `<rect x="${lx + off}" y="92" width="${Math.max(w - 2, 1).toFixed(1)}" height="10" fill="${palette[i]}"/>`;
  off += w;
  return r;
}).join("");
const legend = langs.map(([name, size], i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const x = lx + col * 210, y = 140 + row * 34;
  return `<circle cx="${x + 5}" cy="${y - 4}" r="5" fill="${palette[i]}"/>
  <text x="${x + 18}" y="${y}" font-size="13" fill="${C.fg}">${esc(name)}</text>
  <text x="${x + 196}" y="${y}" font-size="12" fill="${C.dim}" text-anchor="end">${size} ${size === 1 ? "repo" : "repos"}</text>`;
}).join("\n  ");

const updated = new Date().toISOString().slice(0, 10);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="300" viewBox="0 0 1000 300" role="img" aria-label="GitHub stats for ${login}">
  <style>text { font-family: ${FONT}; }</style>
  <rect x="0.5" y="0.5" width="999" height="299" rx="14" fill="${C.bg}" stroke="${C.line}"/>
  <text x="28" y="42" font-size="15" font-weight="700" fill="${C.fg}">${esc(login)}</text>
  <text x="120" y="42" font-size="12" fill="${C.dim}">refreshed daily by GitHub Actions, ${updated}</text>
  <line x1="28" y1="60" x2="972" y2="60" stroke="${C.line}"/>
  ${tileSvg}
  ${heat}
  <line x1="530" y1="80" x2="530" y2="276" stroke="${C.line}"/>
  <text x="${lx}" y="78" font-size="12" fill="${C.dim}">main language of each public repo</text>
  <clipPath id="bar"><rect x="${lx}" y="92" width="${barW}" height="10" rx="5"/></clipPath>
  <g clip-path="url(#bar)">${bar}</g>
  ${legend}
</svg>
`;
writeFileSync(new URL("../assets/stats.svg", import.meta.url), svg);
console.log(`stats.svg written: ${cal.totalContributions} contributions, best day ${bestDay}, ${langs.length} languages`);
