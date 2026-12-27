// Draws the profile's flow diagram, project cards and link buttons. Usage: node scripts/makeSvgs.mjs
import { readFileSync, writeFileSync } from "node:fs";
const out = (n, s) => writeFileSync(new URL(`../assets/${n}`, import.meta.url), s);
const C = { bg: "#0a1d27", tile: "#122a36", line: "#24485a", fg: "#fcfcfa", dim: "#9fb1b7", orange: "#ff8a5c", yellow: "#ffd866", green: "#a9dc76", pink: "#ff6188" };
const F = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const shrimp = readFileSync(new URL("../assets/footer.svg", import.meta.url), "utf8").match(/<g transform="scale\(0\.2656\) translate\(-64 -64\)">([\s\S]*?)<\/g>/)[1];
const still = "@media (prefers-reduced-motion: reduce) { * { animation: none !important } }";

// --- one pull request: the first run passes, the second dies and the watchdog reports it
const steps = [["Push", "GitHub Actions"], ["Sign-in", "OIDC, no stored keys"], ["Queue", "SQS + dead letters"], ["Dispatch", "Lambda worker"], ["Tests", "ECS Fargate"], ["Verdict", "on the pull request"]];
const X = (i) => 92 + i * 163.2, Y = 132;
const at = (pct, i, o = 1, extra = "") => `${pct}% { transform: translateX(${X(i).toFixed(1)}px); opacity: ${o}; ${extra} }`;
const T = "14s";
out("flow.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="318" viewBox="0 0 1000 318" role="img" aria-label="How a pull request is tested on AWS: push, sign-in, queue, dispatch, tests, verdict. A watchdog reports runs that die.">
<!-- Shrimp: Noto Emoji by Google, Apache License 2.0 -->
<style>text { font-family: ${F}; text-anchor: middle }
.a { animation: a ${T} linear infinite; opacity: 0 } .b { animation: b ${T} linear infinite; opacity: 0 }
.dead { animation: dead ${T} linear infinite; opacity: 0 } .ok { animation: ok ${T} linear infinite } .told { animation: told ${T} linear infinite; opacity: 0 }
.dog { animation: dog ${T} cubic-bezier(.4,0,.3,1) infinite; transform: translate(${X(2)}px,252px) } .bob { animation: bob 1.6s ease-in-out infinite alternate }
.back { animation: back ${T} linear infinite; opacity: 0 }
@keyframes a { ${at(0, 0, 0)} ${at(2, 0)} ${at(7, 1)} ${at(9, 1)} ${at(14, 2)} ${at(16, 2)} ${at(21, 3)} ${at(23, 3)} ${at(28, 4)} ${at(34, 4)} ${at(39, 5)} ${at(42, 5, 0)} ${at(100, 5, 0)} }
@keyframes b { 0%, ${at(46, 0, 0)} ${at(48, 0)} ${at(53, 1)} ${at(54, 1)} ${at(59, 2)} ${at(60, 2)} ${at(65, 3)} ${at(66, 3)} ${at(71, 4)} ${at(73, 4)} ${at(74, 4, 0)} ${at(100, 4, 0)} }
@keyframes dead { 0%, 73% { opacity: 0 } 74.5%, 94% { opacity: 1 } 97%, 100% { opacity: 0 } }
@keyframes ok { 0%, 38% { opacity: 0 } 40%, 46% { opacity: 1 } 49%, 100% { opacity: 0 } }
@keyframes told { 0%, 90% { opacity: 0 } 91.5%, 97% { opacity: 1 } 99%, 100% { opacity: 0 } }
@keyframes dog { 0%, 76% { transform: translate(${X(2)}px,252px) } 83%, 93% { transform: translate(${X(4)}px,226px) } 100% { transform: translate(${X(2)}px,252px) } }
@keyframes back { 0%, ${at(84, 4, 0)} ${at(85, 4)} ${at(91, 5)} ${at(93, 5, 0)} ${at(100, 5, 0)} }
@keyframes bob { from { transform: translateY(-3px) } to { transform: translateY(3px) } }
${still}</style>
<defs><radialGradient id="y"><stop offset="0" stop-color="${C.yellow}"/><stop offset=".3" stop-color="${C.yellow}" stop-opacity=".55"/><stop offset="1" stop-color="${C.yellow}" stop-opacity="0"/></radialGradient>
<radialGradient id="o"><stop offset="0" stop-color="${C.orange}"/><stop offset=".3" stop-color="${C.orange}" stop-opacity=".55"/><stop offset="1" stop-color="${C.orange}" stop-opacity="0"/></radialGradient></defs>
<rect x=".5" y=".5" width="999" height="317" rx="16" fill="${C.bg}" stroke="${C.line}"/>
<text x="32" y="44" font-size="20" font-weight="600" fill="${C.fg}" style="text-anchor:start">One pull request on the platform</text>
<line x1="${X(0)}" y1="${Y}" x2="${X(5)}" y2="${Y}" stroke="${C.line}" stroke-width="2"/>
${steps.map(([n, d], i) => `<circle cx="${X(i)}" cy="${Y}" r="17" fill="${C.tile}" stroke="${C.line}" stroke-width="2"/><circle cx="${X(i)}" cy="${Y}" r="4" fill="${C.dim}"/>
<text x="${X(i)}" y="${Y - 34}" font-size="18" font-weight="600" fill="${C.fg}">${n}</text><text x="${X(i)}" y="${Y + 44}" font-size="14" fill="${C.dim}">${esc(d)}</text>`).join("\n")}
<g class="ok"><circle cx="${X(5)}" cy="${Y}" r="17" fill="${C.bg}" stroke="${C.green}" stroke-width="2.5"/><path d="M${X(5) - 7} ${Y}l5 5 9-10" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="dead"><circle cx="${X(4)}" cy="${Y}" r="17" fill="${C.bg}" stroke="${C.pink}" stroke-width="2.5"/><path d="M${X(4) - 6} ${Y - 6}l12 12m0-12l-12 12" stroke="${C.pink}" stroke-width="3" stroke-linecap="round"/></g>
<g class="told"><circle cx="${X(5)}" cy="${Y}" r="17" fill="${C.bg}" stroke="${C.orange}" stroke-width="2.5"/><path d="M${X(5)} ${Y - 8}v9m0 6v.5" stroke="${C.orange}" stroke-width="3.4" stroke-linecap="round"/></g>
<g class="a"><circle cy="${Y}" r="17" fill="url(#y)"/></g><g class="b"><circle cy="${Y}" r="17" fill="url(#y)"/></g><g class="back"><circle cy="${Y}" r="17" fill="url(#o)"/></g>
<g class="dog"><g class="bob"><g transform="scale(-.36 .36) translate(-64 -64)">${shrimp}</g></g></g>
<text x="${X(0) - 60}" y="284" font-size="15" fill="${C.dim}" style="text-anchor:start">If a run dies, the watchdog reports it.</text>
</svg>
`);

// --- project cards
const card = (file, name, kind, lines, stack, color) => out(`card-${file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="218" viewBox="0 0 480 218" role="img" aria-label="${esc(name)}: ${esc(lines.join(" "))}">
<style>text { font-family: ${F} }</style>
<rect x=".5" y=".5" width="479" height="205" rx="16" fill="${C.bg}" stroke="${C.line}"/>
<text x="28" y="48" font-size="24" font-weight="700" fill="${C.fg}">${esc(name)}</text>
<text x="452" y="47" font-size="14" font-weight="600" fill="${color}" text-anchor="end">${esc(kind)}</text>
${lines.map((l, i) => `<text x="28" y="${84 + i * 23}" font-size="16" fill="#d5dcdd">${esc(l)}</text>`).join("\n")}
<line x1="28" y1="156" x2="452" y2="156" stroke="${C.line}"/><text x="28" y="182" font-size="14" fill="${C.dim}">${esc(stack)}</text>
</svg>
`);
card("rentmind", "RentMind", "Live app", ["Recurring payments for small owners:", "who owes what, a private page for each", "customer, and PDF receipts."], "Next.js · TypeScript · PostgreSQL · Drizzle", C.orange);
card("learnwithme", "LearnWithMe", "Live app", ["Learning platform where an expert teaches", "each subject, with videos, quizzes and", "a chart of how each skill grows."], "Next.js · TypeScript · tRPC · Prisma", C.orange);
card("qa-pulse", "QA Pulse", "Code", ["Dashboard for Playwright reports: trends,", "unstable tests, and what changed", "between two runs."], "Ruby on Rails · MySQL · Docker", C.dim);
card("nvim-config", "Neovim config", "Code", ["The editor I work in every day, set up", "for TypeScript, Python and C++."], "Lua · lazy.nvim · Monokai Pro", C.dim);

// --- link buttons
const button = (file, label, main) => { const w = 44 + label.length * 9.6; out(`link-${file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="44" viewBox="0 0 ${w} 44" role="img" aria-label="${label}">
<rect x="1" y="1" width="${w - 2}" height="42" rx="12" fill="${main ? C.orange : C.bg}" stroke="${main ? C.orange : C.line}"/><text x="${w / 2}" y="28" font-family="${F}" font-size="17" font-weight="600" text-anchor="middle" fill="${main ? "#1a0d07" : C.fg}">${label}</text></svg>
`); };
button("portfolio", "Portfolio", true); button("linkedin", "LinkedIn"); button("email", "Email");
