import Adoption from '@/src/components/Adoption';
import { getAdoptionMetrics } from '@/src/lib/adoption';
import { isBetaSite } from '@/src/lib/site-channel';

// The headline stats live in CommunityStatsSection near the top of the page; this section
// tells the longer-term growth story with the reader and plans-completed charts.

const plansChartCopy = {
  plansChartLabel: 'Plans completed',
  plansChartAriaLabel: 'Plans completed chart',
};

const adoptionCopy = isBetaSite
  ? {
      headlineStart: 'Our first beta testers',
      headlineAccent: 'are already reading',
      intro:
        'A small but growing group of early believers helping us shape the future of ThingsAbove, one day at a time.',
      chartLabel: 'Beta tester growth',
      chartAriaLabel: 'Beta tester growth chart',
      ...plansChartCopy,
      ctaPrompt: 'Want to be part of the beta?',
      ctaLabel: 'Join early access',
    }
  : {
      headlineStart: 'Our readers',
      headlineAccent: 'are already reading',
      intro:
        'Believers are building a steady Bible reading rhythm with ThingsAbove, one day at a time.',
      chartLabel: 'Reader growth',
      chartAriaLabel: 'Reader growth chart',
      ...plansChartCopy,
      ctaPrompt: 'Ready to build your daily rhythm?',
      ctaLabel: 'Create your account',
    };

export default async function AdoptionSection() {
  const { readerGrowthData, plansCompletedData, axisLabels, chartRangeLabel, avatars } =
    await getAdoptionMetrics();

  return (
    <Adoption
      readerGrowthData={readerGrowthData}
      plansCompletedData={plansCompletedData}
      axisLabels={axisLabels}
      chartRangeLabel={chartRangeLabel}
      avatars={avatars}
      copy={adoptionCopy}
    />
  );
}
