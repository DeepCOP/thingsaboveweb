import Link from 'next/link';

export type PlanDay = {
  passage: string;
  why: string;
  question: string;
  /** Optional prompt to share what you are reading with someone. */
  tellSomeone?: { text: string; href: string; linkText: string };
};

export default function PlanDays({ days }: { days: PlanDay[] }) {
  return (
    <ol className="!list-none !space-y-4 !pl-0">
      {days.map((day, index) => (
        <li
          key={day.passage}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-700 dark:bg-neutral-800">
          <h3 className="!mt-0">
            <span className="text-emerald-700 dark:text-emerald-400">Day {index + 1}:</span>{' '}
            {day.passage}
          </h3>
          <p className="!my-2">{day.why}</p>
          <p className="!my-2">
            <strong>Think about:</strong> {day.question}
          </p>
          {day.tellSomeone && (
            <p className="!mb-0 !mt-3">
              <strong>Tell someone:</strong> {day.tellSomeone.text}{' '}
              <Link href={day.tellSomeone.href}>{day.tellSomeone.linkText}</Link>.
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
