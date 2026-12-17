import localFont from 'next/font/local';

// Self-hosted with next/font so they're preloaded and get metric-matched fallbacks
// (no layout shift when the big display name swaps in).
export const shoulders = localFont({
  src: '../../node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-shoulders',
  display: 'swap',
});

export const hyper = localFont({
  src: '../../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-hyper',
  display: 'swap',
});
