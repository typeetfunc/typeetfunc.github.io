export const profile = {
  name: 'Andrii Melnikov',
  role: 'Principal Fullstack Developer',
  years: 13,
  summary:
    'Fullstack developer, team lead and engineering manager with 13 years of experience across fast-moving startups and large enterprise systems. I care about business requirements, mentoring, and technical excellence and believe that modern technology highlights the importance of old, fundamental truths.',
  core: ['TypeScript', 'React', 'Redux', 'PostCSS', 'Node.js', 'Temporal'],
  links: [{ label: 'GitHub', href: 'https://github.com/typeetfunc' }],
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

export const beliefs: { title: string; body: string[] }[] = [
  {
    title: 'Feedback Principle',
    body: [
      'A system is only as strong as its ability to perceive and process feedback from the outside world. Investing in observability should be the top priority in how we organize development.',
    ],
  },
  {
    title: "We don’t build software, we grow it",
    body: [
      'Words like “build”, “develop” and “architecture” gave us an illusion of full control. AI shatters it: software evolves by its own internal logic. Our job is to prepare fertile ground and set the constraints that speed up its growth and steer it where we need.',
      'That brings verification and validation back to the forefront: property-based testing, model-based testing, lightweight model checking, type-level programming. The line between code and documentation blurs too, so the ideas of literate programming matter again.',
    ],
  },
  {
    title: 'Control flow matters',
    body: [
      'AI has made it undeniable that we read code far more than we write it, and what makes code readable is mostly how it handles control flow. Errors, missing data and side effects are all control-flow problems. Monads, macros, streams, coroutines and algebraic effects all solve the same one.',
      "Knowing a specific language’s syntax is worth less every day. Understanding the problems every language has to solve is worth more, and control flow is the most important of them.",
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
