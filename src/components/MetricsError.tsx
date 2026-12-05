import { AlertCircle } from 'lucide-react';

// Shown in place of stats or charts when the adoption metrics fail to load, so visitors never
// see zeros that look like real numbers. Directive-free so server and client components can use it.
export default function MetricsError({ className = '' }: { className?: string }) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/80 px-6 py-8 text-center dark:border-amber-900/60 dark:bg-amber-950/20 ${className}`}>
      <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
      <div>
        <p className="font-semibold text-neutral-900 dark:text-white">
          We couldn&rsquo;t load the latest numbers
        </p>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
          Please check back in a few minutes.
        </p>
      </div>
    </div>
  );
}
