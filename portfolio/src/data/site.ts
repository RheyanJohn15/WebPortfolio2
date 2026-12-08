export const site = {
  name: "Rheyan John Blanco",
  title: "Technical Engineering Lead · VP of Global Technology",
  tagline: "Full-stack software engineer & technical owner",
  roleLine:
    "Technical Engineering Lead at Tikrr · VP of Global Technology at Click Global Talent · Full-stack engineer across SaaS, ERP, and AI workflows",
  location: "Bacolod City, Philippines",
  yearsExperience: "2+",
  heroSupport:
    "I design and ship production systems end-to-end — architecture, full-stack delivery, cloud infrastructure, and AI-powered business workflows — and keep leveling up with every engagement.",
  summary:
    "Full-stack engineer with 2+ years building and shipping multi-tenant SaaS and ERP platforms end to end, from database design and APIs to CI/CD and cloud infrastructure. Became Technical Engineering Lead at Tikrr after designing most of the platform architecture from the ground up. Delivered Unioil’s nationwide QR raffle across 250+ retail stores. Effective as a hands-on individual contributor or a technical lead across Laravel, Next.js/React, and ASP.NET Core.",
  about: [
    "I work across the entire software development lifecycle — requirements, architecture, frontend, backend APIs, databases, integrations, CI/CD, deployment, security, and production operations.",
    "My strength is ownership of complete systems: decisions across frontend, backend, infrastructure, and the business workflow the product serves.",
    "I especially enjoy problems where engineering and business process meet — turning complex workflows into practical architectures, then building and operating them in production.",
    "I keep learning in public through delivery: AI-assisted workflows, multi-tenant SaaS, cloud ops, and whatever the next product demands.",
  ],
  levelingUp:
    "Every project expands what I can own next — new domains, stacks, and operational constraints. I treat learning as part of shipping, not a side hobby.",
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
    currentFocus: true,
    bullets: [
      "Lead technology covering infrastructure, support, software development, cloud, and deployments.",
      "Designed and built Click Match — recruitment platform with AI resume scoring, interview automation, and contract drafts; live with active clients, talents, and applicants.",
      "Partner with leadership on scalable technology solutions and operational efficiency.",
    ],
  },
  {
    id: "akruals",
    role: "Software Engineer",
    company: "Akruals",
    logo: "/logos/akruals.png",
    dates: "Jun 2024 – Present",
    currentFocus: true,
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
  | "nextdotjs"
  | "react"
  | "vuedotjs"
  | "nodedotjs"
  | "postgresql"
  | "mysql"
  | "docker"
  | "googlecloud"
  | "firebase"
  | "github"
  | "linux"
  | "vercel"
  | "supabase"
  | "openai"
  | "cursor"
  | "git"
  | "tailwindcss"
  | "typescript";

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
    title: "Languages & Frameworks",
    items: [
      { name: "Laravel", icon: "laravel" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "React", icon: "react" },
      { name: "Vue.js", icon: "vuedotjs" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Google Cloud", icon: "googlecloud" },
      { name: "Docker", icon: "docker" },
      { name: "Firebase", icon: "firebase" },
      { name: "Vercel", icon: "vercel" },
      { name: "Linux", icon: "linux" },
      { name: "GitHub", icon: "github" },
      { name: "Git", icon: "git" },
    ],
  },
  {
    title: "Data & APIs",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    title: "AI-Assisted Development",
    items: [
      { name: "Cursor", icon: "cursor" },
      { name: "OpenAI", icon: "openai" },
    ],
  },
];

/** Skills framed as capabilities gained through delivery */
export const skillsFromWork: { title: string; items: string[]; from: string }[] = [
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
      "Next.js / React",
      "ASP.NET Core & MySQL",
      "REST APIs & JWT auth",
    ],
    from: "all major platforms",
  },
];

export const expertiseTeasers = [
  { id: "fullstack", title: "Full Stack Development", blurb: "Next.js, React, Laravel, APIs, multi-tenant SaaS" },
  { id: "backend", title: "Backend & Databases", blurb: "Laravel, PostgreSQL, queues, domain-driven APIs" },
  { id: "cloud", title: "Cloud & DevOps", blurb: "GCP, Docker, CI/CD, Vercel, production ops" },
  { id: "saas", title: "SaaS & ERP Architecture", blurb: "Multi-tenancy, CRM, estimating, operations" },
  { id: "ai", title: "AI & Agentic Systems", blurb: "OpenAI workflows, automation, business agents" },
  { id: "security", title: "Security & Compliance", blurb: "Auth, RBAC, tenant isolation, secure ops" },
  { id: "integrations", title: "Integrations", blurb: "Billing, OAuth, webhooks, CRM & comms APIs" },
  { id: "production", title: "Production Engineering", blurb: "CI/CD, monitoring, real incident work" },
];
