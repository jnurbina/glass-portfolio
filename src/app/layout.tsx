import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { AchievementProvider } from '@/hooks/use-achievement-state';
import { Toaster } from '@/components/ui/sonner';
import { ConvexClientProvider } from '@/components/ConvexClientProvider';
import { SITE_URL, person, contact } from '@/content/site';

const title = `${person.name} — ${person.shortTitle}`;
const description =
  'Senior front-end engineer specializing in UI architecture, React/TypeScript platforms, design systems, performance and accessibility. Previously Apple, Williams Sonoma and Samsung Research. Based in San Francisco.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: person.name,
  authors: [{ name: person.name, url: SITE_URL }],
  keywords: [
    'Senior Software Engineer',
    'Front-End Engineer',
    'UI Architecture',
    'React',
    'TypeScript',
    'Next.js',
    'Design Systems',
    'three.js',
    'San Francisco',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: person.name,
    title,
    description,
    firstName: 'Jason',
    lastName: 'Urbina',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050a19',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.title,
  description: person.pitch,
  url: SITE_URL,
  image: person.avatarUrl,
  email: `mailto:${person.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'San Francisco', addressRegion: 'CA', addressCountry: 'US' },
  sameAs: [contact.linkedin, contact.github],
  knowsAbout: ['Front-end engineering', 'UI architecture', 'React', 'TypeScript', 'Design systems', 'Web performance', 'Accessibility', 'WebGL / three.js'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Inter Variable', system-ui, sans-serif" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ConvexClientProvider>
          <AchievementProvider>
            {children}
            <Toaster />
          </AchievementProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
