import type { Project } from "@/types/portfolio";

/**
 * Central project data source.
 * Add verified `image`, `githubUrl`, `liveUrl`, and technologies as they become available.
 */
export const projects: Project[] = [
  {
    id: "bcare",
    title: "BCare",
    category: "Healthcare & Wellness",
    description:
      "Healthcare and wellness platform focused on assessment management and analytics, built across both frontend and backend.",
    highlights: [
      "Assessment management workflows",
      "Analytics and structured reporting views",
      "Full-stack frontend and backend development",
    ],
    technologies: ["Next.js", "TypeScript", "Django", "PostgreSQL"],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: "qr-mystery",
    title: "QR Mystery",
    category: "Interactive Web Application",
    description:
      "Interactive QR-based treasure-hunt application supporting team registration, clue-based progression, and dynamic event management.",
    highlights: [
      "Team registration and participation flow",
      "Clue-based progression through QR checkpoints",
      "Dynamic event management controls",
    ],
    technologies: [],
    technologiesPendingNote: "Technologies to be listed after verifying the implementation.",
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: "network-investigation-system",
    title: "Network Investigation System",
    category: "Data Analysis & Reporting",
    description:
      "Automated IPDR/CDR investigation and analysis system supporting structured file processing and investigation report generation.",
    highlights: [
      "Automated IPDR/CDR data processing",
      "Structured file parsing and analysis",
      "Generation of investigation reports",
    ],
    technologies: ["Python", "Django", "React"],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
];
