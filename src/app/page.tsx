import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SITE_URL } from '@/src/lib/site';
import Hero from '@/src/components/Hero';
import AudienceSections from '@/src/components/AudienceSections';
import CommunityStatsSection from '@/src/components/CommunityStatsSection';
import CommunityStatsSkeleton from '@/src/components/CommunityStatsSkeleton';
import Community from '@/src/components/Community';
import ReadingPlans from '@/src/components/ReadingPlans';
import Features from '@/src/components/Features';
import HowItWorks from '@/src/components/HowItWorks';
import AdoptionSection from '@/src/components/AdoptionSection';
import AdoptionSkeleton from '@/src/components/AdoptionSkeleton';
import DownloadSection from '@/src/components/DownloadSection';
import FloatingDownload from '@/src/components/FloatingDownload';

export const revalidate = 600;

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AudienceSections />
      <Suspense fallback={<CommunityStatsSkeleton />}>
        <CommunityStatsSection />
      </Suspense>
      <Suspense fallback={<AdoptionSkeleton />}>
        <AdoptionSection />
      </Suspense>
      <Community />
      <ReadingPlans />
      <Features />
      <HowItWorks />
      <DownloadSection />
      <FloatingDownload />
    </main>
  );
}
