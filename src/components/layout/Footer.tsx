import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <a
            href="#home"
            className="font-mono text-base font-semibold tracking-tight text-[var(--fg)]"
          >
            sinan<span className="text-[var(--accent)]">.</span>
          </a>
          <p className="mt-1 text-xs text-[var(--fg-subtle)]">
            {siteConfig.role}
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--fg-muted)]">
          {siteConfig.navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="transition-colors hover:text-[var(--fg)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          {siteConfig.linkedinUrl ? (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : (
            <span
              title="LinkedIn URL placeholder"
              aria-label="LinkedIn profile not yet linked"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-[var(--border)] text-[var(--fg-subtle)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </span>
          )}

          {siteConfig.email ? (
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#contact"
              aria-label="Go to contact section"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© 2026 {siteConfig.name}. Built with Next.js &amp; TypeScript.</p>
          <p className="font-mono text-[11px]">
            Planned domain: sinan.is-a.dev
          </p>
        </div>
      </div>
    </footer>
  );
}
