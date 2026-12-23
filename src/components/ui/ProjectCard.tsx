import Image from "next/image";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]",
      )}
    >
      {/* Visual header / preview area */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-subtle-grid flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-[var(--fg-subtle)]">
                0{index + 1}
              </span>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-wider text-[var(--accent)] uppercase">
                {project.category}
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[var(--fg)]">
                {project.title}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-[var(--fg-subtle)]">
              {project.category}
            </p>
          </div>
          {project.featured ? (
            <span className="shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-[var(--accent)] uppercase">
              Featured
            </span>
          ) : null}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg-muted)]">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div className="mt-5 pt-4 border-t border-[var(--border)]">
          {project.technologies.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-mono text-xs text-[var(--fg-subtle)] italic">
              {project.technologiesPendingNote ?? "Stack details coming soon."}
            </p>
          )}
        </div>

        {/* Footer links */}
        <div className="mt-auto pt-5 flex items-center gap-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {!hasLinks ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              Repository &amp; demo links pending
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
