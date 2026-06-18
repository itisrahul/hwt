'use client';
import { useState } from 'react';
import Link from 'next/link';

// Quick calculator widget — instant compound interest preview on homepage
export function QuickCalc() {
  const [amount,   setAmount]   = useState(100000);
  const [rate,     setRate]     = useState(10);
  const [years,    setYears]    = useState(10);

  const result = amount * Math.pow(1 + rate / 100, years);
  const interest = result - amount;

  const fmt = (n: number) => {
    if (n >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr';
    if (n >= 1e5) return '₹' + (n / 1e5).toFixed(2) + ' L';
    return '₹' + Math.round(n).toLocaleString('en-IN');
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">⚡</span>
        <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">Quick Compound Calculator</h3>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Initial Amount (₹)</label>
          <input type="number" value={amount} onChange={e => setAmount(+e.target.value || 0)}
            className="w-full px-3 py-2 text-sm border border-amber-200 dark:border-amber-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-amber-400" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Return Rate (%)</label>
            <input type="number" value={rate} onChange={e => setRate(+e.target.value || 0)}
              className="w-full px-3 py-2 text-sm border border-amber-200 dark:border-amber-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-amber-400" />
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Years</label>
            <input type="number" value={years} onChange={e => setYears(+e.target.value || 0)}
              className="w-full px-3 py-2 text-sm border border-amber-200 dark:border-amber-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-amber-400" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl p-3 mb-3 border border-amber-100 dark:border-amber-900">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-gray-500">Final value</span>
          <span className="font-bold text-orange-500 text-lg font-mono">{fmt(result)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Interest earned</span>
          <span className="font-semibold text-green-600 dark:text-green-400 text-sm font-mono">{fmt(interest)}</span>
        </div>
        {/* Progress bar — interest % of total */}
        <div className="mt-2 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-orange-400 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (interest/result)*100)}%` }} />
        </div>
        <p className="text-[10px] text-gray-400 mt-1">
          {((interest/amount)*100).toFixed(0)}% gain on your investment
        </p>
      </div>

      <Link href="/finance/compound"
        className="flex items-center justify-center gap-2 w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs rounded-xl transition-all">
        Full Calculator with Chart & Breakdown →
      </Link>
    </div>
  );
}
