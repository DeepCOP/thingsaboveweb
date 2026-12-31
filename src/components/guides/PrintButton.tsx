'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-800 print:hidden">
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print this plan
    </button>
  );
}
