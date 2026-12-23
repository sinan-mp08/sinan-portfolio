import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive interfaces, accessible layouts, and modern React architectures.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Structured APIs, server-side logic, and data processing workflows.",
    skills: ["Python", "Django", "Django REST Framework", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational schema modeling and persistent application storage.",
    skills: ["PostgreSQL"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, containerization, and everyday developer workflow.",
    skills: ["Git", "GitHub", "Docker", "VS Code"],
  },
];
