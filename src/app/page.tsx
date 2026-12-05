import { Suspense } from 'react';
import Hero from '@/src/components/Hero';
import CommunityStatsSection from '@/src/components/CommunityStatsSection';
import CommunityStatsSkeleton from '@/src/components/CommunityStatsSkeleton';
import Community from '@/src/components/Community';
import Features from '@/src/components/Features';
import HowItWorks from '@/src/components/HowItWorks';
import AdoptionSection from '@/src/components/AdoptionSection';
import AdoptionSkeleton from '@/src/components/AdoptionSkeleton';
import DownloadSection from '@/src/components/DownloadSection';
import FloatingDownload from '@/src/components/FloatingDownload';

export const revalidate = 600;

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Suspense fallback={<CommunityStatsSkeleton />}>
        <CommunityStatsSection />
      </Suspense>
      <Suspense fallback={<AdoptionSkeleton />}>
        <AdoptionSection />
      </Suspense>
      <Community />
      <Features />
      <HowItWorks />
      <DownloadSection />
      <FloatingDownload />
    </main>
  );
}
