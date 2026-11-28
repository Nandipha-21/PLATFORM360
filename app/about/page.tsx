// app/about/page.tsx
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageFooterCTA from '@/components/PageFooterCTA';

export const metadata: Metadata = {
  title: 'About',
  description:
    'PLATFORM360 is a technology consulting and digital engineering firm. Learn about our philosophy, approach and capabilities.',
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'Understand first.',
    body: 'Good technology starts with understanding the business, the users and the constraints. We ask questions before we propose solutions.',
  },
  {
    number: '02',
    title: 'Build for change.',
    body: 'Systems that cannot evolve cannot last. We design and engineer with maintainability, clarity and change in mind.',
  },
  {
    number: '03',
    title: 'Work in the open.',
    body: 'Clear communication, visible progress and honest reporting. Clients should always know what is happening and why.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="About"
          title="A technology partner for what's next."
          intro="PLATFORM360 is a technology consulting and digital engineering firm. We help businesses design, build, deploy, manage and improve their technology environments."
        />

        {/* Body */}
        <section className="container-wide pb-20 md:pb-32">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
            <div className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] tracking-tight">
              Engineering meets practicality.
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-graphite md:text-xl">
              <p>
                We work across five connected disciplines — software
                engineering, DevOps and cloud, endpoint and workplace
                technology, digital and marketing, and technology advisory.
                These areas are rarely separate in practice, so we do not
                treat them as separate services.
              </p>
              <p>
                Our approach is collaborative. We work alongside internal
                teams, existing vendors and stakeholders to understand the
                environment as it actually is, not as it appears on paper.
              </p>
              <p>
                We do not have a template. Every engagement starts with
                understanding — the business, the users, the constraints and
                the outcomes that matter.
              </p>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="container-wide pb-24 md:pb-32">
          <p className="label mb-12">How we think</p>
          <div>
            {PRINCIPLES.map((p) => (
              <div
                key={p.number}
                className="grid grid-cols-1 gap-6 border-t border-divider py-10 md:grid-cols-[auto_1fr_1.3fr] md:gap-16 md:py-14"
              >
                <span className="font-mono text-xs tracking-[0.25em] text-graphite">
                  {p.number}
                </span>
                <h3 className="font-display text-2xl leading-[1.1] tracking-tight md:text-3xl">
                  {p.title}
                </h3>
                <p className="max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">
                  {p.body}
                </p>
              </div>
            ))}
            <div className="border-t border-divider" />
          </div>
        </section>

        <PageFooterCTA
          title="Let's work together."
          intro="Whether you have a defined project or a general direction you want to explore, we're happy to talk."
        />
      </main>
      <Footer />
    </>
  );
}