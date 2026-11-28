import type { Metadata } from 'next';
import ServicePageTemplate, { ServicePageData } from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'DevOps and Cloud',
  description:
    'Delivery pipelines, cloud infrastructure, automation and reliability engineering.',
};

const data: ServicePageData = {
  label: 'DevOps and Cloud',
  title: 'From code to production, with confidence.',
  intro:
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
  challenges: [
    {
      title: 'Slow, risky releases.',
      body: 'Deployments that require manual steps, downtime and late-night coordination — and cause anxiety every time they happen.',
    },
    {
      title: 'Inconsistent environments.',
      body: 'Differences between development, staging and production that cause bugs no one can reproduce and delays no one can explain.',
    },
    {
      title: 'No visibility into production.',
      body: 'Problems discovered by users before they are discovered by the team, with no clear way to see what changed or when.',
    },
  ],
  related: [
    { label: 'Software Engineering', href: '/services/software-engineering' },
    { label: 'Technology Advisory', href: '/services/technology-advisory' },
  ],
};

export default function Page() {
  return <ServicePageTemplate data={data} />;
}