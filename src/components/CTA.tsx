'use client';

import { motion } from 'framer-motion';
import { Users, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isBetaSite } from '@/src/lib/site-channel';
import { scrollToSection } from '@/src/lib/scroll';

// Groups are created in the mobile app, so the CTA sends people to the download section.
const availability = isBetaSite
  ? 'Beta available on iOS (TestFlight) and Android'
  : 'Available on iOS and Android';

export default function CTA() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 },
    );

    const element = document.getElementById('cta');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cta"
      className="py-24 bg-gradient-to-br from-emerald-600 to-blue-600 dark:from-emerald-700 dark:to-blue-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.1),transparent_50%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-8">
          <div className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium">
            <Users className="h-4 w-4" />
            <span>Better together</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Start Together.
            <br />
            Grow Together.
          </h2>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-emerald-50 leading-relaxed">
            Bring your friends, family, or church community together through daily Scripture, shared
            reflections, and meaningful fellowship.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group">
              <button
                type="button"
                onClick={() => scrollToSection('download')}
                className="flex items-center space-x-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-emerald-600 shadow-2xl transition-all hover:bg-neutral-50">
                <span>Start a Group Devotion</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
            <p className="text-sm text-emerald-50/90">{availability}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
