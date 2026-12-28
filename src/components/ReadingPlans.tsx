import { ArrowRight } from 'lucide-react';

// Titles and lengths match plans published in the app; update both together.
const plans = [
  {
    title: 'John in 21 Days',
    days: 21,
    description: 'Meet Jesus through the Gospel of John. The best place to start if you’re new.',
  },
  {
    title: 'Mark in 16 Days',
    days: 16,
    description:
      'The shortest Gospel: a fast-moving account of Jesus’ life, death and resurrection.',
  },
  {
    title: 'Acts in 28 Days',
    days: 28,
    description: 'See how the first church began and how the good news spread.',
  },
  {
    title: 'Romans in 16 Days',
    days: 16,
    description: 'Paul’s letter explaining the gospel, grace and life in the Spirit.',
  },
  {
    title: 'Proverbs in 31 Days',
    days: 31,
    description: 'Practical wisdom for everyday life, one chapter for each day of the month.',
  },
];

// Rendered without entrance animations so the copy is visible to crawlers that don't scroll.
export default function ReadingPlans() {
  return (
    <section id="reading-plans" className="bg-neutral-50 py-24 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl">
            Bible Reading Plans
            <span className="mt-2 block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text pb-1 text-transparent">
              to Start With
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">
            Read one chapter a day, on your own or with friends. These are five of the more than 100
            free plans in the app.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {plans.map((plan) => (
            <li
              key={plan.title}
              className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {plan.days} days
              </p>
              <h3 className="mt-2 text-lg font-semibold text-neutral-900 dark:text-white">
                {plan.title}
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-300">
                {plan.description}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center">
          <a
            href="#download"
            className="inline-flex items-center gap-2 font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
            Get the app to start a plan
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
