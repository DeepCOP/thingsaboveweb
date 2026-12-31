import type { Metadata } from 'next';
import { SITE_URL } from '@/src/lib/site';

export const metadata: Metadata = {
  title: 'Account Deletion Request | Things Above',
  description: 'Request deletion of your Things Above account, or of your content only.',
  alternates: { canonical: `${SITE_URL}/account/deletion-request` },
};

export default function DeletionRequestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
