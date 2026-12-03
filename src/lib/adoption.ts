import 'server-only';

import { addDays, endOfDay, format, parseISO, startOfDay, subDays } from 'date-fns';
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

type PlanGroupSchedule = Pick<
  Database['public']['Tables']['plan_groups']['Row'],
  'id' | 'start_date'
> & {
  devotional_plans: Pick<
    Database['public']['Tables']['devotional_plans']['Row'],
    'total_days'
  > | null;
};

type PersonalCompletionLite = Pick<
  Database['public']['Tables']['plan_progress']['Row'],
  'created_at' | 'updated_at'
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
 * Group plans follow a fixed schedule: day 1 is start_date, so the last day is
 * start_date + total_days - 1. Each group counts once, however many members it has.
 * - Completed: the last day has passed.
 * - Active: it has started and the last day has not passed yet.
 */
function countGroupPlans(groups: PlanGroupSchedule[], now: Date) {
  // Dates are compared as yyyy-MM-dd strings, which sort chronologically.
  const todayKey = format(now, 'yyyy-MM-dd');
  // A group plan counts as completed from the day after its last day.
  const completionDates: Date[] = [];
  let activeGroupPlans = 0;

  for (const group of groups) {
    const totalDays = group.devotional_plans?.total_days;
    if (!totalDays || totalDays < 1) continue;

    const lastDay = addDays(parseISO(group.start_date), totalDays - 1);

    if (format(lastDay, 'yyyy-MM-dd') < todayKey) {
      completionDates.push(addDays(lastDay, 1));
    } else if (group.start_date <= todayKey) {
      activeGroupPlans += 1;
    }
  }

  return { groupPlansCompleted: completionDates.length, activeGroupPlans, completionDates };
}

/** Running total of `dates` (sorted ascending) at each sample date. */
function buildCumulativeSeries(dates: Date[], sampleDates: Date[]) {
  let index = 0;

  return sampleDates.map((sampleDate) => {
    while (index < dates.length && dates[index].getTime() <= sampleDate.getTime()) {
      index += 1;
    }

    return { label: format(sampleDate, 'MMM d'), value: index };
  });
}

const sortByTime = (dates: Date[]) => dates.sort((left, right) => left.getTime() - right.getTime());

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
    readerGrowthData: buildCumulativeSeries([], sampleDates),
    plansCompletedData: buildCumulativeSeries([], sampleDates),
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

      const [profilesResult, behaviorResult, personalCompletions, groups] = await Promise.all([
        supabase
          .from('profiles')
          .select('id, first_name, last_name, created_at, last_seen')
          .order('created_at', { ascending: true }),
        supabase.from('user_behavior_snapshot').select('user_id, last_activity_at, last_seen'),
        fetchAllRows<PersonalCompletionLite>((from, to) =>
          supabase
            .from('plan_progress')
            .select('created_at, updated_at')
            .is('group_id', null)
            .eq('completed_once', true)
            .order('id')
            .range(from, to),
        ),
        fetchAllRows<PlanGroupSchedule>((from, to) =>
          supabase
            .from('plan_groups')
            .select('id, start_date, devotional_plans(total_days)')
            .order('id')
            .range(from, to),
        ),
      ]);

      if (profilesResult.error) throw profilesResult.error;
      if (behaviorResult.error) throw behaviorResult.error;
      const {
        groupPlansCompleted,
        activeGroupPlans,
        completionDates: groupCompletionDates,
      } = countGroupPlans(groups, now);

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

      const readerGrowthData = buildCumulativeSeries(createdDates, sampleDates);

      // Same parts as the "Plans completed" stat, so the chart ends on the stat's value.
      const planCompletionDates = sortByTime([
        ...personalCompletions.map(
          (progress) =>
            toDate(progress.updated_at) ?? toDate(progress.created_at) ?? chartStartDate,
        ),
        ...groupCompletionDates,
      ]);
      const plansCompletedData = buildCumulativeSeries(planCompletionDates, sampleDates);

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
          // Plans completed = personal completions + completed group plans (once per group).
          plansCompleted: personalCompletions.length + groupPlansCompleted,
          groupPlansCompleted,
          activeGroupPlans,
        }),
        readerGrowthData,
        plansCompletedData,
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
