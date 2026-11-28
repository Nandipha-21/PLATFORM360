// components/sections/Hero.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
  },
};

const fadeVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Top spacer — clears the fixed header */}
      <div className="h-32 md:h-40" />

      <div className="container-wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Label */}
          <motion.p variants={fadeVariants} className="label">
            Technology consulting and digital engineering
          </motion.p>

          {/* Headline — oversized, split for composition */}
          <h1 className="mt-8 font-display text-[clamp(2.75rem,9vw,8.5rem)] font-medium leading-[0.94] tracking-tight">
            <motion.span variants={lineVariants} className="block">
              Let&rsquo;s build
            </motion.span>
            <motion.span variants={lineVariants} className="block pl-[6vw] md:pl-[10vw]">
              something
            </motion.span>
            <motion.span variants={lineVariants} className="block">
              exceptional.
            </motion.span>
          </h1>

          {/* Two-column area below the headline: intro + CTAs */}
          <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-[1.15fr_1fr] md:gap-20">
            <motion.p
              variants={fadeVariants}
              className="max-w-[52ch] text-lg leading-relaxed text-graphite md:text-xl"
            >
              From digital products to the infrastructure behind them,
              PLATFORM360 helps businesses turn complex technology challenges
              into practical, scalable solutions.
            </motion.p>

            <motion.div
              variants={fadeVariants}
              className="flex flex-col gap-5 md:items-start md:pt-1"
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
              >
                <span className="link-underline">Explore our capabilities</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-graphite transition-colors hover:text-ink"
              >
                <span className="link-underline">Start a conversation</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero image — appears below the copy, landscape crop */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.9,
            ease: [0.2, 0.8, 0.2, 1],
          }}
          className="relative mt-20 aspect-[3/2] w-full overflow-hidden md:mt-28"
        >
          <Image
            src="/images/Sandton.jpg"
            alt="Architectural detail — concrete and glass corner of a modern building"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}