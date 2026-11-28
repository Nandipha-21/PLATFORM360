// components/sections/FeaturedProject.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function FeaturedProject() {
  return (
    <section className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        {/* Featured label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="label">Feature project</p>
        </motion.div>

        {/* Large image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mt-10 aspect-[16/9] w-full overflow-hidden md:mt-14"
        >
          <Image
            src="/images/featured-project.jpg"
            alt="Engineer reviewing infrastructure in a data centre"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Title + copy below the image */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.02] tracking-tight"
          >
            Engineering the experience.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <p className="max-w-[52ch] text-lg leading-relaxed text-graphite md:text-xl">
              Explore how considered design, application engineering and
              deployment practices can come together to create a coherent
              digital product.
            </p>

            <Link
              href="/work/digital-service-platform"
              className="group mt-10 inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
            >
              <span className="link-underline">Explore the project</span>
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