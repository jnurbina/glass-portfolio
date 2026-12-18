import type { Metadata } from 'next';
import Link from 'next/link';
import { person, contact, bio } from '@/content/site';
import { experienceData } from '@/lib/experience-data';
import { caseStudies } from '@/content/case-studies';
import h from '@/components/landing/hero.module.css';
import s from './quick.module.css';

export const metadata: Metadata = {
  title: `Quick view — ${person.name}, ${person.shortTitle}`,
  description: `${person.pitch} Experience, selected work and contact for ${person.name}.`,
  alternates: { canonical: '/quick' },
};

const profiles = [
  { label: 'Email', handle: person.email, href: contact.email },
  { label: 'LinkedIn', handle: 'in/jason-urbina', href: contact.linkedin, external: true },
  { label: 'GitHub', handle: 'jnurbina', href: contact.github, external: true },
];

/** Lightweight, fully server-rendered version of the portfolio. No WebGL, no audio. */
export default function QuickView() {
  return (
    <div className={`${h.hero} ${h.static} ${s.page}`}>
      <a href="#content" className={s.skip}>Skip to content</a>

      <header className={s.header}>
        <h1 className={s.name}>{person.name}</h1>
        <p className={h.role}>{person.title}</p>
        <p className={h.pitch}>{person.pitch}</p>
        <p className={s.location}>{person.location}</p>

        <div className={h.actions}>
          <a className={h.primary} href={contact.resume} download="Jason-Urbina-Resume.pdf">
            Download résumé <span className={h.fileType}>PDF</span>
          </a>
          <ul className={h.profiles} aria-label="Contact">
            {profiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={h.profile}>
                  <span className={h.profileLabel}>{p.label}</span>
                  <span className={h.profileHandle}>{p.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Link href="/?enter" className={`${h.enter} ${s.enterLink}`}>
          Enter the 3D portfolio
        </Link>
      </header>

      <main id="content" className={s.main}>
        <section aria-labelledby="about" className={s.section}>
          <h2 id="about" className={s.h2}>About</h2>
          <div className={s.prose}>
            {bio.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>

        {caseStudies.length > 0 && (
          <section aria-labelledby="work" className={s.section}>
            <h2 id="work" className={s.h2}>Selected work</h2>
            <div className={s.cases}>
              {caseStudies.map((cs) => (
                <article key={cs.id} className={s.case}>
                  <h3 className={s.h3}>{cs.title}</h3>
                  <p className={s.meta}>{cs.context}</p>
                  <dl className={s.caseFacts}>
                    <dt>Problem</dt><dd>{cs.problem}</dd>
                    <dt>My role</dt><dd>{cs.role}</dd>
                    <dt>Stack</dt><dd>{cs.stack.join(', ')}</dd>
                    <dt>Outcome</dt><dd>{cs.outcome}</dd>
                  </dl>
                  {cs.images && cs.images.length > 0 && (
                    <ul className={s.shots}>
                      {cs.images.map((img) => (
                        <li key={img.src}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                        </li>
                      ))}
                    </ul>
                  )}
                  {cs.link && (
                    <a
                      href={cs.link.href}
                      {...(cs.link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={s.textLink}
                    >
                      {cs.link.label}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="experience" className={s.section}>
          <h2 id="experience" className={s.h2}>Experience</h2>
          <ol className={s.timeline}>
            {experienceData.map((job) => (
              <li key={job.id} className={s.role}>
                <p className={s.period}>{job.period}</p>
                <div>
                  <h3 className={s.h3}>{job.title}</h3>
                  <p className={s.company}>{job.company}</p>
                  <ul className={s.highlights}>
                    {job.highlights.map((hl) => (
                      <li key={hl.slice(0, 32)}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact" className={s.section}>
          <h2 id="contact" className={s.h2}>Contact</h2>
          <p className={s.prose}>
            The best way to reach me is email:{' '}
            <a href={contact.email} className={s.textLink}>{person.email}</a>
          </p>
        </section>
      </main>
    </div>
  );
}
