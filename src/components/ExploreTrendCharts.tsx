import React, { useMemo, useState } from 'react';
import * as d3 from 'd3';
import { BarChart3, TrendingUp } from 'lucide-react';
import { EXPLORE_DAILY_GROWTH, HASHTAG_TREND_METRICS } from '../data/mockData';
import { DailyGrowthPoint, GrowthMetricKey } from '../types/fashion';
import { computeGrowthSummary, sortHashtagsByMetric } from '../utils/fashionLogic';

interface ExploreTrendChartsProps {
  activeTag: string;
  onSelectHashtag: (tag: string) => void;
}

const METRIC_OPTIONS: { key: GrowthMetricKey; label: string; unit: string }[] = [
  { key: 'outfitPosts', label: 'Outfit Posts', unit: 'posts' },
  { key: 'courtVotes', label: 'Court Votes', unit: 'votes' },
  { key: 'styleSaves', label: 'Style Saves', unit: 'saves' },
];

export const ExploreTrendCharts: React.FC<ExploreTrendChartsProps> = ({
  activeTag,
  onSelectHashtag,
}) => {
  const [selectedMetric, setSelectedMetric] = useState<GrowthMetricKey>('outfitPosts');
  const [hoveredDay, setHoveredDay] = useState<DailyGrowthPoint | null>(null);
  const [hashtagSort, setHashtagSort] = useState<'volume' | 'growth'>('volume');

  const metricMeta =
    METRIC_OPTIONS.find((m) => m.key === selectedMetric) ?? METRIC_OPTIONS[0];

  const summary = useMemo(
    () => computeGrowthSummary(EXPLORE_DAILY_GROWTH, selectedMetric),
    [selectedMetric]
  );

  // D3 Line + Area Chart Geometry (560 x 230 viewBox)
  const lineChart = useMemo(() => {
    const width = 560;
    const height = 230;
    const margin = { top: 18, right: 16, bottom: 30, left: 42 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const maxVal = d3.max(EXPLORE_DAILY_GROWTH, (d) => d[selectedMetric]) ?? 100;
    const yMax = Math.ceil(maxVal * 1.12);

    const xScale = d3
      .scalePoint<number>()
      .domain(EXPLORE_DAILY_GROWTH.map((d) => d.dayIndex))
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear().domain([0, yMax]).nice().range([innerHeight, 0]);

    const lineGenerator = d3
      .line<DailyGrowthPoint>()
      .x((d) => xScale(d.dayIndex) ?? 0)
      .y((d) => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX);

    const areaGenerator = d3
      .area<DailyGrowthPoint>()
      .x((d) => xScale(d.dayIndex) ?? 0)
      .y0(innerHeight)
      .y1((d) => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX);

    const linePath = lineGenerator(EXPLORE_DAILY_GROWTH) ?? '';
    const areaPath = areaGenerator(EXPLORE_DAILY_GROWTH) ?? '';
    const yTicks = yScale.ticks(4);
    const xTickDays = [1, 8, 15, 22, 30];

    const plottedPoints = EXPLORE_DAILY_GROWTH.map((d) => ({
      point: d,
      cx: xScale(d.dayIndex) ?? 0,
      cy: yScale(d[selectedMetric]),
    }));

    return {
      width,
      height,
      margin,
      innerWidth,
      innerHeight,
      xScale,
      yScale,
      linePath,
      areaPath,
      yTicks,
      xTickDays,
      plottedPoints,
    };
  }, [selectedMetric]);

  // D3 Horizontal Bar Chart Geometry for Hashtags (520 x 264 viewBox)
  const sortedHashtags = useMemo(
    () => sortHashtagsByMetric(HASHTAG_TREND_METRICS, hashtagSort),
    [hashtagSort]
  );

  const barChart = useMemo(() => {
    const width = 520;
    const height = 264;
    const margin = { top: 8, right: 88, bottom: 16, left: 130 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const maxMetricVal =
      d3.max(sortedHashtags, (d) =>
        hashtagSort === 'volume' ? d.posts30d : d.growthPercent
      ) ?? 100;

    const yScale = d3
      .scaleBand<string>()
      .domain(sortedHashtags.map((d) => d.hashtag))
      .range([0, innerHeight])
      .padding(0.28);

    const xScale = d3
      .scaleLinear()
      .domain([0, maxMetricVal * 1.1])
      .range([0, innerWidth]);

    const bars = sortedHashtags.map((item) => {
      const value = hashtagSort === 'volume' ? item.posts30d : item.growthPercent;
      return {
        item,
        y: yScale(item.hashtag) ?? 0,
        barHeight: yScale.bandwidth(),
        barWidth: Math.max(8, xScale(value)),
      };
    });

    return { width, height, margin, innerWidth, innerHeight, bars };
  }, [sortedHashtags, hashtagSort]);

  const activeFocusDay = hoveredDay ?? summary.peakPoint;

  return (
    <section
      aria-labelledby="explore-analytics-heading"
      className="bg-[#12121B] border border-white/[0.08] rounded-2xl p-4 sm:p-6 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#F5B942]">30-Day Fashion Pulse · D3 Analytics</p>
          <h2
            id="explore-analytics-heading"
            className="font-editorial text-2xl font-bold text-[#F8FAFC] mt-1"
          >
            Trending Hashtags &amp; 30-Day Growth
          </h2>
        </div>
        <span className="text-xs text-[#A1A1AA]">
          Nov 6 – Dec 5 · Nigerian Style Index
        </span>
      </div>

      {/* Two-Column D3 Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Chart 1: 30-Day Growth Area/Line Chart */}
        <div
          className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-4"
          data-testid="d3-growth-chart-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#F5B942]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">30-Day Activity Growth</h3>
            </div>
            <div className="flex items-center gap-1" role="group" aria-label="Select growth metric">
              {METRIC_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setSelectedMetric(opt.key);
                    setHoveredDay(null);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap ${
                    selectedMetric === opt.key
                      ? 'bg-[#9333EA] text-[#F8FAFC]'
                      : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-[#12121B] rounded-xl p-2.5">
              <p className="text-[11px] text-[#A1A1AA]">30-Day Total</p>
              <p className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#F8FAFC]">
                {summary.total.toLocaleString()}
              </p>
            </div>
            <div className="bg-[#12121B] rounded-xl p-2.5">
              <p className="text-[11px] text-[#A1A1AA]">Daily Average</p>
              <p className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#F8FAFC]">
                {summary.dailyAverage.toLocaleString()}
              </p>
            </div>
            <div className="bg-[#12121B] rounded-xl p-2.5">
              <p className="text-[11px] text-[#A1A1AA]">30d Momentum</p>
              <p className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#F5B942]">
                +{summary.growthPercent}%
              </p>
            </div>
          </div>

          {/* Active Point Readout */}
          <div className="flex items-center justify-between text-xs text-[#A1A1AA] px-1">
            <span>
              {hoveredDay ? 'Selected Day:' : 'Peak Day:'}{' '}
              <strong className="text-[#F8FAFC]">{activeFocusDay.dateLabel}</strong>
            </span>
            <span className="font-mono tabular-nums text-[#A855F7] font-semibold">
              {activeFocusDay[selectedMetric].toLocaleString()} {metricMeta.unit}
            </span>
          </div>

          {/* D3 SVG Area/Line Chart */}
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${lineChart.width} ${lineChart.height}`}
              className="w-full h-auto"
              role="img"
              aria-label={`D3 30-day ${metricMeta.label} growth chart`}
            >
              <defs>
                <linearGradient id="daOriginalAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9333EA" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#9333EA" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <g transform={`translate(${lineChart.margin.left},${lineChart.margin.top})`}>
                {/* Y-axis gridlines & labels */}
                {lineChart.yTicks.map((tick) => {
                  const yPos = lineChart.yScale(tick);
                  return (
                    <g key={tick} transform={`translate(0,${yPos})`}>
                      <line
                        x1={0}
                        x2={lineChart.innerWidth}
                        y1={0}
                        y2={0}
                        stroke="rgba(255,255,255,0.07)"
                        strokeDasharray="3,3"
                      />
                      <text
                        x={-8}
                        y={4}
                        textAnchor="end"
                        fill="#A1A1AA"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis labels */}
                {lineChart.xTickDays.map((dayIdx) => {
                  const point = EXPLORE_DAILY_GROWTH.find((p) => p.dayIndex === dayIdx);
                  if (!point) return null;
                  const xPos = lineChart.xScale(dayIdx) ?? 0;
                  return (
                    <text
                      key={dayIdx}
                      x={xPos}
                      y={lineChart.innerHeight + 20}
                      textAnchor="middle"
                      fill="#A1A1AA"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {point.dateLabel}
                    </text>
                  );
                })}

                {/* Area + Line */}
                <path d={lineChart.areaPath} fill="url(#daOriginalAreaGrad)" />
                <path
                  d={lineChart.linePath}
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />

                {/* Interactive Points */}
                {lineChart.plottedPoints.map(({ point, cx, cy }) => {
                  const isFocused = activeFocusDay.dayIndex === point.dayIndex;
                  return (
                    <g key={point.dayIndex}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isFocused ? 5 : 2.5}
                        fill={isFocused ? '#F5B942' : '#A855F7'}
                        stroke="#09090F"
                        strokeWidth={isFocused ? 2 : 0}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={10}
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredDay(point)}
                        onClick={() => setHoveredDay(point)}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Chart 2: Trending Hashtags Horizontal Bar Chart */}
        <div
          className="bg-[#191925] border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-4"
          data-testid="d3-hashtags-chart-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#F5B942]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Trending Hashtags (30 Days)
              </h3>
            </div>
            <div className="flex items-center gap-1" role="group" aria-label="Sort hashtags">
              <button
                type="button"
                onClick={() => setHashtagSort('volume')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                  hashtagSort === 'volume'
                    ? 'bg-[#9333EA] text-[#F8FAFC]'
                    : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                }`}
              >
                By Volume
              </button>
              <button
                type="button"
                onClick={() => setHashtagSort('growth')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                  hashtagSort === 'growth'
                    ? 'bg-[#9333EA] text-[#F8FAFC]'
                    : 'bg-[#12121B] text-[#A1A1AA] hover:text-[#F8FAFC]'
                }`}
              >
                By Growth %
              </button>
            </div>
          </div>

          <p className="text-xs text-[#A1A1AA]">
            Click any bar in the chart to filter the Trending Outfits grid below.
          </p>

          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${barChart.width} ${barChart.height}`}
              className="w-full h-auto"
              role="img"
              aria-label="D3 horizontal bar chart of trending Nigerian fashion hashtags over 30 days"
            >
              <g transform={`translate(${barChart.margin.left},${barChart.margin.top})`}>
                {barChart.bars.map(({ item, y, barHeight, barWidth }) => {
                  const isActive = activeTag.toLowerCase() === item.hashtag.toLowerCase();
                  return (
                    <g
                      key={item.hashtag}
                      transform={`translate(0,${y})`}
                      onClick={() => onSelectHashtag(item.hashtag)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`Filter outfits by ${item.hashtag}, ${item.posts30d} posts, +${item.growthPercent}% growth`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectHashtag(item.hashtag);
                        }
                      }}
                    >
                      <text
                        x={-10}
                        y={barHeight / 2 + 4}
                        textAnchor="end"
                        fill={isActive ? '#F5B942' : '#F8FAFC'}
                        fontSize="11.5"
                        fontWeight={isActive ? '700' : '500'}
                      >
                        {item.hashtag}
                      </text>

                      <rect
                        x={0}
                        y={0}
                        width={barChart.innerWidth}
                        height={barHeight}
                        rx={6}
                        fill="#12121B"
                      />

                      <rect
                        x={0}
                        y={0}
                        width={barWidth}
                        height={barHeight}
                        rx={6}
                        fill={isActive ? '#F5B942' : '#9333EA'}
                        opacity={isActive ? 1 : 0.88}
                      />

                      <text
                        x={barChart.innerWidth + 10}
                        y={barHeight / 2 + 4}
                        fill={isActive ? '#F5B942' : '#A1A1AA'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {hashtagSort === 'volume'
                          ? `${item.posts30d.toLocaleString()} · +${item.growthPercent}%`
                          : `+${item.growthPercent}% · ${item.posts30d.toLocaleString()}`}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
