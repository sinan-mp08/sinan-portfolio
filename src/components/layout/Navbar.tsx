"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const resumePopoverRef = useRef<HTMLDivElement | null>(null);

  // Header elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-based active section highlighting
  useEffect(() => {
    const sectionIds = siteConfig.navItems.map((item) =>
      item.href.replace("#", ""),
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close menus on Escape or outside click
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setResumeNoticeOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        resumePopoverRef.current &&
        !resumePopoverRef.current.contains(event.target as Node)
      ) {
        setResumeNoticeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const renderResumeControl = (mobile = false) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]",
      mobile && "w-full py-2.5 text-sm",
    );

    if (siteConfig.resumeUrl) {
      return (
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noreferrer noopener"
          className={classes}
          onClick={() => setMobileOpen(false)}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Resume</span>
        </a>
      );
    }

    return (
      <div className={cn("relative", mobile && "w-full")} ref={mobile ? undefined : resumePopoverRef}>
        <button
          type="button"
          onClick={() => setResumeNoticeOpen((prev) => !prev)}
          aria-expanded={resumeNoticeOpen}
          className={cn(classes, "cursor-pointer")}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Resume</span>
        </button>

        <AnimatePresence>
          {resumeNoticeOpen && !mobile ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16 }}
              role="status"
              className="absolute right-0 mt-2 w-64 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--fg-muted)] shadow-xl"
            >
              <p className="font-medium text-[var(--fg)]">Resume coming soon</p>
              <p className="mt-1">
                Place your PDF at{" "}
                <code className="font-mono text-[11px] text-[var(--accent)]">
                  /public/resume.pdf
                </code>{" "}
                and update <code className="font-mono text-[11px]">resumeUrl</code>{" "}
                in <code className="font-mono text-[11px]">src/data/site.ts</code>.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {resumeNoticeOpen && mobile ? (
          <p
            role="status"
            className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--fg-muted)]"
          >
            Resume PDF is not uploaded yet. Add{" "}
            <code className="font-mono text-[11px] text-[var(--accent)]">
              /public/resume.pdf
            </code>{" "}
            to enable this link.
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-fg)]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          className="font-mono text-base font-semibold tracking-tight text-[var(--fg)] transition-opacity hover:opacity-80"
        >
          <span>sinan</span>
          <span className="text-[var(--accent)]">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {siteConfig.navItems.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="mx-auto block h-0.5 w-4 rounded-full bg-[var(--accent)]"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          {renderResumeControl(false)}
          <ThemeToggle />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--bg-elevated)] md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 pb-5 pt-2 sm:px-6">
              <ul className="space-y-1">
                {siteConfig.navItems.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeId === id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--fg-muted)] hover:bg-[var(--surface)] hover:text-[var(--fg)]",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-3">{renderResumeControl(true)}</div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
