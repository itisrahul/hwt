'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getTrend, recordTrendPoint, clearTrend, trendChangePct, type TrendPoint } from '@/lib/trendTracking';
import { extractResultCards, parseNumericValue } from '@/lib/extractResults';

interface Props {
  /** calculator slug, used as the storage key */
  slug: string;
  /** which result-card label to track, e.g. "BMI" or "Maturity value" — defaults to the first result card found */
  trackLabel?: string;
}

/**
 * TrendChart — captures a snapshot of the current result on mount, then
 * renders the history as a small line chart once 2+ points exist. Works
 * for ANY calculator with zero per-calculator code: it reads from the same
 * `#calc-widget` / `.result-card` DOM convention as the download feature.
 *
 * Renders nothing on a user's first-ever visit to a given calculator (only
 * 1 point exists yet) — the chart appears starting on their second visit,
 * which is exactly when "see your trend" becomes meaningful.
 */
export function TrendChart({ slug, trackLabel }: Props) {
  const [points, setPoints] = useState<TrendPoint[]>([]);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    // Give the calculator widget a moment to render its first result.
    const t = setTimeout(() => {
      const container = document.getElementById('calc-widget');
      const results = extractResultCards(container);
      if (results.length === 0) return;

      const target = trackLabel
        ? results.find(r => r.label.toLowerCase().includes(trackLabel.toLowerCase())) ?? results[0]
        : results[0];

      const numeric = parseNumericValue(target.value);
      if (numeric === null) return;

      const updated = recordTrendPoint(slug, {
        value: numeric,
        label: target.label,
        display: target.value,
      });
      setPoints(updated);
    }, 600);

    return () => clearTimeout(t);
  }, [slug, trackLabel]);

  if (points.length < 2 || cleared) return null;

  const change = trendChangePct(points);
  const chartData = points.map(p => ({
    date: new Date(p.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    value: p.value,
    display: p.display,
  }));

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 mt-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
          📈 Your {points[0].label} trend
        </p>
        <button
          onClick={() => { clearTrend(slug); setCleared(true); }}
          className="text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          Clear history
        </button>
      </div>

      {change !== null && (
        <p className={`text-xs mb-3 ${change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-orange-500 dark:text-orange-400'}`}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}% since your first check · {points.length} check-ins
        </p>
      )}

      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={chartData} margin={{ top: 5, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="date" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 10 }} width={40} domain={['auto', 'auto']} />
          <Tooltip
            formatter={(_: number, __: string, ctx: any) => [ctx.payload.display, points[0].label]}
            labelFormatter={l => l}
          />
          <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>

      <p className="text-[10px] text-gray-400 mt-2">
        Saved privately in your browser. Come back anytime to keep tracking.
      </p>
    </div>
  );
}
