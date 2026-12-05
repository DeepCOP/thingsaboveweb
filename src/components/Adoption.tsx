'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import MetricsError from '@/src/components/MetricsError';
import type { AdoptionGrowthPoint, AdoptionMetrics } from '@/src/types/adoption';

const CHART_WIDTH = 460;
const CHART_HEIGHT = 220;
const CHART_PADDING = { top: 18, right: 18, bottom: 20, left: 14 };
const CHART_BASELINE = CHART_HEIGHT - CHART_PADDING.bottom;

type Point = AdoptionGrowthPoint & {
  x: number;
  y: number;
};

type ChartColors = {
  line: [string, string];
  fill: string;
  dot: string;
  halo: string;
};

const READER_COLORS: ChartColors = {
  line: ['#179f78', '#27b086'],
  fill: '26, 163, 122',
  dot: '#22a37a',
  halo: 'rgba(26, 163, 122, 0.14)',
};

const PLANS_COLORS: ChartColors = {
  line: ['#2563eb', '#3b82f6'],
  fill: '37, 99, 235',
  dot: '#2563eb',
  halo: 'rgba(37, 99, 235, 0.14)',
};

type AdoptionProps = {
  /** null when the metrics failed to load. */
  metrics: Omit<AdoptionMetrics, 'stats'> | null;
  copy: {
    headlineStart: string;
    headlineAccent: string;
    intro: string;
    chartLabel: string;
    chartAriaLabel: string;
    plansChartLabel: string;
    plansChartAriaLabel: string;
    ctaPrompt: string;
    ctaLabel: string;
  };
};

function buildSmoothPath(chartPoints: Point[]) {
  if (chartPoints.length === 0) return '';

  return chartPoints.reduce((path, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`;
    }

    const previousPoint = chartPoints[index - 1];
    const controlX = (previousPoint.x + point.x) / 2;

    return `${path} C ${controlX} ${previousPoint.y}, ${controlX} ${point.y}, ${point.x} ${point.y}`;
  }, '');
}

type GrowthChartProps = {
  id: string;
  label: string;
  ariaLabel: string;
  data: AdoptionGrowthPoint[];
  axisLabels: string[];
  chartRangeLabel: string;
  colors: ChartColors;
  inView: boolean;
  delay: number;
};

function GrowthChart({
  id,
  label,
  ariaLabel,
  data,
  axisLabels,
  chartRangeLabel,
  colors,
  inView,
  delay,
}: GrowthChartProps) {
  const safeData =
    data.length > 0
      ? data
      : Array.from({ length: 9 }, (_, index) => ({
          label: `${index + 1}`,
          value: 0,
        }));

  const maxValue = Math.max(...safeData.map((item) => item.value), 1);
  const usableWidth = CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right;
  const usableHeight = CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom;
  const points = safeData.map((item, index) => {
    const denominator = Math.max(safeData.length - 1, 1);
    const x = CHART_PADDING.left + (usableWidth * index) / denominator;
    const y = CHART_PADDING.top + usableHeight * (1 - item.value / maxValue);

    return { ...item, x, y };
  });
  const linePath = buildSmoothPath(points);
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${CHART_BASELINE} L ${points[0].x} ${CHART_BASELINE} Z`
    : '';
  const latestValue = safeData[safeData.length - 1]?.value ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className="overflow-hidden rounded-[28px] border border-emerald-200/80 bg-white/90 p-5 shadow-[0_26px_70px_-40px_rgba(15,23,42,0.18)] backdrop-blur dark:border-emerald-900/70 dark:bg-white/5 dark:shadow-[0_28px_80px_-45px_rgba(0,0,0,0.7)] sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <div className="text-base font-medium text-slate-700 dark:text-slate-200">{label}</div>
          <div className="text-sm text-slate-400 dark:text-slate-500">{chartRangeLabel}</div>
        </div>
        <div className="text-2xl font-bold tracking-tight" style={{ color: colors.dot }}>
          {latestValue.toLocaleString('en-US')}
        </div>
      </div>

      <div className="mt-4 h-[10rem] sm:h-[12rem]">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="h-full w-full"
          role="img"
          aria-label={`${ariaLabel} for ${chartRangeLabel}`}>
          <defs>
            <linearGradient id={`${id}-area-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`rgba(${colors.fill}, 0.18)`} />
              <stop offset="100%" stopColor={`rgba(${colors.fill}, 0.03)`} />
            </linearGradient>
            <linearGradient id={`${id}-line-stroke`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={colors.line[0]} />
              <stop offset="100%" stopColor={colors.line[1]} />
            </linearGradient>
            <filter id={`${id}-line-glow`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="7"
                floodColor={colors.dot}
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          <motion.path
            d={areaPath}
            fill={`url(#${id}-area-fill)`}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: delay + 0.15 }}
          />

          <motion.path
            d={linePath}
            fill="none"
            stroke={`url(#${id}-line-stroke)`}
            strokeWidth="3.5"
            strokeLinecap="round"
            filter={`url(#${id}-line-glow)`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.25, delay: delay + 0.08, ease: 'easeOut' }}
          />

          {points.map((point, index) => (
            <motion.g
              key={`${point.label}-${index}`}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: delay + 0.25 + index * 0.07 }}>
              <circle cx={point.x} cy={point.y} r="7" fill={colors.halo} />
              <circle
                cx={point.x}
                cy={point.y}
                r="4.5"
                fill={colors.dot}
                stroke="white"
                strokeWidth="2.5"
              />
            </motion.g>
          ))}
        </svg>
      </div>

      <div className="mt-2 flex items-start justify-between gap-2 px-1 text-xs tracking-tight text-slate-400 dark:text-slate-500 sm:text-sm">
        {axisLabels.map((axisLabel) => (
          <div key={axisLabel}>{axisLabel}</div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Adoption({ metrics, copy }: AdoptionProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const current = sectionRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="readers"
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f9fefd_0%,#eef9f8_45%,#e9f5f4_100%)] py-24 dark:bg-[linear-gradient(180deg,#041311_0%,#071c18_50%,#0a211d_100%)] sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-600/20" />
        <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-500/10" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            {copy.headlineStart}
            <span className="mt-3 block text-[#1aa37a]">{copy.headlineAccent}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-2xl">
            {copy.intro}
          </p>
        </motion.div>

        {metrics ? (
          <div className="grid gap-6 md:grid-cols-2">
            <GrowthChart
              id="reader-growth"
              label={copy.chartLabel}
              ariaLabel={copy.chartAriaLabel}
              data={metrics.readerGrowthData}
              axisLabels={metrics.axisLabels}
              chartRangeLabel={metrics.chartRangeLabel}
              colors={READER_COLORS}
              inView={inView}
              delay={0.2}
            />
            <GrowthChart
              id="plans-completed"
              label={copy.plansChartLabel}
              ariaLabel={copy.plansChartAriaLabel}
              data={metrics.plansCompletedData}
              axisLabels={metrics.axisLabels}
              chartRangeLabel={metrics.chartRangeLabel}
              colors={PLANS_COLORS}
              inView={inView}
              delay={0.3}
            />
          </div>
        ) : (
          <MetricsError className="mx-auto w-full max-w-2xl" />
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="flex flex-col items-center justify-center gap-6 text-center sm:flex-row sm:text-left">
          {metrics && metrics.avatars.length > 0 && (
            <div className="flex -space-x-3">
              {metrics.avatars.map((avatar) => (
                <div
                  key={`${avatar.className}-${avatar.label}`}
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-white font-semibold shadow-sm dark:border-[#0a211d] ${avatar.className} ${avatar.compact ? 'text-sm' : 'text-xl'}`}>
                  {avatar.label}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <p className="text-2xl text-slate-600 dark:text-slate-300">{copy.ctaPrompt}</p>
            <button
              type="button"
              onClick={() => router.push('/auth/sign-up')}
              className="group inline-flex items-center gap-2 text-2xl font-medium text-[#1aa37a] transition-colors hover:text-[#148463] dark:text-emerald-400 dark:hover:text-emerald-300">
              <span>{copy.ctaLabel}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
