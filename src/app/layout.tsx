import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/src/components/theme-provider';
import QueryProvider from '@/src/lib/queryClient';
import { AuthProvider } from '@/src/state/AuthContext';
import Navigation from '@/src/components/Navigation';
import Footer from '../components/Footer';
import { isBetaSite } from '@/src/lib/site-channel';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Things Above: Free Bible App for New Believers & Groups',
  description:
    'Start reading the Bible with people you trust. Free daily plans for new believers, friends and small groups, with shared reflections. iPhone and Android.',
  robots: {
    index: !isBetaSite,
    follow: true,
  },
  openGraph: {
    images: [
      {
        url: '/assets/icons/icon.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: '/assets/icons/icon.png',
      },
    ],
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://thingsabove.life'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className + ' pt-20'}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <AuthProvider>
            <QueryProvider>
              <Navigation />
              {children}
            </QueryProvider>
          </AuthProvider>
        </ThemeProvider>
        <Footer />
      </body>
    </html>
  );
}
