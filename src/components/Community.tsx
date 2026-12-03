'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  Heart,
  MessageSquare,
  MessagesSquare,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { scrollToSection } from '@/src/lib/scroll';

const groupFeatures = [
  {
    icon: Users,
    title: 'Create Your Own Group',
    description: 'Invite friends, family, fellowship members, or your church small group.',
  },
  {
    icon: BookOpen,
    title: 'Follow a Plan Together',
    description: 'Read the same Scripture and devotionals as a group, day by day.',
  },
  {
    icon: MessagesSquare,
    title: 'Share Daily Reflections',
    description: 'Discuss what God is teaching you and learn from one another.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Together',
    description: 'Track group progress, encourage each other, and stay accountable.',
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function Community() {
  return (
    <section id="group-devotions" className="py-24 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...reveal} transition={{ duration: 0.6 }} className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white mb-4  leading-[1.05] tracking-tight   lg:text-6xl">
            Faith is Better
            <span className="block mt-2 pb-3 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-300">
            Don&rsquo;t just read the Bible. Grow alongside people who share your faith.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {groupFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                {...reveal}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative">
            <div className="relative bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-950 dark:to-blue-950 rounded-3xl p-8 shadow-2xl">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500 rounded-full opacity-20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-500 rounded-full opacity-20 blur-2xl" />

              <div className="relative space-y-4">
                <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 border-2 border-white dark:border-neutral-800"
                        />
                      ))}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                        Morning Prayer
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">24 members</p>
                    </div>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    This passage reminds me to trust in God&rsquo;s timing, even when things feel
                    uncertain...
                  </p>
                  <div className="flex items-center space-x-4 mt-4" aria-hidden="true">
                    <span className="flex items-center space-x-1 text-sm text-neutral-500 dark:text-neutral-400">
                      <Heart className="h-4 w-4" />
                      <span>12</span>
                    </span>
                    <span className="flex items-center space-x-1 text-sm text-neutral-500 dark:text-neutral-400">
                      <MessageSquare className="h-4 w-4" />
                      <span>5</span>
                    </span>
                  </div>
                </div>

                <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                      Group Progress
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600 dark:text-neutral-300">
                        Completed readings
                      </span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        89%
                      </span>
                    </div>
                    <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full w-[89%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...reveal}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-col items-center gap-3 text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('download')}
            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-semibold rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Start Your Group Devotion</span>
          </motion.button>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Invite your friends. Build a habit together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
