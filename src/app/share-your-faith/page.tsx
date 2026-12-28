import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.shareYourFaith);

export default function ShareYourFaithPage() {
  return (
    <GuideLayout
      guide={guides.shareYourFaith}
      eyebrow="Share your faith"
      answer="To share the gospel with a friend, listen first, ask if they’d like to hear what you believe, then explain it simply: God made us, we turned away from him, Jesus died and rose to bring us back, and we can trust him. Then invite them to read about Jesus with you."
      nextStep={{
        title: 'Read John with your friend',
        description:
          'Things Above is a free app for reading the Bible together. Start John in 21 Days, invite your friend, and share what you notice each day.',
        href: '/download',
        cta: 'Get the free app',
      }}>
      <h2>Five steps, with words you can use</h2>
      <p>
        “Gospel” means good news: the message about Jesus. These steps might happen in one
        conversation or over several months.
      </p>

      <h3>1. Listen first</h3>
      <p>Ask what your friend believes, and be interested in the answer. Don’t correct them.</p>
      <blockquote>“Did you grow up with any kind of faith? What do you make of it now?”</blockquote>

      <h3>2. Ask if they’d like to hear</h3>
      <p>Asking permission keeps it a conversation. If they say no, that’s fine.</p>
      <blockquote>“My faith has become important to me. Could I tell you why sometime?”</blockquote>

      <h3>3. Tell your story</h3>
      <p>
        Say briefly what has changed for you. Two or three minutes is enough. Our{' '}
        <Link href={guides.writeYourTestimony.path}>testimony template</Link> helps you prepare.
      </p>
      <blockquote>
        “I used to think I had to have everything together. Then I found out God already loved me.”
      </blockquote>

      <h3>4. Explain the gospel simply</h3>
      <p>Use your own words, and avoid church language your friend may not know.</p>
      <blockquote>
        “God made us to know him, but we’ve all turned away and gone our own way. Jesus died for our
        sins and rose again to bring us back. We can’t earn that. We can only trust him and receive
        it.”
      </blockquote>

      <h3>5. Invite them to read with you</h3>
      <p>
        You don’t need to have every answer. Reading about Jesus lets your friend meet him for
        themselves.
      </p>
      <blockquote>
        “Would you want to read some of it with me and tell me what you think?”
      </blockquote>

      <h2 id="invite" className="scroll-mt-24">
        An invitation you can copy and send
      </h2>
      <blockquote>
        I’ve been reading the book of John and would love to know what you think of it. Want to read
        it with me for a week? It’s about five minutes a day.
      </blockquote>
      <p>
        John has 21 chapters, so a week at one a day takes you through the first seven. If your
        friend is enjoying it, keep going.
      </p>

      <h2>Which Bible verses explain the gospel?</h2>
      <p>These six tell the story in order. The summaries are ours, so look up each one in full.</p>
      <ul>
        <li>
          <strong>Genesis 1:27:</strong> God made people in his own image.
        </li>
        <li>
          <strong>Romans 3:23:</strong> Everyone has sinned and falls short of God’s glory.
        </li>
        <li>
          <strong>Romans 5:8:</strong> God showed his love when Christ died for us while we were
          still sinners.
        </li>
        <li>
          <strong>1 Corinthians 15:3–4:</strong> Christ died for our sins, was buried, and rose on
          the third day.
        </li>
        <li>
          <strong>Ephesians 2:8–9:</strong> We’re saved by grace through faith. It’s God’s gift, not
          our work.
        </li>
        <li>
          <strong>Romans 10:9:</strong> Say that Jesus is Lord and believe God raised him, and you
          will be saved.
        </li>
      </ul>

      <h2>How do I share my faith without being pushy?</h2>
      <p>
        Ask questions, listen more than you talk, and let your friend decide how far the
        conversation goes. Be the same friend whether or not they’re interested. Peter says to be
        ready to explain your hope, and to do it with gentleness and respect (1 Peter 3:15).
      </p>

      <h2>What if they ask something I can’t answer?</h2>
      <p>
        Say “I don’t know, but I’d like to find out.” Then ask a pastor or a Christian friend and
        come back to it. An honest answer builds more trust than a guess.
      </p>

      <h2>What do I do when they say no?</h2>
      <p>
        Thank them for being honest, and stay their friend. You haven’t failed: you can share the
        message, but only God changes hearts (1 Corinthians 3:6–7). Keep praying for them, and leave
        the door open.
      </p>
      <blockquote>“No problem at all. If you ever want to talk about it, I’m around.”</blockquote>

      <h2>What is evangelism?</h2>
      <p>
        Evangelism is telling other people the good news about Jesus. It isn’t only for preachers. A
        conversation over coffee counts just as much as a talk from a stage.
      </p>
    </GuideLayout>
  );
}
