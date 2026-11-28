// app/work/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageFooterCTA from '@/components/PageFooterCTA';
import { PROJECTS } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Explore the digital experiences, engineering concepts and technology solutions that shape our approach.',
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Selected work"
          title="Technology in practice."
          intro="Explore the digital experiences, engineering concepts and technology solutions that shape our approach."
        />

        <section className="container-wide pb-24 md:pb-32">
          <div className="border-t border-divider">
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group grid grid-cols-1 gap-4 border-b border-divider py-8 transition-colors md:grid-cols-[1fr_auto_auto] md:items-baseline md:gap-12 md:py-10"
              >
                <div>
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-tight transition-opacity group-hover:opacity-60">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-sm text-graphite md:text-base">
                    {p.summary}
                  </p>
                </div>
                <span className="hidden text-xs uppercase tracking-[0.25em] text-graphite md:inline-block">
                  {p.category}
                </span>
                <span className="font-mono text-xs text-graphite transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-12 max-w-[52ch] text-sm leading-relaxed text-graphite">
            Concept and internal projects. Client engagements are shown
            individually under NDA or by permission.
          </p>
        </section>

        <PageFooterCTA />
      </main>
      <Footer />
    </>
  );
}