// components/PageHero.tsx
'use client';
import { motion } from 'framer-motion';

export default function PageHero({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative w-full pt-40 pb-16 md:pt-56 md:pb-24">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="label"
        >
          {label}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-6 max-w-[22ch] font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.98] tracking-tight"
        >
          {title}
        </motion.h1>

        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 max-w-[58ch] text-lg leading-relaxed text-graphite md:mt-14 md:text-xl"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}