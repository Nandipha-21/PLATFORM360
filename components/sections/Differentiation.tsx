// components/sections/Differentiation.tsx
'use client';
import { motion } from 'framer-motion';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Think clearly.',
    body: 'Understand the business context before choosing tools, platforms or architectures.',
  },
  {
    number: '02',
    title: 'Build deliberately.',
    body: 'Develop maintainable applications and infrastructure around real requirements.',
  },
  {
    number: '03',
    title: 'Improve continuously.',
    body: 'Measure performance, refine workflows and help technology evolve alongside the business.',
  },
];

export default function Differentiation() {
  return (
    <section className="relative w-full bg-night py-32 text-night-soft md:py-48">
      <div className="container-wide">
        {/* Headline block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-[26ch]"
        >
          <p className="label text-night-soft/40">Our approach</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            Not every technology challenge needs more technology.
          </h2>
        </motion.div>

        {/* Intro paragraph, offset to the right */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-16 ml-auto max-w-[56ch] text-lg leading-relaxed text-night-soft/60 md:mt-24 md:text-xl"
        >
          The right solution starts with understanding the problem. We examine
          existing systems, question inefficient processes and identify
          opportunities to simplify, automate and improve the way technology
          supports the business.
        </motion.p>

        {/* Three principles — stacked, generous spacing */}
        <div className="mt-24 md:mt-32">
          {PRINCIPLES.map((principle, i) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
              className="grid grid-cols-1 gap-6 border-t border-night-soft/10 py-10 md:grid-cols-[auto_1fr_1.2fr] md:gap-16 md:py-14"
            >
              <span className="font-mono text-sm tracking-[0.2em] text-night-soft/30">
                {principle.number}
              </span>
              <h3 className="font-display text-2xl leading-[1.1] tracking-tight md:text-3xl">
                {principle.title}
              </h3>
              <p className="max-w-[52ch] text-base leading-relaxed text-night-soft/55 md:text-lg">
                {principle.body}
              </p>
            </motion.div>
          ))}
          {/* Bottom border to close the stack */}
          <div className="border-t border-night-soft/10" />
        </div>
      </div>
    </section>
  );
}