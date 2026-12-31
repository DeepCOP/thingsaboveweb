import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import PlanDays, { type PlanDay } from '@/src/components/guides/PlanDays';
import PrintButton from '@/src/components/guides/PrintButton';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.newBelieverPlan);

const days: PlanDay[] = [
  {
    passage: 'John 1',
    why: 'John introduces Jesus as the Word who was with God, was God, and became human.',
    question: 'Which name or description of Jesus in this chapter stands out to you?',
  },
  {
    passage: 'John 2',
    why: 'Jesus turns water into wine at a wedding, then clears the temple.',
    question: 'What do these two events show you about what Jesus cares about?',
  },
  {
    passage: 'John 3',
    why: 'Jesus tells a religious teacher that he must be born again, and explains why God sent his Son.',
    question: 'What does verse 16 say about God, and about you?',
  },
  {
    passage: 'John 4',
    why: 'Jesus talks with a woman others avoided and offers her living water.',
    question: 'What do you turn to when you want to feel satisfied?',
  },
  {
    passage: 'John 5',
    why: 'Jesus heals a man who had been ill for 38 years and explains his relationship with the Father.',
    question: 'What does Jesus claim about himself here?',
  },
  {
    passage: 'John 6',
    why: 'Jesus feeds thousands of people, then calls himself the bread of life.',
    question: 'When others leave, why does Peter stay?',
  },
  {
    passage: 'John 7',
    why: 'People argue about who Jesus is, so you’re not the first to have questions.',
    question: 'What would you say if someone asked you who Jesus is?',
    tellSomeone: {
      text: 'You’ve read for a week. Tell a friend one thing that surprised you.',
      href: '/share-your-faith',
      linkText: 'See how to start the conversation',
    },
  },
  {
    passage: 'John 8',
    why: 'Jesus calls himself the light of the world. Many Bibles note that the story in verses 1 to 11 isn’t in the earliest copies.',
    question: 'Where do you need light or freedom right now?',
  },
  {
    passage: 'John 9',
    why: 'Jesus gives sight to a man born blind, who then tells everyone what happened.',
    question: 'What could you honestly say Jesus has done for you?',
  },
  {
    passage: 'John 10',
    why: 'Jesus describes himself as the good shepherd who gives his life for his sheep.',
    question: 'What difference does it make that Jesus knows his own?',
  },
  {
    passage: 'John 11',
    why: 'Jesus weeps at a friend’s tomb, then raises him from the dead.',
    question: 'What does it mean to you that Jesus wept?',
  },
  {
    passage: 'John 12',
    why: 'Mary honors Jesus with costly perfume, and he enters Jerusalem knowing he will die.',
    question: 'What has following Jesus cost you, or what might it cost?',
  },
  {
    passage: 'John 13',
    why: 'On the night before his death, Jesus washes his friends’ feet.',
    question: 'Who could you quietly serve this week?',
  },
  {
    passage: 'John 14',
    why: 'Jesus comforts his friends, says he is the way to the Father, and promises the Holy Spirit.',
    question: 'What worry could you bring to Jesus today?',
    tellSomeone: {
      text: 'You’re two weeks in. Try writing down how you came to faith.',
      href: '/share-your-faith/write-your-testimony',
      linkText: 'Use the testimony template',
    },
  },
  {
    passage: 'John 15',
    why: 'Jesus compares himself to a vine and his followers to branches that depend on him.',
    question: 'What helps you stay close to Jesus on an ordinary day?',
  },
  {
    passage: 'John 16',
    why: 'Jesus explains how the Holy Spirit will help, and is honest that trouble will come.',
    question: 'How does verse 33 speak to something hard in your life?',
  },
  {
    passage: 'John 17',
    why: 'Jesus prays for his friends, and for everyone who would believe later. That includes you.',
    question: 'What does Jesus ask the Father to do for his followers?',
  },
  {
    passage: 'John 18',
    why: 'Jesus is arrested, and Peter says three times that he doesn’t know him.',
    question: 'When do you find it hard to admit you follow Jesus?',
  },
  {
    passage: 'John 19',
    why: 'Jesus is crucified. This is the center of the Christian message, so read it slowly.',
    question: 'What would you like to say to Jesus after reading this?',
  },
  {
    passage: 'John 20',
    why: 'Jesus rises from the dead, meets his friends, and is patient with Thomas’s doubts.',
    question: 'What doubts would you like to be honest with Jesus about?',
  },
  {
    passage: 'John 21',
    why: 'Jesus cooks breakfast for his friends and restores Peter after his failure.',
    question: 'What does this tell you about how Jesus treats people who let him down?',
    tellSomeone: {
      text: 'You’ve finished a whole book of the Bible. Ask a friend to read John with you.',
      href: '/share-your-faith#invite',
      linkText: 'Copy an invitation to send',
    },
  },
  {
    passage: 'Luke 15',
    why: 'Three stories about things that were lost show how glad God is when someone comes back.',
    question: 'Which person in the story of the two sons is most like you?',
  },
  {
    passage: 'Psalm 23',
    why: 'A short song of trust that you can use as a prayer.',
    question: 'Which line do you most need today?',
  },
  {
    passage: 'Romans 5',
    why: 'Paul explains that we have peace with God because Christ died for us while we were still sinners.',
    question: 'How does verse 8 change the way you think about God’s love?',
  },
  {
    passage: 'Romans 8',
    why: 'There is no condemnation for those who belong to Jesus, and nothing can separate them from God’s love.',
    question: 'Which promise in this chapter would you like to remember?',
  },
  {
    passage: 'Ephesians 2',
    why: 'We’re saved by grace, which means God’s undeserved kindness, and not by what we do.',
    question: 'Do you ever feel you have to earn God’s approval?',
  },
  {
    passage: 'Philippians 4',
    why: 'Paul writes about prayer, peace and contentment while he is a prisoner.',
    question: 'What could you pray about instead of worrying about it?',
  },
  {
    passage: '1 John 1',
    why: 'What to do when you get it wrong: be honest with God, who forgives.',
    question: 'Is there something you want to confess to God today?',
  },
  {
    passage: 'Acts 2',
    why: 'The Holy Spirit comes, Peter explains the gospel, and the first church takes shape.',
    question: 'What did the first Christians do together in verses 42 to 47?',
  },
  {
    passage: 'Matthew 28',
    why: 'The risen Jesus sends his followers to make disciples, and promises to be with them always.',
    question: 'Who would you like to know Jesus too?',
    tellSomeone: {
      text: 'You’ve read for 30 days. Think of one friend and invite them to read with you.',
      href: '/share-your-faith',
      linkText: 'Share the gospel in five simple steps',
    },
  },
];

export default function NewBelieverPlanPage() {
  return (
    <GuideLayout
      guide={guides.newBelieverPlan}
      eyebrow="Free reading plan"
      answer="This free 30-day plan takes a new believer through the whole Gospel of John, then nine chapters on grace, prayer, forgiveness and the church. Each day is one chapter, about five to ten minutes, with one question to think about. It’s all on this page, with no sign-up."
      nextStep={{
        title: 'Read John with a friend',
        description:
          'The first 21 days of this plan are the Gospel of John. The free Things Above app has John in 21 Days, so you and a friend can follow it together and share what you notice.',
        href: '/download',
        cta: 'Get the free app',
      }}>
      <PrintButton />

      <h2>How to use this plan</h2>
      <ol>
        <li>Ask God to help you understand what you’re about to read.</li>
        <li>Read the day’s chapter in any Bible or Bible app.</li>
        <li>Think about the question, and write down a sentence or two.</li>
        <li>Finish by telling God what’s on your mind.</li>
      </ol>
      <p>
        If you miss a day, pick up where you left off. Need help choosing a Bible? See{' '}
        <Link href={guides.whereToStart.path}>where to start reading the Bible</Link>.
      </p>

      <h2>The 30 days</h2>
      <PlanDays days={days} />

      <h2>Two sample days, written out</h2>
      <p>Here’s how a day might go, in case you’d like an example to follow.</p>

      <h3>Day 1: John 1</h3>
      <p>
        <strong>Read:</strong> John 1. If it feels like a lot, slow down for verses 1 to 18.
      </p>
      <p>
        <strong>What’s happening:</strong> John doesn’t begin with the birth of Jesus. He goes back
        to before the world was made, and says the Word was already there, with God, and was God.
        Then comes the surprise in verse 14: the Word became a human being and lived among us. John
        wants you to know from the first page that when you look at Jesus, you’re seeing what God is
        like. By the end of the chapter, ordinary people are meeting him and bringing their friends.
      </p>
      <p>
        <strong>Think about:</strong> Andrew’s first response was to find his brother (verse 41).
        Who first told you about Jesus?
      </p>
      <p>
        <strong>Pray:</strong> “God, I want to know what you’re really like. Please show me as I
        read about Jesus. Amen.”
      </p>

      <h3>Day 22: Luke 15</h3>
      <p>
        <strong>Read:</strong> Luke 15. It’s one chapter with three stories.
      </p>
      <p>
        <strong>What’s happening:</strong> Religious leaders complain that Jesus eats with the wrong
        people. He answers with a lost sheep, a lost coin and a lost son. In the last story, the son
        wastes everything and rehearses an apology on the way home. His father sees him from a
        distance and runs to him before he can finish it. The older brother, who never left, is
        angry about the welcome, and the father goes out to him too.
      </p>
      <p>
        <strong>Think about:</strong> Do you see yourself more in the son who left, or in the one
        who stayed and felt overlooked?
      </p>
      <p>
        <strong>Pray:</strong> “Father, thank you that you’re glad when I come back to you. Help me
        to be glad when others do. Amen.”
      </p>

      <h2>What should I read after 30 days?</h2>
      <p>
        Read Acts next, all 28 chapters, to see what happened after Jesus rose. You’ve already read
        chapter 2, so you’ll recognize how it starts. After that, try Philippians, then Genesis 1 to
        12.
      </p>
    </GuideLayout>
  );
}
