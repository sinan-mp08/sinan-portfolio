import type { SiteConfig } from "@/types/portfolio";

/**
 * Central site identity and contact configuration.
 * Update placeholder values (null fields) when your details are finalized.
 */
export const siteConfig: SiteConfig = {
  name: "Sinan",
  brandLabel: "sinan.",
  role: "Software Developer & BSc Computer Science Student",
  headline: "Building Digital Experiences That Matter.",
  tagline: "Full-stack web development · Practical software solutions",
  shortBio:
    "I'm Sinan, a BSc Computer Science student focused on building reliable, well-crafted web applications across both frontend and backend.",
  domain: "https://sinan.is-a.dev",
  githubUsername: "sinan-mp08",
  githubUrl: "https://github.com/sinan-mp08",
  // Set your LinkedIn profile URL when ready (e.g. "https://linkedin.com/in/your-handle")
  linkedinUrl: null,
  // Set your contact email when ready (e.g. "hello@sinan.is-a.dev")
  email: null,
  // Add a PDF to /public/resume.pdf and set this to "/resume.pdf" when ready
  resumeUrl: null,
  // Enable only after confirming your availability status
  availability: null,
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
};
