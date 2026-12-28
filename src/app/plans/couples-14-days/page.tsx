import Link from 'next/link';
import GuideLayout from '@/src/components/guides/GuideLayout';
import PlanDays, { type PlanDay } from '@/src/components/guides/PlanDays';
import PrintButton from '@/src/components/guides/PrintButton';
import { guideMetadata, guides } from '@/src/lib/guides';

export const metadata = guideMetadata(guides.couplesPlan);

const days: PlanDay[] = [
  {
    passage: 'Genesis 2',
    why: 'God says it isn’t good for the man to be alone, and brings the first couple together.',
    question: 'When do you feel most like a team?',
  },
  {
    passage: 'Ruth 1',
    why: 'Ruth, a grieving widow, promises to stay with her mother-in-law when leaving would be easier.',
    question: 'Who has shown you what loyalty looks like?',
  },
  {
    passage: '1 Corinthians 13',
    why: 'Paul describes love by what it does, not only by how it feels.',
    question: 'Which description of love do you see in each other? Which one is hardest for you?',
  },
  {
    passage: 'Philippians 2',
    why: 'Jesus put others first, and Paul asks us to have the same attitude.',
    question: 'What’s one thing I could do this week that would help you?',
  },
  {
    passage: 'James 1',
    why: 'Practical wisdom about hard times, and about being quick to listen and slow to speak.',
    question: 'When do you feel most listened to?',
  },
  {
    passage: 'Ephesians 4',
    why: 'Paul writes about honesty, anger, kind words and forgiveness.',
    question: 'How did your family handle arguments, and what would you like to do differently?',
  },
  {
    passage: 'Colossians 3',
    why: 'This chapter covers setting your minds on things above, and what that looks like at home.',
    question: 'Is there anything we need to forgive each other for?',
  },
  {
    passage: 'Matthew 6',
    why: 'Jesus teaches about prayer, money and worry, three things every couple faces.',
    question: 'What are you worried about at the moment, and how can we pray about it?',
  },
  {
    passage: 'Ecclesiastes 4',
    why: 'Two are better than one, because they can help each other up.',
    question: 'When has one of us helped the other up?',
  },
  {
    passage: 'John 13',
    why: 'Jesus washes his friends’ feet and tells them to love one another as he has loved them.',
    question: 'Which everyday job could you take on as a way to serve the other?',
  },
  {
    passage: 'Romans 12',
    why: 'Paul describes sincere love, patience in trouble and making room for others.',
    question: 'Who could we welcome or encourage together?',
  },
  {
    passage: 'Ephesians 5',
    why: 'Paul connects marriage with the way Christ loved the church and gave himself up for it.',
    question: 'What does it look like to love someone the way Christ loves us?',
  },
  {
    passage: 'Psalm 145',
    why: 'A song of praise about God’s goodness from one generation to the next.',
    question: 'What are three things we can thank God for together?',
  },
  {
    passage: 'Joshua 24',
    why: 'Joshua tells the people to choose whom they will serve, and answers for his own household.',
    question: 'What would we like our life together to be known for?',
  },
];

export default function CouplesPlanPage() {
  return (
    <GuideLayout
      guide={guides.couplesPlan}
      eyebrow="Free reading plan"
      answer="This free 14-day plan gives couples one Bible chapter and one question to talk about each day. It takes about 15 minutes and covers love, listening, forgiveness, money worries and serving each other. It works whether you’re dating, engaged or married, and it’s all on this page with no sign-up."
      nextStep={{
        title: 'Keep reading together',
        description:
          'The free Things Above app has more than 100 reading plans. Pick one, follow it together and share what stands out, even on days when you’re apart.',
        href: '/download',
        cta: 'Get the free app',
      }}>
      <PrintButton />

      <h2>How to use this plan</h2>
      <ol>
        <li>Pick a time that suits you both, such as after dinner or before bed.</li>
        <li>Read the chapter aloud, taking turns.</li>
        <li>Each answer the question. Listen without interrupting or fixing.</li>
        <li>Pray for each other. One sentence each is enough.</li>
      </ol>
      <p>
        If you’re apart, read on your own and talk about it by phone or message. If you’d rather
        read with others, see{' '}
        <Link href={guides.startABibleStudy.path}>how to start a Bible study with friends</Link>.
      </p>

      <h2>The 14 days</h2>
      <PlanDays days={days} />

      <h2>Two sample days, written out</h2>

      <h3>Day 3: 1 Corinthians 13</h3>
      <p>
        <strong>What’s happening:</strong> This chapter is often read at weddings, but Paul wrote it
        to a church that was arguing. He isn’t describing a feeling. Patience, kindness and refusing
        to keep a list of wrongs are all things you choose to do, often when you don’t feel like it.
      </p>
      <p>
        <strong>Talk about:</strong> Tell each other one time this month when you felt loved. Then
        each name the description in verses 4 to 7 that you find hardest.
      </p>
      <p>
        <strong>Pray:</strong> “God, thank you for loving us first. Help us to be patient and kind
        with each other today. Amen.”
      </p>

      <h3>Day 8: Matthew 6</h3>
      <p>
        <strong>What’s happening:</strong> Jesus teaches his followers how to pray, then talks about
        treasure and worry. He points to the birds and the flowers: your Father knows what you need.
        He doesn’t say money and bills aren’t real. He says they don’t have to come first.
      </p>
      <p>
        <strong>Talk about:</strong> Each share one worry, without trying to solve it yet. Then ask,
        “What would help you carry this?”
      </p>
      <p>
        <strong>Pray:</strong> Say the Lord’s Prayer together, from verses 9 to 13.
      </p>

      <h2>What if we disagree about a passage?</h2>
      <p>
        That’s normal, and you don’t have to settle it that night. Say what you each noticed, write
        the question down, and ask a pastor or an older couple you trust.
      </p>

      <h2>What if only one of us is a Christian?</h2>
      <p>
        You can still read together if you’re both happy to. Agree that any question is allowed and
        that nobody has to pray aloud.
      </p>

      <h2>What if something serious comes up?</h2>
      <p>
        Get help from someone outside the relationship, such as a pastor or a trained counselor. If
        you’re being hurt or you feel afraid, talk to someone you trust or a local support service.
        A reading plan isn’t the answer to abuse, and it isn’t your fault.
      </p>
    </GuideLayout>
  );
}
