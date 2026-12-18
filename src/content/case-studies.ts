export interface CaseStudy {
  id: string;
  title: string;
  context: string; // company / timeframe
  problem: string;
  role: string;
  stack: string[];
  outcome: string; // lead with the metric when there is one
  link?: { label: string; href: string };
  /** Screenshots (the portal is private, so screenshots stand in for a live link). */
  images?: { src: string; alt: string }[];
}

const BLOB = 'https://bizi8uwyyyejujyu.public.blob.vercel-storage.com/portfolio';

export const caseStudies: CaseStudy[] = [
  {
    id: 'tnsf-portal',
    title: 'Operations portal for a field-services company',
    context: 'Tech In SF, 2023 to now. Private internal tool.',
    problem:
      'Field techs, sales and managers ran the business across spreadsheets and separate apps: time reports, quotes, jobs, leads, reimbursements, maintenance tracking and inventory. Nothing shared one login or one source of truth.',
    role:
      'Architected the platform and led the team that built it, from data model and permissions through UI, QA and release process.',
    stack: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'MongoDB', 'Role-based access control', 'Multi-tenant'],
    outcome:
      'One portal for day-to-day operations, with role-aware views per team. Engineers got the tooling to ship it safely: a staging environment, production-to-staging data copies behind automatic snapshots, and an in-app support widget that files tickets with console logs attached, all tracked on a built-in ticket board.',
    images: [
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-02-04%20173328.png`, alt: 'Submitted ticket tracker with filters for environment, assignee, priority and status' },
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-02-04%20173452.png`, alt: 'Database dev tools on staging: copy production or dev data to staging, with manual snapshots' },
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-01-27%20193608.png`, alt: 'In-app support widget with AI assistant, ticket form that attaches console logs, and dev logs' },
    ],
  },
  {
    id: 'ai-delivery',
    title: 'AI-augmented delivery and the MIRA assistant',
    context: 'Tech In SF, 2023 to now',
    problem:
      'A small team was carrying a growing client and internal workload. Repetitive build, QA and support work was the bottleneck.',
    role:
      'Designed the AI workflow end to end: prompt chains for scaffolding and review, QA bots, internal copilots, and MIRA, an assistant built into the portal’s support widget so staff get help where they work.',
    stack: ['LLM prompt chaining', 'QA automation', 'Internal copilots', 'React', 'TypeScript', 'Node.js'],
    outcome: 'Cut project time-to-delivery by 50% across the team.',
  },
  {
    id: 'webflow-system',
    title: 'Design system and templating engine for client sites',
    context: 'Tech In SF, client work',
    problem:
      'Every client site started from scratch, so quality and launch time varied with whoever built it.',
    role:
      'Built a Webflow-based design system and templating engine, plus the SOPs and stack-selection process the team used to pick the right setup per project.',
    stack: ['Webflow', 'Design systems', 'Component templates', 'SOPs'],
    outcome:
      'Consistent, faster launches on a shared foundation, shipped for clients including Tidewater Capital, Atombeam and AriLaw.',
    link: { label: 'See Tidewater Capital', href: 'https://www.tidewatercap.com/' },
    images: [
      { src: `${BLOB}/tnsf/tidewatercap/Screenshot%202026-02-04%20172203.png`, alt: 'Tidewater Capital website' },
      { src: `${BLOB}/tnsf/atombeamtech/Screenshot%202026-02-04%20171449.png`, alt: 'Atombeam website' },
      { src: `${BLOB}/tnsf/arilaw/Screenshot%202026-02-04%20171535.png`, alt: 'AriLaw website' },
    ],
  },
  {
    id: 'onejas',
    title: 'This portfolio: immersive 3D that still loads fast',
    context: 'Personal project, onejas.one',
    problem:
      'A WebGL portfolio with sound, achievements and mini-games took around 10 seconds to load and showed recruiters nothing until they clicked in.',
    role: 'Design and engineering, end to end.',
    stack: ['Next.js', 'React Three Fiber', 'three.js', 'TypeScript', 'Web Audio', 'Convex'],
    outcome:
      'Server-rendered first screen with the 3D experience loaded on demand: largest contentful paint 0.9s on mobile, Lighthouse 100 for accessibility, best practices and SEO, zero layout shift. Audio went from a 32MB download to 2.3MB, fetched only when sound is turned on.',
    link: { label: 'Enter the 3D portfolio', href: '/?enter' },
  },
];
