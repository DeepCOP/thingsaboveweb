'use client';

import { motion } from 'framer-motion';
import {
  CommunityStatsHeading,
  statCardClassName,
  statsGridClassName,
  statsSectionClassName,
} from '@/src/components/CommunityStatsShared';
import type { AdoptionStat } from '@/src/types/adoption';

export default function CommunityStats({ stats }: { stats: AdoptionStat[] }) {
  return (
    <section id="stats" className={statsSectionClassName}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <CommunityStatsHeading />

        <div className={statsGridClassName}>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={statCardClassName}>
              <div
                className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${stat.valueClassName}`}>
                {stat.value}
              </div>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
