'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { downloadContent, type DownloadOption } from '@/src/lib/download-content';
import { scrollToSection } from '@/src/lib/scroll';
import { isBetaSite } from '@/src/lib/site-channel';

const DOWNLOAD_SECTION_ID = 'download';
const DISMISSED_KEY = 'floating-download-dismissed';
const BODY_CLASS = 'has-floating-download';

type Platform = DownloadOption['platform'] | 'desktop';

function detectPlatform(): Platform {
  const userAgent = navigator.userAgent;

  if (/iPhone|iPad|iPod/i.test(userAgent)) return 'ios';
  // iPadOS reports itself as a Mac; touch support tells them apart.
  if (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1) return 'ios';
  if (/Android/i.test(userAgent)) return 'android';
  return 'desktop';
}

/**
 * A small download prompt pinned to the bottom of the screen. It is hidden while the download
 * section is on screen and once dismissed for the session. On phones it links straight to the
 * matching store; on desktop it scrolls to the download section.
 */
export default function FloatingDownload() {
  const reduceMotion = useReducedMotion();
  const [platform, setPlatform] = useState<Platform>('desktop');
  const [downloadOnScreen, setDownloadOnScreen] = useState(true);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setPlatform(detectPlatform());
    setDismissed(sessionStorage.getItem(DISMISSED_KEY) === '1');

    const target = document.getElementById(DOWNLOAD_SECTION_ID);
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
      setDownloadOnScreen(entry.isIntersecting);
    });
    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  const visible = !downloadOnScreen && !dismissed;

  useEffect(() => {
    document.body.classList.toggle(BODY_CLASS, visible);
    return () => document.body.classList.remove(BODY_CLASS);
  }, [visible]);

  const dismiss = () => {
    sessionStorage.setItem(DISMISSED_KEY, '1');
    setDismissed(true);
  };

  // Fall back to the download section when this device's store link isn't configured yet.
  const storeOption = downloadContent.options.find((option) => option.platform === platform);
  const store = storeOption?.href ? { ...storeOption, href: storeOption.href } : null;
  const actionLabel = isBetaSite ? 'Get the beta' : 'Get the app';
  const subtitle = store
    ? store.channel
    : isBetaSite
      ? 'Beta on iOS and Android'
      : 'Free on iOS and Android';

  const actionClassName =
    'inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900';

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Download the app"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-x-0 bottom-0 z-40 sm:inset-x-auto sm:bottom-6 sm:right-6">
          <div className="flex items-center gap-3 border-t border-neutral-200 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_-12px_rgba(15,23,42,0.25)] backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/95 sm:w-auto sm:max-w-[calc(100vw-3rem)] sm:rounded-2xl sm:border sm:p-4 sm:shadow-xl">
            <div className="hidden h-10 w-10 shrink-0 items-center sm:flex justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/40">
              <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug text-neutral-900 dark:text-white sm:whitespace-nowrap">
                Start a group devotion
              </p>
              <p className="text-xs leading-snug text-neutral-500 dark:text-neutral-400 sm:whitespace-nowrap">
                {subtitle}
              </p>
            </div>

            {store ? (
              <a
                href={store.href}
                target="_blank"
                rel="noreferrer"
                aria-label={store.cta}
                className={actionClassName}>
                <span>{actionLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection(DOWNLOAD_SECTION_ID)}
                className={actionClassName}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{actionLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss download prompt"
              className="shrink-0 rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200">
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
