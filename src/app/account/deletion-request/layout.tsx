import type { Metadata } from 'next';
import { SITE_URL } from '@/src/lib/site';

export const metadata: Metadata = {
  title: 'Account Deletion Request | ThingsAbove',
  description: 'Request deletion of your ThingsAbove account, or of your content only.',
  alternates: { canonical: `${SITE_URL}/account/deletion-request` },
};

export default function DeletionRequestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
