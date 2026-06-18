'use client';

import { useState, useRef, useEffect } from 'react';
import { downloadReminderICS, REMINDER_INTERVALS, type ReminderInterval } from '@/lib/icsReminder';

interface Props {
  calcName: string;
  calcUrl: string;
  /** Optional one-line result summary, e.g. "BMI 22.9 — Normal weight" */
  resultSummary?: string;
}

/**
 * RecheckReminder — "remind me to recalculate" button with an interval
 * picker. Generates a real .ics calendar file client-side; no backend,
 * no email service, no account required. See lib/icsReminder.ts for the
 * reasoning behind this as the first retention mechanic to build.
 */
export function RecheckReminder({ calcName, calcUrl, resultSummary }: Props) {
  const [open, setOpen]   = useState(false);
  const [done, setDone]   = useState<ReminderInterval | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const pick = (interval: ReminderInterval) => {
    downloadReminderICS({ calcName, calcUrl, interval, resultSummary });
    setDone(interval);
    setOpen(false);
    setTimeout(() => setDone(null), 3000);
  };

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold transition-all"
      >
        {done ? `✅ Reminder set (${REMINDER_INTERVALS.find(i => i.value === done)?.label.toLowerCase()})` : '🔔 Remind me to recalculate'}
      </button>

      {open && (
        <div className="absolute z-20 mt-1.5 left-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-2 min-w-[170px]">
          <p className="text-[10px] text-gray-400 px-2 pb-1.5 pt-0.5">Add to your calendar:</p>
          {REMINDER_INTERVALS.map(opt => (
            <button
              key={opt.value}
              onClick={() => pick(opt.value)}
              className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-teal-950/30 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
