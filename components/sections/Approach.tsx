// components/sections/Approach.tsx
'use client';
import { motion } from 'framer-motion';

const STAGES = [
  {
    number: '01',
    title: 'Discover',
    body: 'Understand the business, existing systems, users and technical constraints. We start by listening and asking the questions that matter.',
  },
  {
    number: '02',
    title: 'Define',
    body: 'Establish requirements, architecture, priorities and a practical delivery plan. Nothing gets built until the shape of the work is agreed.',
  },
  {
    number: '03',
    title: 'Engineer',
    body: 'Build, integrate, configure, test and deploy the solution. Documentation, testing and review are part of the work, not an afterthought.',
  },
  {
    number: '04',
    title: 'Improve',
    body: 'Monitor, evaluate and refine the solution as needs evolve. Technology is not delivered once — it is maintained and improved over time.',
  },
];

export default function Approach() {
  return (
    <section className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-24 max-w-[26ch] md:mb-32"
        >
          <p className="label">How we work</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            Clarity at every stage.
          </h2>
        </motion.div>

        {/* Stage list */}
        <div>
          {STAGES.map((stage, i) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="grid grid-cols-1 gap-6 border-t border-divider py-12 md:grid-cols-[auto_1fr_1.3fr] md:gap-16 md:py-20"
            >
              {/* Number — large, display font */}
              <span className="font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-tight text-graphite/40">
                {stage.number}
              </span>

              {/* Title */}
              <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.05] tracking-tight">
                {stage.title}
              </h3>

              {/* Body */}
              <p className="max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">
                {stage.body}
              </p>
            </motion.div>
          ))}
          {/* Bottom border to close the stack */}
          <div className="border-t border-divider" />
        </div>
      </div>
    </section>
  );
}