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

export const experience: Position[] = [
  {
    company: 'Singular Soft Group Ltd.',
    url: 'https://singularsg.com/',
    context: 'Remote · Software outsourcing company (under 100 people), Singapore',
    role: 'Engineering Manager & Team Lead',
    period: '2015 – Present',
    bullets: [
      'Team Lead since 2017; Engineering Manager since 2019.',
      'As Engineering Manager, responsible for hiring, training, promotion and professional development of engineers: hired 17 engineers, managed 13 direct reports and promoted 9 of them.',
      'Designed personal development plans for 15+ engineers; many still reach out with examples of how this support helped their growth.',
      'Led engineering teams and delivered fullstack solutions for external clients; all client projects below from 2015 onward were delivered through Singular Soft Group.',
    ],
  },
  {
    company: 'A major bank in Tajikistan',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Principal Backend Developer',
    period: '2026 – Present',
    about:
      'One of the largest banks in Tajikistan. BNPL (Buy Now, Pay Later) installment platform serving 300K customers with 200+ installments issued per day: a set of microservices integrated with the core banking system (ABS/CFT), the credit bureau, the scoring system and the DWH, under strict financial and regulatory requirements.',
    stack: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Dapper', 'Liquibase', 'Quartz.NET', 'ActiveMQ/ESB', 'OpenTelemetry', 'Kubernetes', 'Helm', 'ArgoCD (GitOps)', 'EventCatalog', 'Stryker.NET'],
    bullets: [
      'Developed and maintained 9 BNPL microservices: installments, limits, customers, credit bureau gateway, print server, admin gateway, and others.',
      'Built integrations with the core banking system, the credit bureau, the scoring system and the merchant onboarding flow.',
      'Maintained the shared NuGet libraries (outbox, scheduling, auth, DAL) and the GitOps configuration for all environments.',
      'Designed and delivered the customer consent storage subsystem across 5 services: versioned document templates, outbox-based delivery between services, PDF preview, role-based access to documents, and background jobs that regenerate missing documents.',
      'Made the transactional outbox more reliable and faster: moved parallel batch processing into the shared library, added queue cleanup jobs, fixed the message reservation index (cutting query latency 8x), and fixed timeout handling for batch requests to the credit bureau.',
      'Hardened the installment issuance flow, reducing incidents from dozens per day to a few per month: idempotent contract processing in the core banking system, re-polling of stale contracts, limit recalculation after confirmation, and blocking new installments when a customer has overdue debt or an open tranche.',
      'Audited horizontal scaling and distributed tracing across all business flows and wrote a phased roadmap to close tracing gaps and cut paid credit bureau requests by 25%.',
      'Introduced documentation-as-a-service with EventCatalog to document the services and their events, and established an RFC process with design reviews within the team.',
      'Introduced mutation testing (Stryker.NET) and model-based testing, which revealed that 13% of the code was not effectively covered by tests and uncovered several critical vulnerabilities.',
    ],
  },
  {
    company: 'A major bank in Uzbekistan',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Principal Backend Developer',
    period: '2025 – 2026',
    about:
      'One of the largest banks in Uzbekistan. Highly complex technological landscape of microservices with strict financial compliance and integration requirements.',
    stack: ['TypeScript', 'Node.js', 'Kafka', 'RabbitMQ', 'PostgreSQL', 'MySQL', 'Redis', 'Temporal'],
    bullets: [
      'Implemented new architectural approaches and developed services integrating various bank and government systems.',
      'Led the adoption of Temporal across the company’s services (5 services migrated), establishing infrastructure, worker versioning, and best practices.',
      'Audited 20+ existing services, formalizing API contracts and introducing mandatory e2e testing, which reduced incidents by 17%.',
      'Implemented a secure biometric user identification integration with government systems for 1M+ users.',
    ],
  },
  {
    company: 'Estonian-based international iGaming company',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Fullstack Developer & Team Lead',
    period: '2023 – 2025',
    about:
      'A large iGaming platform with millions of users worldwide, featuring complex gameplay mechanics synchronized with live remote dealers.',
    stack: ['TypeScript', 'React', 'Redux', 'Pixi.js', 'Nanoplayer', 'GSAP'],
    team: '15 frontend developers, 4 QA, 4 backend developers',
    bullets: [
      'UI development and sub-team management: task estimation, distribution, code review; mentored developers and established new development processes.',
      'Initiated team-level mandatory unit testing, creating tooling and documentation and running pair programming sessions, raising unit test coverage from ~5% to ~60%.',
      'Led the MVP development of a new complex game, delivered in 1 month by optimizing team workflows.',
      'Migrated the state architecture to a finite state machine pattern, reducing state-related bugs by 30%.',
      'Improved the most loaded game’s performance by 10x after researching animation engines (Rive, Pixi) and optimizing global state subscriptions.',
      'Authored ADRs for the micro-frontend transition and prototyped OpenAPI to Zod/TS conversion.',
    ],
  },
  {
    company: 'Event Agency (NDA)',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Fullstack Developer & Team Lead',
    period: '2022 – 2023',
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
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Fullstack Developer & Tech Lead',
    period: '2021 – 2022',
    about:
      'Loyalty system user cabinet and a company-wide UI-kit serving over 25 projects for a major airline with 10M+ yearly users.',
    stack: ['React', 'TypeScript', 'Redux', 'Redux-Saga', 'Next.js', 'PostCSS'],
    team: '4 frontend developers, 1 QA',
    bullets: [
      'Designed the architecture of the main application and the UI-kit; optimized processes and planned the technical debt roadmap.',
      'Engineered a headless architecture for the UI-kit, enabling faster custom launches for 25+ internal projects.',
      'Directed the UI-kit migration to TypeScript, reducing integration time for consuming applications.',
      'Standardized UI component documentation, streamlining cross-team communication and adoption.',
    ],
  },
  {
    company: 'Oil Company (NDA)',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Frontend Developer',
    period: '2020 – 2021',
    about: 'Self-serve UI-kit and dashboarding system designed to consolidate and replace multiple corporate applications.',
    stack: ['TypeScript', 'React', 'Jest', 'Redux', 'React-grid-layout'],
    team: '3 frontend developers, 1 QA',
    bullets: [
      'Client-side development and devtools infrastructure improvement.',
      'Moved unit testing from Enzyme to Testing Library and upgraded the linting system, raising test coverage from 10% to 40% in a few months.',
      'Extended react-grid-layout with custom patches, automating template operations and enhancing user customization.',
      'Configured Docker and docker-compose to streamline the project’s final handover and deployment.',
    ],
  },
  {
    company: 'CyberSecurity Company (NDA)',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Frontend Developer & Architect',
    period: '2018 – 2020',
    about: 'A security incident management system for central banks, featuring a complex plugin subsystem.',
    stack: ['Angular', 'NgRx', 'Lerna'],
    team: '5 frontend developers',
    bullets: [
      'Developed application subsystems and their architecture.',
      'Authored a comprehensive UI-kit design document that guided the team, reducing development time and avoiding architectural flaws.',
      'Architected and deployed a plugin-based Angular application, allowing third-party integrators to update modules without full releases and raising change delivery from once every 2 weeks to every 2–3 days.',
      'Introduced Lerna for monorepo management, improving structural flexibility and accelerating new module integration.',
    ],
  },
  {
    company: 'International trading company',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Frontend Developer',
    period: '2018',
    about: 'An MVP dashboard for real-time investment instrument quotes.',
    stack: ['React', 'RxJS', 'MobX', 'WebSockets', 'Ant Design'],
    team: '1 frontend developer',
    bullets: [
      'End-to-end client-side development.',
      'Delivered the first MVP on a tight timeline, enabling early sales for the client.',
    ],
  },
  {
    company: 'Major Bank (NDA)',
    context: 'Remote · Client project via Singular Soft Group',
    role: 'Frontend Developer & Team Lead',
    period: '2015 – 2018',
    about: 'Complete frontend redesign for a major bank (25M+ clients) involving 100+ developers across 10+ teams.',
    stack: ['React', 'Flux', 'Node.js', 'Jest'],
    team: '4–7 people',
    bullets: [
      'Client-side development, architectural contributions, developer experience and internal tooling.',
      'Spearheaded unit testing adoption across 10+ frontend teams, cutting regression testing time by 50% and manual testing returns by 70%.',
      'Introduced lenses and isomorphisms for complex data normalization, reducing boilerplate code.',
      'Created an internal library for nested forms, enabling rapid, flexible iteration of the mortgage questionnaire.',
      'Advocated static typing (Flow/TypeScript) via codemods and internal campaigns, which later facilitated the company’s smooth transition to static types.',
      'Promoted a “fractal” Redux architecture, convincing architects to adopt better isolation, ultimately leading to a micro-frontend/micro-service transition.',
    ],
  },
  {
    company: 'Trendlogic',
    context: 'Remote',
    role: 'Perl Fullstack Developer',
    period: '2013 – 2015',
    about: 'Digital goods marketplace and an automated store generation system.',
    stack: ['Perl', 'PostgreSQL', 'JavaScript', 'HTML', 'Ansible', 'MongoDB'],
    team: '2 backend developers, 1 fullstack, 1 frontend',
    bullets: [
      'Backend development for the marketplace; fullstack development for the store generator.',
      'Developed a library for OAuth and social network API integrations, cutting each new integration from a week to 2 days.',
      'Implemented Ansible for deployment across 5 servers, reducing administrative overhead and maintenance time.',
      'Fixed bugs and added features to the internal <a href="https://github.com/typeetfunc/pef-front-psgi-dist">framework</a> and <a href="https://github.com/typeetfunc/pef-log">logging library</a>.',
    ],
  },
];
