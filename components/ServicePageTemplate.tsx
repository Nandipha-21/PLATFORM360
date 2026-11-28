// components/ServicePageTemplate.tsx
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageFooterCTA from '@/components/PageFooterCTA';

export type ServicePageData = {
  label: string;
  title: string;
  intro: string;
  capabilities: string[];
  challenges: { title: string; body: string }[];
  related: { label: string; href: string }[];
};

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <>
      <Header />
      <main>
        <PageHero label={data.label} title={data.title} intro={data.intro} />

        {/* Capabilities */}
        <section className="container-wide pb-24 md:pb-32">
          <p className="label mb-12">Capabilities</p>
          <div className="grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.capabilities.map((cap) => (
              <div
                key={cap}
                className="flex items-start gap-3 border-b border-divider py-5 text-base text-graphite md:text-lg"
              >
                <span className="mt-[0.6em] block h-px w-3 flex-shrink-0 bg-graphite/50" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section className="container-wide pb-24 md:pb-32">
          <p className="label mb-12">Typical challenges we address</p>
          <div>
            {data.challenges.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="grid grid-cols-1 gap-6 border-t border-divider py-10 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-14"
              >
                <h3 className="font-display text-2xl leading-[1.1] tracking-tight md:text-3xl">
                  {c.title}
                </h3>
                <p className="max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">
                  {c.body}
                </p>
              </motion.div>
            ))}
            <div className="border-t border-divider" />
          </div>
        </section>

        {/* Related services */}
        <section className="container-wide pb-24 md:pb-32">
          <p className="label mb-8">Related services</p>
          <div className="flex flex-wrap gap-4">
            {data.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="link-underline text-base text-ink hover:opacity-60 md:text-lg"
              >
                {r.label}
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