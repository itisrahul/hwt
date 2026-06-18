import Link from 'next/link';
import { CALCULATORS, getGroups } from '@/config/calculators';
import { SITE_NAME, PARTNER_NAME, PARTNER_URL } from '@/config/site';

const healthCalcs  = CALCULATORS.filter(c => c.category === 'health');
const financeGroups = getGroups('finance');

// Finance grouped by section for meaningful footer columns
const finSections = Object.entries(financeGroups);
const finCol1 = finSections.slice(0, Math.ceil(finSections.length / 2));
const finCol2 = finSections.slice(Math.ceil(finSections.length / 2));

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-16 print:hidden">
      {/* Partner CTA */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600 py-8 px-4 text-center">
        <p className="text-white font-bold text-lg mb-1">Looking for wellness &amp; finance articles?</p>
        <p className="text-teal-200 text-sm mb-4">
          Visit {PARTNER_NAME} — evidence-based content, product recommendations and expert plans.
        </p>
        <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-6 py-2.5 rounded-xl hover:shadow-lg transition-all text-sm">
          Explore {PARTNER_NAME} ↗
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-extrabold text-white text-lg mb-2">
              <span className="text-teal-400">Health</span><span className="text-orange-400">Wealth</span>
              <span className="text-gray-400 font-normal text-sm ml-1">Tools</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">
              60 free calculators for health and wealth. No signup. Always free.
            </p>
            <div className="flex flex-col gap-1 text-xs">
              <span className="text-teal-500">✓ 100% private — runs in browser</span>
              <span className="text-teal-500">✓ 15 currencies supported</span>
              <span className="text-teal-500">✓ Metric &amp; imperial units</span>
            </div>
          </div>

          {/* Health */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">🌿 Health</h3>
            <ul className="space-y-1.5">
              {healthCalcs.map(c => (
                <li key={c.slug}>
                  <Link href={`/health/${c.slug}`}
                    className="text-xs text-gray-500 hover:text-teal-400 transition-colors">
                    {c.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Finance — Grow & Borrow */}
          <div>
            {finCol1.map(([group, calcs]) => (
              <div key={group} className="mb-4">
                <h3 className="text-white font-semibold mb-2 text-sm">💰 {group}</h3>
                <ul className="space-y-1.5">
                  {calcs.map(c => (
                    <li key={c.slug}>
                      <Link href={`/finance/${c.slug}`}
                        className="text-xs text-gray-500 hover:text-orange-400 transition-colors">
                        {c.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Finance — Plan Ahead & Tools */}
          <div>
            {finCol2.map(([group, calcs]) => (
              <div key={group} className="mb-4">
                <h3 className="text-white font-semibold mb-2 text-sm">💰 {group}</h3>
                <ul className="space-y-1.5">
                  {calcs.map(c => (
                    <li key={c.slug}>
                      <Link href={`/finance/${c.slug}`}
                        className="text-xs text-gray-500 hover:text-orange-400 transition-colors">
                        {c.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} {SITE_NAME} · Free online calculators · Not financial advice</p>
          <div className="flex gap-4">
            <Link href="/about"          className="hover:text-gray-400 transition-colors">About</Link>
            <Link href="/contact"        className="hover:text-gray-400 transition-colors">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-gray-400 transition-colors">Privacy</Link>
            <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer"
              className="hover:text-teal-400 transition-colors">{PARTNER_NAME} ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
