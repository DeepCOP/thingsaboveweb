import { ArrowRight, BookOpen, MessagesSquare } from 'lucide-react';
import Link from 'next/link';
import { isBetaSite } from '@/src/lib/site-channel';

const audiences = [
  {
    id: 'new-believers',
    icon: BookOpen,
    title: 'New to faith? You don’t have to work it out alone.',
    description:
      'Read one short passage a day, starting with the Gospel of John. Ask questions, write down what stands out, and read alongside a friend who has been at it longer.',
    cta: 'Start reading in the app',
  },
  {
    id: 'share-your-faith',
    icon: MessagesSquare,
    title: 'Want to share your faith? Start by reading together.',
    description:
      'Invite a friend to read John with you. It takes 21 days, one chapter a day, and it’s an easy way into the conversations that matter.',
    cta: 'Read John with a friend',
  },
];

const summary = isBetaSite
  ? 'Things Above is a free Bible reading and group devotional app, now in beta testing on iPhone and Android.'
  : 'Things Above is a free Bible reading and group devotional app for iPhone and Android.';

// Rendered without entrance animations so the copy is visible to crawlers that don't scroll.
export default function AudienceSections() {
  return (
    <section className="bg-white py-20 dark:bg-neutral-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {audiences.map((audience) => (
            <article
              key={audience.id}
              id={audience.id}
              className="flex scroll-mt-24 flex-col items-start rounded-2xl border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-700 dark:bg-neutral-800">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                <audience.icon
                  className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <h2 className="text-2xl font-bold leading-tight text-neutral-900 dark:text-white sm:text-3xl">
                {audience.title}
              </h2>
              <p className="mb-6 mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
                {audience.description}
              </p>
              <a
                href="#download"
                className="mt-auto inline-flex items-center gap-2 font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
                {audience.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            What is Things Above?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            {summary} Groups follow the same plan, share reflections and see each other&rsquo;s
            progress. It has no subscription. Its beliefs are set out in its{' '}
            <Link
              href="/statement-of-faith"
              className="font-medium text-emerald-700 underline underline-offset-4 dark:text-emerald-400">
              statement of faith
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
