// app/services/software-engineering/page.tsx
import type { Metadata } from 'next';
import ServicePageTemplate, { ServicePageData } from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Software Engineering',
  description:
    'Websites, web applications, mobile applications, APIs and backend systems engineered for long-term growth.',
};

const data: ServicePageData = {
  label: 'Software Engineering',
  title: 'Digital products, thoughtfully built.',
  intro:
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
  challenges: [
    {
      title: 'Legacy systems holding you back.',
      body: 'Applications that have grown beyond their original design, with fragile components, unclear documentation and slow delivery cycles.',
    },
    {
      title: 'New products, tight timelines.',
      body: 'A clear business need and a defined launch window, but no internal capacity to design, build and ship.',
    },
    {
      title: 'Integration complexity.',
      body: 'Multiple systems that need to work together, but were not built with integration in mind.',
    },
  ],
  related: [
    { label: 'DevOps and Cloud', href: '/services/devops-cloud' },
    { label: 'Technology Advisory', href: '/services/technology-advisory' },
  ],
};

export default function Page() {
  return <ServicePageTemplate data={data} />;
}