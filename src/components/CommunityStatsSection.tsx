import CommunityStats from '@/src/components/CommunityStats';
import { getAdoptionMetrics } from '@/src/lib/adoption';

export default async function CommunityStatsSection() {
  const { stats } = await getAdoptionMetrics();

  return <CommunityStats stats={stats} />;
}
