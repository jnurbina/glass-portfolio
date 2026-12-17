import type { Metadata } from 'next';
import Link from 'next/link';
import { FaFilePdf, FaEnvelope, FaLinkedin, FaGithub, FaArrowRight } from 'react-icons/fa';
import { person, contact, bio } from '@/content/site';
import { experienceData } from '@/lib/experience-data';
import { caseStudies } from '@/content/case-studies';

export const metadata: Metadata = {
  title: `Quick view — ${person.name}, ${person.shortTitle}`,
  description: `${person.pitch} Experience, selected work and contact for ${person.name}.`,
  alternates: { canonical: '/quick' },
};

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300';

const links = [
  { label: 'Resume (PDF)', href: contact.resume, icon: FaFilePdf },
  { label: person.email, href: contact.email, icon: FaEnvelope },
  { label: 'LinkedIn', href: contact.linkedin, icon: FaLinkedin },
  { label: 'GitHub', href: contact.github, icon: FaGithub },
];

/** Lightweight, fully server-rendered version of the portfolio. No WebGL, no audio. */
export default function QuickView() {
  return (
    <div className="min-h-screen bg-[#050a19] text-white/85">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cyan-300 focus:px-3 focus:py-2 focus:text-[#050a19]">
        Skip to content
      </a>

      <header className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{person.name}</h1>
          <p className="mt-3 text-lg text-cyan-300 md:text-xl">{person.title}</p>
          <p className="mt-4 text-base leading-relaxed text-white/70">{person.pitch}</p>
          <p className="mt-2 text-sm text-white/50">{person.location}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm hover:border-cyan-300/70 hover:bg-cyan-300/10 ${focusRing}`}
                >
                  <Icon aria-hidden="true" className="text-cyan-300" /> {label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/?enter" className={`mt-6 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-cyan-300 hover:text-white ${focusRing}`}>
            Enter the 3D experience <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="content" className="mx-auto max-w-3xl space-y-16 px-6 py-12">
        <section aria-labelledby="about">
          <h2 id="about" className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">About</h2>
          <div className="space-y-4 leading-relaxed">
            {bio.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>

        {caseStudies.length > 0 && (
          <section aria-labelledby="work">
            <h2 id="work" className="mb-6 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">Selected work</h2>
            <div className="space-y-8">
              {caseStudies.map((cs) => (
                <article key={cs.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-xl font-semibold text-white">{cs.title}</h3>
                  <p className="mt-1 text-sm text-white/50">{cs.context}</p>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div><dt className="font-semibold text-white">Problem</dt><dd>{cs.problem}</dd></div>
                    <div><dt className="font-semibold text-white">My role</dt><dd>{cs.role}</dd></div>
                    <div><dt className="font-semibold text-white">Stack</dt><dd>{cs.stack.join(' · ')}</dd></div>
                    <div><dt className="font-semibold text-white">Outcome</dt><dd>{cs.outcome}</dd></div>
                  </dl>
                  {cs.link && (
                    <a href={cs.link.href} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-white ${focusRing}`}>
                      {cs.link.label} <FaArrowRight aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="experience">
          <h2 id="experience" className="mb-6 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">Experience</h2>
          <ol className="space-y-8">
            {experienceData.map((job) => (
              <li key={job.id}>
                <h3 className="text-lg font-semibold text-white">
                  {job.title} <span className="text-white/50">· {job.company}</span>
                </h3>
                <p className="text-sm text-cyan-300/80">{job.period}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed">
                  {job.highlights.map((h) => (
                    <li key={h.slice(0, 32)}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact" className="border-t border-white/10 pt-10">
          <h2 id="contact" className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">Contact</h2>
          <p>
            Best way to reach me:{' '}
            <a href={contact.email} className={`text-cyan-300 underline underline-offset-4 hover:text-white ${focusRing}`}>{person.email}</a>
          </p>
        </section>
      </main>
    </div>
  );
}
