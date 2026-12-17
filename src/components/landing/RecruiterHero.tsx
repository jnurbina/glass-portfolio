import Link from 'next/link';
import { FaFilePdf, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { person, contact } from '@/content/site';
import LaughingManMark from './LaughingManMark';
import { EnterExperienceButton } from './ImmersiveGate';

const contactButtons = [
  { label: 'Resume', sub: 'PDF', href: contact.resume, icon: FaFilePdf, primary: true, download: true },
  { label: 'Email', sub: person.email, href: contact.email, icon: FaEnvelope },
  { label: 'LinkedIn', href: contact.linkedin, icon: FaLinkedin, external: true },
  { label: 'GitHub', href: contact.github, icon: FaGithub, external: true },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300';

/** Server-rendered, no-JS-required first screen for recruiters and hiring managers. */
export default function RecruiterHero() {
  return (
    <main
      id="main"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050a19] text-white"
      style={{ backgroundImage: 'radial-gradient(circle at 78% 45%, #0b2a3d 0%, #050a19 60%)' }}
    >
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[1.25fr_1fr] md:px-10">
        <section aria-labelledby="hero-name" className="order-2 md:order-1">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-cyan-300/80">onejas.one</p>
          <h1 id="hero-name" className="text-5xl font-bold leading-none tracking-tight md:text-7xl">
            {person.name}
          </h1>
          <p className="mt-4 text-lg text-cyan-300 md:text-2xl">{person.title}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">{person.pitch}</p>

          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Contact and resume">
            {contactButtons.map(({ label, sub, href, icon: Icon, primary, download, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(download ? { download: 'Jason-Urbina-Resume.pdf' } : {})}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${focusRing} ${
                    primary
                      ? 'border-cyan-300 bg-cyan-300 text-[#050a19] hover:bg-white hover:border-white'
                      : 'border-white/20 bg-white/5 text-white hover:border-cyan-300/70 hover:bg-cyan-300/10'
                  }`}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {sub && <span className={`hidden font-normal sm:inline ${primary ? 'text-[#050a19]/70' : 'text-white/50'}`}>{sub}</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <EnterExperienceButton
              className={`group inline-flex items-center gap-3 rounded-lg border border-cyan-300/60 px-5 py-3 font-mono text-sm uppercase tracking-widest text-cyan-200 transition-colors hover:bg-cyan-300/10 hover:text-white ${focusRing}`}
            >
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">▶</span>
              Enter the 3D experience
            </EnterExperienceButton>
            <Link
              href="/quick"
              className={`font-mono text-sm uppercase tracking-widest text-white/60 underline-offset-4 hover:text-white hover:underline ${focusRing}`}
            >
              Skip intro · Quick view →
            </Link>
          </div>
          <p className="mt-3 text-xs text-white/40">Interactive WebGL portfolio with achievements. Sound stays off until you turn it on.</p>
        </section>

        <div className="order-1 flex justify-center md:order-2">
          <LaughingManMark
            quote="I remember the future."
            pathId="heroRingPath"
            cropped
            className="h-auto w-[min(44vw,180px)] md:w-[min(34vw,400px)]"
          />
        </div>
      </div>
    </main>
  );
}
