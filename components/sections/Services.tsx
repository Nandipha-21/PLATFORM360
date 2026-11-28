// components/sections/Services.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    number: '01',
    title: 'Software Engineering',
    headline: 'Digital products, thoughtfully built.',
    description:
      'We design and develop websites, web applications, mobile applications, APIs and backend systems that solve business problems and support long-term growth.',
    capabilities: [
      'Website development',
      'Web application development',
      'Mobile applications',
      'Backend engineering',
      'APIs and integrations',
      'Database design',
      'Application modernisation',
    ],
    image: '/images/service-software.jpg',
    alt: 'Detailed view of a computer motherboard',
    href: '/services/software-engineering',
  },
  {
    number: '02',
    title: 'DevOps and Cloud',
    headline: 'From code to production, with confidence.',
    description:
      'We help teams improve delivery pipelines, automate infrastructure, streamline releases and build more reliable development and deployment workflows.',
    capabilities: [
      'DevOps assessments',
      'CI/CD implementation',
      'Cloud infrastructure',
      'Infrastructure as Code',
      'Deployment automation',
      'Monitoring and observability',
      'Release management',
      'Containerisation',
    ],
    image: '/images/service-devops.jpg',
    alt: 'Engineer reviewing infrastructure in a data centre',
    href: '/services/devops-cloud',
  },
  {
    number: '03',
    title: 'Endpoint and Workplace',
    headline: 'Technology environments that work together.',
    description:
      'We help businesses manage workplace technology, devices, identities and administrative environments with greater consistency and control.',
    capabilities: [
      'Endpoint administration',
      'Device configuration and deployment',
      'Microsoft 365 administration',
      'Identity and access management',
      'Configuration management',
      'Workplace automation',
      'Endpoint compliance support',
    ],
    image: '/images/endpoint.jpg',
    alt: 'Close-up of a circuit board on a yellow surface',
    href: '/services/endpoint-management',
  },
  {
    number: '04',
    title: 'Digital and Marketing',
    headline: 'Digital experiences designed to connect.',
    description:
      'We create digital experiences and marketing technology solutions that help businesses communicate clearly, reach relevant audiences and measure performance.',
    capabilities: [
      'Digital advertising',
      'Campaign landing pages',
      'Website optimisation',
      'Marketing technology integrations',
      'Analytics implementation',
      'Conversion optimisation',
      'Campaign measurement',
    ],
    image: '/images/service-digital.jpg',
    alt: 'Laptop illuminated by coloured light',
    href: '/services/digital-marketing',
  },
  {
    number: '05',
    title: 'Technology Advisory',
    headline: 'Make better technology decisions.',
    description:
      'We help organisations assess their existing technology, identify practical improvements and develop roadmaps for engineering, infrastructure and DevOps.',
    capabilities: [
      'DevOps maturity assessments',
      'Software architecture reviews',
      'CI/CD strategy',
      'Infrastructure assessments',
      'Automation opportunities',
      'Technology roadmaps',
      'Development workflow optimisation',
      'Cloud adoption planning',
    ],
    image: '/images/service-advisory.jpg',
    alt: 'Wind turbines across rolling green hills',
    href: '/services/technology-advisory',
  },
];

export default function Services() {
  return (
    <section className="relative w-full py-32 md:py-48">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-24 md:mb-32"
        >
          <p className="label">What we do</p>
          <h2 className="mt-6 max-w-[26ch] font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            One partner. Connected technology capabilities.
          </h2>
        </motion.div>

        {/* Service entries — each with alternating layout */}
        <div className="space-y-32 md:space-y-48">
          {SERVICES.map((service, i) => (
            <ServiceEntry key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceEntry({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  // Alternate image position: even index = image on left, odd = image on right
  const imageOnLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16 lg:gap-24"
    >
      {/* Image column */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden md:aspect-[5/4] ${
          imageOnLeft ? 'md:order-1' : 'md:order-2'
        }`}
      >
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.03]"
        />
      </div>

      {/* Copy column */}
      <div
        className={`flex flex-col justify-center ${
          imageOnLeft ? 'md:order-2' : 'md:order-1'
        }`}
      >
        {/* Number */}
        <span className="font-mono text-xs tracking-[0.25em] text-graphite">
          {service.number}
        </span>

        {/* Service name as small label */}
        <p className="mt-6 text-xs uppercase tracking-[0.25em] text-graphite">
          {service.title}
        </p>

        {/* Headline */}
        <h3 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.05] tracking-tight">
          {service.headline}
        </h3>

        {/* Description */}
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-graphite md:text-lg">
          {service.description}
        </p>

        {/* Capabilities list — two-column on wider viewports */}
        <div className="mt-10">
          <p className="label mb-4">Capabilities</p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
            {service.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2 text-sm text-graphite md:text-base"
              >
                <span className="mt-[0.55em] block h-px w-3 flex-shrink-0 bg-graphite/50" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <Link
          href={service.href}
          className="group mt-12 inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-60"
        >
          <span className="link-underline">
            Explore {service.title.toLowerCase()}
          </span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </motion.div>
  );
}