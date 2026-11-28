import type { Metadata } from 'next';
import ServicePageTemplate, { ServicePageData } from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Technology Advisory',
  description:
    'Assessments, reviews and roadmaps that help teams make informed technology decisions.',
};

const data: ServicePageData = {
  label: 'Technology Advisory',
  title: 'Make better technology decisions.',
  intro:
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
  challenges: [
    {
      title: 'Technology debt with no clear plan.',
      body: 'Awareness that the environment needs attention, but no shared understanding of what to fix first or why.',
    },
    {
      title: 'Vendor and platform decisions.',
      body: 'A choice between approaches or providers, with conflicting advice and no independent view.',
    },
    {
      title: 'Delivery that is not scaling.',
      body: 'The team has grown but delivery has not gotten faster — the bottleneck is not where it appears to be.',
    },
  ],
  related: [
    { label: 'DevOps and Cloud', href: '/services/devops-cloud' },
    { label: 'Software Engineering', href: '/services/software-engineering' },
  ],
};

export default function Page() {
  return <ServicePageTemplate data={data} />;
}