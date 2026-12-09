export type CaseModule = {
  name: string;
  description: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  company: string;
  logo?: string;
  outcome: string;
  summary: string[];
  architecture: string[];
  modules: CaseModule[];
  workflows?: string[];
  portals?: string[];
  tech: string[];
  ownership: string[];
  extras?: string[];
  relatedRoles: string[];
  href: string;
  externalUrl?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "klockwork",
    slug: "klockwork",
    title: "Klockwork",
    company: "Klockwork",
    logo: "/logos/klockwork.png",
    outcome:
      "In progress — Philippine-first time tracking and invoicing SaaS with Solo and organization workspaces, moving work from timer to a verified paid invoice.",
    summary: [
      "Klockwork shortens the path from finished work to payment: track hours against clients and projects, turn time into invoices with payment links, and keep outstanding / pending / paid status clear.",
      "One account covers Solo talent workflows and organization workspaces (Client → Studio / Agency), with a public API for time, placements, invoices, and payouts. This case study will deepen as the product ships.",
    ],
    architecture: [
      "Turborepo monorepo with separate Next.js apps for frontend, API backend, and marketing website",
      "Clerk authentication with Solo (no org) and organization workspace switching",
      "Supabase / Postgres for application data",
      "Public API for agency, solo, company, and partner integrations",
    ],
    modules: [
      {
        name: "Solo workspace",
        description:
          "Individual time tracking, invoicing, and payment confirmation without creating an organization.",
      },
      {
        name: "Organization (Studio / Agency)",
        description:
          "Shared talents, team invoices, and org-scoped operations with multi-org membership.",
      },
      {
        name: "Timer → invoice → paid",
        description:
          "End-to-end path from tracked hours to invoice to ledger status when payment clears.",
      },
      {
        name: "Public API",
        description:
          "Keyed API for recording time, bill rates, invoices, and payouts across account types.",
      },
    ],
    workflows: [
      "Start / stop timer against client and project",
      "Generate invoice from tracked time",
      "Confirm payment and update ledger status",
      "Switch between Solo and organization workspaces",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Clerk",
      "Supabase",
      "Turborepo",
      "PostgreSQL",
    ],
    ownership: [
      "Product design and full-stack ownership",
      "Multi-workspace SaaS architecture",
      "Public API design",
      "Monorepo app split (frontend, backend, website)",
    ],
    extras: [
      "Actively in development — live app available while modules and billing continue to evolve.",
    ],
    relatedRoles: ["Founder / Product Builder — Klockwork"],
    href: "/work/klockwork",
    externalUrl: "https://app.klockwork.org/",
  },
  {
    id: "goose-os",
    slug: "goose-os",
    title: "Goose OS",
    company: "Goose OS",
    logo: "/logos/goose-os.png",
    outcome:
      "In progress — contractor operating system (Nest) spanning day ops, pipeline, numbers, team, and meeting rhythm on React + tRPC with Google Cloud.",
    summary: [
      "Goose OS is a contractor operating system that brings day queues, revenue pipeline, financial views, team scorecards, and operating cadence into one Nest workspace.",
      "Built as a full-stack React + tRPC product with Drizzle and Google Cloud services. This case study stays thin while the product is still expanding across modules.",
    ],
    architecture: [
      "React client with Vite, Express + tRPC API layer",
      "Drizzle ORM against Cloud SQL / Postgres",
      "Google Cloud services (Cloud Run, Storage, Tasks)",
      "Multi-module domain surface under a shared Nest workspace",
    ],
    modules: [
      {
        name: "Nest / day ops",
        description:
          "Shared daily queue for tasks, priorities, and calendar handoffs that keep work moving.",
      },
      {
        name: "Pipeline & revenue",
        description:
          "Lead intelligence, deal progression, quotes, and job opportunities in one working view.",
      },
      {
        name: "Numbers & ledger",
        description:
          "Receivables, payables, and financial tracking oriented around critical operating numbers.",
      },
      {
        name: "Team & cadence",
        description:
          "Scorecards, check-ins, culture context, and meeting rhythm for running the room.",
      },
    ],
    workflows: [
      "Run the day from a shared task queue",
      "Advance deals and quotes in the pipeline",
      "Track financial and operating metrics",
      "Run team scorecards and cadence meetings",
    ],
    tech: [
      "React",
      "tRPC",
      "Drizzle",
      "Google Cloud",
      "Vite",
      "TypeScript",
    ],
    ownership: [
      "Product and domain modeling ownership",
      "Full-stack delivery across Nest modules",
      "tRPC API and data-layer design",
      "GCP deployment and operations",
    ],
    extras: [
      "Actively in development — Nest is live while module depth and polish continue.",
    ],
    relatedRoles: ["Product Builder — Goose OS"],
    href: "/work/goose-os",
    externalUrl: "https://app.thegooseos.com/nest",
  },
  {
    id: "tikrr",
    slug: "tikrr",
    title: "Tikrr ERP",
    company: "Tikrr LLC",
    logo: "/logos/tikrr.png",
    outcome:
      "Multi-tenant SaaS ERP and AI platform for painting businesses — architecture led from the ground up, including voice-to-quote workflows used by 5 companies in year one.",
    summary: [
      "Tikrr combines multiple business domains into a single platform for painting businesses, with company-based multi-tenancy so each company has its own users, data, roles, permissions, and workflows.",
      "Work spans architecture and implementation—not only features—covering system architecture, API design, deployment strategy, database infrastructure, CI/CD, production troubleshooting, cloud migration, integrations, AI architecture, and release management.",
    ],
    architecture: [
      "Multi-tenant SaaS with tenant data isolation",
      "Next.js frontend applications with Laravel APIs and PostgreSQL",
      "Google Cloud infrastructure (Compute Engine, Cloud Run), Firebase, Nginx, Supervisor",
      "WebSockets via Laravel Reverb, queues, and third-party / OAuth integrations",
      "AI capabilities including embeddings with pgvector and OpenAI-powered workflows",
    ],
    modules: [
      {
        name: "ScopeLab",
        description:
          "Estimating, quoting, scopes, presentations, production rates, and related workflows.",
      },
      {
        name: "SalesLab",
        description: "CRM and sales management.",
      },
      {
        name: "SiteLab",
        description: "Production and field operations.",
      },
      {
        name: "Media Lab",
        description: "Media and file management.",
      },
      {
        name: "Metrics Lab",
        description:
          "Analytics, metrics, trends, correlations, and dashboard functionality.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "pgvector",
      "GitHub Actions",
      "Firebase",
      "Google Cloud",
      "Cloud Run",
      "Compute Engine",
      "Nginx",
      "Supervisor",
      "WebSockets / Laravel Reverb",
      "Laravel queues",
      "Third-party APIs",
      "OAuth integrations",
      "OpenAI",
    ],
    ownership: [
      "System architecture and API design",
      "Deployment strategy and CI/CD",
      "Database infrastructure",
      "Production troubleshooting",
      "Cloud migration",
      "Integrations and AI architecture",
      "Release management",
    ],
    extras: [
      "Chrome extension for migrating PaintScout quotes and PDFs into Tikrr—requiring understanding of external application data and migration workflows.",
    ],
    relatedRoles: [
      "Technical Engineering Lead — Tikrr LLC",
      "Full Stack Web Developer — Tikrr LLC",
      "Front End Web Developer — Tikrr LLC",
    ],
    href: "/work/tikrr",
  },
  {
    id: "click",
    slug: "click",
    title: "Click Global Talent / Recruitment Platform",
    company: "Click Global Talent",
    logo: "/logos/clickglobaltalent.png",
    outcome:
      "Click Match recruitment platform with AI resume scoring, automated interview invitations, and contract drafts — live with 13 active clients, 13 active talents, 27 registered clients, and 102 applicants across multiple portals.",
    summary: [
      "The platform involves multiple applications and portals serving different users and responsibilities, designed around real recruitment workflows rather than a generic job board.",
      "An important architectural decision is separating portal experiences while maintaining a shared backend/API architecture, with separate domains for public recruitment, applicants, clients, and administrators/recruiters.",
    ],
    architecture: [
      "Separate portal experiences on shared backend/API architecture",
      "Next.js frontends with Laravel APIs and PostgreSQL",
      "Vercel for frontend delivery; Google Cloud for backend and infrastructure",
      "REST APIs, third-party services, and compliance-aware recruitment workflows",
    ],
    modules: [
      {
        name: "Talent / Job Seeker Experience",
        description: "Registration, profiles, applications, and candidate resources.",
      },
      {
        name: "Client Portal",
        description: "Client registration, job postings, and hiring workflows.",
      },
      {
        name: "Recruiter & Admin",
        description: "Administrative review, recruitment pipelines, and internal tools.",
      },
      {
        name: "Philippines Experience",
        description:
          "Dedicated Philippines-focused experience for Filipino job seekers—job board, candidate resources, profile submission, and applicant workflows.",
      },
    ],
    portals: [
      "Job seekers / talents",
      "Clients",
      "Administrators",
      "Recruiters",
    ],
    workflows: [
      "Talent registration",
      "Client registration",
      "Job postings",
      "Applications",
      "Candidate profiles",
      "Resume management",
      "Client management",
      "Administrative review",
      "Recruitment workflows",
      "Assessments",
      "Interviews",
      "Applicant management",
      "CRM-style workflows",
      "Analytics",
      "Payments",
      "Compliance",
      "Third-party integrations",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Vercel",
      "Google Cloud",
      "REST APIs",
      "GitHub",
      "Third-party APIs and services",
    ],
    ownership: [
      "Global technology operations",
      "Platform architecture across portals",
      "Cloud infrastructure and deployments",
      "Integrations and company systems",
      "Partnership with leadership on scalable technology solutions",
    ],
    relatedRoles: ["VP of Global Technology — Click Global Talent"],
    href: "/work/click",
  },
  {
    id: "akruals",
    slug: "akruals",
    title: "Akruals",
    company: "Akruals",
    logo: "/logos/akruals.png",
    outcome:
      "Cloud accounting SaaS for small businesses — owned Next.js frontend and CRM, with authentication and subscription billing on ASP.NET Core.",
    summary: [
      "Akruals is cloud-based accounting software for solopreneurs, freelancers, startups, contractors, and professional service providers across markets including the U.S. and Australia.",
      "Work centered on frontend ownership and backend contribution across the CRM module, authentication, and subscription billing—shaping how users manage customers, access the product, and stay on paid plans.",
    ],
    architecture: [
      "Next.js frontend with ASP.NET Core 10 APIs and MySQL",
      "CRM as a core domain module with customer and relationship workflows",
      "Authentication and session flows for secure multi-user access",
      "Subscription billing flows for plan management and monetization",
    ],
    modules: [
      {
        name: "CRM",
        description:
          "Customer relationships and related business workflows inside the accounting platform.",
      },
      {
        name: "Authentication",
        description:
          "Secure user access and account management flows.",
      },
      {
        name: "Subscription Billing",
        description:
          "Plan and billing flows for production SaaS monetization.",
      },
      {
        name: "Bookkeeping & Invoicing",
        description:
          "Product surface for bookkeeping, invoicing, and financial reporting workflows.",
      },
    ],
    workflows: [
      "User authentication",
      "Account management",
      "CRM / customer management",
      "Subscription signup",
      "Plan and billing management",
      "Invoicing",
      "Bookkeeping workflows",
      "Financial reporting",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "ASP.NET Core 10",
      "C#",
      "MySQL",
      "REST APIs",
    ],
    ownership: [
      "Frontend development ownership",
      "CRM module ownership",
      "Authentication flow design and implementation",
      "Subscription billing flows",
      "Backend engineering contributions",
      "Technical decision-making and application architecture",
    ],
    relatedRoles: ["Software Engineer — Akruals"],
    href: "/work/akruals",
    externalUrl: "https://akruals.com",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
