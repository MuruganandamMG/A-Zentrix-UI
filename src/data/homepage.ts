export interface NavItem {
  label: string;
  href: string;
}

export interface BrandTheme {
  number: string;
  title: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  mockup?: "ai" | "cybersecurity";
  isExpandedDirection?: boolean;
}

export interface PortfolioPreview {
  id: string;
  category: string;
  label: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  mockup?: "consent" | "ai" | "cybersecurity" | "ecosystem";
  highlights: string[];
}

export interface ExpertiseDomain {
  number: string;
  title: string;
  caption: string;
  image?: string;
  imageAlt?: string;
  focus: string[];
}

export interface WhyItem {
  index: string;
  title: string;
  statement: string;
}

export interface InsightItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keyPoints: string[];
}

export interface HeroMarqueeCard {
  id: string;
  image: string;
  alt: string;
  tag: string;
  title: string;
  heightClass: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
  linkedIn: string;
}

export interface EngagementModel {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type PortfolioCategoryId =
  | "all"
  | "ai-analytics"
  | "privacy-dpdp"
  | "software-cloud"
  | "security";

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
}

export interface PortfolioShowcaseItem {
  id: string;
  categoryId: Exclude<PortfolioCategoryId, "all">;
  category: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
  kind: "ai-orb" | "consent" | "security" | "ecosystem" | "image";
  image?: string;
  imageAlt?: string;
  spanFull?: boolean;
}

export const SITE_INFO = {
  name: "A Zentrix",
  legalEntity: "MSME Udyam Registered Enterprise",
  domain: "https://azentrix.app",
  domainLabel: "azentrix.app",
  foundedYear: 2024,
  tagline: "Engineering Tomorrow's Technology Today",
  subTagline: "Intelligence, Engineered.",
  businessEmail: "hr@azentrix.app",
  privacyEmail: "ceo@azentrix.app",
  businessHours: "Monday–Friday, 9:30 AM – 6:30 PM IST",
  responseTime: "Within 1 business day",
  linkedIn: "https://www.linkedin.com/company/a-zentrix/",
  jurisdiction: "Tamil Nadu, Republic of India",
  bio: "A Zentrix is an enterprise AI engineering firm specializing in production-grade intelligent systems, workflow automation, and privacy-by-design software. Partnering with ambitious startups, mid-market leaders, and transforming enterprises, we unite resilient software architecture with applied AI to eliminate operational bottlenecks, accelerate decision-making, and build digital infrastructure engineered to endure.",
  mission:
    "To turn complex operational challenges into enduring competitive advantage through disciplined AI engineering, intelligent automation, and modern software architecture.",
  vision:
    "To define the global standard for trustworthy, production-grade AI systems and intelligent digital infrastructure.",
  pricingNote:
    "Tailored Engagement — transparently scoped around business outcomes, technical complexity, and delivery velocity.",
} as const;

export const LEADERSHIP: readonly LeadershipMember[] = [
  {
    name: "Mohamed Arfeen A S",
    role: "Founder & CEO",
    initials: "MA",
    bio: "AI Engineer focused on enterprise AI systems, intelligent automation, and scalable software architecture.",
    linkedIn: "https://linkedin.com/in/asmohamedarfeen",
  },
];

export const COMPANY_MILESTONES: readonly string[] = [
  "MSME Udyam Registered Enterprise",
  "Startup India Recognized Startup",
  "StartupTN Registered Startup",
  "Founded in 2024",
  "Focused on Enterprise AI Engineering",
];

export const ENGAGEMENT_MODELS: readonly EngagementModel[] = [
  {
    index: "01",
    title: "Fixed-scope Project Delivery",
    description:
      "Clear milestones, architecture deliverables, and agreed timelines for well-defined builds.",
  },
  {
    index: "02",
    title: "Discovery & Architecture Sprint",
    description:
      "Focused blueprint phase mapping workflows, data boundaries, AI feasibility, and system design.",
  },
  {
    index: "03",
    title: "Dedicated Monthly Retainer",
    description:
      "Continuous engineering velocity for teams scaling AI features, automation, and product systems.",
  },
  {
    index: "04",
    title: "Technical Advisory & Consulting",
    description:
      "Senior architecture reviews, AI strategy guidance, and DPDP privacy-engineering direction.",
  },
  {
    index: "05",
    title: "Ongoing Maintenance & Support",
    description:
      "Proactive monitoring, optimization, dependency updates, and reliable post-deployment care.",
  },
];

export const TARGET_INDUSTRIES: readonly string[] = [
  "Startups",
  "Small & Medium Businesses",
  "SaaS Companies",
  "Healthcare",
  "FinTech",
  "EdTech",
  "Manufacturing",
  "Enterprise Digital Transformation",
];

export const SERVICE_FAQS: readonly FaqItem[] = [
  {
    question: "How long does a typical AI project take?",
    answer:
      "A Discovery & Architecture Sprint typically runs 1–2 weeks. Focused automation or RAG prototypes take 3–5 weeks, while production enterprise AI platforms are scoped into phased milestones—usually 6–12+ weeks depending on integrations and data readiness.",
  },
  {
    question: "Can you integrate AI into our existing software?",
    answer:
      "Yes. We design modular API boundaries and workflow connectors so LLM agents, retrieval pipelines, or predictive models integrate cleanly into your existing web platforms, databases, and operational tools without disruptive rewrites.",
  },
  {
    question: "Do you sign NDAs before discussions?",
    answer:
      "Yes. We are happy to sign a mutual Non-Disclosure Agreement before reviewing confidential workflows, proprietary datasets, or internal architecture documents.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We partner with Startups, Small & Medium Businesses, SaaS Companies, Healthcare, FinTech, EdTech, Manufacturing, and organizations leading Enterprise Digital Transformation.",
  },
  {
    question: "Do you provide ongoing support after deployment?",
    answer:
      "Yes. Beyond launch, we offer Ongoing Maintenance & Support and Dedicated Monthly Retainers covering monitoring, prompt/model evaluation, infrastructure updates, and feature iteration.",
  },
  {
    question: "Can you build custom AI solutions from scratch?",
    answer:
      "Yes. We architect end-to-end systems—from data pipelines and backend APIs to cloud deployment, security controls, and user-facing interfaces—tailored to your exact business workflow.",
  },
];

export const INSIGHT_TOPICS: readonly string[] = [
  "Enterprise AI",
  "Agentic AI",
  "Large Language Models",
  "AI Automation",
  "Retrieval-Augmented Generation",
  "Privacy Engineering",
  "DPDP Compliance",
  "AI Security",
  "Modern Software Architecture",
  "AI Product Engineering",
];

export const AZENTRIX_IMAGES = {
  logo: "/brand/azentrix-logo.png",
  digitalArchitecture: "/images/editorial/studio-office.jpg",
  aiAnalytics: "/images/services/analytics-workspace.jpg",
  aiAutomation: "/images/services/industrial-automation.jpg",
  cloudInfrastructure: "/images/services/server-datacenter.jpg",
  privacyGovernance: "/images/services/corporate-governance.jpg",
  softwareDevelopment: "/images/services/engineering-code.jpg",
} as const;

export const HERO_TAGS = [
  "Enterprise AI",
  "Digital Ecosystems",
  "Privacy Technology",
] as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technology", href: "/technology" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export const BRAND_THEMES: BrandTheme[] = [
  {
    number: "01",
    title: "Digital Architecture",
    caption:
      "We do not ship isolated applications; we architect resilient digital ecosystems designed to compound in value.",
  },
  {
    number: "02",
    title: "Purpose-Built Identity",
    caption:
      "Every interface, workflow, and system boundary is engineered around how your organization actually operates.",
  },
  {
    number: "03",
    title: "Intelligence Visualized",
    caption:
      "Dense operational signals distilled into decisive clarity — empowering leadership to act with confidence.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-machine-learning",
    number: "01",
    title: "AI & Machine Learning",
    category: "Core Capability",
    summary:
      "Production-grade predictive models, retrieval-grounded LLM workflows, and agentic systems engineered for accuracy, auditability, and measurable operational ROI.",
    highlights: [
      "Predictive & generative AI",
      "Enterprise RAG & agents",
      "Human-in-the-loop governance",
    ],
    mockup: "ai",
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software Development",
    category: "Core Capability",
    summary:
      "Mission-critical web platforms and enterprise applications built with clean service boundaries, typed API contracts, and architecture that scales effortlessly with growth.",
    highlights: [
      "Full-stack web platforms",
      "Enterprise core systems",
      "API-first architecture",
    ],
    image: AZENTRIX_IMAGES.softwareDevelopment,
    imageAlt: "Laptop displaying production source code in a dark-toned engineering studio",
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI-Powered Automation",
    category: "Core Capability",
    summary:
      "Intelligent process orchestration that eliminates repetitive manual handoffs, accelerates turnaround times, and connects disparate business tools with traceable execution.",
    highlights: [
      "End-to-end orchestration",
      "Operational cycle reduction",
      "Auditable workflow logs",
    ],
    image: AZENTRIX_IMAGES.aiAutomation,
    imageAlt: "Precision industrial robotic arm operating on a modern automated assembly line",
  },
  {
    id: "ai-analytics",
    number: "04",
    title: "AI-Powered Analytics",
    category: "Core Capability",
    summary:
      "Decision-intelligence layers that unify fragmented enterprise data into executive-ready reporting — replacing dashboard clutter with crisp, high-signal visibility.",
    highlights: [
      "Executive-grade reporting",
      "Predictive signal surfacing",
      "Unified data visibility",
    ],
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt: "Workspace displaying structured analytics charts, laptop, and strategic notes",
  },
  {
    id: "cloud-solutions",
    number: "05",
    title: "Cloud Solutions",
    category: "Core Capability",
    summary:
      "Resilient, containerized cloud foundations across AWS, Azure, and Google Cloud — engineered for predictable scaling, cost discipline, and zero-drama deployments.",
    highlights: [
      "Multi-cloud architecture",
      "Container & CI/CD rigor",
      "Observability & reliability",
    ],
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt: "Enterprise server racks with structured fiber cabling inside a production data center",
  },
  {
    id: "cybersecurity",
    number: "06",
    title: "Cybersecurity Services",
    category: "Core Capability",
    summary:
      "Defense-in-depth engineering and proactive threat detection designed to harden identities, application boundaries, and sensitive AI workloads before vulnerabilities emerge.",
    highlights: [
      "Zero-trust access design",
      "AI-assisted threat monitoring",
      "Security-hardened delivery",
    ],
    mockup: "cybersecurity",
  },
  {
    id: "privacy-dpdp",
    number: "07",
    title: "Privacy Technology & DPDP Support",
    category: "Expanded Direction",
    summary:
      "Privacy-first engineering that embeds plain-language consent flows, data minimization, and transparent governance directly into your product — supporting DPDP Act readiness.",
    highlights: [
      "Privacy-by-design systems",
      "Granular consent architecture",
      "DPDP technical readiness",
    ],
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt: "Upward view of modern corporate glass towers symbolizing institutional trust and governance",
    isExpandedDirection: true,
  },
];

export const PORTFOLIO_PREVIEWS: PortfolioPreview[] = [
  {
    id: "intelligence-analytics-concept",
    category: "AI-Powered Analytics",
    label: "Solution Blueprint",
    title: "Intelligence Visualized Workspace",
    summary:
      "An executive decision-intelligence architecture transforming dense, multi-source operational telemetry into calm, scannable views built for faster action.",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt: "Executive desk with structured analytics charts and laptop workstation",
    highlights: ["Executive signal hierarchy", "Zero dashboard fatigue"],
  },
  {
    id: "privacy-consent-concept",
    category: "Privacy Technology & DPDP",
    label: "Solution Blueprint",
    title: "Consent & Transparency Interface",
    summary:
      "A production-ready preference-management blueprint demonstrating plain-language notices, purpose limitation, and granular user controls aligned with India's DPDP Act.",
    mockup: "consent",
    highlights: ["Transparent user control", "DPDP-aligned architecture"],
  },
  {
    id: "custom-platform-concept",
    category: "Custom Software & Cloud",
    label: "Internal R&D / Prototype",
    title: "Digital Ecosystem Architecture",
    summary:
      "A modular reference topology uniting custom web platforms, typed service layers, and resilient cloud infrastructure engineered for sustained enterprise scale.",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt: "Production server racks and structured network cabling inside a data center",
    mockup: "ecosystem",
    highlights: ["Modular service boundaries", "Cloud-native resilience"],
  },
];

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  { id: "all", label: "All Blueprints" },
  { id: "ai-analytics", label: "AI & Analytics" },
  { id: "privacy-dpdp", label: "Privacy & DPDP" },
  { id: "software-cloud", label: "Software & Cloud" },
  { id: "security", label: "Security" },
];

export const PORTFOLIO_SHOWCASE_ITEMS: readonly PortfolioShowcaseItem[] = [
  {
    id: "portfolio-consent-ui",
    categoryId: "privacy-dpdp",
    category: "Privacy Technology & DPDP",
    label: "Solution Blueprint",
    title: "Consent & Transparency Interface",
    summary:
      "An interactive preference-management UI blueprint illustrating plain-language notices and optional granular consent controls aligned with DPDP engineering practices.",
    highlights: ["Clear user controls", "DPDP-aligned engineering"],
    kind: "consent",
    spanFull: true,
  },
  {
    id: "portfolio-ai-orb-pipeline",
    categoryId: "ai-analytics",
    category: "AI & Machine Learning",
    label: "Internal R&D / Prototype",
    title: "Interactive AI Pipeline Workbench",
    summary:
      "A staged workflow architecture showing how input validation, model evaluation, human-in-the-loop review, and typed API boundaries connect cleanly.",
    highlights: ["Stage-by-stage clarity", "Human-in-the-loop layer"],
    kind: "ai-orb",
    spanFull: true,
  },
  {
    id: "portfolio-analytics-hierarchy",
    categoryId: "ai-analytics",
    category: "AI-Powered Analytics",
    label: "Solution Blueprint",
    title: "Intelligence Visualized Workspace",
    summary:
      "Disciplined visual hierarchy designed so teams can interpret complex operational signals quickly without dashboard fatigue.",
    highlights: ["Structured visual hierarchy", "Zero clutter presentation"],
    kind: "image",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt:
      "Ascending matte white and slate-blue architectural columns representing analytics",
  },
  {
    id: "portfolio-security-posture",
    categoryId: "security",
    category: "Cybersecurity Services",
    label: "Solution Blueprint",
    title: "Security Posture & Control Layers",
    summary:
      "A layered security matrix organizing identity, network perimeter, application verification, and immutable audit retention into one readable view.",
    highlights: ["Layered control overview", "Security-aware design"],
    kind: "security",
  },
  {
    id: "portfolio-ecosystem-hub",
    categoryId: "software-cloud",
    category: "Custom Software & Cloud",
    label: "Internal R&D / Prototype",
    title: "Production Stack Specification",
    summary:
      "Interactive specification browser detailing the AI, language, web framework, data, and cloud infrastructure layers used across A Zentrix systems.",
    highlights: ["Unified architecture", "Modular service boundaries"],
    kind: "ecosystem",
    spanFull: true,
  },
  {
    id: "portfolio-cloud-blueprint",
    categoryId: "software-cloud",
    category: "Cloud Solutions",
    label: "Solution Blueprint",
    title: "Infrastructure Foundation Blueprint",
    summary:
      "A reference architecture for reproducible, containerized cloud foundations designed alongside custom web applications from day one.",
    highlights: ["Cloud foundations", "Operational stability"],
    kind: "image",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt: "Daylight minimalist white and navy server architecture corridor",
  },
];

export const HERO_MARQUEE_CARDS: readonly HeroMarqueeCard[] = [
  {
    id: "hero-digital-arch",
    image: AZENTRIX_IMAGES.digitalArchitecture,
    alt: "Sunlit modern architectural conference room with glass walls",
    tag: "Digital Architecture",
    title: "Connected Systems",
    heightClass: "h-[248px] sm:h-[272px]",
  },
  {
    id: "hero-ai-analytics",
    image: AZENTRIX_IMAGES.aiAnalytics,
    alt: "Strategic workspace with analytics charts and laptop",
    tag: "AI Analytics",
    title: "Intelligence Visualized",
    heightClass: "h-[282px] sm:h-[304px]",
  },
  {
    id: "hero-software-dev",
    image: AZENTRIX_IMAGES.softwareDevelopment,
    alt: "Laptop displaying production source code",
    tag: "Custom Software",
    title: "Tailored Platforms",
    heightClass: "h-[244px] sm:h-[264px]",
  },
  {
    id: "hero-ai-automation",
    image: AZENTRIX_IMAGES.aiAutomation,
    alt: "Precision industrial robotic arm in an automated facility",
    tag: "AI Automation",
    title: "Streamlined Flows",
    heightClass: "h-[256px] sm:h-[280px]",
  },
  {
    id: "hero-cloud-infra",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    alt: "Enterprise server racks with structured network cabling",
    tag: "Cloud Solutions",
    title: "Resilient Foundations",
    heightClass: "h-[276px] sm:h-[296px]",
  },
  {
    id: "hero-privacy-dpdp",
    image: AZENTRIX_IMAGES.privacyGovernance,
    alt: "Modern corporate glass towers symbolizing trust and governance",
    tag: "Privacy & DPDP",
    title: "Transparent Controls",
    heightClass: "h-[246px] sm:h-[268px]",
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    number: "01",
    title: "AI, Automation & Analytics",
    caption:
      "Applied intelligence engineered to compress cycle times and elevate decision precision.",
    image: AZENTRIX_IMAGES.aiAutomation,
    imageAlt: "Precision industrial robotic arm operating on an automated production line",
    focus: [
      "Agentic AI & RAG",
      "Workflow Automation",
      "Decision Intelligence",
    ],
  },
  {
    number: "02",
    title: "Software & Cloud Systems",
    caption:
      "Dependable platforms built as cohesive, high-throughput digital ecosystems.",
    image: AZENTRIX_IMAGES.softwareDevelopment,
    imageAlt: "Production software engineering laptop displaying clean application code",
    focus: ["Next.js & FastAPI", "Enterprise Platforms", "Cloud Infrastructure"],
  },
  {
    number: "03",
    title: "Security & Privacy Direction",
    caption:
      "Zero-trust defense and DPDP transparency architected into every layer from day one.",
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt: "Corporate glass skyscrapers reflecting governance and enterprise trust",
    focus: [
      "Cybersecurity Engineering",
      "Threat Detection",
      "DPDP Readiness",
    ],
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    index: "01",
    title: "Intelligence, Engineered.",
    statement:
      "Every AI system we ship is anchored to real business workflows, measurable outcomes, and production discipline — never fleeting hype.",
  },
  {
    index: "02",
    title: "Ecosystem Thinking",
    statement:
      "Isolated tools create hidden friction. We design unified digital architectures where software, data, automation, and cloud reinforce each other.",
  },
  {
    index: "03",
    title: "Clarity Over Noise",
    statement:
      "From executive dashboards to API contracts, we strip away accidental complexity so your teams move faster with fewer surprises.",
  },
  {
    index: "04",
    title: "Trust by Architecture",
    statement:
      "Security boundaries, auditability, and DPDP-aligned transparency are designed into the foundation — protecting your customers and reputation.",
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    id: "digital-ecosystems",
    category: "Modern Software Architecture",
    title: "Why Connected Ecosystems Outlast Isolated Platforms",
    summary:
      "Approaching custom software, cloud infrastructure, and agentic automation as one unified system eliminates integration debt as organizations scale.",
    author: "A Zentrix Engineering Team",
    date: "Dec 2026",
    readTime: "3 min brief",
    image: AZENTRIX_IMAGES.digitalArchitecture,
    imageAlt:
      "Bright architectural corporate studio representing digital architecture",
    keyPoints: [
      "Define versioned API contracts between core applications, AI agents, and automated workflows.",
      "Provision cloud foundations, observability, and deployment pipelines alongside product code from day one.",
    ],
  },
  {
    id: "enterprise-rag-agents",
    category: "Enterprise AI",
    title: "Grounding LLMs & Agentic AI for Reliable Operations",
    summary:
      "How retrieval-augmented generation, structured outputs, and human-in-the-loop checkpoints turn foundation models into dependable enterprise tools.",
    author: "A Zentrix Engineering Team",
    date: "Nov 2026",
    readTime: "4 min brief",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt: "Minimalist graduated blue and white columns",
    keyPoints: [
      "Constrain LLM responses with typed schemas and retrieval grounding before touching downstream state.",
      "Measure latency, accuracy, and operator confidence continuously with concise operational views.",
    ],
  },
  {
    id: "privacy-transparency-dpdp",
    category: "Privacy Engineering",
    title: "Approaching DPDP Compliance Through Clear Interface Design",
    summary:
      "Executive briefing on embedding transparent consent notices, data minimization, and AI security practices directly into modern software products.",
    author: "A Zentrix Engineering Team",
    date: "Oct 2026",
    readTime: "3 min brief",
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt: "Translucent layered glass sheets with navy bar",
    keyPoints: [
      "Keep consent language plain, granular, and easy for end users to review or withdraw.",
      "Pair privacy-first engineering controls with formal legal counsel for regulatory compliance.",
    ],
  },
];

export type TechStackCategoryId =
  | "ai-genai"
  | "languages"
  | "frameworks-web"
  | "database-infra";

export interface TechStackItem {
  name: string;
  icon:
    | "sparkles"
    | "brain"
    | "bot"
    | "network"
    | "book"
    | "terminal"
    | "link"
    | "git-branch"
    | "smile"
    | "flame"
    | "cpu"
    | "eye"
    | "scan-face"
    | "bar-chart"
    | "code"
    | "database"
    | "braces"
    | "coffee"
    | "file-code"
    | "palette"
    | "zap"
    | "flask"
    | "layout"
    | "wind"
    | "globe"
    | "server"
    | "box"
    | "git-commit"
    | "github"
    | "shield"
    | "hard-drive"
    | "cloud";
  accent: string;
}

export interface TechStackCategory {
  id: TechStackCategoryId;
  label: string;
  marqueeLabel: string;
  items: readonly TechStackItem[];
}

export const TECH_STACK_CATEGORIES: readonly TechStackCategory[] = [
  {
    id: "ai-genai",
    label: "AI & GenAI",
    marqueeLabel: "AI & GENAI",
    items: [
      { name: "Generative AI", icon: "sparkles", accent: "#7C3AED" },
      { name: "LLMs", icon: "brain", accent: "#334155" },
      { name: "AI Agents", icon: "bot", accent: "#0EA5E9" },
      { name: "Multi-Agent Systems", icon: "network", accent: "#16A34A" },
      { name: "RAG", icon: "book", accent: "#78350F" },
      { name: "Prompt Engineering", icon: "terminal", accent: "#1E293B" },
      { name: "LangChain", icon: "link", accent: "#0F172A" },
      { name: "LangGraph", icon: "git-branch", accent: "#EA580C" },
      { name: "Hugging Face", icon: "smile", accent: "#CA8A04" },
      { name: "TensorFlow", icon: "cpu", accent: "#EA580C" },
      { name: "PyTorch", icon: "flame", accent: "#DC2626" },
      { name: "OpenCV", icon: "eye", accent: "#2563EB" },
      { name: "Scikit-Learn", icon: "bar-chart", accent: "#0284C7" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    marqueeLabel: "LANGUAGES",
    items: [
      { name: "Python", icon: "code", accent: "#2563EB" },
      { name: "TypeScript", icon: "file-code", accent: "#2563EB" },
      { name: "JavaScript", icon: "file-code", accent: "#CA8A04" },
      { name: "SQL", icon: "database", accent: "#0284C7" },
    ],
  },
  {
    id: "frameworks-web",
    label: "Frameworks & Web",
    marqueeLabel: "FRAMEWORKS & WEB",
    items: [
      { name: "React", icon: "globe", accent: "#0EA5E9" },
      { name: "Next.js", icon: "layout", accent: "#111111" },
      { name: "Node.js", icon: "server", accent: "#16A34A" },
      { name: "FastAPI", icon: "zap", accent: "#0D9488" },
      { name: "Tailwind CSS", icon: "wind", accent: "#0EA5E9" },
      { name: "Three.js", icon: "box", accent: "#111111" },
      { name: "REST APIs", icon: "network", accent: "#1E293B" },
    ],
  },
  {
    id: "database-infra",
    label: "Cloud & Infrastructure",
    marqueeLabel: "CLOUD & INFRASTRUCTURE",
    items: [
      { name: "PostgreSQL", icon: "database", accent: "#1D4ED8" },
      { name: "MySQL", icon: "database", accent: "#0369A1" },
      { name: "Redis", icon: "zap", accent: "#DC2626" },
      { name: "Docker", icon: "box", accent: "#0284C7" },
      { name: "Kubernetes", icon: "network", accent: "#2563EB" },
      { name: "AWS", icon: "cloud", accent: "#EA580C" },
      { name: "Azure", icon: "cloud", accent: "#0284C7" },
      { name: "Google Cloud", icon: "cloud", accent: "#16A34A" },
      { name: "Nginx", icon: "shield", accent: "#16A34A" },
      { name: "Linux", icon: "terminal", accent: "#CA8A04" },
      { name: "Ubuntu Server", icon: "server", accent: "#EA580C" },
      { name: "Git", icon: "git-commit", accent: "#EA580C" },
      { name: "GitHub", icon: "github", accent: "#111111" },
    ],
  },
];

export const ENQUIRY_AREAS = [
  "AI & Machine Learning",
  "Custom Software Development",
  "AI-Powered Automation",
  "AI-Powered Analytics",
  "Cloud Solutions",
  "Cybersecurity Services",
  "Privacy Technology & DPDP Support",
] as const;

export const ENGAGEMENT_TYPES = [
  "Fixed-scope Project Delivery",
  "Discovery & Architecture Sprint",
  "Dedicated Monthly Retainer",
  "Technical Advisory & Consulting",
  "Ongoing Maintenance & Support",
] as const;

export function buildEnquiryMailtoUrl(params: {
  name: string;
  organization?: string;
  email: string;
  scope: string;
  engagementType?: string;
  notes?: string;
}): string {
  const lines = [
    `Name: ${params.name.trim()}`,
    `Organization: ${params.organization?.trim() || "Not specified"}`,
    `Email: ${params.email.trim()}`,
    `Area of Interest: ${params.scope}`,
    params.engagementType ? `Engagement Type: ${params.engagementType}` : null,
    "",
    "Project Brief:",
    params.notes?.trim() || "Not provided",
  ].filter((line): line is string => line !== null);

  const subject = encodeURIComponent(`Business Enquiry - ${SITE_INFO.name}`);
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${SITE_INFO.businessEmail}?subject=${subject}&body=${body}`;
}
