export type Position = {
  company: string;
  url?: string;
  context: string;
  role: string;
  period: string;
  about?: string;
  stack?: string[];
  team?: string;
  // rendered as HTML, so they may contain inline links
  bullets: string[];
};

const viaSsg = 'Remote · Client project via Singular Soft Group';

export const experience: Position[] = [
  {
    company: 'Singular Soft Group Ltd.',
    url: 'https://singularsg.com/',
    context: 'Remote · Software outsourcing company (under 100 people), Singapore',
    role: 'Engineering Manager',
    period: 'Jan 2019 – Dec 2026',
    about:
      'Employer since 2015: all client projects below were delivered through Singular Soft Group. Engineering management alongside client projects.',
    bullets: [
      'Team Lead since 2017; Engineering Manager since 2019.',
      'As Engineering Manager, responsible for hiring, training, promotion and professional development of engineers: hired 17 engineers, managed 13 direct reports and promoted 9 of them (most from middle to senior, 3 from senior to principal).',
      'Designed personal development plans for 15+ engineers.',
      'Designed the company’s engineering grading system and competency matrix, which became the basis for 50+ performance reviews.',
      'Co-founded the company’s in-house software development school. Built its React course end to end around a hands-on project that runs through the whole course, and taught dozens of students through it.',
      'Took part in pre-sale estimation and client negotiations for projects totaling up to $500K.',
    ],
  },
  {
    company: 'A major bank in Tajikistan',
    context: viaSsg,
    role: 'Principal Backend Developer',
    period: 'Jun 2026 – Dec 2026',
    about:
      'One of the largest banks in Tajikistan. BNPL (Buy Now, Pay Later) installment platform of 9 microservices serving 300K customers with 200+ installments issued per day, integrated with the core banking system (ABS/CFT), the credit bureau, the scoring system, the DWH and merchant onboarding, under strict financial and regulatory requirements.',
    stack: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Dapper', 'Liquibase', 'Quartz.NET', 'ActiveMQ/ESB', 'OpenTelemetry', 'Kubernetes', 'Helm', 'ArgoCD (GitOps)', 'EventCatalog', 'Stryker.NET', 'Claude Code', 'Antigravity', 'MCP'],
    bullets: [
      'Moved to fully AI-native development, raising throughput from ~4 to 30+ PRs per week: I write the RFC/ADR, BDD use cases and state models, and agents (Claude Code, Antigravity) do the rest through my stepwise pipeline: docs as code (EventCatalog) to integration, model-based and observability tests to implementation.',
      'Closed the loop with reverse verification: mutation testing finds unanticipated behavior, use case IDs and model states keep spec, tests and code consistent, and review comments become linters and agent rules. Discrepancies go back to the spec instead of being patched by hand.',
      'Built a shared memory for the team’s AI agents: session knowledge (decisions, verified commands, dead ends) is distilled into reviewed Markdown in Git and served to agents across 11 repositories through a .NET MCP server with SQLite FTS5 search and PII sanitizing.',
      'Hardened the installment issuance flow, reducing incidents from dozens per day to 2 in the last month: idempotent contract processing in the core banking system, re-polling of stale contracts, limit recalculation after confirmation, and blocking new installments for customers with overdue debt or an open tranche.',
      'Made the transactional outbox faster and more reliable: moved parallel batch processing into the shared NuGet library, fixed the message reservation index (average query latency from 200 ms to 17 ms), added queue cleanup jobs and fixed timeout handling for batch requests to the credit bureau.',
      'Audited horizontal scaling and distributed tracing across all business flows, then delivered the first phase of the roadmap: reworked distributed tracing and made credit bureau requests idempotent, cutting paid requests by 22%.',
      'Introduced mutation testing (Stryker.NET) and model-based testing: revealed that 13% of the code was not effectively covered by tests, and uncovered and fixed 4 critical vulnerabilities (2 data races, an idempotency violation and an indefinite lock with no timeout).',
      'Applied chaos engineering (chaos monkey) to end-to-end integration tests, uncovering 10+ reliability and idempotency issues under failures and 7 failure scenarios with missing or delayed alerts.',
      'Designed and delivered the customer consent storage subsystem across 5 services: versioned document templates, outbox-based delivery, PDF preview, role-based access, and background regeneration of missing documents.',
    ],
  },
  {
    company: 'A major bank in Uzbekistan',
    context: viaSsg,
    role: 'Principal Backend Developer',
    period: 'Dec 2025 – May 2026',
    about:
      'One of the largest banks in Uzbekistan. Highly complex technological landscape of microservices with strict financial compliance and integration requirements.',
    stack: ['TypeScript', 'Node.js', 'Kafka', 'RabbitMQ', 'PostgreSQL', 'MySQL', 'Redis', 'Temporal'],
    bullets: [
      'Developed services integrating the bank with external systems (information security, biometric identification) and internal ones (notifications, device and user blocking, Keycloak).',
      'Led the adoption of Temporal across the company’s services (5 services migrated), establishing infrastructure, worker versioning, and best practices.',
      'Audited 20+ existing services, formalizing API contracts and introducing mandatory e2e testing, which reduced incidents by 17%.',
      'Implemented a secure biometric user identification integration with government systems for 1M+ users.',
    ],
  },
  {
    company: 'Estonian-based international iGaming company',
    context: viaSsg,
    role: 'Fullstack Developer & Team Lead',
    period: 'Jul 2023 – Dec 2025',
    about:
      'A large iGaming platform with millions of users worldwide, featuring complex gameplay mechanics synchronized with live remote dealers.',
    stack: ['TypeScript', 'React', 'Redux', 'Pixi.js', 'Nanoplayer', 'GSAP'],
    team: '15 frontend developers, 4 QA, 4 backend developers',
    bullets: [
      'Led a sub-team of 4 frontend developers: task estimation, distribution and code review; mentored developers and established new development processes.',
      'Initiated team-level mandatory unit testing, creating tooling and documentation and running pair programming sessions, raising unit test coverage from ~5% to ~60%.',
      'Led the MVP development of a new complex game with a sub-team of 4, delivered in 1 month by optimizing team workflows.',
      'Migrated the state architecture to a finite state machine pattern, reducing state-related bugs by 30%.',
      'Cut CPU load of the most loaded game 10x by moving rendering to Pixi.js (after evaluating Rive and Pixi) and optimizing global state subscriptions.',
      'Introduced a structured concurrency library to the frontend, cutting the code that handles complex animation-driven event chains by 40%. Ran a series of internal webinars on applying structured concurrency to frontend development.',
      'Authored ADRs for the micro-frontend transition and prototyped OpenAPI to Zod/TS conversion.',
    ],
  },
  {
    company: 'Event Agency (NDA)',
    context: viaSsg,
    role: 'Fullstack Developer & Team Lead',
    period: 'Apr 2022 – Jun 2023',
    about: 'An operational incident registration system (PWA and desktop) used at large events with over 1M attendees.',
    stack: ['Node.js', 'TypeScript', 'Strapi.js', 'PostgreSQL', 'React', 'Recoil', 'Socket.io', 'PWA'],
    team: '2–3 frontend developers, 1 QA',
    bullets: [
      'Implemented the project end to end from scratch: stack selection, architecture design, requirements analysis, deadline monitoring and budget management.',
      'Proposed a headless CMS and reuse of the legacy mobile app, cutting MVP time-to-launch from 6 to 3 months and allowing early client sales.',
      'Implemented real-time incident tracking on a map, reducing operator reaction time by over 50%.',
      'Developed a real-time data subscription mechanism via Socket.io and Firebase push notifications.',
    ],
  },
  {
    company: 'Avia Company (NDA)',
    context: viaSsg,
    role: 'Fullstack Developer & Tech Lead',
    period: 'Sep 2021 – Jan 2022',
    about:
      'Loyalty system user cabinet and a company-wide UI-kit serving over 25 projects for a major airline with 10M+ yearly users.',
    stack: ['React', 'TypeScript', 'Redux', 'Redux-Saga', 'Next.js', 'PostCSS'],
    team: '4 frontend developers, 1 QA',
    bullets: [
      'Designed the architecture of the main application and the UI-kit, and planned the technical debt roadmap.',
      'Engineered a headless architecture for the UI-kit, enabling faster custom launches for 25+ internal projects.',
      'Directed the UI-kit migration to TypeScript, cutting integration task time for consuming applications by a third.',
    ],
  },
  {
    company: 'Oil Company (NDA)',
    context: viaSsg,
    role: 'Frontend Developer',
    period: 'Mar 2020 – Aug 2021',
    about: 'Self-serve UI-kit and dashboarding system designed to consolidate and replace multiple corporate applications.',
    stack: ['TypeScript', 'React', 'Jest', 'Redux', 'React-grid-layout'],
    team: '3 frontend developers, 1 QA',
    bullets: [
      'Moved unit testing from Enzyme to Testing Library and upgraded the linting system, raising test coverage from 10% to 40% in a few months.',
      'Extended react-grid-layout with custom patches, automating template operations and enhancing user customization.',
    ],
  },
  {
    company: 'CyberSecurity Company (NDA)',
    context: viaSsg,
    role: 'Frontend Developer & Architect',
    period: 'Jan 2018 – Feb 2020',
    about: 'A security incident management system for central banks, featuring a complex plugin subsystem.',
    stack: ['Angular', 'NgRx', 'Lerna'],
    team: '5 frontend developers',
    bullets: [
      'Authored the UI-kit design document that guided the team’s implementation.',
      'Architected and deployed a plugin-based Angular application, allowing third-party integrators to update modules without full releases and raising change delivery from once every 2 weeks to every 2–3 days.',
      'Introduced Lerna to manage a monorepo of 63 packages, making tasks that add new packages 2x faster.',
    ],
  },
  {
    company: 'Major Bank (NDA)',
    context: viaSsg,
    role: 'Frontend Developer & Team Lead',
    period: 'Dec 2015 – Dec 2017',
    about: 'Complete frontend redesign for a major bank (25M+ clients) involving 100+ developers across 10+ teams.',
    stack: ['React', 'Flux', 'Node.js', 'Jest'],
    team: '4–7 people',
    bullets: [
      'Spearheaded unit testing adoption across 10+ frontend teams, cutting regression testing time by 50% and manual testing returns by 70%.',
      'Introduced lenses and isomorphisms for complex data normalization, cutting data-layer code 4x.',
      'Created an internal library for nested forms used in the mortgage questionnaire.',
      'Advocated static typing (Flow/TypeScript) via codemods and internal campaigns, which later facilitated the company’s smooth transition to static types.',
      'Promoted a “fractal” Redux architecture, convincing architects to adopt better isolation, ultimately leading to a micro-frontend/micro-service transition.',
    ],
  },
  {
    company: 'Trendlogic',
    context: 'Remote',
    role: 'Perl Fullstack Developer',
    period: 'Sep 2013 – Nov 2015',
    about: 'Digital goods marketplace and an automated store generation system.',
    stack: ['Perl', 'PostgreSQL', 'JavaScript', 'HTML', 'Ansible', 'MongoDB'],
    team: '2 backend developers, 1 fullstack, 1 frontend',
    bullets: [
      'Developed a library for OAuth and social network API integrations, cutting each new integration from a week to 2 days.',
      'Implemented Ansible for deployment across 5 servers, cutting deployment time from hours to 15–30 minutes.',
      'Fixed bugs and added features to the internal <a href="https://github.com/typeetfunc/pef-front-psgi-dist">framework</a> and <a href="https://github.com/typeetfunc/pef-log">logging library</a>.',
    ],
  },
];
