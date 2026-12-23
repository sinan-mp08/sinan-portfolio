import { Briefcase, GraduationCap } from "lucide-react";
import { timelineEntries } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Journey"
            title="Experience & Education"
            description="My academic background and software development experience. Placeholder details are marked and editable in src/data/experience.ts."
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border)] sm:space-y-8">
          {timelineEntries.map((entry, index) => {
            const Icon = entry.kind === "experience" ? Briefcase : GraduationCap;
            const kindLabel =
              entry.kind === "experience" ? "Experience" : "Education";

            return (
              <Reveal
                key={entry.id}
                delay={index * 0.08}
                className="relative pl-12 sm:pl-14"
              >
                <span
                  className="absolute left-0 top-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)]"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent)] uppercase">
                          {kindLabel}
                        </span>
                        {entry.isPlaceholder ? (
                          <span className="rounded-full border border-dashed border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-subtle)]">
                            Editable placeholder
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--fg)]">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-[var(--fg-muted)]">
                        {entry.organization}
                      </p>
                    </div>

                    <span className="w-fit shrink-0 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--fg-subtle)]">
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg-muted)]">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
