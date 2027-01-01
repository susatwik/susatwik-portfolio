export type PortfolioProject = {
  slug: string;
  title: string;
  subtitle: string;
  category: "AI Agents" | "Full Stack" | "Platforms";
  summary: string;
  problem: string;
  contribution: string;
  architecture: string;
  stack: string[];
  github?: string;
  demo?: string;
  image?: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "imentor",
    title: "iMentor",
    subtitle: "Socratic AI Agent",
    category: "AI Agents",
    summary: "An AI-assisted learning experience that uses guided questions to support student understanding.",
    problem: "Learning assistants can provide direct answers instead of encouraging learners to reason through a problem.",
    contribution: "Lead Socratic Agent Developer at NIT Andhra Pradesh (May–August 2026), contributing to the agent experience and integration.",
    architecture: "A frontend learning experience connects to backend APIs and an agent service to support multi-turn guided interactions.",
    stack: ["React", "Node.js", "FastAPI", "Python"],
    github: "https://github.com/susatwik/iMentor-Main",
  },
  {
    slug: "recoverymate",
    title: "RecoveryMate",
    subtitle: "AI-Assisted Invoice Recovery",
    category: "AI Agents",
    summary: "An AI-assisted workflow for invoice follow-up, WhatsApp communication and dispute handling.",
    problem: "Small businesses spend time tracking overdue invoices and coordinating responses to payment disputes.",
    contribution: "Developed the application and its AI-assisted communication, invoice and dashboard workflows.",
    architecture: "A React dashboard interacts with Node.js APIs and data services; AI and messaging integrations assist follow-up workflows.",
    stack: ["React", "Node.js", "MongoDB", "Twilio", "Gemini AI"],
    github: "https://github.com/susatwik/RecoverMate",
    demo: "https://recovermate-web.onrender.com",
  },
  {
    slug: "stateful-ai-interview",
    title: "Stateful AI Interview Platform",
    subtitle: "Adaptive Interview Experience",
    category: "AI Agents",
    summary: "A stateful interview experience and recruitment-focused application.",
    problem: "Static interview question lists cannot adapt to answers or maintain meaningful session context.",
    contribution: "Built a full-stack interviewing platform with session-based interview interactions and recruitment features.",
    architecture: "A React and TypeScript frontend connects to a backend responsible for session and interview state.",
    stack: ["React", "TypeScript", "Node.js"],
    github: "https://github.com/susatwik/stateful-interview-system",
    demo: "https://stateful-interview-system.vercel.app/",
    image: "/images/hirescale-ai.png",
  },
  {
    slug: "certify",
    title: "Certify",
    subtitle: "Digital Certificate Management Platform",
    category: "Platforms",
    summary: "A platform for preparing and managing digital certificates for SASI AICTE IDEA Lab.",
    problem: "Creating and managing event certificates manually is repetitive and difficult to track.",
    contribution: "Developed certificate generation and management flows with a database-backed application.",
    architecture: "A React/TypeScript application connected to Supabase and PostgreSQL-backed services.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    slug: "aicte-idea-lab-cms",
    title: "SASI AICTE IDEA Lab CMS",
    subtitle: "Event Website & Content Management",
    category: "Full Stack",
    summary: "A dynamic website and content-management workflow for SASI AICTE IDEA Lab events.",
    problem: "Event information, registrations and administrative exports need a coordinated system rather than manual pages.",
    contribution: "Built website, event-registration and administrative export functionality.",
    architecture: "A public-facing web experience connected to administrative content and registration workflows.",
    stack: ["Web Development", "CMS", "Event Registration"],
  },
];

export const portfolioProjectCount = portfolioProjects.length;
