import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.startABibleStudy);

const runningOrder = [
  { time: '10 minutes', activity: 'Arrive, get a drink and catch up.' },
  { time: '5 minutes', activity: 'Pray briefly, then read the passage aloud. Share the reading.' },
  { time: '30 minutes', activity: 'Talk about the passage. Pick four or five questions.' },
  { time: '10 minutes', activity: 'Ask how each person can pray for the others, then pray.' },
  { time: '5 minutes', activity: 'Agree on the next passage, time and place. Finish on time.' },
];

export default function StartABibleStudyPage() {
  return (
    <GuideLayout
      guide={guides.startABibleStudy}
      eyebrow="Groups"
      answer="To start a Bible study with friends, invite three to six people, pick one short book such as Philippians or Mark, and agree to meet for four weeks. You don’t need to be an expert. Read the passage, ask what it says and what it means for you, and pray together."
      nextStep={{
        title: 'Keep your group reading between meetings',
        description:
          'In the free Things Above app, your group follows the same plan, shares reflections and sees each other’s progress.',
        href: '/download',
        cta: 'Get the free app',
      }}>
      <h2>How do I start a Bible study group?</h2>
      <ol>
        <li>
          <strong>Choose three to six people.</strong> That’s enough for a good conversation, and
          small enough for everyone to speak.
        </li>
        <li>
          <strong>Pick one short book.</strong> Philippians has four chapters, so it fits four
          weeks. Mark has 16, so read about four chapters a week or plan for longer.
        </li>
        <li>
          <strong>Agree on four weeks.</strong> People say yes more easily when there’s an end date.
          You can always carry on.
        </li>
        <li>
          <strong>Set a time and place.</strong> A kitchen table, a café or a video call all work.
        </li>
        <li>
          <strong>Read the passage yourself first.</strong> Note one thing you like and one thing
          you don’t understand.
        </li>
      </ol>

      <h2>A message to invite people</h2>
      <blockquote>
        Hey! I’m getting a few friends together to read Philippians, one chapter a week for four
        weeks. It’s an hour, very relaxed, and you don’t need to know the Bible. Want to join us?
      </blockquote>

      <h2>What do you do in a one-hour Bible study?</h2>
      <p>Read a passage, talk about it and pray. Here’s a simple running order:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">What to do</th>
            </tr>
          </thead>
          <tbody>
            {runningOrder.map((item) => (
              <tr key={item.activity}>
                <th scope="row" className="whitespace-nowrap">
                  {item.time}
                </th>
                <td>{item.activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Ten questions that work for any passage</h2>
      <ol>
        <li>What stood out to you?</li>
        <li>What’s happening here, in your own words?</li>
        <li>Who is speaking, and who are they speaking to?</li>
        <li>What comes just before and after this?</li>
        <li>Which words or ideas are repeated?</li>
        <li>What does this show us about God?</li>
        <li>What does it show us about people?</li>
        <li>What’s confusing or hard to accept?</li>
        <li>How does this connect to Jesus?</li>
        <li>What’s one thing you’ll do or remember this week?</li>
      </ol>

      <h2>How do I lead a Bible study if I’m not an expert?</h2>
      <p>
        Ask questions and keep things moving. You’re the host, not the teacher. Wait a few seconds
        after each question, because people need time to think. Thank people for their answers, and
        invite quieter members in without putting them on the spot.
      </p>
      <p>
        When nobody knows the answer, write the question down and ask a pastor before you next meet.
      </p>

      <h2>What if someone talks too much, or nobody talks?</h2>
      <p>
        If one person does most of the talking, say “Let’s hear from someone who hasn’t spoken yet.”
        If nobody talks, give everyone a minute to write something down, then go around the room.
      </p>

      <h2>How do we keep going between meetings?</h2>
      <p>
        Read a little each day and share one thought with the group. A group chat works, or you can
        follow the same reading plan in an app. If someone misses a week, send them the passage and
        tell them you’d love to see them next time.
      </p>

      <h2>Can we do this as a couple?</h2>
      <p>
        Yes, two people is enough. Try our{' '}
        <Link href={guides.couplesPlan.path}>14-day Bible reading plan for couples</Link>, which has
        one chapter and one question for each day.
      </p>
    </GuideLayout>
  );
}
