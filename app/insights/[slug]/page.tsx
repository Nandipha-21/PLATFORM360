// app/insights/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageFooterCTA from '@/components/PageFooterCTA';
import { INSIGHTS } from '@/lib/insights';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: 'Article not found' };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);

  if (!article) notFound();

  return (
    <>
      <Header />
      <main>
        <article>
          {/* Header */}
          <section className="relative w-full pt-40 pb-12 md:pt-56 md:pb-16">
            <div className="container-wide">
              <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.25em] text-graphite">
                <span>{article.category}</span>
                <span className="text-graphite/40">·</span>
                <span>{formatDate(article.date)}</span>
                <span className="text-graphite/40">·</span>
                <span>{article.readingTime}</span>
              </div>
              <h1 className="mt-8 max-w-[24ch] font-display text-[clamp(2rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-tight">
                {article.title}
              </h1>
            </div>
          </section>

          {/* Body */}
          <section className="container-wide pb-24 md:pb-32">
            <div className="mx-auto max-w-[68ch] space-y-6 text-lg leading-relaxed text-graphite md:text-xl">
              {article.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Back link */}
          <section className="container-wide pb-16">
            <Link
              href="/insights"
              className="link-underline text-sm uppercase tracking-[0.2em] text-ink hover:opacity-60"
            >
              ← Back to insights
            </Link>
          </section>
        </article>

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