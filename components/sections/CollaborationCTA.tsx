// components/sections/CollaborationCTA.tsx
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CollaborationCTA() {
  return (
    <section className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="label">Let&rsquo;s collaborate</p>
          <h2 className="mt-8 max-w-[18ch] font-display text-[clamp(2.75rem,8vw,7rem)] font-medium leading-[0.96] tracking-tight">
            Let&rsquo;s build what&rsquo;s next.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-[54ch] text-lg leading-relaxed text-graphite md:text-xl"
          >
            Have an application to develop, a deployment process to improve
            or a technology environment that needs a clearer direction?
            Let&rsquo;s talk about what you&rsquo;re trying to achieve.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col gap-5 md:pt-2"
          >
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
            >
              <span className="link-underline">Start a project</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-graphite transition-colors hover:text-ink"
            >
              <span className="link-underline">Discuss an advisory engagement</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}