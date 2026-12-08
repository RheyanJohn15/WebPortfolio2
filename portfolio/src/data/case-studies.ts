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
      "Click Match recruitment platform with AI resume scoring, automated interview invitations, and contract drafts — live with active clients, talents, and applicants across multiple portals.",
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
