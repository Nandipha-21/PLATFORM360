// components/sections/Advisory.tsx
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const ADVISORY_ITEMS = [
  'DevOps assessments',
  'CI/CD reviews',
  'Infrastructure and architecture reviews',
  'Technical debt assessment',
  'Automation planning',
  'Cloud strategy',
  'Engineering workflow improvements',
];

export default function Advisory() {
  return (
    <section className="relative w-full bg-night py-32 text-night-soft md:py-48">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1.4fr_1fr] md:gap-20 lg:gap-28">
          {/* Left column: headline + copy + CTA */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="label text-night-soft/40">Advisory</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
                Know what to change before you change it.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-12 max-w-[54ch] text-lg leading-relaxed text-night-soft/60 md:mt-16 md:text-xl"
            >
              Technology decisions have consequences beyond implementation. We
              help teams understand their current environment, identify
              operational friction and make informed decisions about
              architecture, automation, delivery and infrastructure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <Link
                href="/contact"
                className="group mt-12 inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-night-soft transition-opacity hover:opacity-60 md:mt-16"
              >
                <span className="link-underline">
                  Discuss your technology environment
                </span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right column: advisory items as a list */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:pt-24"
          >
            <ul className="border-t border-night-soft/15">
              {ADVISORY_ITEMS.map((item, i) => (
                <li
                  key={item}
                  className="border-b border-night-soft/15 py-5 text-base text-night-soft/70 md:text-lg"
                >
                  <span className="mr-4 font-mono text-xs text-night-soft/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}