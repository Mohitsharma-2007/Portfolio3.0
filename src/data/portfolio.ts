export type Project = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string | null;
  image: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Aegis-AI",
    subtitle: "AI-Powered Security Shield",
    description:
      "A software security layer detecting AI-based attacks, LLM scraping, Solana bots, and automation loops through behavioral fingerprinting and pattern analysis.",
    tech: ["Node.js", "Python", "FastAPI", "ML Models", "JavaScript"],
    githubUrl: "https://github.com/Mohitsharma-2007/Aegis-AI",
    liveUrl: null,
    image: "/projects/Aegis.png",
  },
  {
    id: 2,
    title: "AETHER",
    subtitle: "Local-First Agentic AI Ecosystem",
    description:
      "A fully local, offline-capable AI agent with contextual memory, Google Drive integration, and WhatsApp remote control.",
    tech: ["Python", "Node.js", "Gemini API", "LangChain", "FastAPI"],
    githubUrl: "https://github.com/Mohitsharma-2007/AETHER",
    liveUrl: null,
    image: "/projects/AETHER-m.png",
  },
  {
    id: 3,
    title: "TransBook",
    subtitle: "AI-Enhanced Invoice Management",
    description:
      "A Windows desktop app automating GST-compliant invoicing, payment distribution, TDS management, and partner settlements with AI anomaly detection.",
    tech: ["Electron.js", "Node.js", "Python", "SQLite", "React"],
    githubUrl: "https://github.com/Mohitsharma-2007/TransBook",
    liveUrl: null,
    image: "/projects/Transbook-M.png",
  },
  {
    id: 4,
    title: "Clause",
    subtitle: "AI Legal Document Intelligence",
    description:
      "A legal clause extraction, contract analysis, and compliance pipeline that turns manual review into structured AI output.",
    tech: ["Python", "LangChain", "FastAPI", "React", "PostgreSQL"],
    githubUrl: "https://github.com/Mohitsharma-2007/-Clause",
    liveUrl: "https://clause.mohitfolio.app/",
    image: "/projects/CLAUSE-M.png",
  },
  {
    id: 5,
    title: "Aarambh - GOE",
    subtitle: "Global Ontology Engine",
    description:
      "A cross-domain knowledge graph spanning geopolitics, economics, defense, technology, climate, and society - India's answer to Palantir plus Bloomberg.",
    tech: ["Python", "LangGraph", "FastAPI", "React", "Graph DBs"],
    githubUrl: "https://github.com/Mohitsharma-2007/Aarambh",
    liveUrl: "https://aarambh.mohitfolio.app/",
    image: "/projects/Aarambh-m.png",
  },
  {
    id: 6,
    title: "WAAIS",
    subtitle: "WhatsApp Agentic AI Suite",
    description:
      "A conversational agentic platform delivered through WhatsApp for task execution, document handling, scheduling, and automation.",
    tech: ["Python", "FastAPI", "LangGraph", "WhatsApp API", "Gemini API"],
    githubUrl: "https://github.com/Mohitsharma-2007/WAAIS",
    liveUrl: "https://waais.mohitfolio.app/",
    image: "/projects/WAISS.png",
  },
  {
    id: 7,
    title: "OmniIntel",
    subtitle: "Real-Time Financial Intelligence",
    description:
      "A multi-agent platform ingesting market data, company filings, regulatory updates, and macroeconomic indicators for institutional-grade decisions.",
    tech: ["Python", "FastAPI", "LangGraph", "React", "WebSockets"],
    githubUrl: "https://github.com/Mohitsharma-2007/OmniIntel",
    liveUrl: "https://omniintel.mohitfolio.app/",
    image: "/projects/Omniintel-m.png",
  },
  {
    id: 8,
    title: "Manthan",
    subtitle: "Agentic Research and Reasoning Engine",
    description:
      "A multi-agent research system that decomposes complex queries, runs parallel investigations, and synthesizes citation-backed reports.",
    tech: ["Python", "LangGraph", "FastAPI", "Next.js", "Claude API"],
    githubUrl: "https://github.com/Mohitsharma-2007/Manthan",
    liveUrl: "https://manthan.mohitfolio.app/",
    image: "/projects/MANTHAN.png",
  },
  {
    id: 9,
    title: "KickShaven",
    subtitle: "Premium Sneaker Commerce Platform",
    description:
      "A full-stack commerce experience for sneaker drops with cinematic product storytelling, real-time inventory, and integrated checkout.",
    tech: ["Next.js", "React", "Node.js", "Tailwind CSS", "Stripe"],
    githubUrl: "https://github.com/Mohitsharma-2007/KICKSHAVEN",
    liveUrl: "https://kickshaven.mohitfolio.app/",
    image: "/projects/kickshaven.png",
  },
];

export const achievements = [
  "E-Cell Campus Ambassador, IIT Bombay",
  "e-Yantra Internship, IIT Bombay",
  "Vice President, Aegis Tech Club",
  "Runner-Up, Tata AI Summit Hackathon",
  "Top 5, IILM Hack'o Clock",
  "Top 10, Google Developer Clubs GenAI Hackathon",
  "Top 10, Galgotias International Hackathon",
];

export const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/mohit-sharma92/"],
  ["GitHub", "https://github.com/mohitsharma-2007"],
  ["Instagram", "https://www.instagram.com/__.mohitsharma92.__/"],
  ["X / Twitter", "https://x.com/MohitSh77146858"],
] as const;
