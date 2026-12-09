export const site = {
  name: "Rheyan John Blanco",
  title: "Software Engineer · Product Engineer",
  tagline: "Full-stack, DevOps, and AI — building complete products",
  roleLine:
    "Software Engineer / Product Engineer — full-stack, DevOps, and AI. Building Klockwork and Goose OS while leading engineering at Tikrr and Click Global Talent.",
  location: "Bacolod City, Philippines",
  yearsExperience: "2+",
  heroSupport:
    "I take products from concept to production — architecture, full-stack delivery, cloud infrastructure, and AI-powered workflows — with ownership beyond the ticket.",
  summary:
    "I'm a Full-Stack Software Engineer focused on building practical, scalable, and business-oriented software solutions. My experience spans frontend and backend development, system architecture, API engineering, database management, cloud infrastructure, and DevOps. I enjoy working across the entire software development lifecycle — and I'm currently building Klockwork and Goose OS as product owner while leading engineering at Tikrr and Click.",
  about: [
    "Beyond writing code, I'm interested in understanding how systems work, solving complex technical challenges, and exploring emerging technologies — particularly artificial intelligence and automation.",
    "I value continuous learning, technical ownership, and building solutions that create meaningful impact — from multi-tenant SaaS and ERP platforms to recruitment tools and contractor operating systems.",
    "My experience includes taking ideas from concept to functional applications, making engineering decisions that support real business needs, and guiding technical direction across teams.",
    "I keep leveling up through delivery: new stacks, AI-assisted workflows, cloud ops, and whatever the next product demands.",
  ],
  levelingUp:
    "Beyond coding, I'm curious about AI research, computer science fundamentals, and emerging technologies. Every project expands what I can own next — I treat learning as part of shipping, not a side hobby.",
  resumePath: "/ResumeRheyanJohnBlanco.pdf",
  contact: {
    email: "rheyanjohnblancogwapo@gmail.com",
    phone: "+639917584477",
    linkedin: "https://www.linkedin.com/in/rheyan-john-blanco-256090287/",
    github: "https://github.com/RheyanJohn15",
  },
  education: {
    degree: "Bachelor of Science in Information Systems",
    school: "Carlos Hilado Memorial State University",
    minor: "Minor in Systems Management",
    dates: "Aug 2020 – Jun 2024",
  },
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  logo?: string;
  dates: string;
  bullets: string[];
  currentFocus?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    id: "klockwork",
    role: "Founder / Full-Stack Engineer",
    company: "Klockwork",
    logo: "/logos/klockwork.png",
    dates: "2025 – Present",
    currentFocus: true,
    bullets: [
      "Building multi-workspace SaaS (Solo + Studio/Agency) that moves work from timer to paid invoice, with a public API for time, placements, invoices, and payouts.",
      "Own product and engineering on a Turborepo of Next.js apps (frontend, API backend, marketing site) with Clerk auth and Supabase/Postgres.",
    ],
  },
  {
    id: "goose-os",
    role: "Product Builder / Full-Stack Engineer",
    company: "Goose OS",
    logo: "/logos/goose-os.png",
    dates: "2025 – Present",
    currentFocus: true,
    bullets: [
      "Building Nest — a multi-module contractor OS covering day ops, pipeline, numbers, team, and meeting rhythm.",
      "Full-stack delivery on React + tRPC + Drizzle with Google Cloud services (Cloud Run, Storage, Tasks).",
    ],
  },
  {
    id: "tikrr-lead",
    role: "Technical Engineering Lead",
    company: "Tikrr LLC",
    logo: "/logos/tikrr.png",
    dates: "Jun 2026 – Present",
    currentFocus: true,
    bullets: [
      "Lead architecture, engineering strategy, and delivery for a vertical SaaS ERP and AI platform for painting businesses; guide 3 developers and a UI designer.",
      "Built core ERP and AI features (CRM, estimating, quoting, operations) with Laravel, PostgreSQL, Next.js, and OpenAI — including voice-to-quote workflows used by 5 companies in year one.",
      "Own DevOps: Docker, GitHub Actions CI/CD, Google Cloud, Firebase; led migration to secure multi-tenant backend with tenant isolation, REST APIs, and JWT auth.",
    ],
  },
  {
    id: "click-vp",
    role: "VP of Global Technology",
    company: "Click Global Talent",
    logo: "/logos/clickglobaltalent.png",
    dates: "Jan 2026 – Present",
    bullets: [
      "Lead technology covering infrastructure, support, software development, cloud, and deployments.",
      "Designed and built Click Match — recruitment platform with AI resume scoring, interview automation, and contract drafts; live with 13 active clients, 13 active talents, 27 registered clients, and 102 applicants.",
      "Partner with leadership on scalable technology solutions and operational efficiency.",
    ],
  },
  {
    id: "akruals",
    role: "Software Engineer",
    company: "Akruals",
    logo: "/logos/akruals.png",
    dates: "Jun 2024 – Present",
    bullets: [
      "Own the Next.js front end and CRM module; contribute to ASP.NET Core 10 and MySQL backend engineering.",
      "Built authentication and subscription billing flows.",
      "Contribute to architecture decisions across the platform.",
    ],
  },
  {
    id: "tikrr-fullstack",
    role: "Full Stack Web Developer",
    company: "Tikrr LLC",
    logo: "/logos/tikrr.png",
    dates: "Nov 2025 – Jun 2026",
    bullets: [
      "Migrated Tikrr from a client-side app to a secure multi-tenant ERP on Laravel, PostgreSQL, and Next.js.",
      "Designed tenant isolation, REST APIs, and JWT authentication for core ERP operations.",
      "Established Docker environments and GitHub Actions CI/CD on Google Cloud VMs.",
    ],
  },
  {
    id: "csh-consultant",
    role: "Software Engineer Consultant",
    company: "Core Support Hub",
    logo: "/logos/coresupporthub.png",
    dates: "May 2025 – Present",
    bullets: [
      "Primary developer and technical lead across SaaS, ERP, and automation client projects.",
      "Advise clients on architecture and technology selection; optimize existing applications.",
    ],
  },
  {
    id: "tikrr-frontend",
    role: "Front End Web Developer",
    company: "Tikrr LLC",
    logo: "/logos/tikrr.png",
    dates: "May 2025 – Nov 2025",
    bullets: [
      "Built Estimator and Quote Management modules from scratch on Next.js and Firebase.",
      "Designed reusable UI components and contributed to frontend architecture.",
    ],
  },
  {
    id: "csh-engineer",
    role: "Software Engineer",
    company: "Core Support Hub",
    logo: "/logos/coresupporthub.png",
    dates: "Jun 2024 – May 2025",
    bullets: [
      "Led architecture and implementation across 9 SaaS, ERP, and automation projects; mentored 3 developers.",
      "Built Unioil’s nationwide QR raffle system serving 250+ retail stores and ~100,000 entries, plus multi-tenant SaaS and Orange Shire coworking management.",
    ],
  },
];

export type SkillIcon =
  | "laravel"
  | "php"
  | "nextdotjs"
  | "react"
  | "vuedotjs"
  | "nodedotjs"
  | "dotnet"
  | "trpc"
  | "postgresql"
  | "mysql"
  | "docker"
  | "googlecloud"
  | "firebase"
  | "github"
  | "githubactions"
  | "linux"
  | "vercel"
  | "supabase"
  | "openai"
  | "cursor"
  | "git"
  | "tailwindcss"
  | "typescript"
  | "clerk"
  | "turborepo"
  | "drizzle";

export type SkillItem = {
  name: string;
  icon: SkillIcon;
};

export type SkillGroup = {
  title: string;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vue.js", icon: "vuedotjs" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Laravel", icon: "laravel" },
      { name: "PHP", icon: "php" },
      { name: "ASP.NET Core", icon: "dotnet" },
      { name: "tRPC", icon: "trpc" },
      { name: "Clerk", icon: "clerk" },
    ],
  },
  {
    title: "Data & infrastructure",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
      { name: "Drizzle", icon: "drizzle" },
      { name: "Google Cloud", icon: "googlecloud" },
    ],
  },
  {
    title: "DevOps",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Turborepo", icon: "turborepo" },
      { name: "Vercel", icon: "vercel" },
      { name: "Linux", icon: "linux" },
      { name: "Git", icon: "git" },
    ],
  },
  {
    title: "AI & automation",
    items: [
      { name: "OpenAI", icon: "openai" },
      { name: "Cursor", icon: "cursor" },
    ],
  },
];

/** Skills framed as capabilities gained through delivery */
export const skillsFromWork: { title: string; items: string[]; from: string }[] = [
  {
    title: "Product ownership",
    items: [
      "Multi-workspace SaaS",
      "Contractor OS domains",
      "Public API design",
      "Monorepo delivery",
    ],
    from: "Klockwork, Goose OS",
  },
  {
    title: "SaaS & ERP architecture",
    items: [
      "Multi-tenant isolation",
      "CRM & estimating domains",
      "Role-based access",
      "Modular platform design",
    ],
    from: "Tikrr, Akruals, Core Support Hub",
  },
  {
    title: "AI-powered workflows",
    items: [
      "OpenAI API integration",
      "Voice-to-quote pipelines",
      "Resume–job scoring",
      "Business automation",
    ],
    from: "Tikrr, Click Match",
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Google Cloud & Docker",
      "GitHub Actions CI/CD",
      "Firebase & Vercel",
      "Production operations",
    ],
    from: "Tikrr, Click, consulting work",
  },
  {
    title: "Full-stack delivery",
    items: [
      "Laravel & PostgreSQL",
      "Next.js / React / tRPC",
      "ASP.NET Core & MySQL",
      "REST APIs & auth",
    ],
    from: "all major platforms",
  },
];

export const expertiseTeasers = [
  { id: "fullstack", title: "Full-stack product development", blurb: "End-to-end ownership from UX to APIs, data, and deploy" },
  { id: "backend", title: "System architecture", blurb: "Multi-tenant SaaS, domain modeling, scalable APIs" },
  { id: "cloud", title: "Cloud & DevOps", blurb: "GCP, Docker, CI/CD, production ops and troubleshooting" },
  { id: "saas", title: "Business-oriented engineering", blurb: "Software shaped around real workflows, not features for their own sake" },
  { id: "ai", title: "AI integration", blurb: "LLM APIs, automation, and AI-driven SaaS workflows" },
  { id: "security", title: "Technical leadership", blurb: "Engineering direction, mentoring, and product-to-tech translation" },
  { id: "integrations", title: "Adaptability", blurb: "Laravel, Next.js, ASP.NET, tRPC — stacks chosen for the problem" },
  { id: "production", title: "Production engineering", blurb: "CI/CD, monitoring, and owning systems after launch" },
];
