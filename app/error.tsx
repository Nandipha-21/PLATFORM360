// app/error.tsx
'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to your error tracker here (Sentry, LogRocket, etc.)
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6">
      <div className="max-w-lg">
        <p className="label">Something went wrong</p>
        <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] tracking-tight">
          We hit an unexpected error.
        </h1>
        <p className="mt-8 text-base leading-relaxed text-graphite">
          The page could not be loaded. You can try again, or return to the
          home page.
        </p>
        <div className="mt-10 flex flex-wrap gap-6">
          <button
            onClick={reset}
            className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
          >
            <span className="link-underline">Try again</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-graphite transition-colors hover:text-ink"
          >
            <span className="link-underline">Return home</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}