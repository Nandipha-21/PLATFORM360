import type { Metadata } from 'next';
import ServicePageTemplate, { ServicePageData } from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Digital and Marketing',
  description:
    'Digital experiences, marketing technology and measurement that connect with real audiences.',
};

const data: ServicePageData = {
  label: 'Digital and Marketing',
  title: 'Digital experiences designed to connect.',
  intro:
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
  challenges: [
    {
      title: 'Traffic without conversion.',
      body: 'Sites that attract visitors but do not turn them into leads, signups or customers — with no clear reason why.',
    },
    {
      title: 'Disconnected marketing tools.',
      body: 'CRM, email, advertising and analytics platforms that do not share data, so campaigns cannot be measured end to end.',
    },
    {
      title: 'Reporting that does not help.',
      body: 'Dashboards full of numbers, but no clear answer to which channels are working and which are not.',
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