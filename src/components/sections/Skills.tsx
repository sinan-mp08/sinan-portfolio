import { Database, Layout, Server, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const categoryIcons: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Technologies I work with"
            description="A focused toolkit across frontend interfaces, backend services, relational databases, and everyday development workflows."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Wrench;
            return (
              <Reveal key={category.id} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--fg)]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${category.title} technologies`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
