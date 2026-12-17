/**
 * Single source of truth for identity + contact info.
 * Used by the recruiter hero, /quick, the 3D panes, metadata and JSON-LD.
 */

export const SITE_URL = 'https://onejas.one';

export const person = {
  name: 'Jason Urbina',
  title: 'Senior Software Engineer — Front-End & UI Architecture',
  shortTitle: 'Senior Software Engineer',
  pitch:
    'I build fast, accessible front-ends and design systems, from enterprise React/TypeScript platforms to interactive 3D on the web.',
  location: 'San Francisco, CA',
  avatarUrl: 'https://bizi8uwyyyejujyu.public.blob.vercel-storage.com/portfolio/profile.jfif',
  // Swap to jason@onejas.one once Porkbun email forwarding is live.
  email: 'jnurbina@gmail.com',
};

export const contact = {
  email: `mailto:${person.email}`,
  linkedin: 'https://linkedin.com/in/jason-urbina',
  github: 'https://github.com/jnurbina',
  resume:
    'https://bizi8uwyyyejujyu.public.blob.vercel-storage.com/portfolio/2026_resume_jason_urbina.pdf',
};

export const bio = {
  // Primary positioning first; creative/audio work stays as the secondary hook.
  paragraphs: [
    'I’m a senior front-end engineer with 10+ years building production UI at companies like Apple, Williams Sonoma and Samsung Research, and most recently leading engineering at Tech In SF.',
    'I focus on UI architecture: component systems, React/TypeScript platforms, and performance and accessibility that hold up under real-world constraints. I like owning the path from design intent to shipped, measurable product.',
    'Outside of product work I build interactive 3D and audio experiments. This site is one of them.',
  ],
};
