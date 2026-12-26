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

export interface EcosystemNode {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  /** Desktop orbital position percentage inside the showcase frame */
  leftPct: number;
  topPct: number;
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
  "AI & ML",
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

/**
 * Six verified core service areas from azentrix.app, plus
 * Privacy Technology & DPDP Compliance Support (explicitly confirmed direction).
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "ai-machine-learning",
    number: "01",
    title: "AI & Machine Learning",
    category: "Core Capability",
    summary:
      "Predictive models and intelligent systems designed to modernize workflows and support operational decisions.",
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
    imageAlt: "Ascending matte white and slate-blue architectural columns on a grid",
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
      "High-level technology direction supporting privacy-focused workflows, transparency, and DPDP readiness.",
    highlights: [
      "Privacy-focused engineering support",
      "Consent & transparency concepts",
      "No legal advice or certification claims",
    ],
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt:
      "Overlapping translucent frosted glass sheets with deep navy accent bar",
    isExpandedDirection: true,
  },
];

/**
 * All portfolio items are explicitly labeled as Conceptual Demonstrations.
 * No invented clients, testimonials, or completed client outcomes.
 */
export const PORTFOLIO_PREVIEWS: PortfolioPreview[] = [
  {
    id: "intelligence-analytics-concept",
    category: "AI-Powered Analytics",
    label: "Conceptual Demonstration",
    title: "Intelligence Visualized Workspace",
    summary:
      "A conceptual interface pattern exploring how complex operational data can be structured into calm, readable views.",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt:
      "Minimalist stepped white and navy columns representing structured analytics",
    highlights: ["Structured visual hierarchy", "Zero clutter presentation"],
  },
  {
    id: "privacy-consent-concept",
    category: "Privacy Technology & DPDP",
    label: "Conceptual Demonstration",
    title: "Consent & Transparency Interface",
    summary:
      "An illustrative preference-management UI concept demonstrating clear user notices and optional toggles.",
    mockup: "consent",
    highlights: ["Clear user controls", "High-level DPDP alignment concept"],
  },
  {
    id: "custom-platform-concept",
    category: "Custom Software & Cloud",
    label: "Conceptual Demonstration",
    title: "Digital Ecosystem Architecture",
    summary:
      "A conceptual blueprint illustrating cohesive platform layers across custom web applications and cloud foundations.",
    image: AZENTRIX_IMAGES.cloudInfrastructure,
    imageAlt:
      "Daylight minimalist white and navy server architecture corridor",
    mockup: "ecosystem",
    highlights: ["Modular system structure", "Scalable foundation"],
  },
];

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  { id: "all", label: "All Concepts" },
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
    label: "Conceptual Demonstration",
    title: "Consent & Transparency Interface",
    summary:
      "An interactive preference-management UI concept illustrating plain-language notices and optional toggles. Not legal advice or certification.",
    highlights: ["Clear user controls", "High-level DPDP alignment concept"],
    kind: "consent",
    spanFull: true,
  },
  {
    id: "portfolio-ai-orb-pipeline",
    categoryId: "ai-analytics",
    category: "AI & Machine Learning",
    label: "Conceptual Demonstration",
    title: "Interactive AI Pipeline Workbench",
    summary:
      "A staged workflow configuration concept showing how validation, model evaluation, human review, and API output boundaries connect cleanly.",
    highlights: ["Stage-by-stage clarity", "Human-in-the-loop layer"],
    kind: "ai-orb",
    spanFull: true,
  },
  {
    id: "portfolio-analytics-hierarchy",
    categoryId: "ai-analytics",
    category: "AI-Powered Analytics",
    label: "Conceptual Demonstration",
    title: "Intelligence Visualized Workspace",
    summary:
      "Exploring disciplined visual hierarchy so teams can interpret complex operational signals without dashboard fatigue.",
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
    label: "Conceptual Demonstration",
    title: "Security Posture & Control Layers",
    summary:
      "A conceptual layout organizing identity, perimeter, application verification, and audit retention layers into one readable matrix.",
    highlights: ["Layered control overview", "Security-aware design"],
    kind: "security",
  },
  {
    id: "portfolio-ecosystem-hub",
    categoryId: "software-cloud",
    category: "Custom Software & Cloud",
    label: "Conceptual Demonstration",
    title: "Connected Digital Ecosystem Map",
    summary:
      "Interactive orbital view illustrating how software platforms, cloud foundations, automation, analytics, security, and privacy connect around core workflows.",
    highlights: ["Unified architecture", "Modular service boundaries"],
    kind: "ecosystem",
    spanFull: true,
  },
  {
    id: "portfolio-cloud-blueprint",
    categoryId: "software-cloud",
    category: "Cloud Solutions",
    label: "Conceptual Demonstration",
    title: "Infrastructure Foundation Blueprint",
    summary:
      "A visual study of structured, dependable cloud foundations designed alongside custom web applications from day one.",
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

export const ECOSYSTEM_NODES: readonly EcosystemNode[] = [
  {
    id: "ai-machine-learning",
    number: "01",
    shortLabel: "AI & ML",
    title: "AI & Machine Learning",
    category: "Core Capability",
    summary:
      "Predictive models and intelligent systems designed to modernize workflows and support operational decisions.",
    highlights: ["Predictive modelling", "Intelligent systems", "Workflow integration"],
    leftPct: 50,
    topPct: 12,
  },
  {
    id: "custom-software",
    number: "02",
    shortLabel: "Software",
    title: "Custom Software Development",
    category: "Core Capability",
    summary:
      "Scalable web and enterprise applications tailored to specific business workflows and long-term growth.",
    highlights: ["Web applications", "Enterprise platforms", "Tailored architecture"],
    leftPct: 83,
    topPct: 28,
  },
  {
    id: "ai-automation",
    number: "03",
    shortLabel: "Automation",
    title: "AI-Powered Automation",
    category: "Core Capability",
    summary:
      "Automated processes that reduce repetitive manual work and connect routine operational steps cleanly.",
    highlights: ["Workflow automation", "Process streamlining", "Connected operations"],
    leftPct: 84,
    topPct: 68,
  },
  {
    id: "ai-analytics",
    number: "04",
    shortLabel: "Analytics",
    title: "AI-Powered Analytics",
    category: "Core Capability",
    summary:
      "Transforming raw organizational data into clear, structured visibility for informed decision-making.",
    highlights: ["Structured reporting", "Actionable visibility", "Complexity distilled"],
    leftPct: 58,
    topPct: 88,
  },
  {
    id: "cloud-solutions",
    number: "05",
    shortLabel: "Cloud",
    title: "Cloud Solutions",
    category: "Core Capability",
    summary:
      "Scalable cloud foundations and infrastructure optimization built for dependable enterprise operations.",
    highlights: ["Cloud foundations", "Infrastructure scaling", "Operational stability"],
    leftPct: 24,
    topPct: 82,
  },
  {
    id: "cybersecurity",
    number: "06",
    shortLabel: "Security",
    title: "Cybersecurity Services",
    category: "Core Capability",
    summary:
      "Proactive defense and AI-driven threat detection approaches focused on safeguarding digital assets.",
    highlights: ["Threat detection", "Asset protection", "Security-aware design"],
    leftPct: 14,
    topPct: 48,
  },
  {
    id: "privacy-dpdp",
    number: "07",
    shortLabel: "DPDP & Privacy",
    title: "Privacy Technology & DPDP Support",
    category: "Expanded Direction",
    summary:
      "High-level technology direction supporting privacy-focused workflows, transparency, and DPDP readiness — not legal advice or certification.",
    highlights: ["Privacy engineering support", "Consent concepts", "Transparent scope"],
    leftPct: 22,
    topPct: 20,
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    number: "01",
    title: "AI, Automation & Analytics",
    caption: "Applied intelligence that simplifies complex workflows.",
    image: AZENTRIX_IMAGES.aiAutomation,
    imageAlt: "Minimalist precision tracks representing automated systems",
    focus: ["Machine Learning", "AI-Powered Automation", "Analytics Visualization"],
  },
  {
    number: "02",
    title: "Software & Cloud Systems",
    caption: "Dependable platforms designed as connected digital ecosystems.",
    image: AZENTRIX_IMAGES.softwareDevelopment,
    imageAlt: "Clean engineering studio workspace with laptop wireframes",
    focus: ["Web Applications", "Custom Platforms", "Cloud Infrastructure"],
  },
  {
    number: "03",
    title: "Security & Privacy Direction",
    caption: "Protection and transparency built into modern digital architecture.",
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt: "Frosted translucent glass planes symbolizing privacy and transparency",
    focus: ["Cybersecurity Services", "Threat Detection", "DPDP Readiness Direction"],
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    index: "01",
    title: "Intelligence, Engineered.",
    statement: "Practical systems shaped around real business workflows.",
  },
  {
    index: "02",
    title: "Digital Ecosystems",
    statement: "We don't just build platforms; we design digital ecosystems.",
  },
  {
    index: "03",
    title: "Clarity Over Noise",
    statement: "Complexity distilled into clarity across software and data.",
  },
  {
    index: "04",
    title: "Privacy-Aware Future",
    statement: "Expanding into DPDP-aligned technology with transparent scope.",
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    id: "digital-ecosystems",
    category: "Digital Architecture",
    title: "Why Connected Ecosystems Outlast Isolated Platforms",
    summary:
      "Approaching custom software, cloud, and automation as a unified system reduces friction as organizations scale.",
    image: AZENTRIX_IMAGES.digitalArchitecture,
    imageAlt: "Bright architectural corporate studio representing digital architecture",
    keyPoints: [
      "Design clear interfaces between core applications and automated workflows.",
      "Plan cloud foundations alongside application architecture from day one.",
    ],
  },
  {
    id: "clarity-in-analytics",
    category: "Intelligence Visualized",
    title: "Distilling Complex Data into Calm Operational Views",
    summary:
      "How disciplined visual hierarchy helps teams interpret AI-powered analytics without dashboard fatigue.",
    image: AZENTRIX_IMAGES.aiAnalytics,
    imageAlt: "Minimalist graduated blue and white columns",
    keyPoints: [
      "Surface only signals tied to real decisions.",
      "Pair visual structure with concise contextual labels.",
    ],
  },
  {
    id: "privacy-transparency-dpdp",
    category: "Privacy Technology",
    title: "Approaching DPDP Readiness Through Clear Interface Design",
    summary:
      "High-level perspectives on presenting transparent notices and preference controls in modern digital products.",
    image: AZENTRIX_IMAGES.privacyGovernance,
    imageAlt: "Translucent layered glass sheets with navy bar",
    keyPoints: [
      "Keep consent language plain, direct, and easy to revisit.",
      "Treat privacy engineering as technical support alongside legal counsel.",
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
  /** Semantic icon key mapped cleanly in MarqueeBand */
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
      { name: "DeepFace", icon: "scan-face", accent: "#111111" },
      { name: "Scikit-Learn", icon: "bar-chart", accent: "#0284C7" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    marqueeLabel: "LANGUAGES",
    items: [
      { name: "Python", icon: "code", accent: "#2563EB" },
      { name: "SQL", icon: "database", accent: "#0284C7" },
      { name: "C++", icon: "braces", accent: "#1D4ED8" },
      { name: "Java", icon: "coffee", accent: "#DC2626" },
      { name: "JavaScript", icon: "file-code", accent: "#CA8A04" },
      { name: "HTML5", icon: "globe", accent: "#EA580C" },
      { name: "CSS3", icon: "palette", accent: "#2563EB" },
    ],
  },
  {
    id: "frameworks-web",
    label: "Frameworks & Web",
    marqueeLabel: "FRAMEWORKS & WEB",
    items: [
      { name: "FastAPI", icon: "zap", accent: "#0D9488" },
      { name: "Flask", icon: "flask", accent: "#334155" },
      { name: "Streamlit", icon: "layout", accent: "#E11D48" },
      { name: "Tailwind CSS", icon: "wind", accent: "#0EA5E9" },
      { name: "REST APIs", icon: "network", accent: "#1E293B" },
    ],
  },
  {
    id: "database-infra",
    label: "Database & Infrastructure",
    marqueeLabel: "DATABASE & INFRASTRUCTURE",
    items: [
      { name: "MySQL", icon: "database", accent: "#0369A1" },
      { name: "PostgreSQL", icon: "database", accent: "#1D4ED8" },
      { name: "Docker", icon: "box", accent: "#0284C7" },
      { name: "Git", icon: "git-commit", accent: "#EA580C" },
      { name: "GitHub", icon: "github", accent: "#111111" },
      { name: "Linux", icon: "terminal", accent: "#CA8A04" },
      { name: "Ubuntu Server", icon: "server", accent: "#EA580C" },
      { name: "Nginx", icon: "shield", accent: "#16A34A" },
      { name: "Proxmox", icon: "hard-drive", accent: "#C2410C" },
      { name: "Self Hosting", icon: "cloud", accent: "#0F766E" },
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
