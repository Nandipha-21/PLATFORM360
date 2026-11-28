import type { Metadata } from 'next';
import ServicePageTemplate, { ServicePageData } from '@/components/ServicePageTemplate';

export const metadata: Metadata = {
  title: 'Endpoint and Workplace',
  description:
    'Device, identity and workplace administration for consistent, controlled environments.',
};

const data: ServicePageData = {
  label: 'Endpoint and Workplace',
  title: 'Technology environments that work together.',
  intro:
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
  challenges: [
    {
      title: 'Fragmented device management.',
      body: 'Laptops, desktops and mobiles managed inconsistently, with no clear picture of what is deployed, updated or compliant.',
    },
    {
      title: 'Onboarding friction.',
      body: 'New team members waiting days for accounts, devices and access — while offboarding often lags even further behind.',
    },
    {
      title: 'Security and compliance gaps.',
      body: 'Endpoints that drift from baseline configurations, with no reliable way to detect or remediate drift.',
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