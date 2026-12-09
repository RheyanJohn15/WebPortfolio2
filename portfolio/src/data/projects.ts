export type WorkItem = {
  id: string;
  title: string;
  description: string;
  outcome?: string;
  skillsGained: string[];
  href?: string;
  externalUrl?: string;
  image?: string;
  logo?: string;
  tech: string[];
  featured?: boolean;
  category: "major" | "supporting";
};

export const workItems: WorkItem[] = [
  {
    id: "klockwork",
    title: "Klockwork",
    description:
      "Philippine-first time tracking and invoicing — Solo and organization workspaces that move work from timer to paid invoice.",
    outcome:
      "Actively building multi-workspace SaaS (Solo + Studio/Agency) with public API for time, placements, invoices, and payouts.",
    skillsGained: [
      "Multi-workspace SaaS",
      "Time-to-invoice flows",
      "Public API design",
      "Monorepo delivery",
    ],
    href: "/work/klockwork",
    externalUrl: "https://app.klockwork.org/",
    logo: "/logos/klockwork.png",
    tech: ["Next.js", "TypeScript", "Clerk", "Supabase", "Turborepo"],
    featured: true,
    category: "major",
  },
  {
    id: "goose-os",
    title: "Goose OS",
    description:
      "Contractor operating system (Nest) — day ops, pipeline, numbers, team, and meeting rhythm in one product.",
    outcome:
      "Actively building a multi-module contractor OS on React + tRPC with Google Cloud services.",
    skillsGained: [
      "Domain modeling",
      "Multi-module product design",
      "tRPC APIs",
      "GCP operations",
    ],
    href: "/work/goose-os",
    externalUrl: "https://app.thegooseos.com/nest",
    logo: "/logos/goose-os.png",
    tech: ["React", "tRPC", "Drizzle", "Google Cloud", "Vite"],
    featured: true,
    category: "major",
  },
  {
    id: "tikrr",
    title: "Tikrr ERP",
    description:
      "Vertical SaaS ERP and AI platform for painting businesses — CRM, estimating, quoting, and operations on a multi-tenant Laravel + Next.js stack.",
    outcome:
      "Designed most of the platform architecture from the ground up; shipped AI voice-to-quote workflows used by 5 companies in the first year.",
    skillsGained: [
      "Multi-tenant SaaS",
      "ERP domain modeling",
      "OpenAI workflows",
      "GCP / Docker CI/CD",
      "Technical leadership",
    ],
    href: "/work/tikrr",
    logo: "/logos/tikrr.png",
    tech: ["Laravel", "Next.js", "PostgreSQL", "OpenAI", "GCP"],
    featured: true,
    category: "major",
  },
  {
    id: "click",
    title: "Click Match / Click Global Talent",
    description:
      "Recruitment and talent platform with portals for job seekers, clients, recruiters, and admins — plus AI scoring of applicants against job posts.",
    outcome:
      "Live recruitment platform with AI resume scoring, automated interview invitations, and contract drafts — 13 active clients, 13 active talents, 27 registered clients, and 102 applicants.",
    skillsGained: [
      "Recruitment domain modeling",
      "AI scoring pipelines",
      "Multi-portal UX",
      "Cloud deployments",
      "Technology leadership",
    ],
    href: "/work/click",
    logo: "/logos/clickglobaltalent.png",
    tech: ["Next.js", "Laravel", "PostgreSQL", "Vercel", "GCP"],
    featured: true,
    category: "major",
  },
  {
    id: "unioil-raffle",
    title: "Unioil QR Raffle",
    description:
      "Nationwide QR raffle system for retail promotions across Unioil stations.",
    outcome:
      "Production system supporting 250+ retail stores and ~100,000 entries.",
    skillsGained: [
      "High-volume promotional systems",
      "QR entry flows",
      "Retail-scale ops",
      "Laravel delivery",
    ],
    externalUrl: "https://promo.unioil.com",
    image: "/projects/raffledraw.png",
    logo: "/logos/unioil.png",
    tech: ["Laravel", "jQuery", "MySQL", "QR"],
    featured: true,
    category: "supporting",
  },
  {
    id: "akruals",
    title: "Akruals",
    description:
      "Cloud accounting platform for small businesses — bookkeeping, invoicing, CRM, authentication, and subscription billing.",
    outcome:
      "Owned Next.js frontend and CRM; shipped auth and subscription billing on ASP.NET Core.",
    skillsGained: [
      "Accounting SaaS UX",
      "Subscription billing",
      "ASP.NET Core",
      "CRM modules",
    ],
    href: "/work/akruals",
    logo: "/logos/akruals.png",
    tech: ["Next.js", "ASP.NET Core", "MySQL", "TypeScript", "C#"],
    featured: true,
    category: "major",
  },
  {
    id: "coresupporthub",
    title: "Core Support Hub",
    description:
      "Company platform and site with admin tooling for attendance, visitor messages, and newsletter management.",
    outcome: "Primary developer and consultant across client SaaS and internal systems.",
    skillsGained: ["Consulting delivery", "Admin tooling", "Full-stack ownership"],
    externalUrl: "https://coresupporthub.com",
    image: "/projects/coresupporthub.png",
    logo: "/logos/coresupporthub.png",
    tech: ["Next.js", "React", "Django", "PostgreSQL"],
    category: "supporting",
  },
  {
    id: "orangeshire",
    title: "Orange Shire",
    description:
      "Coworking management system for check-in/out, subscriptions, time-based payments, and sales analytics.",
    outcome: "Operations platform for coworking check-in, subscriptions, and payments.",
    skillsGained: ["Operations software", "Subscriptions", "Laravel apps"],
    externalUrl: "https://orangeshire.com",
    image: "/projects/orangeshire.png",
    logo: "/logos/orangeshire.png",
    tech: ["Laravel", "jQuery", "MySQL"],
    category: "supporting",
  },
  {
    id: "sis",
    title: "Student Information Systems",
    description:
      "Education-domain systems for managing academic and administrative student workflows.",
    skillsGained: ["Education domain modeling", "Admin workflows"],
    tech: ["Web", "Databases"],
    category: "supporting",
  },
  {
    id: "waste",
    title: "Waste Management Systems",
    description:
      "Logistics and operations software for collection scheduling, routing, and municipal workflows.",
    skillsGained: ["Logistics workflows", "Scheduling systems"],
    image: "/projects/waste_management.png",
    tech: ["Laravel", "Analytics"],
    category: "supporting",
  },
  {
    id: "time-tracking",
    title: "Time-Tracking Systems",
    description:
      "Internal business applications for attendance and time tracking.",
    skillsGained: ["Internal tooling", "Attendance systems"],
    tech: ["Full stack"],
    category: "supporting",
  },
  {
    id: "admin-saas",
    title: "Administrative & Internal SaaS",
    description:
      "Internal business applications, administrative systems, and SaaS products across consulting engagements.",
    skillsGained: ["Rapid domain learning", "Client delivery"],
    tech: ["Laravel", "Next.js", "APIs"],
    category: "supporting",
  },
];

/** @deprecated Prefer workItems — kept for any legacy imports */
export const projects = workItems
  .filter((w) => w.featured || w.image)
  .map((w) => ({
    id: w.id,
    title: w.title,
    description: w.description,
    image: w.image,
    link: w.externalUrl,
    tech: w.tech,
  }));
