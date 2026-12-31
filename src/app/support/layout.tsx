import type { Metadata } from 'next';
import { SITE_URL } from '@/src/lib/site';

export const metadata: Metadata = {
  title: 'Support | Things Above',
  description:
    'Get help with Things Above. Find answers to common questions, report a problem, or send a prayer request.',
  alternates: { canonical: `${SITE_URL}/support` },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
