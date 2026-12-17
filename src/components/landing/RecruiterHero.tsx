import Link from 'next/link';
import { person, contact } from '@/content/site';
import { EnterExperienceButton } from './ImmersiveGate';
import { HeroParallax } from './HeroMotion';
import LaughingManMark from './LaughingManMark';
import s from './hero.module.css';

const profiles = [
  { label: 'Email', handle: person.email, href: contact.email },
  { label: 'LinkedIn', handle: 'in/jason-urbina', href: contact.linkedin, external: true },
  { label: 'GitHub', handle: 'jnurbina', href: contact.github, external: true },
];

/** Server-rendered first screen: everything a recruiter needs, before any 3D loads. */
export default function RecruiterHero() {
  return (
    <main id="hero" className={s.hero}>
      <HeroParallax targetId="hero" />

      {/* Environment: everything here is decoration, layered far to near. */}
      <div className={s.scene} aria-hidden="true">
        <div className={s.sky} />
        <div className={s.stars} />
        <div className={s.far}>
          <div className={s.halo} />
          <div className={s.emblem}>
            <LaughingManMark faceSpin={false} decorative pathId="heroRing" className={s.emblemSvg} />
          </div>
        </div>
        <div className={s.floor}>
          <div className={s.grid} />
        </div>
        {/* Above the ground so it softens the horizon line and veils the emblem's base. */}
        <div className={s.horizonHaze} />
        <div className={s.spill} />
        <div className={s.fog} />
        <div className={s.vignette} />
        <div className={s.grain} />
      </div>

      <div className={s.copy}>
        <h1 className={s.name}>
          <span className={s.line}><span>Jason</span></span>
          <span className={s.line}><span>Urbina</span></span>
        </h1>

        <p className={s.role}>{person.title}</p>
        <p className={s.pitch}>{person.pitch}</p>

        <div className={s.actions}>
          <a className={s.primary} href={contact.resume} download="Jason-Urbina-Resume.pdf">
            Download résumé <span className={s.fileType}>PDF</span>
          </a>

          <ul className={s.profiles} aria-label="Contact">
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={s.profile}
                >
                  <span className={s.profileLabel}>{p.label}</span>
                  <span className={s.profileHandle}>{p.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.paths}>
          <EnterExperienceButton className={s.enter}>Enter the 3D portfolio</EnterExperienceButton>
          <Link href="/quick" className={s.quick}>
            Quick view, no 3D
          </Link>
        </div>
        <p className={s.note}>The 3D portfolio has achievements to find. Sound stays off until you turn it on.</p>
      </div>
    </main>
  );
}
