import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.newBelievers);

export default function NewBelieversPage() {
  return (
    <GuideLayout
      guide={guides.newBelievers}
      eyebrow="New believers"
      answer="You’ve just become a Christian. Here’s what to do this week: tell someone you trust, start reading the Gospel of John, talk to God honestly, find a church, and ask that church about baptism. You don’t have to do it all today, and you don’t have to do it alone."
      nextStep={{
        title: 'Ready to open the Bible?',
        description:
          'See which book to read first, how long to read, and what to do when something doesn’t make sense.',
        href: guides.whereToStart.path,
        cta: 'Where to start reading',
      }}>
      <h2>Five steps for your first week</h2>

      <h3>1. Tell someone</h3>
      <p>
        Tell one person who will be glad for you: a Christian friend, a relative or whoever first
        talked to you about Jesus. Saying it out loud helps, and it gives you someone to ask when
        questions come up. If you’re not sure how to put it, our{' '}
        <Link href={guides.writeYourTestimony.path}>testimony template</Link> will help. A testimony
        is the story of how you came to faith.
      </p>

      <h3>2. Start reading John</h3>
      <p>
        Read one chapter of the Gospel of John a day. A Gospel is an account of the life, death and
        resurrection of Jesus. Our{' '}
        <Link href={guides.newBelieverPlan.path}>30-day plan for new believers</Link> gives you the
        chapter and one question for each day.
      </p>

      <h3>3. Pray honestly</h3>
      <p>
        Prayer is talking to God. You don’t need special words. Thank him for something, tell him
        what’s worrying you, and ask for help. When you don’t know what to say, use the prayer Jesus
        taught his friends in Matthew 6:9–13.
      </p>

      <h3>4. Find a church</h3>
      <p>
        Look for a church that teaches from the Bible, talks about Jesus often and welcomes
        questions. Ask a Christian friend if you can go with them. Visit more than once before you
        decide. The first Christians met together to learn, eat and pray (Acts 2:42), and you need
        people around you too.
      </p>

      <h3>5. Ask about baptism</h3>
      <p>
        Baptism is a public sign, using water, of belonging to Jesus. He told his followers to
        baptize new disciples (Matthew 28:19). Churches differ on how and when they do it, so ask a
        pastor what it means and what happens at their church.
      </p>

      <h2>How do I become a Christian?</h2>
      <p>
        You become a Christian by turning from sin and trusting Jesus, who died for our sins and
        rose again. It’s a gift from God that you receive by faith, not something you earn
        (Ephesians 2:8–9). Paul puts it simply in Romans 10:9: say that Jesus is Lord, and believe
        that God raised him from the dead.
      </p>
      <p>
        You can tell God this in your own words. There’s no set prayer you have to say. If you’d
        like to talk it through first, ask a Christian you trust or a local pastor.
      </p>

      <h2>How do I get closer to God?</h2>
      <p>
        Get to know him the way you’d get to know anyone: listen, talk and spend time together. Read
        a little of the Bible each day, pray about what you read, and meet with other Christians.
        Small and regular works better than long and rare.
      </p>

      <h2>What if I don’t feel any different?</h2>
      <p>
        That’s common, and it doesn’t mean nothing happened. Some people feel a lot at first and
        some feel very little. Your standing with God rests on what Jesus has done, not on how you
        feel today (Romans 5:1). If doubts keep bothering you, tell a pastor or a Christian friend.
      </p>
    </GuideLayout>
  );
}
