import type { TechKey } from "@/lib/tech";

const TWITTER_HANDLE = "starkhush5";

export const site = {
  name: "Khushal Agarwal | Full-Stack Software Engineer",
  url: "https://www.khushalagarwal.dev",
  /** Bump when page content changes; feeds sitemap lastmod and JSON-LD dateModified. */
  lastUpdated: "2026-12-19",

  author: {
    name: "Khushal Agarwal",
    title: "Full-Stack Software Engineer",
    subtitle: "TypeScript · Go · Search · AI",
    location: "Pune, Maharashtra",
    phone: "+91 9557429766",
    avatar: "/images/profile/github-profile.png",
    mail: "starkhush5@gmail.com",
  },

  links: {
    github: "https://github.com/Khushal-ag",
    linkedin: "https://www.linkedin.com/in/khushal-agarwal",
    twitter: `https://x.com/${TWITTER_HANDLE}`,
    instagram: "https://www.instagram.com/starkhush/",
  },

  resumeUrl:
    "https://drive.google.com/file/d/1oA05wRHMAqRq7_mKYfmGIOVEdFBzbJgY/view?usp=drive_link",

  twitterHandle: TWITTER_HANDLE,

  keywords: [
    "Khushal Agarwal",
    "Kushal Agarwal",
    "Khushal Agrawal",
    "Full-Stack Software Engineer",
    "Full-Stack Developer",
    "full-stack developer Pune",
    "developer portfolio",
    "TypeScript",
    "Golang",
    "React",
    "Next.js",
    "AI",
    "Web3",
    "Node.js",
    "React Native",
    ".NET",
  ],
} as const;

export const seo = {
  metaDescription:
    "Portfolio of Khushal Agarwal, a full-stack software engineer in Pune, India working on search, real-time systems and AI. Open to full-time, contract and freelance work.",

  homeMetaDescription:
    "Full-stack software engineer in Pune, India building enterprise, SaaS and AI products with React, Node.js and Go. Open to full-time, contract and freelance work.",

  profileMetaDescription:
    "Khushal Agarwal, full-stack software engineer and developer in Pune, India. Work at Kreeda Labs, MixR, Hench Solutions and Vyloo, plus tech stack and education.",
} as const;

export const personAlternateNames = [
  "Kushal Agarwal",
  "Khusal Agarwal",
  "Khushal Agrawal",
  "Khushaal Agarwal",
] as const;

export const hero = {
  status: "Open to full-time, contract and freelance work",
  blurb:
    "I build enterprise, SaaS and AI products, focused on search and real-time systems, with React, Node.js and Go.",
};

export const summary = {
  paragraphs: [
    "I'm a full-stack software engineer with 3+ years of experience shipping enterprise platforms, SaaS and AI products, with a focus on search and real-time systems. I work end to end: React, Next.js and React Native on the front, Node.js, Go and .NET on the back, and smart contracts and LLM integrations wherever a product needs them.",
    "I'm open to full-time roles, contracts and freelance projects, onsite in India or remote worldwide. If you have something interesting to build, I'd like to hear about it.",
  ],
  facts: [
    { label: "Based in", value: "Pune, India" },
    { label: "Right now", value: "Software Engineer III at Kreeda Labs" },
    { label: "Focus", value: "Search, real-time systems and AI products" },
    {
      label: "Open to",
      value: "Full-time roles, contracts and freelance projects",
    },
  ],
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "C#", "Golang", "Rust", "Dart", "C++"],
  },
  {
    label: "Backend & Cloud",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Hono",
      "ASP.NET Core",
      "Bun",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Microservices",
      "Serverless",
      "Docker",
      "AWS (EC2, ECS, S3, SQS, Lambda, CloudFront, Cognito)",
      "CI/CD (GitHub Actions)",
      "Firebase",
    ],
  },
  {
    label: "Frontend & Mobile",
    items: [
      "Next.js",
      "React.js",
      "React Native",
      "Expo",
      "Redux Toolkit",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "ShadCN UI",
      "Vite",
      "PWA",
    ],
  },
  {
    label: "Databases & DevOps",
    items: [
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "Redis",
      "MySQL",
      "SQL Server",
      "Prisma",
      "Drizzle ORM",
      "Git",
      "Linux",
    ],
  },
  {
    label: "AI, Web3 & Payments",
    items: [
      "LangGraph",
      "Vercel AI SDK",
      "OpenAI API",
      "HuggingFace",
      "Multimodal AI search",
      "Yjs",
      "Hocuspocus",
      "TipTap",
      "Solidity",
      "EVM",
      "Solana (Anchor)",
      "Privy",
      "Ethers.js",
      "IPFS",
      "Stripe",
      "Razorpay",
      "PDF generation (Playwright, pdf-lib)",
    ],
  },
] as const;

/** Flat list of every skill, in group order. */
export const allSkills = skillGroups.flatMap((group) => group.items);

export const education = {
  degree: "B.Tech, Computer Science",
  school: "GLA University",
  cpi: "8.3 CPI",
  years: "2020 - 2024",
};

type WorkBullet = { lead: string; text: string };

export type WorkExperience = {
  id: number;
  company: string;
  role: string;
  type: "Full-time" | "Freelance";
  location: string;
  /** Omitted for freelance work, which has no fixed tenure. */
  period?: string;
  summary: string;
  bullets: readonly WorkBullet[];
  stack: readonly TechKey[];
};

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    company: "Kreeda Labs",
    role: "Software Engineer III",
    type: "Full-time",
    location: "Pune",
    period: "Aug 2024 - Present",
    summary:
      "Owning features end to end on AI, Web3 and mobile products, from API and data design to production releases.",
    bullets: [
      {
        lead: "AI material search",
        text: "Delivered a digital material library for a global luxury fashion enterprise, combining PostgreSQL full-text search, pgvector and AI query-intent parsing for text and image search, with configurable relevance ranking and faceted filters.",
      },
      {
        lead: "Search quality",
        text: "Built a regression evaluation workflow covering about 500 trial queries, with automated retrieval, grading and reporting to check ranking changes against real design-team searches.",
      },
      {
        lead: "Generative design",
        text: "Owned a multi-stage collection builder from moodboards to design sheets: React UI, session APIs, credit-gated AI generation, per-build cost tracking and async SVG vectorization.",
      },
      {
        lead: "Collaboration",
        text: "Built collaborative editing and document versioning with Yjs, Hocuspocus and TipTap, using Redis Streams to buffer updates and S3 for snapshots and version history.",
      },
      {
        lead: "AI marketplace",
        text: "Delivered core parts of an AI data marketplace: real-time job updates over WebSockets, dataset quality scoring, Stripe subscriptions with automated credit recharge and HuggingFace fine-tuning workflows.",
      },
      {
        lead: "Infrastructure",
        text: "Set up separate production and development environments with Docker, AWS EC2, Amplify and GitHub Actions, added health checks and hardened Redis failure handling.",
      },
      {
        lead: "Ownership",
        text: "Contribute to architecture decisions, estimates, client discussions, code reviews, mentoring and production releases.",
      },
      {
        lead: "On-chain",
        text: "Designed and shipped smart contracts (upgradeable Solidity on Base and a Solana Anchor program) for contribution records and token rewards, plus a Rust service that streams chain events without overloading RPC nodes.",
      },
      {
        lead: "Mobile",
        text: "Built React Native wallet features, including transactions and refunds, for a social creator app.",
      },
    ],
    stack: [
      "react",
      "nextjs",
      "typescript",
      "nodejs",
      "postgresql",
      "redis",
      "aws",
      "docker",
      "reactquery",
      "mongodb",
      "openai",
      "huggingface",
      "solidity",
      "solana",
      "rust",
      "stripe",
    ],
  },
  {
    id: 2,
    company: "MixR",
    role: "Full Stack Developer",
    type: "Full-time",
    location: "Remote",
    period: "Mar 2024 - Aug 2024",
    summary:
      "Backend and AI engineer on a community-first shopping marketplace, shipping the Go services and an agent that finds and buys products for users.",
    bullets: [
      {
        lead: "Go backend",
        text: "Built the Go services on PostgreSQL, Redis and GraphQL behind search, catalog sync and order flows.",
      },
      {
        lead: "AI shopping agent",
        text: "Built an agent on the Vercel AI SDK and OpenAI that finds products across stores and completes the purchase, and reshaped the APIs so the agent can read and act on them reliably.",
      },
      {
        lead: "Payments",
        text: "Shipped checkout with Stripe and Privy authentication, plus MixR Pay, a crypto checkout on embedded wallets that lets the agent pay on-chain.",
      },
      {
        lead: "Fast search",
        text: "Kept browsing quick with Redis caching and PostgreSQL trigram search over a Shopify catalog synced through the Rye API.",
      },
      {
        lead: "Delivery",
        text: "Owned deployment: Docker Compose on a VPS with CI/CD, plus webhook and cron-driven order and notification flows.",
      },
    ],
    stack: [
      "go",
      "postgresql",
      "redis",
      "graphql",
      "nextjs",
      "openai",
      "stripe",
      "docker",
    ],
  },
  {
    id: 3,
    company: "Humanyse AI",
    role: "Backend Engineer",
    type: "Freelance",
    location: "Remote",
    summary:
      "Built the PDF rendering service behind an AI interviewing platform, turning structured assessment data into polished, downloadable reports.",
    bullets: [
      {
        lead: "Report rendering API",
        text: "Designed a REST service that turns a validated JSON render package into a paginated PDF, with fillable interview-notes fields on every competency page. It supports an immediate sync response or a fast async accept with the result delivered by callback.",
      },
      {
        lead: "Reliable delivery",
        text: "Added idempotency keys, HMAC-signed callbacks with automatic retries, and a render queue that returns a retryable 503 at capacity, so the platform can integrate and retry safely.",
      },
      {
        lead: "Security",
        text: "Protected the API with key auth and enforced HTTPS callbacks that block private-network targets. Candidate PII never appears in storage paths.",
      },
      {
        lead: "Production on AWS",
        text: "Runs as a Docker container on ECS Fargate behind a load balancer with health checks, private S3 storage served through CloudFront links, secrets in AWS Secrets Manager, CloudWatch logs and least-privilege IAM roles.",
      },
      {
        lead: "CI/CD",
        text: "Automated releases with GitHub Actions that build, push to ECR and roll out to ECS using short-lived OIDC credentials instead of stored AWS keys.",
      },
    ],
    stack: ["nestjs", "typescript", "nodejs", "aws", "docker"],
  },
  {
    id: 4,
    company: "Hench Solutions",
    role: "Full Stack Developer",
    type: "Freelance",
    location: "Remote",
    summary:
      "Freelance engineer taking client products from idea to production across billing, insurance, coaching and retail: API design, web, mobile and deployment.",
    bullets: [
      {
        lead: "BillBook",
        text: "Built a multi-tenant billing and invoicing SaaS for Indian businesses, with GST reports, inventory tracking and PDF exports on Next.js, Express and PostgreSQL, then extended it into white-label commerce with Razorpay. Fixed concurrent invoice numbering with database locks and tested tenant isolation and payment replay protection.",
      },
      {
        lead: "IAM and IAMS",
        text: "Created shared authentication, roles and policies used across service modules, and an ASP.NET Core broker and insurer app with KYC uploads, OTP and premium-reminder emails, deployed through CI/CD to AWS ECR and EC2.",
      },
      {
        lead: "Mera Coach",
        text: "Shipped an Expo mobile app (EAS builds) and a Next.js website for health coaches, both on one .NET API.",
      },
      {
        lead: "Abvela",
        text: "Launched a fashion storefront with Razorpay checkout on an Express and PostgreSQL API, so the label can sell online.",
      },
      {
        lead: "Vimpact",
        text: "Migrated the API of an offline-capable gate-pass PWA from .NET to Node.js and SQL Server, keeping camera capture working and moving photos to S3.",
      },
    ],
    stack: [
      "nextjs",
      "expo",
      "express",
      "postgresql",
      "dotnet",
      "razorpay",
      "aws",
      "typescript",
    ],
  },
  {
    id: 5,
    company: "Vyloo",
    role: "Full Stack Developer",
    type: "Freelance",
    location: "Remote",
    summary:
      "Built the full stack behind an online pharmacy, from customer ordering to merchant fulfilment and admin operations.",
    bullets: [
      {
        lead: "Five apps, one platform",
        text: "Delivered customer web, merchant portal, pharmacy ERP, admin dashboard and a shared serverless API as one connected system.",
      },
      {
        lead: "Live fulfilment",
        text: "Built real-time order acceptance and delivery for merchants, with Google Maps delivery zones and live, location-aware tracking for customers.",
      },
      {
        lead: "Backend",
        text: "Designed the Node.js API (Hono, NestJS) on MongoDB, Redis, AWS S3 and SQS, with Firebase push notifications and Puppeteer PDF receipts and reports.",
      },
      {
        lead: "Admin tooling",
        text: "Gave admins onboarding, analytics and billing tools to manage merchants.",
      },
    ],
    stack: [
      "nextjs",
      "hono",
      "nestjs",
      "mongodb",
      "redis",
      "aws",
      "firebase",
      "puppeteer",
    ],
  },
];

export const achievements = [
  "Winner of the TON NFT Challenge; active in hackathons including HackCBS, GLATHON and Solana Hacker House",
  "Solved 600+ DSA problems on LeetCode and GeeksforGeeks",
  "Google Cloud Digital Leader certified; completed the Google Cloud Facilitator Program",
];

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Achievements", link: "#achievements" },
  { name: "Contact", link: "#contact" },
];

export type PortfolioProject = {
  id: number;
  /** URL segment for the project's case-study page. */
  slug: string;
  title: string;
  /** Short label such as "Online pharmacy", shown beside the title. */
  kind: string;
  /** Your part in the project, shown on its case-study page. */
  role: string;
  /** Key facts shown as a list on the case-study page. */
  highlights: readonly string[];
  /** One line for list rows. */
  summary: string;
  /** Full description for the preview and structured data. */
  des: string;
  img: string;
  tech: readonly TechKey[];
  siteLink?: string;
  githubLink?: string;
};

export const projects: PortfolioProject[] = [
  {
    id: 1,
    title: "Mera Coach",
    slug: "mera-coach",
    kind: "Coaching app and web",
    role: "Full-stack developer, freelance for Hench Solutions",
    highlights: [
      "Expo Android app with EAS builds where coaches manage clients, leads and due checkups.",
      "Assessment wizard that produces a shareable BMI report and diet plan as a PDF.",
      "Next.js website where visitors find coaches, send enquiries or message them on WhatsApp.",
      "Razorpay-powered premium plans, all on one .NET API.",
    ],
    summary:
      "Run a coaching practice from your phone: clients, leads, assessments and plans.",
    des: "Coaches get one place for clients, leads and due checkups in an Expo Android app, plus an assessment wizard that produces a shareable BMI report and diet plan as a PDF. A Next.js website helps visitors find coaches, send enquiries or message them on WhatsApp, and Razorpay powers premium plans. I built the app and the website on its .NET API.",
    img: "/images/projects/mera-coach.jpg",
    tech: ["expo", "react", "nextjs", "typescript", "dotnet", "razorpay"],
    siteLink: "https://www.mera-coach.com/",
  },
  {
    id: 2,
    title: "Abvela By Kiara",
    slug: "abvela-by-kiara",
    kind: "Fashion storefront",
    role: "Full-stack developer, freelance for Hench Solutions",
    highlights: [
      "Next.js storefront with catalog, cart and Razorpay checkout.",
      "Customer accounts with order history and saved addresses.",
      "Express and PostgreSQL API with admin tooling, invoice PDFs and S3 uploads.",
    ],
    summary:
      "A fashion label's online store, from catalog to Razorpay checkout.",
    des: "A Delhi label selling curated fabrics and ready-to-wear needed a store of its own. I built the Next.js storefront (catalog, cart, Razorpay checkout, customer accounts with orders and addresses) and the Express and PostgreSQL API behind it, including admin tooling, invoice PDFs and S3 uploads.",
    img: "/images/projects/abvela.jpg",
    tech: [
      "nextjs",
      "typescript",
      "tailwind",
      "express",
      "postgresql",
      "drizzle",
      "razorpay",
      "aws",
    ],
    siteLink: "https://www.abvelabykiara.com/",
  },
  {
    id: 3,
    title: "Vyloo",
    slug: "vyloo",
    kind: "Online pharmacy",
    role: "Full-stack developer, freelance",
    highlights: [
      "Five connected apps: customer web, merchant portal, pharmacy ERP, admin dashboard and a shared serverless API.",
      "Real-time order acceptance and delivery for merchants, with Google Maps delivery zones and live order tracking.",
      "Node.js API (Hono, NestJS) on MongoDB, Redis, AWS S3 and SQS.",
      "Firebase push notifications and Puppeteer-generated PDF receipts and reports.",
    ],
    summary:
      "An online pharmacy: ordering, merchant fulfilment and admin, as five connected apps.",
    des: "Customers order medicines and upload prescriptions, merchants accept and deliver orders live, and admins run the network. I built all five apps (customer web, merchant portal, pharmacy ERP, admin dashboard and a shared serverless API) on Node.js with Hono, MongoDB, Redis and AWS S3 and SQS, with Firebase push notifications and Puppeteer PDFs.",
    img: "/images/projects/vyloo.jpg",
    tech: [
      "nextjs",
      "hono",
      "mongodb",
      "redis",
      "aws",
      "firebase",
      "puppeteer",
      "typescript",
    ],
    siteLink: "https://www.vyloo.in/",
  },
  {
    id: 4,
    title: "BillBook",
    slug: "billbook",
    kind: "Billing SaaS",
    role: "Full-stack developer, freelance for Hench Solutions",
    highlights: [
      "CGST, SGST and IGST on every bill; finalized invoices are immutable, so the paper trail stays auditable.",
      "Batch-wise stock: purchases create batches, sales draw them down and low-stock alerts say what to reorder.",
      "Append-only ledgers for parties, payments, receipts, credit notes and stock.",
      "Invoice, credit note, receivables and payables registers, with GST reports and CSV exports.",
      "OTP sign-up, role permissions, audit logs and OpenAPI docs on an Express, PostgreSQL and Drizzle API.",
    ],
    summary: "GST billing, batch-wise stock and ledgers for Indian businesses.",
    des: "Built for businesses that need an auditable paper trail. Teams draft and finalize GST invoices (finalized ones are immutable), track parties, payments, credit notes and batch-wise stock in append-only ledgers, and export registers and GST reports as CSV. I built the Express, PostgreSQL and Drizzle API and the Next.js app, with OTP sign-up, role permissions, audit logs and OpenAPI docs.",
    img: "/images/projects/billbook.jpg",
    tech: ["nextjs", "typescript", "express", "postgresql", "drizzle", "aws"],
    siteLink: "https://billbook.khushalagarwal.dev",
  },
  {
    id: 5,
    title: "Capsule Cloud",
    slug: "capsule-cloud",
    kind: "Pharmacy ERP",
    role: "Full-stack developer, freelance for Vyloo",
    highlights: [
      "Medicines tracked by batch and expiry.",
      "Stock levels with reorder alerts and a live dashboard.",
      "Role-based access with permission gates and audit trails.",
      "Light and dark themes.",
    ],
    summary: "Pharmacy inventory ERP with batch and expiry tracking.",
    des: "Built for Vyloo's pharmacies to know what is on the shelf and when it expires. It tracks medicines by batch and expiry, raises reorder alerts, shows a live dashboard and enforces role-based access with permission gates and audit trails, in light and dark themes.",
    img: "/images/projects/capsule-cloud-dashboard.jpg",
    tech: ["nextjs", "typescript", "tailwind", "reactquery", "mongodb", "aws"],
    siteLink: "https://capsule.vyloo.in/signin",
  },
  {
    id: 6,
    title: "MixR",
    slug: "mixr",
    kind: "AI shopping marketplace",
    role: "Full-stack developer, full-time (Mar 2024 - Aug 2024)",
    highlights: [
      "Go services on PostgreSQL, Redis and GraphQL behind search, catalog sync and order flows.",
      "Agent-friendly APIs so the AI shopping agent can read and act on them reliably.",
      "MixR Pay, a crypto checkout on Privy embedded wallets that lets the agent pay on-chain.",
      "Shopify catalog sync through the Rye API, with Redis caching and PostgreSQL trigram search.",
      "Docker Compose deployments with CI/CD on a VPS.",
    ],
    summary: "An AI agent that finds and buys products across stores.",
    des: "MixR is a community-first marketplace where an AI agent finds products across stores and checks out for you. I built the Go, PostgreSQL, Redis and GraphQL backend, the agent-friendly APIs, MixR Pay on Privy wallets, Shopify sync through Rye, trigram search and Docker Compose deployments with CI/CD.",
    img: "/images/projects/mixr.jpg",
    tech: [
      "nextjs",
      "typescript",
      "go",
      "postgresql",
      "redis",
      "graphql",
      "openai",
      "privy",
      "stripe",
      "docker",
    ],
  },
  {
    id: 7,
    title: "GitControl",
    slug: "gitcontrol",
    kind: "Git simulator",
    role: "Designer and developer, personal open-source project",
    highlights: [
      "Runs real Git commands in a simulated terminal.",
      "Updates the commit graph, working directory, staging area, stash and reflog live.",
      "Six guided lessons and a side-by-side merge conflict resolver.",
      "Undo and redo, with the Git engine written as a pure, unit-tested function.",
    ],
    summary: "Learn Git by doing: real commands and a live commit graph.",
    des: "Git is easier to learn when you can see what a command does. GitControl runs real Git commands in a simulated terminal and updates the commit graph, working directory, staging area, stash and reflog live, with six guided lessons, a side-by-side merge conflict resolver and undo and redo. Built end to end with Next.js, TypeScript and Zustand, with the Git engine as a pure, unit-tested function.",
    img: "/images/projects/git-control.jpg",
    tech: ["nextjs", "react", "typescript", "tailwind", "git", "vitest"],
    siteLink: "https://git-control.khushalagarwal.dev/",
    githubLink: "https://github.com/Khushal-ag/git-control",
  },
  {
    id: 8,
    title: "Next.js Starter",
    slug: "nextjs-starter",
    kind: "Open-source template",
    role: "Author, personal open-source project",
    highlights: [
      "React 19, Tailwind v4 and TypeScript.",
      "Cache Components and the React Compiler.",
      "Light, dark and system themes.",
      "SEO metadata with JSON-LD, plus security headers.",
      "One validate script covering lint, types, Prettier and build.",
    ],
    summary:
      "A production-minded Next.js 16 starting point with themes, SEO and security headers.",
    des: "Every new Next.js app repeats the same setup, so this open-source template ships it once: React 19, Tailwind v4 and TypeScript with Cache Components, the React Compiler, light, dark and system themes, SEO metadata with JSON-LD, security headers and one validate script for lint, types, Prettier and build.",
    img: "/images/projects/nextjs-template.jpg",
    tech: ["nextjs", "react", "typescript", "tailwind", "vercel"],
    siteLink: "https://nextjs-template.khushalagarwal.dev/",
    githubLink: "https://github.com/Khushal-ag/nextjs-template",
  },
];

export const testimonials = [
  {
    quote:
      "Had the chance to work closely with Khushal Agarwal while building Vyloo, and I can confidently say he’s been a key part of shaping our product experience. Khushal worked on the front end of our in-house ERP, website, and admin portal and did a solid job translating real operational chaos into clean, intuitive systems. In a startup like ours where things change fast, that kind of clarity in execution really matters. What stood out was his ownership. He didn’t just “build what was asked,” he understood the use case, questioned things when needed, and improved flows wherever possible. The end result was smoother internal operations and a much more usable system for the team. He’s reliable, detail-oriented, and works well in fast-moving environments.",
    name: "Animesh Mani Tripathi",
    title: "Co-Founder, Vyloo",
  },
  {
    quote:
      "Working with Khushal as our backend developer was a transformative experience. His technical expertise and meticulous approach ensured that our systems were both robust and scalable.",
    name: "Justin Martinez",
    title: "MixR.gg",
  },
  {
    quote:
      "It was really amazing working with Khushal. He is a nice guy and a good backend developer. Would highly recommend him for any backend development role.",
    name: "Yash Goyal",
    title: "Integrations Engineer, ENS Labs",
  },
];

export const footer = {
  heading: "Let's build something together",
  subtext:
    "Open to full-time roles, contracts and freelance projects, onsite in India or remote worldwide. Reach out anytime.",
  ctaText: "Send an email",
  copyright: "© {year} Khushal Agarwal",
};

export const githubCta = {
  label: "View my GitHub",
  blurb: "More projects, open-source contributions, and code on GitHub.",
};
