import { Apple, Download, FlaskConical, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { isBetaSite } from '@/src/lib/site-channel';

// Shared by the download section and the floating download bar so links and beta wording match.

const iosDownloadUrl = process.env.NEXT_PUBLIC_IOS_DOWNLOAD_URL;
const androidDownloadUrl = process.env.NEXT_PUBLIC_ANDROID_DOWNLOAD_URL;

export type StoreBadge = {
  src: string;
  alt: string;
};

export type DownloadOption = {
  platform: 'ios' | 'android';
  title: string;
  channel: string;
  description: string;
  href: string | undefined;
  cta: string;
  icon: LucideIcon;
  accent: string;
  storeBadge?: StoreBadge;
};

export type DownloadContent = {
  badge: string;
  BadgeIcon: LucideIcon;
  title: string;
  description: string;
  options: DownloadOption[];
};

export const downloadContent: DownloadContent = isBetaSite
  ? {
      badge: 'Mobile beta',
      BadgeIcon: FlaskConical,
      title: 'Download the latest beta',
      description:
        'Take Things Above with you each day. Join the iOS beta through TestFlight or Android testing through Google Play.',
      options: [
        {
          platform: 'ios',
          title: 'iPhone & iPad',
          channel: 'TestFlight beta',
          description: 'Get the latest approved iOS beta',
          href: iosDownloadUrl,
          cta: 'Join on TestFlight',
          icon: Smartphone,
          accent: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-200',
        },
        {
          platform: 'android',
          title: 'Android',
          channel: 'Google Play testing',
          description: 'Join the Android testing track on Google Play',
          href: androidDownloadUrl,
          cta: 'Join Android testing',
          icon: Download,
          accent: 'bg-amber-500/12 text-amber-700 dark:text-amber-200',
        },
      ],
    }
  : {
      badge: 'Mobile app',
      BadgeIcon: Download,
      title: 'Download Things Above',
      description: 'Take Things Above with you each day on iPhone, iPad, or Android.',
      options: [
        {
          platform: 'ios',
          title: 'iPhone & iPad',
          channel: 'App Store',
          description: 'Download Things Above from the App Store',
          href: iosDownloadUrl,
          cta: 'Download on the App Store',
          icon: Apple,
          accent: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-200',
          storeBadge: {
            src: '/assets/icons/Download_on_the_App_Store_Badge.svg.png',
            alt: 'Download on the App Store',
          },
        },
        {
          platform: 'android',
          title: 'Android',
          channel: 'Google Play',
          description: 'Get Things Above for Android on Google Play',
          href: androidDownloadUrl,
          cta: 'Get it on Google Play',
          icon: Download,
          accent: 'bg-blue-500/12 text-blue-700 dark:text-blue-200',
          storeBadge: {
            src: '/assets/icons/Google_Play_Store_badge_EN.svg.png',
            alt: 'Get it on Google Play',
          },
        },
      ],
    };
