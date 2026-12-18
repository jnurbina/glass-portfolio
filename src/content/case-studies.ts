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
    title: 'Cross-division operations portal',
    context: 'Tech In SF, 2023 to now. Private internal tool.',
    problem:
      'Tech In SF runs separate IT, Hardware and AI divisions for residential and business clients. Each team tracked time, quotes, jobs, leads, reimbursements, maintenance and inventory in its own spreadsheets and apps, with no shared login or source of truth.',
    role:
      'Architected the platform and led the team that built it, from the data model and permissions through UI, QA and releases. Ran it like a product: sprint planning, triage, standups and retros.',
    stack: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'MongoDB', 'Role-based access control', 'Multi-tenant'],
    outcome:
      'Day-to-day work that took about 20 hours a week now takes under 2. One portal serves every division, with a growing set of modules configured per division and workflow, and tenancy that separates both divisions and client companies. Engineers ship it safely with a staging environment, production-to-staging data copies behind automatic snapshots, and an in-app support widget that files tickets with console logs attached.',
    images: [
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-02-04%20173328.png`, alt: 'Submitted ticket tracker with filters for environment, assignee, priority and status' },
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-02-04%20173452.png`, alt: 'Database dev tools on staging: copy production or dev data to staging, with manual snapshots' },
      { src: `${BLOB}/tnsf/tnsf-internal-tooling/Screenshot%202026-01-27%20193608.png`, alt: 'In-app support widget with AI assistant, ticket form that attaches console logs, and dev logs' },
    ],
  },
  {
    id: 'engineering-team',
    title: 'Building Tech In SF’s first engineering team',
    context: 'Tech In SF, IS Division Manager, 2023 to now',
    problem:
      'The company had no in-house engineering. Client sites and internal tools were outsourced or done ad hoc.',
    role:
      'The IS Division Manager role was created for me. I interviewed and hired the first developers, then assigned people to client and internal projects by difficulty, capacity and deadline, while still shipping code and running the team’s planning, triage, standups and retros.',
    stack: ['Hiring', 'Project delegation', 'Agile ceremonies', 'SOPs and stack selection', 'Distributed team'],
    outcome:
      'Grew from 2 developers to a team of 8 including me: five in-house and three in the Philippines, working from shared SOPs and a standard stack-selection process.',
  },
  {
    id: 'ai-delivery',
    title: 'AI-augmented delivery',
    context: 'Tech In SF, 2023 to now',
    problem:
      'A small team was carrying a growing load of client and internal work. Repetitive build, QA and support tasks were the bottleneck.',
    role:
      'Designed the team’s AI workflow: prompt chains for scaffolding and review, QA bots and internal copilots. Brought MIRA, a multimodal AI service, into the portal’s support widget, where staff use it for how-to questions, client-project questions and raising tickets for internal or client work.',
    stack: ['LLM prompt chaining', 'QA automation', 'Internal copilots', 'MIRA (multimodal AI service)', 'React', 'TypeScript'],
    outcome: 'Cut project time-to-delivery by 50% across the team.',
  },
  {
    id: 'webflow-system',
    title: 'Faster client sites: Webflow first, then code',
    context: 'Tech In SF, client work',
    problem:
      'Every client site started from scratch, so scaffolding alone took anywhere from a full day to three days, and quality varied with whoever built it.',
    role:
      'Built a Webflow-based design system and templating engine. Sites start there, then get exported and finished by hand or with AI-assisted development. Wrote the SOPs and stack-selection process the team follows per project.',
    stack: ['Webflow', 'Design systems', 'Component templates', 'Hand and AI-assisted code', 'SOPs'],
    outcome:
      'An initial layout and design now takes under a couple of hours instead of one to three days, with faster delivery overall. Shipped for clients including Tidewater Capital, Atombeam and AriLaw.',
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
