import { SITE_INFO } from "@/data/homepage";

export type JobDepartmentId = "all" | "engineering" | "sales-business";

export interface JobDepartment {
  id: JobDepartmentId;
  label: string;
}

export interface JobPosting {
  id: string;
  title: string;
  shortTitle: string;
  departmentId: Exclude<JobDepartmentId, "all">;
  department: string;
  type: string;
  duration: string;
  eligibility: string;
  status: string;
  summary: string;
  posterImage: string;
  posterAlt: string;
  linkedInUrl: string;
  tags: string[];
  responsibilities: string[];
  requirements: string[];
  whatYouGain: string[];
}

export interface CareerValue {
  index: string;
  title: string;
  caption: string;
}

export interface HiringStep {
  step: string;
  title: string;
  description: string;
}

export const JOB_DEPARTMENTS: readonly JobDepartment[] = [
  { id: "all", label: "All Open Roles" },
  { id: "engineering", label: "AI & Data Engineering" },
  { id: "sales-business", label: "Sales & Business" },
];

export const JOB_POSTINGS: readonly JobPosting[] = [
  {
    id: "ai-data-engineering-intern",
    title: "AI & Data Engineering Intern",
    shortTitle: "AI & Data Engineering",
    departmentId: "engineering",
    department: "Engineering & AI",
    type: "Internship",
    duration: "2–3 Months",
    eligibility: "Open to College Students",
    status: "We're Hiring",
    summary:
      "Work on real-world engineering challenges, building intelligent solutions using AI, data and emerging technologies.",
    posterImage: "/images/careers/ai-data-engineering-intern.jpg",
    posterAlt:
      "A Zentrix hiring poster for the AI & Data Engineering Intern role — 2 to 3 month internship open to college students",
    linkedInUrl:
      "https://www.linkedin.com/posts/ananyagupta-in_azentrix-internship-share-7541010687058411520-ZbMM/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFA5v9ABe2EAKmx2ssiWuyhipHxcbGSsoGk",
    tags: ["AI / ML", "Data Engineering", "Python", "Emerging Tech"],
    responsibilities: [
      "Collaborate with engineers to design, prototype, and test intelligent AI and data-driven solutions.",
      "Assist in preparing, cleaning, and structuring datasets for model workflows and analytics pipelines.",
      "Explore emerging AI frameworks, automation tools, and backend integrations on real project tasks.",
      "Document technical experiments, share findings with the team, and iterate on feedback.",
    ],
    requirements: [
      "Currently enrolled college student in Computer Science, Data Science, AI, IT, or a related field.",
      "Solid foundation in programming fundamentals (Python or similar) and curiosity about AI and data systems.",
      "Problem-solving mindset with the ability to learn quickly and collaborate in a fast-moving environment.",
      "Available for a 2–3 month internship commitment.",
    ],
    whatYouGain: [
      "Hands-on experience solving real-world engineering and AI challenges.",
      "Direct exposure to modern AI, data, and software architecture workflows.",
      "Mentorship from a Startup India & StartupTN recognized AI engineering company.",
      "Certificate of completion and portfolio-ready project experience.",
    ],
  },
  {
    id: "sales-business-intern",
    title: "Sales & Business Development Intern",
    shortTitle: "Sales & Business",
    departmentId: "sales-business",
    department: "Growth & Business",
    type: "Internship",
    duration: "2–3 Months",
    eligibility: "Open to College Students",
    status: "We're Hiring",
    summary:
      "Work on real-world business challenges, client engagement, growth initiatives and market development.",
    posterImage: "/images/careers/sales-business-intern.jpg",
    posterAlt:
      "A Zentrix hiring poster for the Sales & Business Intern role — 2 to 3 month internship open to college students",
    linkedInUrl:
      "https://www.linkedin.com/posts/ananyagupta-in_azentrix-hiring-salesinternship-share-7542625808612413440-I2Ga/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFA5v9ABe2EAKmx2ssiWuyhipHxcbGSsoGk",
    tags: ["Client Engagement", "Growth Initiatives", "Market Development", "Outreach"],
    responsibilities: [
      "Support client engagement, outreach campaigns, and relationship building across target industries.",
      "Research market trends, prospective accounts, and emerging opportunities for A Zentrix solutions.",
      "Assist in preparing pitch materials, follow-up communications, and growth initiative tracking.",
      "Collaborate with leadership and engineering teams to align business goals with technical capabilities.",
    ],
    requirements: [
      "Currently enrolled college student in Business, Marketing, Management, Engineering, or a related discipline.",
      "Strong written and verbal communication skills with a proactive, self-starting attitude.",
      "Interest in technology, B2B growth, client conversations, and market research.",
      "Available for a 2–3 month internship commitment.",
    ],
    whatYouGain: [
      "Practical experience in real-world business challenges, outreach, and market development.",
      "Direct insight into positioning enterprise AI, automation, and software solutions.",
      "Close collaboration with founders and cross-functional teams at A Zentrix.",
      "Certificate of completion and measurable growth experience.",
    ],
  },
];

export const CAREER_VALUES: readonly CareerValue[] = [
  {
    index: "01",
    title: "Innovate.",
    caption:
      "Work directly on emerging technologies, AI workflows, and real business problems instead of repetitive busywork.",
  },
  {
    index: "02",
    title: "Collaborate.",
    caption:
      "Build alongside engineering and business peers in an open, feedback-driven startup environment.",
  },
  {
    index: "03",
    title: "Grow.",
    caption:
      "Develop practical skills, confidence, and portfolio-worthy outcomes over focused 2–3 month cohorts.",
  },
];

export const HIRING_STEPS: readonly HiringStep[] = [
  {
    step: "01",
    title: "Explore Open Roles",
    description:
      "Browse active internships on our Jobs page and review the role summary, focus areas, and eligibility.",
  },
  {
    step: "02",
    title: "Send Your Application",
    description:
      "Apply directly by email via our application form or connect through the official LinkedIn hiring post.",
  },
  {
    step: "03",
    title: "Intro Conversation",
    description:
      "Shortlisted candidates meet our team for a focused chat about interests, fundamentals, and availability.",
  },
  {
    step: "04",
    title: "Build with A Zentrix",
    description:
      "Join your 2–3 month internship cohort and contribute to real engineering or growth initiatives.",
  },
];

export interface JobApplicationPayload {
  roleTitle: string;
  fullName: string;
  email: string;
  college: string;
  portfolioOrLinkedIn?: string;
  note?: string;
}

export function buildJobApplicationMailtoUrl(payload: JobApplicationPayload): string {
  const subject = `Application: ${payload.roleTitle} — ${payload.fullName}`;
  const lines = [
    `Hello A Zentrix Hiring Team,`,
    ``,
    `I would like to apply for the ${payload.roleTitle} position.`,
    ``,
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `College / University: ${payload.college}`,
  ];

  if (payload.portfolioOrLinkedIn?.trim()) {
    lines.push(`LinkedIn / Portfolio / GitHub: ${payload.portfolioOrLinkedIn.trim()}`);
  }

  if (payload.note?.trim()) {
    lines.push(``, `Why I'm interested:`, payload.note.trim());
  }

  lines.push(
    ``,
    `I have attached my resume to this email.`,
    ``,
    `Best regards,`,
    payload.fullName,
  );

  const params = new URLSearchParams({
    subject,
    body: lines.join("\n"),
  });

  return `mailto:${SITE_INFO.businessEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export function buildGeneralApplicationMailtoUrl(): string {
  const subject = `General Career / Internship Enquiry — ${SITE_INFO.name}`;
  const body = [
    `Hello A Zentrix Hiring Team,`,
    ``,
    `I'm interested in future internship or career opportunities at A Zentrix.`,
    ``,
    `Name:`,
    `College / Organization:`,
    `Area of Interest (Engineering / AI / Sales / Operations / Design):`,
    `LinkedIn / Portfolio / GitHub:`,
    ``,
    `I have attached my resume for your consideration.`,
  ].join("\n");

  const params = new URLSearchParams({ subject, body });
  return `mailto:${SITE_INFO.businessEmail}?${params.toString().replace(/\+/g, "%20")}`;
}
