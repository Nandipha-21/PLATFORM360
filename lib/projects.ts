// lib/projects.ts
export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  year: string;
  status: 'concept' | 'internal' | 'client';
  challenge: string;
  approach: string;
  outcome: string;
  capabilities: string[];
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'digital-service-platform',
    title: 'Digital Service Platform',
    category: 'Software Engineering',
    summary: 'A modern web application connecting users to digital services.',
    year: '2025',
    status: 'concept',
    challenge:
      'Organisations often have services spread across multiple disconnected portals, each with its own login, navigation and support process.',
    approach:
      'We designed a unified service platform with a single identity, one navigation system and a shared component library. Services are exposed through a consistent interface, with a shared design language across every module.',
    outcome:
      'A single platform where users move between services without re-authenticating or re-learning the interface. A codebase that is maintainable, testable and extensible.',
    capabilities: [
      'Web application development',
      'APIs and integrations',
      'Identity and access',
      'Database design',
    ],
  },
  {
    slug: 'automated-delivery-pipeline',
    title: 'Automated Delivery Pipeline',
    category: 'DevOps and Cloud',
    summary: 'Source control, automated testing and continuous deployment.',
    year: '2025',
    status: 'concept',
    challenge:
      'Manual deployments are slow, risky and difficult to reproduce. Teams avoid releasing because releasing is painful.',
    approach:
      'We designed a pipeline that takes every commit through automated testing, security checks and staged deployment. Releases are reproducible, observable and reversible.',
    outcome:
      'Deployments that take minutes, not days. Releases that happen during business hours without downtime. Failures that are caught in staging, not in production.',
    capabilities: [
      'CI/CD implementation',
      'Deployment automation',
      'Infrastructure as Code',
      'Monitoring and observability',
    ],
  },
  {
    slug: 'workplace-device-management',
    title: 'Workplace Device Management',
    category: 'Endpoint and Workplace',
    summary: 'A conceptual endpoint administration and device management experience.',
    year: '2025',
    status: 'concept',
    challenge:
      'Devices, identities and access are often managed separately, with no unified view of what is deployed, updated or compliant.',
    approach:
      'We designed an administration approach that treats device management, identity and access as one system. Onboarding and offboarding are automated workflows, and compliance is a continuous state rather than a periodic audit.',
    outcome:
      'A workplace environment where devices are provisioned quickly, remain compliant automatically and can be audited at any time.',
    capabilities: [
      'Endpoint administration',
      'Microsoft 365 administration',
      'Identity and access management',
      'Workplace automation',
    ],
  },
  {
    slug: 'business-intelligence-portal',
    title: 'Business Intelligence Portal',
    category: 'Software Engineering',
    summary: 'A responsive interface presenting operational metrics and insights.',
    year: '2025',
    status: 'concept',
    challenge:
      'Operational data is often spread across systems, with reports generated manually and reviewed after the moment has passed.',
    approach:
      'We designed a portal that consolidates data from multiple sources, presents it through a consistent interface and makes it available wherever the team actually works.',
    outcome:
      'Operational metrics available in real time, on any device, in a format that supports decisions rather than just recording them.',
    capabilities: [
      'Web application development',
      'APIs and integrations',
      'Data modelling',
      'Responsive design',
    ],
  },
  {
    slug: 'campaign-landing-experience',
    title: 'Digital Campaign Experience',
    category: 'Digital and Marketing',
    summary: 'A campaign website with conversion tracking and analytics integration.',
    year: '2025',
    status: 'concept',
    challenge:
      'Campaign websites that launch quickly often lack the measurement, performance and design quality needed to convert attention into action.',
    approach:
      'We designed a campaign experience that prioritises page speed, clear messaging and honest measurement. Every element is instrumented so the campaign can be evaluated and improved.',
    outcome:
      'A campaign site that loads quickly, communicates clearly and produces data that informs the next iteration.',
    capabilities: [
      'Campaign landing pages',
      'Analytics implementation',
      'Conversion optimisation',
      'Website optimisation',
    ],
  },
  {
    slug: 'cloud-architecture-migration',
    title: 'Cloud Architecture Migration',
    category: 'DevOps and Cloud',
    summary: 'A technical demonstration showing a scalable application architecture.',
    year: '2025',
    status: 'concept',
    challenge:
      'Applications designed for single-server environments rarely scale cleanly. Migration is often attempted by rebuilding rather than re-architecting.',
    approach:
      'We designed a cloud-native architecture with separated concerns, managed services where appropriate and infrastructure defined as code. The migration path preserves existing data and behaviour while unlocking new capability.',
    outcome:
      'An application that scales with demand, recovers from failure automatically and can be extended without disrupting the running system.',
    capabilities: [
      'Cloud infrastructure',
      'Infrastructure as Code',
      'Containerisation',
      'Observability',
    ],
  },
  {
    slug: 'observability-platform',
    title: 'Observability Platform',
    category: 'DevOps and Cloud',
    summary: 'A monitoring approach that shows what is happening before users notice.',
    year: '2025',
    status: 'concept',
    challenge:
      'Production issues often surface first as user complaints, with no clear path from symptom to cause.',
    approach:
      'We designed an observability approach that combines logs, metrics and traces into a single view, with alerting tuned to signal rather than noise.',
    outcome:
      'Problems detected automatically, causes identified quickly, and confidence that the system is behaving as expected.',
    capabilities: [
      'Monitoring and observability',
      'Cloud infrastructure',
      'Release management',
    ],
  },
  {
    slug: 'customer-portal-redesign',
    title: 'Customer Portal Redesign',
    category: 'Software Engineering',
    summary: 'A redesign that reduces friction and clarifies self-service.',
    year: '2025',
    status: 'concept',
    challenge:
      'Portals that have grown organically often carry years of accumulated complexity, with navigation that reflects internal structure rather than user tasks.',
    approach:
      'We redesigned the portal around what users actually come to do, with a component library that enforces consistency and a design system that supports future change.',
    outcome:
      'A portal that users can navigate without training, and a codebase that supports iteration without regression.',
    capabilities: [
      'Web application development',
      'Application modernisation',
      'APIs and integrations',
      'Responsive design',
    ],
  },
  {
    slug: 'release-automation-framework',
    title: 'Release Automation Framework',
    category: 'DevOps and Cloud',
    summary: 'A framework that makes releases a routine event, not a project.',
    year: '2025',
    status: 'concept',
    challenge:
      'Releases that require coordination meetings, downtime windows and rollback plans discourage frequent delivery.',
    approach:
      'We designed a release automation framework that manages versioning, migration and rollback as part of the deployment pipeline, not as separate manual steps.',
    outcome:
      'Releases that are scheduled like any other change, with confidence that they can be reversed if needed.',
    capabilities: [
      'CI/CD implementation',
      'Release management',
      'Deployment automation',
      'Containerisation',
    ],
  },
  {
    slug: 'identity-access-modernisation',
    title: 'Identity and Access Modernisation',
    category: 'Endpoint and Workplace',
    summary: 'A modern identity approach that reduces friction and improves security.',
    year: '2025',
    status: 'concept',
    challenge:
      'Identity systems that have grown over time often have inconsistent policies, duplicate accounts and unclear access paths.',
    approach:
      'We designed an identity architecture with clear ownership, enforced policy and single sign-on where appropriate. Access reviews become routine rather than exceptional.',
    outcome:
      'A system where users have the access they need, no more and no less, and where that state can be demonstrated at any time.',
    capabilities: [
      'Identity and access management',
      'Microsoft 365 administration',
      'Endpoint administration',
      'Configuration management',
    ],
  },
  {
    slug: 'analytics-implementation',
    title: 'Analytics Implementation',
    category: 'Digital and Marketing',
    summary: 'Measurement that is accurate, useful and dependable.',
    year: '2025',
    status: 'concept',
    challenge:
      'Analytics often produces numbers that no one trusts, because the tracking is incomplete, inconsistent or duplicated.',
    approach:
      'We designed an analytics implementation with a clear data model, consistent tracking across surfaces, and validation that catches issues before they reach reports.',
    outcome:
      'Data that people actually use to make decisions, because they can see where it comes from and why it can be trusted.',
    capabilities: [
      'Analytics implementation',
      'Marketing technology integrations',
      'Conversion optimisation',
    ],
  },
  {
    slug: 'devops-maturity-assessment',
    title: 'DevOps Maturity Assessment',
    category: 'Technology Advisory',
    summary: 'An honest baseline for how a team delivers software today.',
    year: '2025',
    status: 'concept',
    challenge:
      'Teams often know delivery could be better, but lack a shared picture of where the friction actually is.',
    approach:
      'We assess the current state across pipeline, infrastructure, testing, monitoring and team practice, then report findings with priorities and recommended next steps.',
    outcome:
      'A shared understanding of the current state, and a practical plan for what to improve first.',
    capabilities: [
      'DevOps maturity assessments',
      'CI/CD strategy',
      'Automation opportunities',
      'Technology roadmaps',
    ],
  },
  {
    slug: 'architecture-review',
    title: 'Software Architecture Review',
    category: 'Technology Advisory',
    summary: 'An independent view of a system that is difficult to change.',
    year: '2025',
    status: 'concept',
    challenge:
      'Systems that have grown organically can be hard to reason about, hard to extend and hard to explain to new team members.',
    approach:
      'We review the architecture, identify the constraints that matter, and produce a written assessment with options and trade-offs rather than a single prescription.',
    outcome:
      'A clear understanding of the current architecture, and an informed position on what to keep, change or replace.',
    capabilities: [
      'Software architecture reviews',
      'Technology roadmaps',
      'Development workflow optimisation',
    ],
  },
];