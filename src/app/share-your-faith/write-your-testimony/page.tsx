import GuideLayout from '@/src/components/guides/GuideLayout';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.writeYourTestimony);

export default function WriteYourTestimonyPage() {
  return (
    <GuideLayout
      guide={guides.writeYourTestimony}
      eyebrow="Share your faith"
      answer="Your testimony is the story of what your life was like before you followed Jesus, how you came to trust him, and what has changed since. Write two or three sentences for each part. Read it aloud. If it takes under three minutes, it’s ready to share."
      nextStep={{
        title: 'Now share it with one friend',
        description:
          'See five simple steps for talking about your faith, with words you can use and an invitation to send.',
        href: guides.shareYourFaith.path,
        cta: 'How to share the gospel',
      }}>
      <h2>A fill-in testimony template</h2>
      <p>Copy these three parts and finish the sentences in your own words.</p>

      <h3>1. Before</h3>
      <blockquote>
        Before I followed Jesus, I was ______. What mattered most to me was ______. Underneath, I
        felt ______.
      </blockquote>

      <h3>2. How you came to trust Jesus</h3>
      <blockquote>
        Then ______ happened, or I met ______. I began to understand that Jesus ______. I decided to
        trust him when ______.
      </blockquote>

      <h3>3. Since then</h3>
      <blockquote>
        Since then, ______ has changed. I still find ______ hard, but now I ______.
      </blockquote>

      <h2>Three testimony examples from the Bible</h2>
      <p>These are three very different stories. One of them is probably closer to yours.</p>

      <h3>A dramatic one: Paul (Acts 26:4–23)</h3>
      <p>
        Paul tells a king that he used to hunt down Christians, that Jesus stopped him on the road
        to Damascus, and that he has been telling people about Jesus ever since. Notice the same
        three parts: before, how it happened, and since then.
      </p>

      <h3>A short one: the man born blind (John 9:25)</h3>
      <p>
        When religious leaders question him, he admits what he doesn’t know. What he’s sure of is
        that he was blind and now he can see. You don’t need to have every answer to tell people
        what Jesus has done for you.
      </p>

      <h3>One who grew up with faith: Timothy (2 Timothy 1:5; 3:14–15)</h3>
      <p>
        Timothy learned the Scriptures as a child, from a family of believers. The Bible gives us no
        dramatic turning point for him. A faith that grew slowly at home is just as real.
      </p>

      <h2>What if my story isn’t dramatic?</h2>
      <p>
        It’s still worth telling. Many people relate more easily to an ordinary story. If you can’t
        name the day you believed, replace part one with how you grew up, and part two with when
        your faith became your own.
      </p>

      <h2>How do I text my testimony to a friend?</h2>
      <p>
        Use one sentence for each part, and finish with a question. It should take less than a
        minute to read. Change this to fit your story:
      </p>
      <blockquote>
        I used to ______. Then I started reading about Jesus and realized ______. It’s changed how I
        ______. I’d love to tell you more sometime. What do you think about all that?
      </blockquote>

      <h2>What should I leave out?</h2>
      <p>
        Leave out anything that takes the focus off Jesus or belongs to someone else. In particular:
      </p>
      <ul>
        <li>Private details about other people, unless they’ve said it’s okay.</li>
        <li>Graphic details about past mistakes. A few words are enough.</li>
        <li>Church words your friend may not know, or a quick explanation if you need one.</li>
        <li>Claims that life is now perfect. Honest is better.</li>
      </ul>
    </GuideLayout>
  );
}
