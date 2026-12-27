<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/header.png">
  <source type="image/avif" srcset="assets/header.avif">
  <img src="assets/header.png" width="100%" alt="Abdel Perez, DevOps / Platform Engineer. I build cloud platforms that report their own failures. Behind the text, a shrimp made of orange light swims through dark water.">
</picture>
</p>

<p>
  <a href="https://abdel-perez.vercel.app"><img src="assets/link-portfolio.svg" height="40" alt="Portfolio"></a>
  <a href="https://linkedin.com/in/abdelperez"><img src="assets/link-linkedin.svg" height="40" alt="LinkedIn"></a>
  <a href="mailto:a1rlay@outlook.com"><img src="assets/link-email.svg" height="40" alt="Email a1rlay@outlook.com"></a>
</p>

I work on AWS infrastructure and CI/CD at **FundMiner**, a multi-tenant B2B SaaS. My official title is SDET. I'm in Mexico and work remotely (CST).

## What I build at work

<img src="assets/flow.svg" width="100%" alt="How a pull request is tested: GitHub Actions signs in to AWS with OIDC, the run waits in an SQS queue, a Lambda starts the tests on ECS Fargate, and the result returns to the pull request. If a run dies, a watchdog reports it.">

- **AWS platform.** I designed and built it, and I lead the project. It runs each pull request's tests on ECS Fargate, with Lambda and SQS, all in Terraform.
- **CI/CD.** Each pull request runs only the tests its change can reach. Deploys wait for a verified rollout, and failures raise an alert.
- **Monitoring.** CloudWatch alarms that reach Teams, Lambdas behind our Sentry metrics, and a release digest that detects reverts.
- **Security.** I lead the hardening program: tenant isolation, least-privilege CI permissions and pinned actions.
- **AI QA agent.** Claude and Playwright check staging deploys against each ticket's acceptance criteria, inside a locked-down sandbox.

## Things I built

<p>
  <a href="https://rentmint.vercel.app"><img src="assets/card-rentmind.svg" width="410" alt="RentMind, live app: recurring payments for small owners, with a private page for each customer and PDF receipts."></a>
  <a href="https://learn-with-me-sable.vercel.app"><img src="assets/card-learnwithme.svg" width="410" alt="LearnWithMe, live app: a learning platform where an expert teaches each subject."></a>
  <a href="https://github.com/A1rlay/qa-pulse"><img src="assets/card-qa-pulse.svg" width="410" alt="QA Pulse, code: a dashboard for Playwright reports, with trends and unstable tests."></a>
  <a href="https://github.com/A1rlay/nvim-config"><img src="assets/card-nvim-config.svg" width="410" alt="Neovim config, code: the editor I work in every day."></a>
</p>

**In progress: KaliQA**, my undergraduate thesis. It's a command-line tool that finds weak tests in Playwright and Vitest suites without running them, even when the problem is spread across several files.

## Tools

- **Cloud:** AWS (ECS Fargate, Lambda, SQS, ECR, IAM, Secrets Manager, CloudWatch, SSM), Terraform, Docker, Linux
- **CI/CD and monitoring:** GitHub Actions, OIDC, Sentry, CloudWatch
- **Languages:** TypeScript, Python, SQL, Bash, C++
- **Apps and tests:** Node.js, Next.js, PostgreSQL, Prisma, Playwright, Vitest
- **My desk:** Arch Linux, Hyprland, Neovim, WezTerm

## Background

- **FundMiner**, SDET, Aug 2025 to now
- **Inode Technology**, AI Engineer, Jul to Aug 2025
- **Presidencia Municipal de Ciudad Juárez**, Software Programmer, Mar to Jul 2025
- **UACJ**, B.S. in Computer Systems Engineering, expected June 2027. ICPC contestant, and I taught algorithms to the university club.

<img src="assets/stats.svg" width="100%" alt="GitHub activity: contributions, public repos and languages, refreshed daily">

<img src="assets/footer.svg" width="100%" alt=":q thanks for stopping by, with a small swimming shrimp">
