// app/work/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageFooterCTA from '@/components/PageFooterCTA';
import { PROJECTS } from '@/lib/projects';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative w-full pt-40 pb-16 md:pt-56 md:pb-24">
          <div className="container-wide">
            <p className="label">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-6 max-w-[22ch] font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.98] tracking-tight">
              {project.title}
            </h1>
            <p className="mt-10 max-w-[58ch] text-lg leading-relaxed text-graphite md:mt-14 md:text-xl">
              {project.summary}
            </p>

            {project.status === 'concept' && (
              <p className="mt-8 max-w-[52ch] text-sm text-graphite/70">
                This is a concept project illustrating PLATFORM360s approach.
              </p>
            )}
          </div>
        </section>

        {/* Content */}
        <section className="container-wide pb-24 md:pb-32">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
            <div>
              <p className="label mb-6">Capabilities</p>
              <ul className="space-y-3">
                {project.capabilities.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 border-b border-divider pb-3 text-sm text-graphite md:text-base"
                  >
                    <span className="mt-[0.6em] block h-px w-3 flex-shrink-0 bg-graphite/50" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-16">
              <Block label="Challenge" body={project.challenge} />
              <Block label="Approach" body={project.approach} />
              <Block label="Outcome" body={project.outcome} />
            </div>
          </div>
        </section>

        {/* Back link */}
        <section className="container-wide pb-16">
          <Link
            href="/work"
            className="link-underline text-sm uppercase tracking-[0.2em] text-ink hover:opacity-60"
          >
            ← Back to work
          </Link>
        </section>

        <PageFooterCTA />
      </main>
      <Footer />
    </>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <p className="label mb-4">{label}</p>
      <p className="max-w-[56ch] text-lg leading-relaxed text-graphite md:text-xl">
        {body}
      </p>
    </div>
  );
}