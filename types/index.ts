export type AccentColor = "yellow" | "red" | "blue";

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  heroHeadline: string;
  heroSubtext: string;
  iconName: string;
  accentColor: AccentColor;
  features: ServiceFeature[];
  process: ProcessStep[];
  techUsed: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
}

export interface HireRole {
  slug: string;
  title: string;
  category: string;
  heroHeadline: string;
  heroSubtext: string;
  hourlyRate: string;
  monthlyRate: string;
  skills: string[];
  deliverables: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortLabel: string;
  headline: string;
  description: string;
  bullets: string[];
  objectImage: string;
  mockupTitle: string;
  mockupMetric: string;
  mockupTag: string;
  metaTitle: string;
  metaDescription: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  client: string;
  industry: string;
  tagline: string;
  challenge: string;
  solution: string;
  tech: string[];
  results: { label: string; value: string }[];
  accentColor: AccentColor;
  badgeText: string;
  featured: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  status: string;
  featured: boolean;
  link?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  initials: string;
  color: AccentColor;
  mapCoords: { x: number; y: number };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: string;
  content: string[];
}

export interface SolutionItem {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  features: string[];
  idealFor: string;
  pricingNote: string;
}

export interface MilestoneStat {
  value: number;
  suffix: string;
  label: string;
  desc: string;
  color: AccentColor;
}
