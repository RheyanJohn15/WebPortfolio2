export const ownershipPipeline = [
  "Business Requirements",
  "Domain Modeling",
  "System Architecture",
  "Frontend Development",
  "Backend & API Development",
  "Database Engineering",
  "AI & Automation",
  "Third-Party Integrations",
  "Cloud Infrastructure",
  "Security & Compliance",
  "CI/CD & Deployment",
  "Monitoring & Production Operations",
  "Continuous Improvement",
];

export type TitleBodyItem = {
  title: string;
  body: string;
};

export const howIWorkPrinciples: TitleBodyItem[] = [
  {
    title: "Own the whole system",
    body: "I think past the ticket — APIs, data, deploy, failure modes, and who maintains it next.",
  },
  {
    title: "Start from the business workflow",
    body: "SaaS and ERP only work when the domain model matches how the business actually operates.",
  },
  {
    title: "Prefer practical architecture",
    body: "Choose complexity only when the requirement earns it. Ship maintainable systems that survive production.",
  },
  {
    title: "Keep learning through delivery",
    body: "New stacks, AI workflows, and cloud constraints are part of shipping — not separate from it.",
  },
];

export const engineeringStrengths: TitleBodyItem[] = [
  {
    title: "End-to-end product development",
    body: "Capable across the full lifecycle — planning, architecture, implementation, deployment, and maintenance.",
  },
  {
    title: "System architecture & problem solving",
    body: "Designs how components interact, builds for scale, and troubleshoots complex technical problems.",
  },
  {
    title: "Business-oriented engineering",
    body: "Builds software that solves real business problems rather than shipping features without purpose.",
  },
  {
    title: "Technical adaptability",
    body: "Comfortable across stacks, learning unfamiliar frameworks, and adapting approaches to the project.",
  },
  {
    title: "Technical leadership",
    body: "Owns engineering decisions, guides technical direction, and turns product requirements into implementations.",
  },
];

export const characteristics: TitleBodyItem[] = [
  {
    title: "Analytical",
    body: "Breaks complex problems into smaller, understandable components.",
  },
  {
    title: "Curious",
    body: "Interested in understanding how technologies work beneath the surface.",
  },
  {
    title: "Self-driven",
    body: "Comfortable learning independently and exploring unfamiliar technologies.",
  },
  {
    title: "Resourceful",
    body: "Finds alternative approaches when facing technical limitations.",
  },
  {
    title: "Detail-oriented",
    body: "Investigates root causes instead of applying surface-level fixes.",
  },
  {
    title: "Adaptable",
    body: "Works across different stacks, environments, and project requirements.",
  },
  {
    title: "Ownership-driven",
    body: "Takes responsibility for projects beyond simply completing assigned tasks.",
  },
  {
    title: "Innovation-oriented",
    body: "Interested in experimenting with AI, automation, and emerging technologies.",
  },
];

export const approachPrinciples = howIWorkPrinciples.map((p) => p.title);

export const approachIntro = [
  "I’m not just interested in writing code. I enjoy understanding how the entire system works and why it needs to work that way.",
  "I prefer solutions that are practical and maintainable over solutions that are unnecessarily complex — while remaining comfortable with justified complexity when business requirements demand it.",
  "Choosing a framework, database, deployment strategy, architecture, or third-party service isn’t just a coding decision — it affects cost, performance, maintainability, reliability, developer productivity, security, and ultimately the business.",
];

export const mindsetQuestions = [
  "How will this work in production?",
  "What happens when it fails?",
  "How does this affect existing modules?",
  "How does the API need to evolve?",
  "How will this scale?",
  "How will another developer maintain it?",
  "How will users actually interact with it?",
  "How will it be deployed?",
  "How will we monitor and debug it?",
  "Can part of the process be automated?",
  "Is there a better architectural approach?",
  "What will this cost as usage increases?",
  "Is this secure?",
  "Can the system recover from failure?",
];

export const mindsetIntro =
  "My strongest characteristic as an engineer is ownership. When I work on a system, I naturally think beyond the immediate task — which is why I’m comfortable operating across frontend, backend, infrastructure, DevOps, databases, integrations, security, and AI rather than specializing exclusively in one layer.";

export const businessThinkingIntro =
  "I don’t want to understand only the technical requirement — I want to understand why the business needs the feature. This mindset is especially useful on SaaS, ERP, CRM, and recruitment platforms where technical architecture is tightly connected to the underlying business process.";

export const businessThinkingQuestions = [
  "Who is using it?",
  "What business problem does it solve?",
  "What workflow does it belong to?",
  "What happens before and after it?",
  "What happens when something goes wrong?",
  "How will administrators manage it?",
  "What data needs to be stored?",
  "What should be automated?",
  "What should remain under human control?",
  "How much will it cost to operate?",
];

export const releasePractices = [
  "Feature branches",
  "Development / staging / production environments",
  "Pull requests and code review",
  "CI/CD with automated builds and deployments",
  "Production hotfix branches",
  "Selective release strategies",
  "API versioning and documentation",
  "GitHub Actions",
];

export const testingPractices = [
  "Unit testing",
  "API testing",
  "Integration testing",
  "UI testing",
  "End-to-end testing",
  "Playwright",
  "Automated CI testing",
];

export const hostingDecisionCriteria = [
  "Cost",
  "Performance",
  "Scalability",
  "Security",
  "Operational complexity",
  "Developer experience",
  "Deployment speed",
  "Maintenance requirements",
  "Team size",
  "Business requirements",
];

export const principleQuote =
  "The system isn’t finished when the code compiles — it has to survive production.";

export const identityCloser =
  "My goal is to build systems that are not only technically functional, but also reliable, secure, maintainable, scalable, cost-conscious, and genuinely useful to the business.";
