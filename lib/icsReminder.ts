/**
 * lib/icsReminder.ts — generates a downloadable .ics calendar file that
 * reminds the user to come back and recalculate.
 *
 * WHY THIS EXISTS
 * ----------------
 * Calculators are inherently one-time-use: you get your number and leave.
 * The cheapest possible way to manufacture a future return visit, without
 * any backend, email service, or account system, is to let the calendar
 * app the user already has do the reminding for you. Every major calendar
 * app (Google Calendar, Outlook, Apple Calendar) opens .ics files natively
 * and will fire its own notification — so this is a complete "reminder
 * system" with zero infrastructure on our side.
 *
 * This module is intentionally framework-agnostic (no React/Next.js
 * imports) so it can be reused identically from any component, and ported
 * unchanged if a server-rendered version is ever needed.
 */

export type ReminderInterval = '3m' | '6m' | '12m';

const INTERVAL_MONTHS: Record<ReminderInterval, number> = {
  '3m': 3,
  '6m': 6,
  '12m': 12,
};

const INTERVAL_LABEL: Record<ReminderInterval, string> = {
  '3m': '3 months',
  '6m': '6 months',
  '12m': '1 year',
};

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

/** Format a Date as the UTC-based YYYYMMDDTHHMMSSZ string .ics requires. */
function toICSDate(d: Date): string {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

/** Escape text per RFC 5545 (commas, semicolons, newlines, backslashes). */
function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export interface ReminderOptions {
  /** e.g. "BMI Calculator" */
  calcName: string;
  /** e.g. "https://healthwealthtools.com/health/bmi" */
  calcUrl: string;
  /** Which interval to remind after. */
  interval: ReminderInterval;
  /** A one-line summary of the result being reminded about, e.g. "BMI 22.9 — Normal weight" */
  resultSummary?: string;
}

/** Builds the raw .ics file content as a string. */
export function buildReminderICS(opts: ReminderOptions): string {
  const months = INTERVAL_MONTHS[opts.interval];
  const start = new Date();
  start.setMonth(start.getMonth() + months);

  const end = new Date(start.getTime() + 30 * 60 * 1000); // 30-minute "event"
  const created = new Date();

  const title = `Recalculate your ${opts.calcName}`;
  const descLines = [
    opts.resultSummary ? `Last result: ${opts.resultSummary}` : null,
    `It's been ${INTERVAL_LABEL[opts.interval]} — numbers like this change. Recalculate here:`,
    opts.calcUrl,
  ].filter(Boolean) as string[];

  const uid = `reminder-${Date.now()}-${Math.random().toString(36).slice(2)}@healthwealthtools`;

  // RFC 5545 requires CRLF line endings.
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//HealthWealthTools//Recheck Reminder//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toICSDate(created)}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(descLines.join('\\n'))}`,
    `URL:${opts.calcUrl}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeICS(title)}`,
    'TRIGGER:-PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

/** Triggers a browser download of the .ics file. No-op outside the browser. */
export function downloadReminderICS(opts: ReminderOptions): void {
  if (typeof window === 'undefined') return;

  const ics = buildReminderICS(opts);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${opts.calcName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-reminder.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}

export const REMINDER_INTERVALS: { value: ReminderInterval; label: string }[] = [
  { value: '3m',  label: 'In 3 months' },
  { value: '6m',  label: 'In 6 months' },
  { value: '12m', label: 'In 1 year' },
];
