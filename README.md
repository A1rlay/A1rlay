<div align="center">

<img src="assets/header.svg" width="100%" alt="Abdel Perez, DevOps / Platform Engineer" />

<br/><br/>

<a href="https://abdel-perez.vercel.app"><img src="https://img.shields.io/badge/portfolio-abdel--perez.vercel.app-A6E22E?style=for-the-badge&logo=vercel&logoColor=272822&labelColor=272822" /></a>
<a href="https://linkedin.com/in/abdelperez"><img src="https://img.shields.io/badge/linkedin-abdelperez-66D9EF?style=for-the-badge&logo=linkedin&logoColor=66D9EF&labelColor=272822" /></a>
<a href="mailto:a1rlay@outlook.com"><img src="https://img.shields.io/badge/email-a1rlay@outlook.com-F92672?style=for-the-badge&logo=maildotru&logoColor=F92672&labelColor=272822" /></a>

</div>

<br/>

```lua
-- ~/.config/abdel/init.lua
local abdel = {
  role     = "DevOps / Platform Engineer",
  now      = "SDET @ FundMiner, building the AWS platform behind our CI",
  cloud    = { "ECS Fargate", "Lambda", "SQS", "ECR", "IAM", "Secrets Manager", "CloudWatch", "SSM" },
  iac      = { "Terraform", "Docker", "GitHub Actions + OIDC" },
  editor   = "neovim",
  os       = "Arch Linux", -- btw
  favorite = "shrimp", -- 🦐
  learning = { "Kubernetes", "observability at scale" },
}

vim.keymap.set("n", "<leader>d", function() deploy(abdel) end, { desc = "ship it" })
```

### `:Changelog`

- **CI/CD.** Faster GitHub Actions through caching and sharding, plus dependency-graph test selection so PRs only run the tests a change can reach.
- **Alerting.** Terraform-managed Lambdas that route Sentry and GitHub events to Teams, including a release QA digest with revert detection.
- **Security.** Led a hardening initiative: tenant isolation, deny-by-default auth, privilege-escalation fixes, SHA-pinned actions and least-privilege CI permissions.
- **AI QA agent.** Claude + Playwright over MCP triaging staging deploys inside a locked-down sandbox.

### `:Lazy`

<p>
  <img src="https://img.shields.io/badge/AWS-272822?style=flat-square&labelColor=272822&color=FD971F" />
  <img src="https://img.shields.io/badge/Terraform-272822?style=flat-square&logo=terraform&logoColor=AE81FF" />
  <img src="https://img.shields.io/badge/Docker-272822?style=flat-square&logo=docker&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/GitHub_Actions-272822?style=flat-square&logo=githubactions&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Arch_Linux-272822?style=flat-square&logo=archlinux&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Bash-272822?style=flat-square&logo=gnubash&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Neovim-272822?style=flat-square&logo=neovim&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Lua-272822?style=flat-square&logo=lua&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/WezTerm-272822?style=flat-square&logo=wezterm&logoColor=F92672" />
  <img src="https://img.shields.io/badge/Sentry-272822?style=flat-square&logo=sentry&logoColor=AE81FF" />
  <img src="https://img.shields.io/badge/PostgreSQL-272822?style=flat-square&logo=postgresql&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/TypeScript-272822?style=flat-square&logo=typescript&logoColor=66D9EF" />
  <img src="https://img.shields.io/badge/Python-272822?style=flat-square&logo=python&logoColor=E6DB74" />
  <img src="https://img.shields.io/badge/Node.js-272822?style=flat-square&logo=nodedotjs&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/Playwright-272822?style=flat-square&logo=playwright&logoColor=A6E22E" />
  <img src="https://img.shields.io/badge/C++-272822?style=flat-square&logo=cplusplus&logoColor=66D9EF" />
</p>

### `:Telescope repos`

<p align="center">
  <a href="https://github.com/A1rlay/qa-pulse"><img src="assets/card-qa-pulse.svg" width="49%" alt="qa-pulse" /></a>
  <a href="https://github.com/A1rlay/nvim-config"><img src="assets/card-nvim-config.svg" width="49%" alt="nvim-config" /></a>
</p>
<p align="center">
  <a href="https://github.com/A1rlay/portfolio"><img src="assets/card-portfolio.svg" width="49%" alt="portfolio" /></a>
  <a href="https://github.com/A1rlay/terminalConfig"><img src="assets/card-terminalConfig.svg" width="49%" alt="terminalConfig" /></a>
</p>

### `:checkhealth`

<div align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=A1rlay&show_icons=true&theme=monokai&hide_border=true&include_all_commits=true&count_private=true" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=A1rlay&layout=compact&theme=monokai&hide_border=true&langs_count=8" />
</div>

### `:help abdel`

- B.S. Computer Systems Engineering @ UACJ (expected Jun 2027)
- ICPC contestant (Codeforces, AtCoder), taught DS&A to the university algorithm club

<br/>

<img src="assets/footer.svg" width="100%" alt=":q thanks for stopping by" />
