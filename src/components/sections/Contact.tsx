"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Info, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice("Please fill in your name, email, and message before continuing.");
      return;
    }

    if (siteConfig.email) {
      const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
      const body = encodeURIComponent(
        `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setNotice("Opening your email client to send this message.");
      return;
    }

    setNotice(
      "Contact form UI preview only — no backend email service is connected yet. Add your email address or API integration in src/data/site.ts to enable delivery.",
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left info */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact"
              title="Let's connect"
              description="Interested in collaborating, discussing software development, or reaching out about an opportunity? Find me through the links below."
            />

            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--fg-subtle)]">
                      Email
                    </p>
                    {siteConfig.email ? (
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="block truncate text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)]"
                      >
                        {siteConfig.email}
                      </a>
                    ) : (
                      <p className="truncate font-mono text-xs text-[var(--fg-muted)]">
                        [Add email in src/data/site.ts]
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--fg-subtle)]">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-[var(--fg)]">
                      github.com/{siteConfig.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--fg-subtle)] transition-colors group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              {siteConfig.linkedinUrl ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--fg-subtle)]">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-[var(--fg)]">
                        LinkedIn Profile
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--fg-subtle)] transition-colors group-hover:text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-subtle)]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--fg-subtle)]">
                        LinkedIn
                      </p>
                      <p className="truncate font-mono text-xs text-[var(--fg-muted)]">
                        [Add URL in src/data/site.ts]
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right form UI */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <p>
                  This form is currently a frontend UI. Connect a backend route
                  or email provider (e.g. Resend or Formspree) to receive
                  submissions directly.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--fg)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--fg)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--fg)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about your project or question..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
                <p className="text-xs text-[var(--fg-subtle)]">
                  No messages are transmitted until configured.
                </p>
              </div>

              {notice ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--fg)]"
                >
                  {notice}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
