import CommunityStats from '@/src/components/CommunityStats';
import { getAdoptionMetrics } from '@/src/lib/adoption';

export default async function CommunityStatsSection() {
  const metrics = await getAdoptionMetrics();

  return <CommunityStats stats={metrics?.stats ?? null} />;
}
