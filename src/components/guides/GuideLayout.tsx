import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Guide } from '@/src/lib/guides';
import { SITE_URL } from '@/src/lib/site';

type GuideLayoutProps = {
  guide: Guide;
  eyebrow: string;
  /** The direct answer, shown straight after the heading. Aim for 40 to 60 words. */
  answer: ReactNode;
  /** The single next step at the end of the page. */
  nextStep: { title: string; description: string; href: string; cta: string };
  children: ReactNode;
};

const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

// Rendered on the server without entrance animations so all of the text is in the page source.
export default function GuideLayout({
  guide,
  eyebrow,
  answer,
  nextStep,
  children,
}: GuideLayoutProps) {
  const publisher = { '@type': 'Organization', name: 'Things Above', url: SITE_URL };
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: `${SITE_URL}${guide.path}`,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: publisher,
    publisher,
  };

  return (
    <main className="guide min-h-screen bg-white px-4 py-12 dark:bg-neutral-900 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="mx-auto max-w-3xl">
        <header>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-neutral-900 dark:text-white sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-neutral-700 dark:text-neutral-200">
            {answer}
          </p>
          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
            By Things Above · Updated{' '}
            <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> ·{' '}
            <Link href="/statement-of-faith" className="underline underline-offset-4">
              What we believe
            </Link>
          </p>
        </header>

        <div className="guide-body mt-10 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          {children}
        </div>

        <aside className="mt-14 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-700 dark:bg-neutral-800 print:hidden">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{nextStep.title}</h2>
          <p className="mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            {nextStep.description}
          </p>
          <Link
            href={nextStep.href}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-800">
            {nextStep.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </article>
    </main>
  );
}
