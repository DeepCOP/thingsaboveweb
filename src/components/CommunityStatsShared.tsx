// Shared by the client stats grid and its server-rendered skeleton, so it must stay directive-free.

export const statsSectionClassName =
  'relative bg-gradient-to-b from-white to-emerald-50/60 py-12 dark:from-neutral-900 dark:to-neutral-950 sm:py-16';

export const statsGridClassName = 'mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3';

export const statCardClassName =
  'rounded-2xl border border-emerald-200/80 bg-white/90 px-4 py-5 text-center shadow-[0_18px_50px_-34px_rgba(16,185,129,0.35)] backdrop-blur dark:border-emerald-900/70 dark:bg-white/5 sm:px-6 sm:py-6';

export function CommunityStatsHeading() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
        Growing in Faith Together
      </h2>
      <p className="mt-2 text-base text-neutral-600 dark:text-neutral-300 sm:text-lg">
        One community. One day at a time.
      </p>
    </div>
  );
}
