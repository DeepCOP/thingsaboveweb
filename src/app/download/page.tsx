import type { Metadata } from 'next';
import DownloadSection from '@/src/components/DownloadSection';
import { isBetaSite } from '@/src/lib/site-channel';
import { SITE_URL } from '@/src/lib/site';

export const metadata: Metadata = isBetaSite
  ? {
      title: 'Download Beta | Things Above',
      description: 'Download the latest Things Above beta for iOS through TestFlight or Android.',
      alternates: { canonical: `${SITE_URL}/download` },
    }
  : {
      title: 'Download Things Above',
      description: 'Download Things Above for iPhone, iPad, and Android.',
      alternates: { canonical: `${SITE_URL}/download` },
    };

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-stone-50 dark:bg-stone-900">
      <DownloadSection />
    </main>
  );
}
