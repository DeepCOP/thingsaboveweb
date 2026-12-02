import {
  CommunityStatsHeading,
  statCardClassName,
  statsGridClassName,
  statsSectionClassName,
} from '@/src/components/CommunityStatsShared';

export default function CommunityStatsSkeleton() {
  return (
    <section aria-hidden="true" className={statsSectionClassName}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <CommunityStatsHeading />

        <div className={statsGridClassName}>
          {[0, 1, 2, 3, 4, 5].map((card) => (
            <div key={card} className={statCardClassName}>
              <div className="flex animate-pulse flex-col items-center">
                <div className="h-9 w-16 rounded-full bg-slate-200 dark:bg-slate-800 sm:h-11 sm:w-20" />
                <div className="mt-3 h-4 w-24 rounded-full bg-slate-200 dark:bg-slate-800 sm:w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
