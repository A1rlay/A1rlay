<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=26&duration=3200&pause=900&color=A6E22E&center=true&vCenter=true&width=620&lines=Abdel+Perez;DevOps+%2F+Platform+Engineer;AWS+%C2%B7+Terraform+%C2%B7+CI%2FCD;%3Awq+%E2%80%94+ship+it." alt="Typing SVG" />

<p>
  <a href="https://abdel-perez.vercel.app"><img src="https://img.shields.io/badge/portfolio-abdel--perez.vercel.app-A6E22E?style=for-the-badge&logo=vercel&logoColor=272822&labelColor=272822" /></a>
  <a href="https://linkedin.com/in/abdelperez"><img src="https://img.shields.io/badge/linkedin-abdelperez-66D9EF?style=for-the-badge&logo=linkedin&logoColor=66D9EF&labelColor=272822" /></a>
  <a href="mailto:a1rlay@outlook.com"><img src="https://img.shields.io/badge/email-a1rlay@outlook.com-F92672?style=for-the-badge&logo=maildotru&logoColor=F92672&labelColor=272822" /></a>
</p>

<sub>📍 Mexico · Remote (CST) · open to DevOps / Platform roles</sub>

</div>

---

```lua
-- ~/.config/abdel/init.lua
local abdel = {
  role     = "DevOps / Platform Engineer",
  now      = "SDET @ FundMiner — building the AWS platform behind our CI",
  cloud    = { "ECS Fargate", "Lambda", "SQS", "ECR", "IAM", "Secrets Manager", "CloudWatch", "SSM" },
  iac      = { "Terraform", "Docker", "GitHub Actions + OIDC" },
  editor   = "neovim", -- btw
  shell    = "bash on Arch (WSL)",
  learning = { "Kubernetes", "observability at scale" },
}

vim.keymap.set("n", "<leader>d", function() deploy(abdel) end, { desc = "ship it" })
```

## 🛠️ What I've been shipping

> **Testing Lab — serverless CI on AWS.** Every PR's tests run on **ECS Fargate** instead of GitHub runners: SQS + DLQ, Lambda producer / worker / watchdog, Postgres & LocalStack sidecars with health-checked startup, least-privilege IAM, **OIDC with no long-lived keys**, Secrets Manager, CloudWatch → Teams alarms. **100% Terraform.** Release-gate failures went from **46% → 13%**.

- ⚡ **CI/CD** — cut lint/type-check Actions minutes **44%** per commit, sharded the ~52k-test release suite, and built dependency-graph test selection so PRs only run the tests a change can reach (~24% of files at the median).
- 📟 **Alerting** — own three Terraform-managed production Lambdas routing Sentry & GitHub events to Teams, including a release QA digest with revert detection.
- 🔐 **Security lead** — ran a company-wide hardening initiative: ~160 tickets across 7 engineers, ~40 fixes shipped myself (tenant isolation, deny-by-default auth, privilege escalation), SHA-pinned actions and least-privilege CI permissions.
- 🤖 **AI QA agent** — Claude + Playwright over MCP triaging staging deploys in a locked-down sandbox; median time to first triage **~25 h → ~12 h**.

## 🧰 Toolbox

<p>
  <img src="https://img.shields.io/badge/AWS-FD971F?style=flat-square&labelColor=272822" />
  <img src="https://img.shields.io/badge/Terraform-272822?style=flat-square&logo=terraform&logoColor=AE81FF" />
  <img src="https://img.shields.io/badge/Docker-272822?style=flat-square&logo=docker&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/GitHub_Actions-272822?style=flat-square&logo=githubactions&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Linux-272822?style=flat-square&logo=linux&logoColor=E6DB74" />
  <img src="https://img.shields.io/badge/Arch-272822?style=flat-square&logo=archlinux&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Bash-272822?style=flat-square&logo=gnubash&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Neovim-272822?style=flat-square&logo=neovim&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Lua-272822?style=flat-square&logo=lua&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/WezTerm-272822?style=flat-square&logo=wezterm&logoColor=F92672" />
</p>
<p>
  <img src="https://img.shields.io/badge/Sentry-272822?style=flat-square&logo=sentry&logoColor=AE81FF" />
  <img src="https://img.shields.io/badge/CloudWatch-F92672?style=flat-square" />
  <img src="https://img.shields.io/badge/PostgreSQL-272822?style=flat-square&logo=postgresql&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/TypeScript-272822?style=flat-square&logo=typescript&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Python-272822?style=flat-square&logo=python&logoColor=E6DB74" />
  <img src="https://img.shields.io/badge/Node.js-272822?style=flat-square&logo=nodedotjs&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Next.js-272822?style=flat-square&logo=nextdotjs&logoColor=F8F8F2" />
  <img src="https://img.shields.io/badge/Playwright-272822?style=flat-square&logo=playwright&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Vitest-272822?style=flat-square&logo=vitest&logoColor=E6DB74" />
  <img src="https://img.shields.io/badge/C++-272822?style=flat-square&logo=cplusplus&logoColor=66D9EF" />
</p>

## 📌 Worth a look

| repo | what |
|---|---|
| [`nvim-config`](https://github.com/A1rlay/nvim-config) | my Neovim setup — where most of my evenings go |
| [`terminalConfig`](https://github.com/A1rlay/terminalConfig) | WezTerm + shell dotfiles |
| [`portfolio`](https://github.com/A1rlay/portfolio) | Next.js 16 + Tailwind v4 portfolio, Monokai theme |
| [`qa-pulse`](https://github.com/A1rlay/qa-pulse) | Playwright results dashboard (Rails 8 + MySQL) |

## 📊 Stats

<div align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=A1rlay&show_icons=true&theme=monokai&hide_border=true&include_all_commits=true&count_private=true" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=A1rlay&layout=compact&theme=monokai&hide_border=true&langs_count=8" />
</div>

## 🎓 Off the clock

- B.S. Computer Systems Engineering @ UACJ (expected Jun 2027)
- ICPC contestant (Codeforces, AtCoder) · taught DS&A to the university algorithm club

<div align="center">
  <sub><code>:q</code> — thanks for stopping by</sub>
</div>
