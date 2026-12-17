export const profile = {
  name: 'Andrii Melnikov',
  role: 'Principal Fullstack Engineer',
  years: 13,
  summary:
    "I build software and grow the people who build it. Over 13 years I’ve gone from React interfaces to fintech microservices, and lately to working AI-native, where my job is to think clearly about the problem and let agents handle the typing. I care about systems that don’t break at 3 a.m., tests that catch real bugs, and engineers who become better than me. I believe that modern technology highlights the importance of old, fundamental truths.",
  core: ['TypeScript', 'React', 'Redux', 'Node.js', 'Temporal', '.NET', 'ASP.NET', 'Python', 'K8s', 'terraform', 'PostgreSQL', 'Kafka'],
  links: [
    { label: 'GitHub', href: 'https://github.com/typeetfunc' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrii-melnikov-08a426342/' },
  ],
  contributions: [
    { label: 'datascript-mori', note: 'JS binding for DataScript', href: 'https://github.com/typeetfunc/datascript-mori' },
    { label: 'babel-plugin-datascript', note: 'compile DataScript queries at build time', href: 'https://github.com/typeetfunc/babel-plugin-datascript' },
    { label: 'runtypes-generate', note: 'random data generators from Runtypes', href: 'https://github.com/typeetfunc/runtypes-generate' },
    { label: 'DataScript', note: 'pull request', href: 'https://github.com/tonsky/datascript/pull/155' },
    { label: 'Runtypes', note: 'custom types', href: 'https://github.com/pelotom/runtypes/pull/17' },
    { label: 'react-grid-layout', note: 'new setting', href: 'https://github.com/react-grid-layout/react-grid-layout/pull/1303' },
    { label: 'Babel', note: 'bug found in babel-traverse', href: 'https://github.com/babel/babel/pull/3495' },
    { label: 'codemod-proptypes-to-flow', note: 'fork', href: 'https://github.com/typeetfunc/codemod-proptypes-to-flow' },
    { label: 'babel-plugin-ramda', note: 'contributions', href: 'https://github.com/typeetfunc/babel-plugin-ramda' },
  ],
};

// body paragraphs are rendered as HTML, so they may contain inline links
export const beliefs: { title: string; body: string[] }[] = [
  {
    title: 'Feedback Principle',
    body: [
      'The strength of any system depends on its ability to receive and process feedback from the outside world. Investing in observability should be a top priority when organizing the development process. We should use the same capabilities that we use to make our product observable for the development process itself as well.',
    ],
  },
  {
    title: 'Software and organizations are both autonomous systems',
    body: [
      'The founders of programming viewed organizations and business processes—just like software—as autonomous, evolving systems. Today, thanks to AI, we are returning to this approach. Forward deployed engineering shows that for the proper integration of software, we must view it as merely a part of the organizational structure and business processes. Conway’s Law and its inverse hold as much weight as the laws of physics.',
    ],
  },
  {
    title: "We don’t build software, we grow it",
    body: [
      'Words like “build”, “develop” and “architecture” gave us an illusion of full control. AI shatters it: software evolves by its own internal logic. Our job is to prepare fertile ground and set the constraints that speed up its growth and steer it where we need. Niklaus Wirth named this process “<a href="https://github.com/typeetfunc/stepwise-refinement/blob/main/docs/refinement-background.md">Stepwise refinement</a>”.',
      'That brings verification and validation back to the forefront: property-based testing, model-based testing, lightweight model checking, type-level programming, mutation testing. The line between code and documentation blurs too, so the ideas of literate programming matter again - documentation should be treated as code.',
    ],
  },
  {
    title: 'Control flow matters',
    body: [
      'Agents need context to work with code, and the more extensive and higher-quality that context is, the more successful their work will be. Virtually all types of program behavior—concurrency, exception handling, side effects—are related to methods of control-flow abstraction. Powerful control-flow abstraction tools allow for a precise description of control flow at the type level. This provides agents with additional context and contracts for their work.',
      'The nuances of specific language features become less important, while the way languages solve fundamental problems—the most important of which is control-flow abstraction—gains greater significance.',
    ],
  },
];

export type Publication = {
  title: string;
  year?: number;
  blurb: string;
  article?: string; // slug in the articles collection
  slides?: string; // slug in the decks collection
  video?: string;
  external?: { label: string; href: string };
};

export const publications: Publication[] = [
  {
    title: 'How type and spec systems will take your job',
    year: 2017,
    blurb:
      'Property-based testing, generators derived from specs, and why the line between static and dynamic verification is mostly a matter of tactics.',
    article: 'property-testing',
    slides: 'property-testing',
    video: 'https://www.youtube.com/watch?v=yckjMWTuLSg',
  },
  {
    title: 'From side effects to manageable effects',
    year: 2017,
    blurb:
      'Why side effects break testing, typing, reuse and both fundamental ways of building software — and how control flow can be turned into first-class values.',
    article: 'side-effects',
    slides: 'side-effects',
    video: 'https://www.youtube.com/watch?v=SHehkxWDYDE',
  },
  {
    title: 'Lenses by example',
    year: 2016,
    blurb: 'Composable getters and setters for deep immutable updates, built up step by step with Ramda.',
    article: 'lenses',
  },
  {
    title: 'The interview process: problems and psychology',
    blurb: 'A lecture at Igor Sikorsky Kyiv Polytechnic Institute.',
    external: {
      label: 'Recording',
      href: 'https://drive.google.com/file/d/18s9Nv6u3WrB9-S0pJ5G2FWC6IoziEo3J/view?usp=sharing',
    },
  },
];
