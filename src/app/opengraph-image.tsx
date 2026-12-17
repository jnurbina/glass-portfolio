import { ImageResponse } from 'next/og';
import { person } from '@/content/site';

export const alt = `${person.name} — ${person.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const CYAN = '#00defe';
const NAVY = '#050a19';

const tags = ['React', 'TypeScript', 'Next.js', 'Design Systems', 'three.js'];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: `radial-gradient(circle at 82% 50%, #0b2a3d 0%, ${NAVY} 55%)`,
          color: 'white',
          fontFamily: 'sans-serif',
          overflow: 'hidden',
        }}
      >
        {/* Ring motif from the loader */}
        <div
          style={{
            position: 'absolute',
            right: -90,
            top: 75,
            width: 480,
            height: 480,
            borderRadius: 9999,
            border: `10px solid ${CYAN}`,
            opacity: 0.85,
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: 135,
            width: 360,
            height: 360,
            borderRadius: 9999,
            border: `2px dashed ${CYAN}`,
            opacity: 0.45,
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 60,
            top: 225,
            width: 180,
            height: 180,
            borderRadius: 9999,
            background: CYAN,
            opacity: 0.12,
            display: 'flex',
          }}
        />

        {/* Copy */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 72px',
            width: 820,
            height: '100%',
          }}
        >
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, color: CYAN, textTransform: 'uppercase', marginBottom: 20 }}>
            onejas.one
          </div>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, lineHeight: 1, marginBottom: 20 }}>
            {person.name}
          </div>
          <div style={{ display: 'flex', fontSize: 36, color: 'rgba(255,255,255,0.88)', marginBottom: 28, lineHeight: 1.2 }}>
            {person.title}
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.62)', lineHeight: 1.4, marginBottom: 36 }}>
            {person.pitch}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {tags.map((t) => (
              <div
                key={t}
                style={{
                  display: 'flex',
                  fontSize: 20,
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: `1px solid rgba(0,222,254,0.5)`,
                  color: CYAN,
                  background: 'rgba(0,222,254,0.08)',
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
