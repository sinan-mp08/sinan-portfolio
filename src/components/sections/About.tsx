import { Code2, GraduationCap, Server, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const focusAreas = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "Designing clean, responsive, and accessible user interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Building structured APIs, data processing pipelines, and reliable server logic with Python, Django, and PostgreSQL.",
  },
  {
    icon: GraduationCap,
    title: "Computer Science Foundation",
    description:
      "BSc Computer Science student strengthening core fundamentals through coursework and practical project work.",
  },
  {
    icon: Sparkles,
    title: "Continuous Learning",
    description:
      "Approaching new tools and engineering challenges methodically, focusing on maintainable and readable solutions.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="Practical software built with care and clarity."
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              <p>
                I&apos;m Sinan, a BSc Computer Science student passionate about
                software development and solving real-world problems through
                clean, maintainable code.
              </p>
              <p>
                My interests span both frontend and backend development — from
                crafting responsive interfaces to designing structured APIs and
                working with relational databases.
              </p>
              <p>
                I enjoy turning practical ideas into working applications,
                learning from each project, and steadily sharpening my
                problem-solving and software architecture skills.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[var(--fg)]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
