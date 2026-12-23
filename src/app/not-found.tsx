import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-subtle-grid flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
        Error 404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>
    </main>
  );
}
