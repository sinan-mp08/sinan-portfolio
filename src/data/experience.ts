import type { TimelineEntry } from "@/types/portfolio";

/**
 * Experience and education timeline entries.
 * Replace bracketed placeholders with exact verified details before publishing.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    id: "prodev-info-solutions",
    kind: "experience",
    title: "Software Development Intern (Role title placeholder)",
    organization: "Prodev Info Solutions",
    period: "Dates placeholder",
    summary:
      "Software development internship involving practical project responsibilities across application development and team collaboration.",
    highlights: [
      "Contributing to real-world software development tasks and features.",
      "Collaborating on project implementation, debugging, and code quality.",
      "Team coordination / leadership responsibilities (refine to match exact scope).",
    ],
    isPlaceholder: true,
  },
  {
    id: "bsc-computer-science",
    kind: "education",
    title: "BSc Computer Science",
    organization: "Institution Name Placeholder",
    period: "Start Year – Expected Graduation",
    summary:
      "Undergraduate studies in Computer Science alongside hands-on full-stack software development and continuous self-directed learning.",
    highlights: [
      "Building practical applications across frontend and backend technologies.",
      "Strengthening problem-solving, software architecture, and database fundamentals.",
    ],
    isPlaceholder: true,
  },
];
