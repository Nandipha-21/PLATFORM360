// components/sections/OurWork.tsx
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const PROJECTS = [
  // Software Engineering
  { title: 'Digital Service Platform', category: 'Software Engineering', slug: 'digital-service-platform' },
  { title: 'Business Intelligence Portal', category: 'Software Engineering', slug: 'business-intelligence-portal' },
  { title: 'Field Operations App', category: 'Software Engineering', slug: 'field-operations-app' },
  { title: 'Customer Portal Redesign', category: 'Software Engineering', slug: 'customer-portal-redesign' },
  { title: 'Inventory Management System', category: 'Software Engineering', slug: 'inventory-management-system' },

  // DevOps and Cloud
  { title: 'Automated Delivery Pipeline', category: 'DevOps and Cloud', slug: 'automated-delivery-pipeline' },
  { title: 'Cloud Architecture Migration', category: 'DevOps and Cloud', slug: 'cloud-architecture-migration' },
  { title: 'Observability Platform', category: 'DevOps and Cloud', slug: 'observability-platform' },
  { title: 'Containerised Application Platform', category: 'DevOps and Cloud', slug: 'containerised-application-platform' },
  { title: 'Release Automation Framework', category: 'DevOps and Cloud', slug: 'release-automation-framework' },

  // Endpoint and Workplace
  { title: 'Workplace Device Management', category: 'Endpoint and Workplace', slug: 'workplace-device-management' },
  { title: 'Identity and Access Modernisation', category: 'Endpoint and Workplace', slug: 'identity-access-modernisation' },
  { title: 'Mobile Fleet Deployment', category: 'Endpoint and Workplace', slug: 'mobile-fleet-deployment' },
  { title: 'Remote Work Enablement', category: 'Endpoint and Workplace', slug: 'remote-work-enablement' },

  // Digital and Marketing
  { title: 'Campaign Landing Experience', category: 'Digital and Marketing', slug: 'campaign-landing-experience' },
  { title: 'Analytics Implementation', category: 'Digital and Marketing', slug: 'analytics-implementation' },
  { title: 'Conversion Optimisation Programme', category: 'Digital and Marketing', slug: 'conversion-optimisation-programme' },
  { title: 'Marketing Technology Integration', category: 'Digital and Marketing', slug: 'marketing-technology-integration' },

  // Technology Advisory
  { title: 'DevOps Maturity Assessment', category: 'Technology Advisory', slug: 'devops-maturity-assessment' },
  { title: 'Architecture Review', category: 'Technology Advisory', slug: 'architecture-review' },
  { title: 'Infrastructure Assessment', category: 'Technology Advisory', slug: 'infrastructure-assessment' },
  { title: 'Cloud Adoption Roadmap', category: 'Technology Advisory', slug: 'cloud-adoption-roadmap' },
  { title: 'Automation Opportunity Mapping', category: 'Technology Advisory', slug: 'automation-opportunity-mapping' },
  { title: 'Development Workflow Review', category: 'Technology Advisory', slug: 'development-workflow-review' },
];

export default function OurWork() {
  return (
    <section className="relative w-full bg-night py-32 text-night-soft md:py-48">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-20 md:mb-28"
        >
          <p className="label text-night-soft/40">Selected work</p>
          <h2 className="mt-6 max-w-[24ch] font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            Technology in practice.
          </h2>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-night-soft/60 md:text-xl">
            Explore the digital experiences, engineering concepts and
            technology solutions that shape our approach.
          </p>
        </motion.div>

        {/* Project index — text-only, dense, editorial */}
        <div className="border-t border-night-soft/15">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px -5% 0px' }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.04 }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group flex items-baseline justify-between gap-6 border-b border-night-soft/15 py-5 transition-colors md:py-7"
              >
                <span className="flex-1 font-display text-[clamp(1.25rem,3vw,2.25rem)] leading-tight tracking-tight transition-opacity group-hover:opacity-60">
                  {project.title}
                </span>

                <span className="hidden text-xs uppercase tracking-[0.25em] text-night-soft/40 md:inline-block">
                  {project.category}
                </span>

                <span className="font-mono text-xs text-night-soft/30 transition-transform duration-300 group-hover:translate-x-1 md:group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Closing line + link to full index */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-night-soft/40">
            These projects are concept demonstrations and internal examples.
            Client engagements are shown individually under NDA or by
            permission.
          </p>
          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-night-soft transition-opacity hover:opacity-60"
          >
            <span className="link-underline">View all work</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}