// app/insights/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageFooterCTA from '@/components/PageFooterCTA';
import { INSIGHTS } from '@/lib/insights';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Technical articles on DevOps practice, software architecture, deployment automation and workplace technology.',
};

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Insights"
          title="Notes on technology practice."
          intro="Occasional writing on engineering, infrastructure, delivery and workplace technology."
        />

        <section className="container-wide pb-24 md:pb-32">
          <div className="border-t border-divider">
            {INSIGHTS.map((a) => (
              <Link
                key={a.slug}
                href={`/insights/${a.slug}`}
                className="group grid grid-cols-1 gap-4 border-b border-divider py-10 transition-colors md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-12 md:py-14"
              >
                <div className="flex gap-4 text-xs uppercase tracking-[0.25em] text-graphite md:flex-col md:gap-2">
                  <span>{formatDate(a.date)}</span>
                  <span>{a.category}</span>
                </div>
                <div>
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-tight transition-opacity group-hover:opacity-60">
                    {a.title}
                  </h2>
                  <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-graphite md:text-base">
                    {a.excerpt}
                  </p>
                </div>
                <span className="font-mono text-xs text-graphite transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <PageFooterCTA />
      </main>
      <Footer />
    </>
  );
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-ZA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}