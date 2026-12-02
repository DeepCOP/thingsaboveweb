import 'server-only';

import { endOfDay, format, startOfDay, subDays } from 'date-fns';
import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { isBetaSite } from '@/src/lib/site-channel';
import type { Database } from '@/src/types/supabase.gen.types';
import type { AdoptionAvatar, AdoptionMetrics } from '@/src/types/adoption';

type ProfileLite = Pick<
  Database['public']['Tables']['profiles']['Row'],
  'id' | 'first_name' | 'last_name' | 'created_at' | 'last_seen'
>;

type BehaviorSnapshotLite = Pick<
  Database['public']['Views']['user_behavior_snapshot']['Row'],
  'user_id' | 'last_activity_at' | 'last_seen'
>;

type PlanGroupLite = Pick<Database['public']['Tables']['plan_groups']['Row'], 'id' | 'start_date'>;

type GroupProgressLite = Pick<
  Database['public']['Tables']['plan_progress']['Row'],
  'group_id' | 'completed_once'
>;

type StatCounts = {
  readers: number;
  activeThisWeek: number;
  activeToday: number;
  plansCompleted: number;
  groupPlansCompleted: number;
  activeGroupPlans: number;
};

// PostgREST caps each response (1000 rows by default), so long tables are read in pages.
const PAGE_SIZE = 1000;

const AVATAR_CLASSES = [
  'bg-[#1aa37a] text-white',
  'bg-[#2466b4] text-white',
  'bg-[#0f766e] text-white',
];
const CHART_SAMPLE_COUNT = 9;
const AXIS_LABEL_INDEXES = [0, 3, 6, 8];

function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables for adoption metrics');
  }

  return createClient<Database>(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function toDate(value: string | null | undefined) {
  if (!value) return null;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getInitial(profile: Pick<ProfileLite, 'first_name' | 'last_name'>) {
  const initial = profile.first_name?.trim()?.charAt(0) || profile.last_name?.trim()?.charAt(0);
  return initial ? initial.toUpperCase() : '?';
}

function formatRange(startDate: Date, endDate: Date) {
  const sameYear = startDate.getFullYear() === endDate.getFullYear();
  const sameMonth = sameYear && startDate.getMonth() === endDate.getMonth();

  if (sameMonth) {
    return `${format(startDate, 'MMM d')} - ${format(endDate, 'd, yyyy')}`;
  }

  if (sameYear) {
    return `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d, yyyy')}`;
  }

  return `${format(startDate, 'MMM d, yyyy')} - ${format(endDate, 'MMM d, yyyy')}`;
}

function buildSampleDates(startDate: Date, endDate: Date) {
  const startTime = startDate.getTime();
  const endTime = Math.max(endDate.getTime(), startTime);

  return Array.from({ length: CHART_SAMPLE_COUNT }, (_, index) => {
    const progress = index / Math.max(CHART_SAMPLE_COUNT - 1, 1);

    return new Date(startTime + (endTime - startTime) * progress);
  });
}

function buildAxisLabels(sampleDates: Date[]) {
  return AXIS_LABEL_INDEXES.map((index) => format(sampleDates[index], 'MMM d'));
}

async function fetchAllRows<T>(
  fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
) {
  const rows: T[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await fetchPage(from, from + PAGE_SIZE - 1);
    if (error) throw error;

    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return rows;
  }
}

const formatCount = (value: number) => value.toLocaleString('en-US');

function buildStats(counts: StatCounts) {
  const neutral = 'text-slate-950 dark:text-white';
  const emerald = 'text-emerald-600 dark:text-emerald-400';
  const blue = 'text-blue-600 dark:text-blue-400';

  return [
    {
      value: formatCount(counts.readers),
      label: isBetaSite ? 'Beta testers' : 'Readers',
      valueClassName: neutral,
    },
    {
      value: formatCount(counts.activeThisWeek),
      label: 'Active this week',
      valueClassName: emerald,
    },
    { value: formatCount(counts.activeToday), label: 'Active today', valueClassName: blue },
    {
      value: formatCount(counts.plansCompleted),
      label: 'Plans completed',
      valueClassName: neutral,
    },
    {
      value: formatCount(counts.groupPlansCompleted),
      label: 'Group plans completed',
      valueClassName: emerald,
    },
    {
      value: formatCount(counts.activeGroupPlans),
      label: 'Active group plans',
      valueClassName: blue,
    },
  ];
}

/**
 * A group plan counts once, however many members it has. Its members are the users with a
 * plan_progress row for the group (created when the group is made or an invite is accepted).
 * - Completed: every member has completed_once.
 * - Active: has members, has started, and is not completed.
 */
function countGroupPlans(groups: PlanGroupLite[], groupProgress: GroupProgressLite[], now: Date) {
  const memberProgress = new Map<string, { members: number; completed: number }>();

  for (const progress of groupProgress) {
    if (!progress.group_id) continue;

    const entry = memberProgress.get(progress.group_id) ?? { members: 0, completed: 0 };
    entry.members += 1;
    if (progress.completed_once) entry.completed += 1;
    memberProgress.set(progress.group_id, entry);
  }

  // start_date is a plain date column (yyyy-MM-dd), so a string comparison is enough.
  const todayKey = format(now, 'yyyy-MM-dd');
  let groupPlansCompleted = 0;
  let activeGroupPlans = 0;

  for (const group of groups) {
    const progress = memberProgress.get(group.id);
    if (!progress || progress.members === 0) continue;

    if (progress.completed === progress.members) {
      groupPlansCompleted += 1;
    } else if (group.start_date <= todayKey) {
      activeGroupPlans += 1;
    }
  }

  return { groupPlansCompleted, activeGroupPlans };
}

function buildFallbackMetrics(now = new Date()): AdoptionMetrics {
  const endDate = endOfDay(now);
  const startDate = startOfDay(subDays(endDate, 16));
  const sampleDates = buildSampleDates(startDate, endDate);

  return {
    stats: buildStats({
      readers: 0,
      activeThisWeek: 0,
      activeToday: 0,
      plansCompleted: 0,
      groupPlansCompleted: 0,
      activeGroupPlans: 0,
    }),
    growthData: sampleDates.map((date) => ({
      label: format(date, 'MMM d'),
      value: 0,
    })),
    axisLabels: buildAxisLabels(sampleDates),
    chartRangeLabel: formatRange(startDate, endDate),
    avatars: [],
  };
}

export const getAdoptionMetrics = unstable_cache(
  async (): Promise<AdoptionMetrics> => {
    try {
      const supabase = createAdminClient();
      const now = new Date();

      const [profilesResult, behaviorResult, plansCompletedResult, groups, groupProgress] =
        await Promise.all([
          supabase
            .from('profiles')
            .select('id, first_name, last_name, created_at, last_seen')
            .order('created_at', { ascending: true }),
          supabase.from('user_behavior_snapshot').select('user_id, last_activity_at, last_seen'),
          // Solo plan completions only; group completions are counted per group below.
          supabase
            .from('plan_progress')
            .select('id', { count: 'exact', head: true })
            .is('group_id', null)
            .eq('completed_once', true),
          fetchAllRows<PlanGroupLite>((from, to) =>
            supabase.from('plan_groups').select('id, start_date').order('id').range(from, to),
          ),
          fetchAllRows<GroupProgressLite>((from, to) =>
            supabase
              .from('plan_progress')
              .select('group_id, completed_once')
              .not('group_id', 'is', null)
              .order('id')
              .range(from, to),
          ),
        ]);

      if (profilesResult.error) throw profilesResult.error;
      if (behaviorResult.error) throw behaviorResult.error;
      if (plansCompletedResult.error) throw plansCompletedResult.error;

      const { groupPlansCompleted, activeGroupPlans } = countGroupPlans(groups, groupProgress, now);

      const profiles = (profilesResult.data ?? []) as ProfileLite[];
      const behaviors = (behaviorResult.data ?? []) as BehaviorSnapshotLite[];
      const behaviorMap = new Map(
        behaviors
          .filter((entry): entry is BehaviorSnapshotLite & { user_id: string } =>
            Boolean(entry.user_id),
          )
          .map((entry) => [entry.user_id, entry]),
      );

      const createdDates = profiles
        .map((profile) => toDate(profile.created_at))
        .filter((date): date is Date => Boolean(date))
        .sort((left, right) => left.getTime() - right.getTime());

      const weekCutoff = subDays(now, 7);
      const todayCutoff = subDays(now, 1);

      const activeTimestamps = profiles
        .map((profile) => {
          const behavior = behaviorMap.get(profile.id);

          return (
            toDate(behavior?.last_activity_at) ??
            toDate(behavior?.last_seen) ??
            toDate(profile.last_seen)
          );
        })
        .filter((date): date is Date => Boolean(date));

      const activeThisWeek = activeTimestamps.filter((date) => date >= weekCutoff).length;
      const activeToday = activeTimestamps.filter((date) => date >= todayCutoff).length;

      const chartEndDate = endOfDay(now);
      const chartStartDate = createdDates[0]
        ? startOfDay(createdDates[0])
        : startOfDay(subDays(chartEndDate, 16));
      const sampleDates = buildSampleDates(chartStartDate, chartEndDate);

      let createdIndex = 0;
      const growthData = sampleDates.map((sampleDate) => {
        while (
          createdIndex < createdDates.length &&
          createdDates[createdIndex].getTime() <= sampleDate.getTime()
        ) {
          createdIndex += 1;
        }

        return {
          label: format(sampleDate, 'MMM d'),
          value: createdIndex,
        };
      });

      const avatars: AdoptionAvatar[] = [...profiles]
        .sort((left, right) => {
          const leftBehavior = behaviorMap.get(left.id);
          const rightBehavior = behaviorMap.get(right.id);

          const leftDate =
            toDate(leftBehavior?.last_activity_at) ??
            toDate(leftBehavior?.last_seen) ??
            toDate(left.last_seen) ??
            toDate(left.created_at) ??
            new Date(0);
          const rightDate =
            toDate(rightBehavior?.last_activity_at) ??
            toDate(rightBehavior?.last_seen) ??
            toDate(right.last_seen) ??
            toDate(right.created_at) ??
            new Date(0);

          return rightDate.getTime() - leftDate.getTime();
        })
        .slice(0, 3)
        .map((profile, index) => ({
          label: getInitial(profile),
          className: AVATAR_CLASSES[index % AVATAR_CLASSES.length],
        }));

      const remainingUsers = Math.max(profiles.length - avatars.length, 0);

      if (remainingUsers > 0) {
        avatars.push({
          label: remainingUsers > 99 ? '99+' : `+${remainingUsers}`,
          className: 'bg-[#3b82f6] text-white',
          compact: remainingUsers > 9,
        });
      }

      return {
        stats: buildStats({
          readers: profiles.length,
          activeThisWeek,
          activeToday,
          plansCompleted: plansCompletedResult.count ?? 0,
          groupPlansCompleted,
          activeGroupPlans,
        }),
        growthData,
        axisLabels: buildAxisLabels(sampleDates),
        chartRangeLabel: formatRange(chartStartDate, chartEndDate),
        avatars,
      };
    } catch (error) {
      console.error('Failed to load adoption metrics', error);
      return buildFallbackMetrics();
    }
  },
  ['adoption-metrics'],
  { revalidate: 600 },
);
