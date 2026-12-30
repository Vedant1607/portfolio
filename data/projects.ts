export type ProjectCategory =
  | "main-quest"
  | "side-quest"
  | "experiment"
  | "archived";

export type ProjectStatus = "active" | "completed" | "archived" | "in-progress";

export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectVisual =
  | "network"
  | "interview"
  | "chat"
  | "code-review"
  | "terminal"
  | "vault";

export type Project = {
  id: string;
  title: string;
  visual: ProjectVisual;
  shortDescription: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  featured: boolean;
  githubUrl: string | null;
  liveUrl: string | null;
  image: ProjectImage | null;
  highlights: string[];
  challenges: string[];
  lessonsLearned: string[];
};

export const projects: Project[] = [
  {
    id: "solanaguard",
    title: "SolanaGuard",
    visual: "network",
    shortDescription:
      "AI-assisted DeFi risk monitoring and on-chain intelligence for Solana protocols.",
    description:
      "AI-assisted DeFi risk-monitoring platform for Solana. It combines protocol monitoring, evidence-based on-chain security assessment, historical TVL intelligence, anomaly detection, watchlists, and alerting in a web dashboard.",
    category: "main-quest",
    status: "in-progress",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Prisma",
      "Neon",
      "Clerk",
      "Razorpay",
      "Resend",
      "Telegram API",
      "Solana/Helius",
      "DefiLlama",
      "scikit-learn",
    ],
    featured: true,
    githubUrl: "https://github.com/Vedant1607/SolanaGuard",
    liveUrl: null,
    image: null,
    highlights: [
      "AI-assisted DeFi risk monitoring for Solana protocols",
      "Protocol activity and security assessment workflows",
      "Historical TVL and token intelligence",
      "ML and anomaly-detection capabilities",
      "Watchlists and alerting",
      "Full-stack architecture spanning Next.js and FastAPI",
      "Solana and external data-provider integrations",
    ],
    challenges: [
      "Coordinating blockchain, market-data, database, backend, and frontend systems",
      "Designing the architecture around asynchronous data and external providers",
      "Building anomaly-detection functionality into a real product workflow",
      "Handling the gap between a feature-complete application and production deployment",
    ],
    lessonsLearned: [
      "Complex products need explicit boundaries between product scope and infrastructure",
      "Production readiness includes deployment, data initialization, integration verification, billing, CI and release checks, validation, and QA",
      "Backend and data architecture become more important as the number of external systems grows",
    ],
  },
  {
    id: "prepmate-ai",
    title: "PrepMate-AI",
    visual: "interview",
    shortDescription:
      "An AI-powered interview preparation platform built around a candidate's resume and target role.",
    description:
      "AI-powered interview preparation platform that uses a candidate's resume, self-description, and job description to generate a structured interview preparation report.",
    category: "side-quest",
    status: "in-progress",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Puppeteer",
      "Zod",
      "Google Gemini",
    ],
    featured: false,
    githubUrl: "https://github.com/Vedant1607/PrepMate-AI",
    liveUrl: null,
    image: null,
    highlights: [
      "Resume and job-description-driven interview preparation",
      "Structured technical and behavioral questions",
      "Match score and skill-gap identification",
      "Personalized preparation plan",
      "Resume PDF generation groundwork",
      "Authentication and protected interview workflow",
      "Structured AI output validated with Zod",
    ],
    challenges: [
      "Turning unstructured resume and job information into predictable structured output",
      "Designing useful AI-generated interview data rather than generic text",
      "Connecting AI generation with authentication, persistence, and document workflows",
    ],
    lessonsLearned: [
      "AI products need strong output contracts, not just prompts",
      "Structured schemas make generated data easier to store and render safely",
      "AI features become more useful when integrated into a complete product workflow",
    ],
  },
  {
    id: "quickchat",
    title: "QuickChat",
    visual: "chat",
    shortDescription:
      "A real-time chat application exploring the systems behind messaging products.",
    description:
      "A real-time chat application built to understand how messaging systems such as WhatsApp and Telegram work behind the scenes.",
    category: "side-quest",
    status: "completed",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.io",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Zod",
    ],
    featured: false,
    githubUrl: "https://github.com/Vedant1607/QuickChat",
    liveUrl: "https://quick-chat-ecru-psi.vercel.app/",
    image: null,
    highlights: [
      "JWT authentication with bcrypt password hashing",
      "Real-time messaging with Socket.io",
      "Persistent direct messages",
      "Online and offline presence",
      "Image messaging through Cloudinary",
      "Seen and unseen message tracking",
      "Responsive mobile-oriented interface",
      "Separate frontend and backend deployment architecture",
    ],
    challenges: [
      "Coordinating real-time socket events with persisted message state",
      "Keeping online presence synchronized between clients",
      "Handling media uploads without disrupting message delivery",
    ],
    lessonsLearned: [
      "Real-time systems require careful separation between transient socket state and persistent data",
      "Backend architecture is easier to reason about when transport, persistence, authentication, and media concerns are separated",
    ],
  },
  {
    id: "ai-code-reviewer",
    title: "AI Code Reviewer",
    visual: "code-review",
    shortDescription:
      "An AI-assisted code review experiment with structured Markdown feedback.",
    description:
      "AI-assisted code review tool that analyzes submitted code for correctness, security, performance, and readability and returns a structured Markdown review.",
    category: "experiment",
    status: "completed",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "OpenRouter",
      "Claude Sonnet 4.5",
      "Axios",
      "PrismJS",
    ],
    featured: false,
    githubUrl: "https://github.com/Vedant1607/AI-Code-Reviewer",
    liveUrl: null,
    image: null,
    highlights: [
      "Interactive code editor",
      "Syntax highlighting",
      "Markdown review output",
      "Correctness, security, performance, and readability analysis",
      "Express MVC backend",
      "Rate limiting",
      "Helmet security headers",
      "CORS and request validation",
      "Request-size protection",
    ],
    challenges: [
      "Turning raw code into useful multi-dimensional review feedback",
      "Integrating an LLM into a conventional backend API",
      "Adding basic security controls around an AI-facing endpoint",
    ],
    lessonsLearned: [
      "AI functionality still benefits from conventional backend engineering",
      "Security and validation remain important even for small AI experiments",
      "An AI feature becomes more useful when the surrounding product experience is simple and focused",
    ],
  },
  {
    id: "toodles",
    title: "Toodles",
    visual: "terminal",
    shortDescription:
      "A lightweight terminal todo app built to practice Rust and terminal UI architecture.",
    description:
      "A lightweight terminal-based todo application built in Rust and Ratatui to learn Rust ownership, mutable state, event handling, and terminal UI architecture.",
    category: "experiment",
    status: "completed",
    technologies: ["Rust", "Ratatui", "Crossterm", "color-eyre"],
    featured: false,
    githubUrl: "https://github.com/Vedant1607/Toodles",
    liveUrl: null,
    image: null,
    highlights: [
      "Keyboard-driven terminal interface",
      "Add, complete, delete, and navigate todos",
      "Explicit AppState model",
      "Separate list and input rendering paths",
      "Event-driven terminal loop",
      "Rust ownership and mutable-state practice",
    ],
    challenges: [
      "Learning Rust's ownership and borrowing model",
      "Managing mutable UI state in an event-driven application",
      "Building a terminal interface from a minimal codebase",
    ],
    lessonsLearned: [
      "Small projects are useful for learning a language by focusing on one technical problem",
      "Explicit state models make interactive applications easier to reason about",
      "Rust's ownership model changes how application state is designed",
    ],
  },
  {
    id: "credvault",
    title: "CredVault",
    visual: "vault",
    shortDescription:
      "An unfinished Solana identity and KYC verification project, archived before end-to-end completion.",
    description:
      "An abandoned attempt to build a Solana-based identity and KYC verification system using wallet authentication, persistent KYC state, and blockchain attestations. The complete end-to-end product was not reached, and KYC and blockchain attestation integrations remained mocked.",
    category: "archived",
    status: "archived",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Solana",
      "JWT",
      "TweetNaCl",
      "Phantom",
      "Solflare",
    ],
    featured: false,
    githubUrl: "https://github.com/Vedant1607/CredVault",
    liveUrl: null,
    image: null,
    highlights: [
      "Solana wallet connection with Phantom and Solflare",
      "Nonce-based wallet signature authentication",
      "JWT authentication",
      "PostgreSQL persistence with Prisma",
      "KYC session and status flow",
      "Wallet verification API",
      "Mock attestation layer for future Solana integration",
    ],
    challenges: [
      "Project scope expanded across wallet authentication, identity, KYC, database persistence, and blockchain attestations",
      "The complete end-to-end product was not reached",
      "KYC and blockchain attestation integrations remained mocked",
    ],
    lessonsLearned: [
      "Technical ambition must be balanced with scope and execution",
      "Complex projects should be decomposed into smaller verifiable milestones",
      "Shipping a smaller complete system is often more valuable than building a large incomplete system",
    ],
  },
];
