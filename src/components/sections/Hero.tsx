"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const itemProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      {/* Subtle architectural background */}
      <div
        className="bg-subtle-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="hero-radial-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Optional availability indicator (only rendered if confirmed) */}
          {siteConfig.availability?.active ? (
            <motion.div
              {...itemProps(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--fg-muted)]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{siteConfig.availability.label}</span>
            </motion.div>
          ) : null}

          <motion.p
            {...itemProps(0.05)}
            className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--accent)] uppercase sm:text-sm"
          >
            {siteConfig.name} · {siteConfig.role}
          </motion.p>

          <motion.h1
            {...itemProps(0.12)}
            className="mt-5 text-3xl font-semibold tracking-tight text-[var(--fg)] leading-[1.12] sm:text-5xl md:text-6xl"
          >
            {siteConfig.headline}
          </motion.h1>

          <motion.p
            {...itemProps(0.2)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
          >
            {siteConfig.shortBio}
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            {...itemProps(0.28)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            {...itemProps(0.35)}
            className="mt-10 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-7 text-sm"
          >
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span className="font-mono text-xs">
                github.com/{siteConfig.githubUsername}
              </span>
            </a>

            {siteConfig.linkedinUrl ? (
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span className="font-mono text-xs">LinkedIn</span>
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-subtle)]"
                title="Add your LinkedIn URL in src/data/site.ts"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn (placeholder)</span>
              </span>
            )}
          </motion.div>
        </div>

        {/* Subtle scroll cue */}
        <motion.a
          {...itemProps(0.42)}
          href="#about"
          aria-label="Scroll to About section"
          className="mt-16 hidden w-fit items-center gap-1.5 font-mono text-xs text-[var(--fg-subtle)] transition-colors hover:text-[var(--fg)] md:inline-flex"
        >
          <span>Scroll to explore</span>
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
