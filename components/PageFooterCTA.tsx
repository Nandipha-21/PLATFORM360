// components/PageFooterCTA.tsx
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PageFooterCTA({
  title = "Let's build what's next.",
  intro = 'Have a project in mind or a technology environment that needs a clearer direction?',
  primaryHref = '/contact',
  primaryLabel = 'Start a conversation',
}: {
  title?: string;
  intro?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative w-full bg-night py-24 text-night-soft md:py-32">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr] md:gap-20"
        >
          <div>
            <h2 className="max-w-[20ch] font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] tracking-tight">
              {title}
            </h2>
            <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-night-soft/60 md:text-lg">
              {intro}
            </p>
          </div>

          <div className="flex items-end md:justify-end">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-night-soft transition-opacity hover:opacity-60"
            >
              <span className="link-underline">{primaryLabel}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}