export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  brandLabel: string;
  role: string;
  headline: string;
  tagline: string;
  shortBio: string;
  domain: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string | null;
  email: string | null;
  resumeUrl: string | null;
  availability: {
    label: string;
    active: boolean;
  } | null;
  navItems: NavItem[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  technologiesPendingNote?: string;
  image?: string;
  imageAlt?: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
}

export type TimelineKind = "experience" | "education";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}
