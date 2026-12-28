import type { MetadataRoute } from 'next';
import { guides } from '@/src/lib/guides';
import { SITE_URL } from '@/src/lib/site';

// Add every new public page here. Sign-in and private /plans pages are left out on purpose.
const PUBLIC_PATHS = [
  '',
  '/download',
  '/support',
  '/statement-of-faith',
  '/privacy',
  '/terms',
  '/account/deletion-request',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PUBLIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...Object.values(guides).map(({ path, updated }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: updated,
    })),
  ];
}
