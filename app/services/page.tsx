// app/services/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageFooterCTA from '@/components/PageFooterCTA';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Software engineering, DevOps and cloud, endpoint management, digital marketing and technology advisory.',
};

const SERVICES = [
  {
    number: '01',
    title: 'Software Engineering',
    summary:
      'Websites, web applications, mobile applications, APIs and backend systems engineered for long-term growth.',
    href: '/services/software-engineering',
  },
  {
    number: '02',
    title: 'DevOps and Cloud',
    summary:
      'Delivery pipelines, cloud infrastructure, automation and reliability engineering.',
    href: '/services/devops-cloud',
  },
  {
    number: '03',
    title: 'Endpoint and Workplace',
    summary:
      'Device, identity, and workplace administration for consistent, controlled environments.',
    href: '/services/endpoint-management',
  },
  {
    number: '04',
    title: 'Digital and Marketing',
    summary:
      'Digital experiences, marketing technology and measurement that connect with real audiences.',
    href: '/services/digital-marketing',
  },
  {
    number: '05',
    title: 'Technology Advisory',
    summary:
      'Assessments, reviews and roadmaps that help teams make informed technology decisions.',
    href: '/services/technology-advisory',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          label="Services"
          title="One partner. Connected technology capabilities."
          intro="Five disciplines, working together. Each service is offered on its own or as part of an integrated engagement."
        />

        <section className="container-wide pb-24 md:pb-32">
          <div className="border-t border-divider">
            {SERVICES.map((s) => (
              <Link
                key={s.number}
                href={s.href}
                className="group grid grid-cols-1 gap-6 border-b border-divider py-10 transition-colors md:grid-cols-[auto_1fr_1.4fr_auto] md:items-baseline md:gap-12 md:py-14"
              >
                <span className="font-mono text-xs tracking-[0.25em] text-graphite">
                  {s.number}
                </span>
                <h2 className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.05] tracking-tight transition-opacity group-hover:opacity-60">
                  {s.title}
                </h2>
                <p className="max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">
                  {s.summary}
                </p>
                <span className="font-mono text-xs text-graphite transition-transform duration-300 group-hover:translate-x-1 md:group-hover:translate-x-2">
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