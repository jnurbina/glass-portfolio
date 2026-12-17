import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { AchievementProvider } from '@/hooks/use-achievement-state';
import { Toaster } from '@/components/ui/sonner';
import { ConvexClientProvider } from '@/components/ConvexClientProvider';

export const metadata: Metadata = {
  title: '1 J 1',
  description: 'Creative Code meets Audio Engineering',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Inter Variable', system-ui, sans-serif" }}>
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
