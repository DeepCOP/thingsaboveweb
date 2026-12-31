import type { Metadata } from 'next';
import { SITE_URL } from '@/src/lib/site';

export type Guide = {
  path: string;
  /** Used for the browser tab, link previews and the page heading. */
  title: string;
  description: string;
  /** ISO dates. Change `updated` only when the page itself changes. */
  published: string;
  updated: string;
};

const FIRST_PUBLISHED = '2026-12-28';

// Public guides. The sitemap lists every entry here.
export const guides = {
  newBelievers: {
    path: '/new-believers',
    title: 'New to Faith? What to Do in Your First Week as a Christian',
    description:
      'Just become a Christian? Five simple steps for this week: tell someone, start reading John, pray honestly, find a church and ask about baptism.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  whereToStart: {
    path: '/new-believers/where-to-start',
    title: 'Where to Start Reading the Bible: A Guide for New Believers',
    description:
      'Start with the Gospel of John, one chapter a day. A simple reading order, how long to read, which translation to pick and what to do when you get stuck.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  newBelieverPlan: {
    path: '/reading-plans/new-believer-30-days',
    title: '30-Day Bible Reading Plan for New Believers (Free)',
    description:
      'A free 30-day Bible reading plan for new believers: the whole Gospel of John, then nine key chapters. One chapter and one question a day. No sign-up.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  shareYourFaith: {
    path: '/share-your-faith',
    title: 'How to Share the Gospel With a Friend: 5 Simple Steps',
    description:
      'Five simple steps for sharing the gospel with a friend, with words you can use, six Bible verses, and what to do when they say no.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  writeYourTestimony: {
    path: '/share-your-faith/write-your-testimony',
    title: 'How to Write Your Testimony: Template and Examples',
    description:
      'Write your testimony in three short parts with a fill-in template, three examples from the Bible, and a short version you can text to a friend.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  startABibleStudy: {
    path: '/groups/start-a-bible-study',
    title: 'How to Start a Bible Study With Friends (First Time Leading)',
    description:
      'Start a Bible study with friends, even if you have never led one: a one-hour running order, ten questions for any passage and a message to invite people.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
  couplesPlan: {
    path: '/reading-plans/couples-14-days',
    title: '14-Day Bible Reading Plan for Couples (Free)',
    description:
      'A free 14-day Bible reading plan for couples. One chapter a day and one question to talk about together, whether you are dating, engaged or married.',
    published: FIRST_PUBLISHED,
    updated: FIRST_PUBLISHED,
  },
} satisfies Record<string, Guide>;

export function guideMetadata({ path, title, description }: Guide): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      type: 'article',
      siteName: 'Things Above',
      title,
      description,
      url: `${SITE_URL}${path}`,
      images: [{ url: '/assets/icons/icon.png' }],
    },
  };
}
