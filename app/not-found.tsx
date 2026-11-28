// app/not-found.tsx
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen items-center">
        <div className="container-wide">
          <p className="label">404</p>
          <h1 className="mt-6 max-w-[22ch] font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.98] tracking-tight">
            Page not found.
          </h1>
          <p className="mt-10 max-w-[52ch] text-lg leading-relaxed text-graphite md:text-xl">
            The page you were looking for doesn&rsquo;t exist, or has moved.
          </p>
          <div className="mt-12 flex flex-wrap gap-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
            >
              <span className="link-underline">Return home</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-graphite transition-colors hover:text-ink"
            >
              <span className="link-underline">View our work</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}