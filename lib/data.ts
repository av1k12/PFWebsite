export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#interests", label: "Interests" },
  { href: "#contact", label: "Contact" },
] as const;

export const SOCIALS = {
  github: "https://github.com/av1k12",
  linkedin: "https://www.linkedin.com/in/avaneeshkonda",
  email: "avaneeshk.professional@gmail.com",
} as const;

export type ExperienceRole = {
  id: string;
  role: string;
  company: string;
  location?: string;
  dates: string;
  dateNote?: string;
  current: boolean;
  bullets: string[];
};

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: "cincinnati",
    role: "Software Engineer Intern (AI & Automation)",
    company: "Cincinnati Insurance Companies",
    location: "Cincinnati, OH",
    dates: "May 2026 – Present",
    dateNote: "(Full-Time Summer, Part-Time Fall)",
    current: true,
    bullets: [
      "Built agentic AI workflows with Model Context Protocol (MCP) contracts and agent frameworks, orchestrating LLM-driven automation across internal services and prototyping scalable integration pathways.",
      "Architected an NLP pipeline with PostgreSQL to extract risk metrics and property data from unstructured inspection reports, reducing underwriting turnaround by 70%.",
      "Engineered an asynchronous, event-driven REST architecture with custom Python clients to replace synchronous Selenium MVR ingestion, cutting server compute by 60% and eliminating polling latency.",
      "Migrated legacy win32com wrappers to the Microsoft Graph API across ETL and logging services, removing the local Outlook dependency, and integrated Delinea vault for secure key management.",
      "Built Python data-sanitization and error-handling microservices for driver license and state code ingestion, validating inputs across systems to prevent downstream processing failures.",
    ],
  },
  {
    id: "datta",
    role: "Undergraduate Research Assistant (AI & Systems)",
    company: "Prof. Supriyo Datta's Lab",
    location: "West Lafayette, IN",
    dates: "Jan 2026 – Present",
    current: true,
    bullets: [
      "Engineered a hybrid search architecture combining sparse BM25 keyword matching with dense vector embeddings via HNSW indexing, reducing retrieval latency by 45% for complex multi-hop academic queries.",
      "Built an automated LLM-as-a-judge evaluation pipeline to benchmark GraphRAG faithfulness, tuning semantic chunking parameters to improve context-grounded response accuracy by 30% over baseline semantic search.",
      "Containerized the local ingestion pipeline via Docker and optimized asynchronous batch processing, increasing PDF and LaTeX document processing throughput by 3x.",
    ],
  },
  {
    id: "datamine",
    role: "Software Engineer — Systems & Data Architecture",
    company: "The Data Mine × Feenix Group",
    dates: "Aug 2026 – Present",
    current: true,
    bullets: [
      "Architected the relational data plane in PostgreSQL for a containerized game server hosting platform, designing schemas for multi-tenant accounts, container registries, and node quotas.",
      "Implemented an asynchronous job queue and cache-aside layer using Redis to orchestrate server provisioning requests, tracking dynamic queue positions and node-health telemetry.",
      "Developed automated server provisioning workflows using Docker and Linux system daemons, enforcing kernel-level cgroups isolation for CPU, memory, and disk across distributed hosting nodes.",
      "Designed real-time event streaming interfaces over WebSockets, piping live console logs, diagnostics, and server metrics directly to client dashboards.",
    ],
  },
  {
    id: "fifth-third",
    role: "Software Engineer Intern",
    company: "Fifth Third Bank",
    location: "Cincinnati, OH",
    dates: "June 2025 – Aug 2025",
    current: false,
    bullets: [
      "Architected a semantic caching layer using Redis for the enterprise Copilot orchestration microservice, bypassing redundant LLM API calls to reduce token costs by 40% and cut story generation latency by 1.5 seconds.",
      "Developed a custom abstract syntax tree (AST) parser in Python to identify and automatically refactor inefficient legacy SQL joins, decreasing average query execution time by 25% across 50+ financial reporting pipelines.",
      "Orchestrated CI/CD deployment pipelines via GitHub Actions with automated mock data generation, elevating test coverage to 92% and preventing regression failures in the production database migration environment.",
      "Built automated validation and syntax-checking scripts to verify query execution plans across target staging databases prior to production deployment.",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  stack: string[];
  description: string;
  links?: { live?: string; github?: string };
};

export const PROJECTS: Project[] = [
  {
    id: "gnn-options",
    title: "Graph Neural Network Options Pricing Engine",
    stack: ["Python", "PyTorch Geometric", "Pandas", "CUDA"],
    description:
      "Models S&P 500 (SPX) option chains as dynamic graphs, with strikes as nodes and dependencies as edges, to capture non-linear cross-strike volatility and maturity correlations. A GPU-accelerated tensor pipeline (CUDA, PyTorch Geometric, Pandas) achieves a 20%+ reduction in pricing error versus Black-Scholes baselines on deep out-of-the-money options.",
    links: { github: "https://github.com/av1k12/gnn-options-pricing-engine" },
  },
  {
    id: "campus-delivery",
    title: "Real-Time Campus Delivery Platform",
    stack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Redis",
    ],
    description:
      "Mobile delivery application with live courier tracking, transactional dispatch state machines, and connection pooling. Enforces multi-tenant authorization through PostgreSQL Row-Level Security (RLS). Integrated Redis geospatial indexing and radius caching for real-time courier coordinates, cutting primary database read IOPS by over 50% during peak ordering windows.",
    links: { github: "https://github.com/av1k12/Hoppr" },
  },
  {
    id: "re-label",
    title: "Re-Label — Marketplace for Monogrammed Goods",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Tailwind CSS",
    ],
    description:
      "Full-stack marketplace for monogrammed goods — buyers search by the initials they want, sellers get paid through Stripe Connect. Real payments with signed webhooks and an 8% platform fee, 31-minute checkout holds so inventory can't be double-sold, AES-256-GCM encrypted buyer–seller messaging, and race-safe gift-card and referral accounting. Live at re-label.online.",
    links: {
      live: "https://re-label.online",
      github: "https://github.com/av1k12/re-label",
    },
  },
];

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
  span: "wide" | "normal";
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["Python", "C", "Java", "TypeScript", "JavaScript", "SQL", "Bash"],
    span: "wide",
  },
  {
    id: "systems",
    title: "Distributed Systems & DBs",
    items: [
      "PostgreSQL",
      "SQLite",
      "Redis",
      "ChromaDB",
      "Docker",
      "Linux (POSIX)",
      "Linux System Daemons",
      "CUDA",
      "GitHub Actions",
    ],
    span: "normal",
  },
  {
    id: "frameworks",
    title: "Frameworks & AI",
    items: [
      "PyTorch",
      "PyTorch Geometric",
      "LangChain",
      "React",
      "React Native",
      "Node.js",
      "FastAPI",
    ],
    span: "wide",
  },
  {
    id: "tools",
    title: "Tools & Cloud",
    items: [
      "Git",
      "WebSockets",
      "REST APIs",
      "CI/CD",
      "Docker Compose",
      "Supabase",
      "Vercel",
    ],
    span: "normal",
  },
  {
    id: "coursework",
    title: "Purdue Coursework",
    items: [
      "Computer Architecture",
      "Systems Programming in C",
      "Data Structures & Algorithms",
      "Linear Algebra",
      "Multivariable Calculus",
      "Discrete Mathematics",
    ],
    span: "wide",
  },
];

export type Interest = {
  id: string;
  title: string;
  details: string;
  tags: string[];
  icon: "wrench" | "trophy" | "target" | "cpu";
  span: "wide" | "normal";
};

export const INTERESTS: Interest[] = [
  {
    id: "automotive",
    title: "Automotive & Track",
    details:
      "I love going to car meets, talking to people, and looking at their cars. I also work on and drive my E90 BMW 328i whenever I can.",
    tags: ["Car meets", "E90", "Driving"],
    icon: "wrench",
    span: "wide",
  },
  {
    id: "tennis",
    title: "Tennis & Pickleball",
    details:
      "I play club tennis and club pickleball at Purdue, and I played varsity tennis in high school. I also play pickleball a lot, and I used to ball boy at the Cincinnati Open.",
    tags: ["Club tennis", "Pickleball", "Cincy Open"],
    icon: "trophy",
    span: "normal",
  },
  {
    id: "golf",
    title: "Golf",
    details:
      "I like hitting the range and getting out for weekend rounds when I have time.",
    tags: ["Range", "Weekend rounds"],
    icon: "target",
    span: "normal",
  },
  {
    id: "hardware",
    title: "Hardware & Custom Setups",
    details:
      "I like building custom PCs, messing with electronics, and tinkering with random hardware like POS terminals.",
    tags: ["PCs", "Electronics", "POS"],
    icon: "cpu",
    span: "wide",
  },
];
