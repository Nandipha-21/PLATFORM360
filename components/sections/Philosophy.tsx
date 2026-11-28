// components/sections/Philosophy.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={ref} className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        {/* Top row: headline on the left, image on the right */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1fr] md:gap-20 lg:gap-28">
          {/* Left: label + headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col justify-center"
          >
            <p className="label">Who we are</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
              Technology should move business forward.
            </h2>
          </motion.div>

          {/* Right: portrait image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[5/6]"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-[-6%]">
              <Image
                src="/images/building-detail.jpg"
                alt="Detail of architectural structure"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Second row: body copy, full width below */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-20 grid grid-cols-1 gap-10 md:mt-32 md:grid-cols-[1fr_1.4fr] md:gap-20"
        >
          <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] tracking-tight">
            Engineering meets practicality.
          </p>

          <div>
            <p className="max-w-[58ch] text-lg leading-relaxed text-graphite md:text-xl">
              Good technology is more than code, infrastructure or tools.
              It is the connection between business objectives, thoughtful
              engineering and systems that work together. We bring these
              disciplines together to help organisations build with clarity,
              operate with confidence and evolve with purpose.
            </p>

            <p className="mt-8 max-w-[58ch] text-base leading-relaxed text-graphite md:text-lg">
              We approach technology through collaboration, considered
              architecture, practical execution and continuous improvement.
              Every engagement starts with understanding, not assumption.
            </p>

            <Link
              href="/about"
              className="group mt-12 inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
            >
              <span className="link-underline">Discover PLATFORM360</span>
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