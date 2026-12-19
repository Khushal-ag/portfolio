<div align="center">

<img src="https://www.khushalagarwal.dev/images/profile/github-profile.png" alt="Khushal Agarwal" width="140" height="140" style="border-radius: 16px;" />

# Khushal Agarwal

**Full-Stack Software Engineer**

`TypeScript` · `Go` · `AI` · `Web3`

Pune, Maharashtra · **starkhush5@gmail.com** · **+91 9557429766**

[![Portfolio](https://img.shields.io/badge/portfolio-View_Live-0f172a?style=for-the-badge&labelColor=0f172a)](https://www.khushalagarwal.dev)
[![Resume](https://img.shields.io/badge/resume-Download_PDF-27c93f?style=for-the-badge&labelColor=0f172a)](https://drive.google.com/file/d/1KUSGfSMAV2B5dou21xg5Txh4KAU9e06D/view?usp=sharing)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0a66c2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/khushal-agarwal)
[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github)](https://github.com/Khushal-ag)
[![X](https://img.shields.io/badge/X-@starkhush5-000000?style=for-the-badge&logo=x)](https://twitter.com/starkhush5)

[![views](https://komarev.com/ghpvc/?username=Khushal-ag&label=profile%20views&color=0f172a&style=flat)](https://github.com/Khushal-ag)
[![repo size](https://img.shields.io/github/repo-size/Khushal-ag/portfolio?style=flat&color=0f172a)](https://github.com/Khushal-ag/portfolio)
[![license](https://img.shields.io/github/license/Khushal-ag/portfolio?style=flat&color=0f172a)](LICENSE)

</div>

> **Note:** On-site copy and data live in [`src/content.ts`](src/content.ts). This README mirrors that profile for GitHub visitors.

---

## About

Full-stack software engineer with **3+ years** building **enterprise**, **SaaS** and **AI** products, focused on search and real-time systems. Comfortable across the stack — React, Next.js and React Native frontends, Node.js, Go and .NET backends, smart contracts and LLM integrations — from system design to production.

---

## Experience

| Role                      | Company         | Type      | Location | Period              |
| :------------------------ | :-------------- | :-------- | :------- | :------------------ |
| **Software Engineer III** | Kreeda Labs     | Full-time | Pune     | Aug 2024 – Present  |
| **Full Stack Developer**  | MixR            | Full-time | Remote   | Mar 2024 – Aug 2024 |
| **Backend Engineer**      | Humanyse AI     | Freelance | Remote   | -                   |
| **Full Stack Developer**  | Hench Solutions | Freelance | Remote   | -                   |
| **Full Stack Developer**  | Vyloo           | Freelance | Remote   | -                   |

### Kreeda Labs · Software Engineer III (Full-time)

Owning features end to end on AI, Web3 and mobile products, from API and data design to production releases.

- **AI material search:** Delivered a digital material library for a global luxury fashion enterprise, combining PostgreSQL full-text search, pgvector and AI query-intent parsing for text and image search, with configurable relevance ranking and faceted filters.
- **Search quality:** Built a regression evaluation workflow covering about 500 trial queries, with automated retrieval, grading and reporting to check ranking changes against real design-team searches.
- **Generative design:** Owned a multi-stage collection builder from moodboards to design sheets: React UI, session APIs, credit-gated AI generation, per-build cost tracking and async SVG vectorization.
- **Collaboration:** Built collaborative editing and document versioning with Yjs, Hocuspocus and TipTap, using Redis Streams to buffer updates and S3 for snapshots and version history.
- **AI marketplace:** Delivered core parts of an AI data marketplace: real-time job updates over WebSockets, dataset quality scoring, Stripe subscriptions with automated credit recharge and HuggingFace fine-tuning workflows.
- **Infrastructure:** Set up separate production and development environments with Docker, AWS EC2, Amplify and GitHub Actions, added health checks and hardened Redis failure handling.
- **Ownership:** Contribute to architecture decisions, estimates, client discussions, code reviews, mentoring and production releases.
- **On-chain:** Designed and shipped smart contracts (upgradeable Solidity on Base and a Solana Anchor program) for contribution records and token rewards, plus a Rust service that streams chain events without overloading RPC nodes.
- **Mobile:** Built React Native wallet features, including transactions and refunds, for a social creator app.

### MixR · Full Stack Developer (Full-time)

Backend and AI engineer on a community-first shopping marketplace, shipping the Go services and an agent that finds and buys products for users.

- **Go backend:** Built the Go services on PostgreSQL, Redis and GraphQL behind search, catalog sync and order flows.
- **AI shopping agent:** Built an agent on the Vercel AI SDK and OpenAI that finds products across stores and completes the purchase, and reshaped the APIs so the agent can read and act on them reliably.
- **Payments:** Shipped checkout with Stripe and Privy authentication, plus MixR Pay, a crypto checkout on embedded wallets that lets the agent pay on-chain.
- **Fast search:** Kept browsing quick with Redis caching and PostgreSQL trigram search over a Shopify catalog synced through the Rye API.
- **Delivery:** Owned deployment: Docker Compose on a VPS with CI/CD, plus webhook and cron-driven order and notification flows.

### Humanyse AI · Backend Engineer (Freelance)

Built the PDF rendering service behind an AI interviewing platform, turning structured assessment data into polished, downloadable reports.

- **Report rendering API:** Designed a REST service that turns a validated JSON render package into a paginated PDF, with fillable interview-notes fields on every competency page. It supports an immediate sync response or a fast async accept with the result delivered by callback.
- **Reliable delivery:** Added idempotency keys, HMAC-signed callbacks with automatic retries, and a render queue that returns a retryable 503 at capacity, so the platform can integrate and retry safely.
- **Security:** Protected the API with key auth and enforced HTTPS callbacks that block private-network targets. Candidate PII never appears in storage paths.
- **Production on AWS:** Runs as a Docker container on ECS Fargate behind a load balancer with health checks, private S3 storage served through CloudFront links, secrets in AWS Secrets Manager, CloudWatch logs and least-privilege IAM roles.
- **CI/CD:** Automated releases with GitHub Actions that build, push to ECR and roll out to ECS using short-lived OIDC credentials instead of stored AWS keys.

### Hench Solutions · Full Stack Developer (Freelance)

Freelance engineer taking client products from idea to production across billing, insurance, coaching and retail: API design, web, mobile and deployment.

- **BillBook:** Built a multi-tenant billing and invoicing SaaS for Indian businesses, with GST reports, inventory tracking and PDF exports on Next.js, Express and PostgreSQL, then extended it into white-label commerce with Razorpay. Fixed concurrent invoice numbering with database locks and tested tenant isolation and payment replay protection.
- **IAM and IAMS:** Created shared authentication, roles and policies used across service modules, and an ASP.NET Core broker and insurer app with KYC uploads, OTP and premium-reminder emails, deployed through CI/CD to AWS ECR and EC2.
- **Mera Coach:** Shipped an Expo mobile app (EAS builds) and a Next.js website for health coaches, both on one .NET API.
- **Abvela:** Launched a fashion storefront with Razorpay checkout on an Express and PostgreSQL API, so the label can sell online.
- **Vimpact:** Migrated the API of an offline-capable gate-pass PWA from .NET to Node.js and SQL Server, keeping camera capture working and moving photos to S3.

### Vyloo · Full Stack Developer (Freelance)

Built the full stack behind an online pharmacy, from customer ordering to merchant fulfilment and admin operations.

- **Five apps, one platform:** Delivered customer web, merchant portal, pharmacy ERP, admin dashboard and a shared serverless API as one connected system.
- **Live fulfilment:** Built real-time order acceptance and delivery for merchants, with Google Maps delivery zones and live, location-aware tracking for customers.
- **Backend:** Designed the Node.js API (Hono, NestJS) on MongoDB, Redis, AWS S3 and SQS, with Firebase push notifications and Puppeteer PDF receipts and reports.
- **Admin tooling:** Gave admins onboarding, analytics and billing tools to manage merchants.

---

## Projects

| Project             | Summary                                                                              | Tech highlights                                   | Links                                                                                                       |
| :------------------ | :----------------------------------------------------------------------------------- | :------------------------------------------------ | :---------------------------------------------------------------------------------------------------------- |
| **Mera Coach**      | Run a coaching practice from your phone: clients, leads, assessments and plans.      | Expo, React, Next.js, TypeScript                  | [Live](https://www.mera-coach.com/)                                                                         |
| **Abvela By Kiara** | A fashion label's online store, from catalog to Razorpay checkout.                   | Next.js, TypeScript, Tailwind CSS, Express        | [Live](https://www.abvelabykiara.com/)                                                                      |
| **Vyloo**           | An online pharmacy: ordering, merchant fulfilment and admin, as five connected apps. | Next.js, Hono, MongoDB, Redis                     | [Live](https://www.vyloo.in/)                                                                               |
| **BillBook**        | GST billing, batch-wise stock and ledgers for Indian businesses.                     | Next.js, TypeScript, Express, PostgreSQL          | [Live](https://billbook.khushalagarwal.dev)                                                                 |
| **Capsule Cloud**   | Pharmacy inventory ERP with batch and expiry tracking.                               | Next.js, TypeScript, Tailwind CSS, TanStack Query | [Live](https://capsule.vyloo.in/signin)                                                                     |
| **MixR**            | An AI agent that finds and buys products across stores.                              | Next.js, TypeScript, Go, PostgreSQL               | -                                                                                                           |
| **GitControl**      | Learn Git by doing: real commands and a live commit graph.                           | Next.js, React, TypeScript, Tailwind CSS          | [Live](https://git-control.khushalagarwal.dev/) · [Code](https://github.com/Khushal-ag/git-control)         |
| **Next.js Starter** | A production-minded Next.js 16 starting point with themes, SEO and security headers. | Next.js, React, TypeScript, Tailwind CSS          | [Live](https://nextjs-template.khushalagarwal.dev/) · [Code](https://github.com/Khushal-ag/nextjs-template) |

Open-source and personal project code: [github.com/Khushal-ag](https://github.com/Khushal-ag).

---

## Education

**B.Tech, Computer Science** · GLA University · **8.3 CPI** · **2020 – 2024**

---

## Achievements

- **Winner** — TON NFT Challenge; HackCBS, GLATHON, Solana Hacker House
- **600+** DSA problems (LeetCode, GeeksforGeeks)
- **Google Cloud Digital Leader** certified; completed the Google Cloud Facilitator Program

---

## Testimonials

> _"Had the chance to work closely with Khushal Agarwal while building Vyloo, and I can confidently say he’s been a key part of shaping our product experience. Khushal worked on the front end of our in-house ERP, website, and admin portal and did a solid job translating real operational chaos into clean, intuitive systems. In a startup like ours where things change fast, that kind of clarity in execution really matters. What stood out was his ownership. He didn’t just “build what was asked,” he understood the use case, questioned things when needed, and improved flows wherever possible. The end result was smoother internal operations and a much more usable system for the team. He’s reliable, detail-oriented, and works well in fast-moving environments. Happy to recommend him…"_
> — **Animesh Mani Tripathi**, Co-Founder, Vyloo

> _"Working with Khushal as our backend developer was a transformative experience. His technical expertise and meticulous approach ensured that our systems were both robust and scalable."_
> — **Justin Martinez**, MixR.gg

> _"It was really amazing working with Khushal. He is a nice guy and a good backend developer. Would highly recommend him for any backend development role."_
> — **Yash Goyal**, Integrations Engineer, ENS Labs

---

## Connect

<div align="center">

**Open to full-time roles, contracts and freelance projects.**

[Portfolio](https://www.khushalagarwal.dev) · [Resume PDF](https://drive.google.com/file/d/1KUSGfSMAV2B5dou21xg5Txh4KAU9e06D/view?usp=sharing) · [GitHub](https://github.com/Khushal-ag) · [LinkedIn](https://www.linkedin.com/in/khushal-agarwal) · [Email](mailto:starkhush5@gmail.com)

---

**[MIT License](LICENSE)** · © Khushal Agarwal

</div>
