// components/sections/CorePrinciple.tsx
'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function CorePrinciple() {
  return (
    <section className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          {/* Left: headline + supporting copy */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-tight"
            >
              Build it right.
              <br />
              Run it better.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-12 max-w-[52ch] text-lg leading-relaxed text-graphite md:mt-16 md:text-xl"
            >
              From the first line of code to the systems that keep everything
              running, we focus on technology that is practical, maintainable
              and built for change.
            </motion.p>
          </div>

          {/* Right: cleaner architecture diagram */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <ArchitectureDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 480 520"
      className="h-auto w-full max-w-[520px]"
      fill="none"
      aria-label="System architecture diagram"
      role="img"
    >
      {/* ============ TOP LAYER: INTERFACES ============ */}
      <text
        x="0"
        y="10"
        fontFamily="var(--font-body), sans-serif"
        fontSize="10"
        letterSpacing="2.5"
        fill="#66645F"
      >
        INTERFACES
      </text>

      {/* Web */}
      <rect x="0" y="28" width="140" height="56" stroke="#171717" strokeWidth="1" />
      <text x="70" y="62" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        Web
      </text>

      {/* Mobile */}
      <rect x="170" y="28" width="140" height="56" stroke="#171717" strokeWidth="1" />
      <text x="240" y="62" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        Mobile
      </text>

      {/* API */}
      <rect x="340" y="28" width="140" height="56" stroke="#171717" strokeWidth="1" />
      <text x="410" y="62" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        API
      </text>

      {/* Vertical connectors from interfaces down */}
      <line x1="70" y1="84" x2="70" y2="160" stroke="#171717" strokeWidth="0.75" opacity="0.35" />
      <line x1="240" y1="84" x2="240" y2="160" stroke="#171717" strokeWidth="0.75" opacity="0.35" />
      <line x1="410" y1="84" x2="410" y2="160" stroke="#171717" strokeWidth="0.75" opacity="0.35" />

      {/* ============ MIDDLE LAYER: SERVICES ============ */}
      <text
        x="0"
        y="152"
        fontFamily="var(--font-body), sans-serif"
        fontSize="10"
        letterSpacing="2.5"
        fill="#66645F"
      >
        SERVICES
      </text>

      {/* Service: Applications */}
      <rect x="0" y="170" width="140" height="56" stroke="#3158D8" strokeWidth="1" />
      <text x="70" y="204" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        Applications
      </text>

      {/* Service: Platform */}
      <rect x="170" y="170" width="140" height="56" stroke="#3158D8" strokeWidth="1" />
      <text x="240" y="204" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        Platform
      </text>

      {/* Service: Data */}
      <rect x="340" y="170" width="140" height="56" stroke="#3158D8" strokeWidth="1" />
      <text x="410" y="204" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="0.5">
        Data
      </text>

      {/* Small pulse dot inside each service — subtle activity */}
      <circle cx="70" cy="186" r="2.5" fill="#3158D8">
        <animate attributeName="opacity" values="1;0.25;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="240" cy="186" r="2.5" fill="#3158D8">
        <animate attributeName="opacity" values="1;0.25;1" dur="2.4s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="410" cy="186" r="2.5" fill="#3158D8">
        <animate attributeName="opacity" values="1;0.25;1" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
      </circle>

      {/* Vertical connectors from services down — converge toward center */}
      <line x1="70" y1="226" x2="70" y2="270" stroke="#171717" strokeWidth="0.75" opacity="0.35" />
      <line x1="70" y1="270" x2="240" y2="270" stroke="#171717" strokeWidth="0.75" opacity="0.35" />

      <line x1="240" y1="226" x2="240" y2="310" stroke="#171717" strokeWidth="0.75" opacity="0.35" />

      <line x1="410" y1="226" x2="410" y2="270" stroke="#171717" strokeWidth="0.75" opacity="0.35" />
      <line x1="410" y1="270" x2="240" y2="270" stroke="#171717" strokeWidth="0.75" opacity="0.35" />

      {/* ============ BOTTOM LAYER: INFRASTRUCTURE ============ */}
      <text
        x="0"
        y="322"
        fontFamily="var(--font-body), sans-serif"
        fontSize="10"
        letterSpacing="2.5"
        fill="#66645F"
      >
        INFRASTRUCTURE
      </text>

      <rect x="0" y="340" width="480" height="64" stroke="#171717" strokeWidth="1" />
      <text x="240" y="377" textAnchor="middle" fontFamily="var(--font-body), sans-serif" fontSize="13" fill="#171717" letterSpacing="1">
        Cloud · Deployments · Data
      </text>

      {/* Continuous delivery annotation */}
      <line x1="240" y1="404" x2="240" y2="444" stroke="#171717" strokeWidth="0.75" opacity="0.35" />
      <text
        x="240"
        y="470"
        textAnchor="middle"
        fontFamily="var(--font-body), sans-serif"
        fontSize="10"
        letterSpacing="2.5"
        fill="#66645F"
      >
        CONTINUOUS DELIVERY
      </text>
    </svg>
  );
}