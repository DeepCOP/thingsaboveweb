import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.whereToStart);

const readingOrder = [
  {
    passage: 'John',
    why: 'Meet Jesus: who he is, what he said and why he came.',
    length: '21 days',
  },
  {
    passage: 'Acts',
    why: 'See how the first church began and how the good news spread.',
    length: '28 days',
  },
  {
    passage: 'Philippians',
    why: 'A short, warm letter about everyday Christian life.',
    length: '4 days',
  },
  {
    passage: 'Genesis 1 to 12',
    why: 'Go back to the beginning: creation, what went wrong, and God’s promise to Abraham.',
    length: '12 days',
  },
  {
    passage: 'Romans',
    why: 'A fuller explanation of the gospel. It’s easier once you know the story.',
    length: '16 days',
  },
];

export default function WhereToStartPage() {
  return (
    <GuideLayout
      guide={guides.whereToStart}
      eyebrow="New believers"
      answer="Start with the Gospel of John. John says he wrote it so that readers would believe in Jesus (John 20:31), and its 21 chapters take about three weeks at one a day. After John, read Acts to see how the first church began, then Philippians for everyday Christian life. Add a psalm whenever you want help praying."
      nextStep={{
        title: 'Start today with John 1',
        description:
          'Follow our free 30-day plan: all of John, then nine more chapters, with one question a day. You can read it on this site without signing up.',
        href: guides.newBelieverPlan.path,
        cta: 'See the 30-day plan',
      }}>
      <h2>In what order should I read the Bible the first time?</h2>
      <p>
        Read John, Acts, Philippians, Genesis 1 to 12, then Romans. The Bible is a collection of 66
        books, so you don’t have to start at page one. At one chapter a day, this order takes about
        twelve weeks.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Read</th>
              <th scope="col">Why</th>
              <th scope="col">How long</th>
            </tr>
          </thead>
          <tbody>
            {readingOrder.map((book) => (
              <tr key={book.passage}>
                <th scope="row">{book.passage}</th>
                <td>{book.why}</td>
                <td className="whitespace-nowrap">{book.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How long should I read each day?</h2>
      <p>
        Ten minutes is plenty. Most chapters of John take about five minutes to read, which leaves
        time to think and pray. Pick a time you already have, such as breakfast or your commute, and
        keep it small enough to do on a busy day.
      </p>

      <h2>Which Bible translation is easiest to read?</h2>
      <p>
        The New Living Translation (NLT) is one of the easiest for a first-time reader. All of these
        are widely used, so choose the one you’ll keep reading:
      </p>
      <ul>
        <li>
          <strong>NLT:</strong> clear, everyday English. It focuses on the meaning of each phrase,
          so it’s less word-for-word.
        </li>
        <li>
          <strong>NIV:</strong> a balance between easy reading and staying close to the original
          wording. Many churches use it.
        </li>
        <li>
          <strong>ESV:</strong> closer to word-for-word, which helps with detailed study. Some
          sentences are harder to follow.
        </li>
      </ul>
      <p>
        If you’re going to a church, using the same translation makes it easier to follow along.
      </p>

      <h2>What if I don’t understand what I’m reading?</h2>
      <p>
        Keep going, because you don’t need to understand every verse to learn from a chapter. Ask
        three questions of any passage:
      </p>
      <ol>
        <li>What does this tell me about God?</li>
        <li>What does it tell me about people?</li>
        <li>Is there something here to trust, thank God for or do?</li>
      </ol>
      <p>
        Write down whatever is still puzzling you, and ask a Christian friend, a small group leader
        or a pastor. They’ve probably wondered about it too. If you’ve only just become a Christian,
        see <Link href={guides.newBelievers.path}>what to do in your first week</Link>.
      </p>

      <h2>What if I miss a day?</h2>
      <p>
        Pick up where you left off. Don’t try to catch up, and don’t start again from the beginning.
        Many people stop here because they feel they’ve failed, but a 21-day book that takes you 35
        days is still a book you’ve read.
      </p>

      <h2>Should I read the Bible alone or with someone?</h2>
      <p>
        Both help, but reading with someone makes it easier to keep going and gives you a person to
        ask. Agree on the same chapter each day and send each other one thing you noticed. You can
        do that by text, or follow the same plan together in{' '}
        <Link href="/download">the free Things Above app</Link>, which includes John in 21 Days.
      </p>
    </GuideLayout>
  );
}
