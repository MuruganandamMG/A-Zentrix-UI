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
  bio: "A Zentrix is an AI engineering company focused on designing intelligent software systems, enterprise automation, and privacy-first technology solutions. We help startups, businesses, and organizations leverage Artificial Intelligence to improve operations, automate workflows, and build scalable digital products. Our engineering approach combines modern software architecture with practical AI to deliver reliable, production-ready solutions.",
  mission:
    "To engineer intelligent technology that solves real-world business problems through AI, automation, and modern software engineering.",
  vision:
    "To become a globally recognized AI engineering company building the next generation of intelligent digital infrastructure.",
  pricingNote: "Custom Quote — scoped transparently to your goals and architecture.",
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
  digitalArchitecture: "/images/editorial/digital-architecture.jpg",
  aiAnalytics: "/images/services/ai-analytics.jpg",
  aiAutomation: "/images/services/ai-automation.jpg",
  cloudInfrastructure: "/images/services/cloud-infrastructure.jpg",
  privacyGovernance: "/images/services/privacy-governance.jpg",
  softwareDevelopment: "/images/services/software-development.jpg",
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
];

export const BRAND_THEMES: BrandTheme[] = [
  {
    number: "01",
    title: "Digital Architecture",
    caption: "We don't just build platforms; we design digital ecosystems.",
  },
  {
    number: "02",
    title: "The Soul of Identity",
    caption:
      "Distinctive software experiences aligned with real organizational purpose.",
  },
  {
    number: "03",
    title: "Intelligence Visualized",
    caption: "Complexity distilled into clarity.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-machine-learning",
    number: "01",
    title: "AI & Machine Learning",
    category: "Core Capability",
    summary:
      "Predictive models, agentic workflows, and intelligent systems designed to modernize operations and support reliable decisions.",
    highlights: [
      "Predictive modelling",
      "Intelligent systems",
      "Workflow integration",
    ],
    mockup: "ai",
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software Development",
    category: "Core Capability",
    summary:
      "Scalable web and enterprise applications tailored to specific business workflows and long-term growth.",
    highlights: [
      "Web applications",
      "Enterprise platforms",
      "Tailored system architecture",
    ],
    image: AZENTRIX_IMAGES.softwareDevelopment,
    imageAlt:
      "Minimalist engineering desk showing laptop wireframe sketches and navy notebook",
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI-Powered Automation",
    category: "Core Capability",
    summary:
      "Automated processes that reduce repetitive manual work and connect routine operational steps cleanly.",
    highlights: [
      "Workflow automation",
      "Process streamlining",
      "Connected operations",
    ],
    image: AZENTRIX_IMAGES.aiAutomation,
    imageAlt:
      "Precision aluminum and navy curved tracks guiding white spheres in alignment",
  },
  {
    id: "ai-analytics",
    number: "04",
    title: "AI-Powered Analytics",
    category: "Core Capability",
    summary:
      "Transforming raw organizational data into clear, structured visibility for informed decision-making.",
    highlights: [
      "Structured reporting",
      "Actionable visibility",
      "Complexity distilled into clarity",
    ],
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt:
      "Ascending matte white and slate-blue architectural columns on a grid",
  },
  {
    id: "cloud-solutions",
    number: "05",
    title: "Cloud Solutions",
    category: "Core Capability",
    summary:
      "Scalable cloud foundations and infrastructure optimization built for dependable enterprise operations.",
    highlights: [
      "Cloud foundations",
      "Infrastructure scaling",
      "Operational stability",
    ],
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt: "Bright minimalist white and deep navy data infrastructure hall",
  },
  {
    id: "cybersecurity",
    number: "06",
    title: "Cybersecurity Services",
    category: "Core Capability",
    summary:
      "Proactive defense and AI-driven threat detection approaches focused on safeguarding digital assets.",
    highlights: [
      "Threat detection",
      "Asset protection",
      "Security-aware design",
    ],
    mockup: "cybersecurity",
  },
  {
    id: "privacy-dpdp",
    number: "07",
    title: "Privacy Technology & DPDP Support",
    category: "Expanded Direction",
    summary:
      "Engineering support for privacy-focused workflows, transparent consent interfaces, and DPDP Act readiness.",
    highlights: [
      "Privacy-focused engineering",
      "Consent & transparency interfaces",
      "Technical readiness support",
    ],
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt:
      "Overlapping translucent frosted glass sheets with deep navy accent bar",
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
      "A reference interface architecture demonstrating how complex operational data is structured into calm, readable views.",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt:
      "Minimalist stepped white and navy columns representing structured analytics",
    highlights: ["Structured visual hierarchy", "Zero clutter presentation"],
  },
  {
    id: "privacy-consent-concept",
    category: "Privacy Technology & DPDP",
    label: "Solution Blueprint",
    title: "Consent & Transparency Interface",
    summary:
      "An interactive preference-management blueprint demonstrating plain-language user notices and granular optional toggles.",
    mockup: "consent",
    highlights: ["Clear user controls", "DPDP-aligned engineering pattern"],
  },
  {
    id: "custom-platform-concept",
    category: "Custom Software & Cloud",
    label: "Internal R&D / Prototype",
    title: "Digital Ecosystem Architecture",
    summary:
      "A modular reference blueprint illustrating cohesive platform layers across custom web applications and cloud foundations.",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt:
      "Daylight minimalist white and navy server architecture corridor",
    mockup: "ecosystem",
    highlights: ["Modular system structure", "Scalable foundation"],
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
    alt: "Bright minimalist architectural studio representing digital ecosystems",
    tag: "Digital Architecture",
    title: "Connected Systems",
    heightClass: "h-[248px] sm:h-[272px]",
  },
  {
    id: "hero-ai-analytics",
    image: AZENTRIX_IMAGES.aiAnalytics,
    alt: "Ascending architectural columns symbolizing structured analytics",
    tag: "AI Analytics",
    title: "Intelligence Visualized",
    heightClass: "h-[282px] sm:h-[304px]",
  },
  {
    id: "hero-software-dev",
    image: AZENTRIX_IMAGES.softwareDevelopment,
    alt: "Engineering workspace with laptop wireframes",
    tag: "Custom Software",
    title: "Tailored Platforms",
    heightClass: "h-[244px] sm:h-[264px]",
  },
  {
    id: "hero-ai-automation",
    image: AZENTRIX_IMAGES.aiAutomation,
    alt: "Precision curved tracks guiding white spheres",
    tag: "AI Automation",
    title: "Streamlined Flows",
    heightClass: "h-[256px] sm:h-[280px]",
  },
  {
    id: "hero-cloud-infra",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    alt: "Daylight cloud infrastructure hall",
    tag: "Cloud Solutions",
    title: "Resilient Foundations",
    heightClass: "h-[276px] sm:h-[296px]",
  },
  {
    id: "hero-privacy-dpdp",
    image: AZENTRIX_IMAGES.privacyGovernance,
    alt: "Translucent frosted glass sheets representing privacy transparency",
    tag: "Privacy & DPDP",
    title: "Transparent Controls",
    heightClass: "h-[246px] sm:h-[268px]",
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    number: "01",
    title: "AI, Automation & Analytics",
    caption: "Applied intelligence that simplifies complex workflows.",
    image: AZENTRIX_IMAGES.aiAutomation,
    imageAlt: "Minimalist precision tracks representing automated systems",
    focus: [
      "Agentic AI & RAG",
      "AI-Powered Automation",
      "Analytics Visualization",
    ],
  },
  {
    number: "02",
    title: "Software & Cloud Systems",
    caption: "Dependable platforms designed as connected digital ecosystems.",
    image: AZENTRIX_IMAGES.softwareDevelopment,
    imageAlt: "Clean engineering studio workspace with laptop wireframes",
    focus: ["Next.js & FastAPI", "Custom Platforms", "Cloud Infrastructure"],
  },
  {
    number: "03",
    title: "Security & Privacy Direction",
    caption:
      "Protection and transparency built into modern digital architecture.",
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt:
      "Frosted translucent glass planes symbolizing privacy and transparency",
    focus: [
      "Cybersecurity Services",
      "Threat Detection",
      "DPDP Readiness Engineering",
    ],
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    index: "01",
    title: "Intelligence, Engineered.",
    statement:
      "Production-ready AI systems shaped around real operational workflows, not hype.",
  },
  {
    index: "02",
    title: "Digital Ecosystems",
    statement:
      "We don't just build platforms; we design connected digital ecosystems that scale cleanly.",
  },
  {
    index: "03",
    title: "Clarity Over Noise",
    statement:
      "Complexity distilled into readable interfaces, clean API contracts, and observable systems.",
  },
  {
    index: "04",
    title: "Privacy-First Engineering",
    statement:
      "Security-aware architecture and DPDP-aligned transparency built into every layer.",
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
