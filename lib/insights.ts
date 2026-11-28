// lib/insights.ts
export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  excerpt: string;
  body: string[]; // paragraphs
};

export const INSIGHTS: Insight[] = [
  {
    slug: 'why-ci-cd-matters',
    title: 'Why CI/CD matters more than the tool you choose',
    category: 'DevOps',
    date: '2026-01-15',
    readingTime: '6 min read',
    excerpt:
      'The pipeline matters more than the platform. Teams that focus on feedback loops, not vendor features, ship more reliably.',
    body: [
      'Continuous integration and continuous delivery are often discussed in terms of tools — Jenkins, GitHub Actions, GitLab CI, CircleCI. The choice matters, but less than most teams think.',
      'What matters is the pipeline: how quickly a change moves from a developer’s laptop to a running system, how much of that path is automated, and how much of the risk is caught before it reaches users.',
      'A team using a modest but well-designed pipeline will outperform a team using a sophisticated pipeline they do not fully understand. The tool is not the discipline.',
      'The questions worth asking are practical: How long does the average change take to deploy? How often do deployments fail? How quickly can a failure be reversed? These answers will tell you more than any feature comparison.',
      'Start with the smallest pipeline that provides honest feedback. Add capability when the current pipeline is a genuine constraint, not because a vendor list suggests you should.',
    ],
  },
  {
    slug: 'infrastructure-as-code-principles',
    title: 'Infrastructure as code: principles before tooling',
    category: 'DevOps',
    date: '2026-01-08',
    readingTime: '5 min read',
    excerpt:
      'Terraform, Pulumi, CloudFormation — the tool is secondary. What matters is treating infrastructure as a versioned artifact.',
    body: [
      'The phrase "infrastructure as code" gets attached to tools. But the underlying principle is simpler and older: infrastructure should be described in files, versioned in source control, and reviewed like any other change.',
      'This means the state of a system should be reproducible from those files alone. It should be possible to stand up an equivalent environment in a fresh account, using nothing but the code and the credentials to apply it.',
      'That goal is a discipline, not a product. Teams that achieve it usually start small — one environment, one module, one review process — and expand the pattern as confidence grows.',
      'The tooling is important, but it is downstream of the discipline. A team that has not yet accepted the discipline will not gain it by adopting a more sophisticated tool.',
      'The practical first step is almost always the same: take the environment you have, describe it in code, and prove that the description works. Then expand from there.',
    ],
  },
  {
    slug: 'software-architecture-for-change',
    title: 'Software architecture for change',
    category: 'Software Engineering',
    date: '2025-12-18',
    readingTime: '7 min read',
    excerpt:
      'The best architectures are not the cleverest — they are the ones that can accommodate change without being rewritten.',
    body: [
      'Architecture decisions made in the first weeks of a project often determine its cost for years. Not because the original decisions were wrong, but because they were made without considering how they would need to change.',
      'The pattern is familiar: a simple system grows, integrates with more services, attracts more users. What was once a well-factored monolith becomes a system that cannot be changed without affecting everything else.',
      'Good architecture anticipates change without overengineering for it. It separates the parts that will change at different rates, keeps boundaries clear, and avoids coupling that will become expensive later.',
      'The word "anticipates" is doing a lot of work here. It does not mean predicting the future. It means designing so that the parts most likely to change are the easiest to change.',
      'In practice this looks unremarkable: clear module boundaries, explicit interfaces, minimal shared state, tests that describe behaviour rather than implementation. Boring, and effective.',
    ],
  },
  {
    slug: 'observability-before-scale',
    title: 'Observability: build it before you need it',
    category: 'DevOps',
    date: '2025-12-05',
    readingTime: '5 min read',
    excerpt:
      'Observability is not something to add after problems appear. It is what tells you the system is behaving as intended.',
    body: [
      'Most teams install monitoring when something has already gone wrong. This is a natural response — observability is easier to justify when there is a problem to solve.',
      'But observability is not primarily a debugging tool. It is how you know the system is doing what you expect. Without it, you are guessing about performance, reliability and user experience.',
      'The useful approach is to instrument systems as they are built. Logs, metrics and traces should be part of the code from the first version, not added later when the first incident arrives.',
      'This does not need to be elaborate. Start with the questions you would want answered during an incident — who is affected, what changed, where is the bottleneck — and instrument to answer them.',
      'The teams with the least stressful production environments are usually the ones who invested early in being able to see what is happening, rather than the ones who invested in tooling after incidents.',
    ],
  },
  {
    slug: 'workplace-technology-as-infrastructure',
    title: 'Workplace technology is infrastructure',
    category: 'Endpoint and Workplace',
    date: '2025-11-20',
    readingTime: '4 min read',
    excerpt:
      'Device management, identity and access are not administration overhead — they are the foundation of a secure, productive workplace.',
    body: [
      'Workplace technology is often treated as a support function: something to keep running so the real work can happen. But the way devices, identities and access are managed determines what is possible and what is risky.',
      'A workplace with clean identity and consistent device management can onboard a new team member in hours, revoke access reliably, and demonstrate compliance on request. A workplace without these things does none of it well.',
      'The gap is not usually about tools. It is about whether the technology is treated as a coherent system or as a collection of individual decisions made over years.',
      'The teams that get this right tend to have a few characteristics in common: they automate onboarding and offboarding, they enforce configuration drift detection, and they treat access reviews as routine.',
      'None of these are exciting. All of them compound. A workplace that is well-managed day to day is a workplace that can grow without creating problems it will have to solve later.',
    ],
  },
  {
    slug: 'choosing-between-rewrite-and-refactor',
    title: 'Choosing between rewrite and refactor',
    category: 'Technology Advisory',
    date: '2025-11-08',
    readingTime: '6 min read',
    excerpt:
      'Rewriting is tempting. Refactoring is unglamorous. The right choice is usually more nuanced than either camp admits.',
    body: [
      'Every team with a struggling codebase eventually faces the same question: do we rewrite it, or do we refactor it?',
      'The rewrite case is easy to argue. The current system is difficult to change, the original decisions do not fit current needs, and a fresh start would avoid all the accumulated complexity.',
      'The refactor case is easier to dismiss but harder to fault. The current system contains years of decisions, many of which are constraints that are not obvious from the outside. Rewrites usually rediscover these constraints slowly and expensively.',
      'The honest answer is that both are sometimes correct. Rewrites work when the domain itself has changed enough that the old system is solving the wrong problem. Refactors work when the domain is stable and the code has simply accumulated debt.',
      'The way to tell the difference is to ask what the current system knows that the new one would have to relearn. If the answer is a lot, refactoring is usually the more reliable path.',
    ],
  },
];