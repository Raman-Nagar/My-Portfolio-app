export type SectionName =
  | "Home"
  | "Work"
  | "Services"
  | "About"
  | "Experience"
  | "Contact";

export type ProjectCategory =
  | "SaaS & Web Applications"
  | "Business Websites & Digital Experiences";

export type ProjectStatus =
  | "Independent Product"
  | "Independent Application"
  | "Website Concept / Preview"
  | "E-commerce Concept / Preview"
  | "Corporate Concept / Preview"
  | "Commissioned Client Project"
  | "Experience-Based Case Study";

export interface CaseStudyArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusNote?: string;
  role: string;
  summary: string;
  tags: readonly string[];
  liveUrl?: string;
  gitUrl?: string;
  secondaryGitUrl?: string;
  secondaryGitLabel?: string;
  image?: string;
  imageAlt?: string;
  /** "contain" shows the whole screenshot; default "cover" for banner-ratio captures */
  imageFit?: "cover" | "contain";
  featured?: boolean;
  /** Visual accent motif for typographic covers when no authentic screenshot is used */
  coverLabel: string;
  coverMeta: string;
  coverStyle: "warm" | "charcoal" | "stone" | "sage" | "slate" | "sand";
  /** Full case study content */
  overview: string;
  objective: string;
  approach: string;
  contributions: readonly string[];
  implementation: string;
  features: readonly string[];
  architecture?: readonly CaseStudyArchitectureNode[];
  verificationNote?: string;
  timeline?: string;
  organization?: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  date: string;
  current?: boolean;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  caseStudySlugs?: readonly { label: string; slug: string }[];
}

export interface SkillGroup {
  label: string;
  skills: readonly string[];
}
