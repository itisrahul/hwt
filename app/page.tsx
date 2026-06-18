import type { Metadata } from 'next';
import Link from 'next/link';
import { CALCULATORS, getByCategory, getGroups } from '@/config/calculators';
import { QuickCalc }       from '@/components/ui/QuickCalc';
import { CompareScenario } from '@/components/ui/CompareScenario';
import { SITE_NAME } from '@/config/site';

export const metadata: Metadata = {
  title: `${SITE_NAME} — Calculators`,
  description: 'Free BMI, compound interest, loan EMI, retirement, weight loss, SIP and 30+ more calculators. Instant results. No signup.',
};

const POPULAR_SLUGS = ['bmi','weight-loss','calories','compound','sip','loan','retirement','rent-buy','blood-pressure','fd-vs-mf'];

const FACTS = [
  { icon:'📈', text:'Starting at 25 instead of 35 can double your retirement corpus with the same monthly contributions.' },
  { icon:'⚖️', text:'A healthy BMI is 18.5–24.9. For Asian adults, health risk increases above BMI 23.' },
  { icon:'🏠', text:'On a $300K mortgage at 7% for 30 years, you pay more in interest than the original loan amount.' },
  { icon:'🔥', text:'A 500 calorie daily deficit = ~0.5kg fat loss per week — the safe sustainable pace.' },
  { icon:'💡', text:'Rule of 72: divide 72 by your return rate to find years to double your money. At 8% → 9 years.' },
  { icon:'😴', text:'Waking at the end of a 90-min sleep cycle feels far more refreshing than waking mid-cycle.' },
];

function groupBy(calcs: typeof CALCULATORS) {
  const out: Record<string, typeof CALCULATORS> = {};
  calcs.forEach(c => { if (!out[c.group]) out[c.group] = []; out[c.group].push(c); });
  return out;
}

export default function HomePage() {
  const popular     = POPULAR_SLUGS.map(s => CALCULATORS.find(c => c != null && c.slug === s)).filter((c): c is NonNullable<typeof c> => c != null);
  const healthCalcs = getByCategory('health');
  const finCalcs    = getByCategory('finance');
  const hGroups     = groupBy(healthCalcs);
  const fGroups     = groupBy(finCalcs);

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      {/* HERO */}
      <section className="bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-500 dark:from-teal-950 dark:via-teal-900 dark:to-cyan-900 text-white overflow-hidden relative">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full pointer-events-none"/>
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="text-center mb-10">
            <h1 className="font-extrabold text-4xl md:text-5xl mb-3 leading-tight">Free Calculators</h1>
            <p className="text-teal-100 text-lg mb-4 max-w-xl mx-auto">{CALCULATORS.length} free tools · Instant results · No signup · 100% private</p>
            <div className="flex items-center justify-center gap-5 text-sm text-white/70"><span>✓ Runs in browser</span><span>✓ 15 currencies</span><span>✓ Metric &amp; imperial</span></div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/50 text-center mb-3">Most popular</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-3xl mx-auto">
              {popular.map(c=>(
                <Link key={c.slug} href={`/${c.category}/${c.slug}`} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-3 py-2.5 transition-all group">
                  <span className="text-xl">{c.icon}</span>
                  <span className="text-sm font-semibold text-white group-hover:text-amber-200 transition-colors leading-tight">{c.short}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* HEALTH + FINANCE side by side, 50/50 */}
        <section className="grid lg:grid-cols-2 gap-8 items-start">
          {/* HEALTH */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-xl text-teal-700 dark:text-teal-400 flex items-center gap-2">🌿 Health <span className="text-xs font-normal text-gray-400">{healthCalcs.length} tools</span></h2>
              <Link href="/health" className="text-xs font-bold text-teal-600 hover:text-teal-800 flex items-center gap-1">See all →</Link>
            </div>
            {Object.entries(hGroups).map(([group,calcs])=>(
              <div key={group}>
                <div className="flex items-center gap-2 mb-2"><span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0"/><span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{group}</span></div>
                <div className="space-y-1">
                  {calcs.map(c=>(
                    <Link key={c.slug} href={`/health/${c.slug}`} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-teal-200 dark:hover:border-teal-800 hover:bg-teal-50 dark:hover:bg-teal-950/20 transition-all group">
                      <span className="text-lg w-7 text-center flex-shrink-0">{c.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors truncate">{c.title}</p>
                          {c.popular&&<span className="flex-shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400">Popular</span>}
                        </div>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{c.desc}</p>
                      </div>
                      <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-200 group-hover:text-teal-400 transition-all group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FINANCE */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-xl text-amber-700 dark:text-amber-400 flex items-center gap-2">💰 Finance <span className="text-xs font-normal text-gray-400">{finCalcs.length} tools</span></h2>
              <Link href="/finance" className="text-xs font-bold text-amber-600 hover:text-amber-800 flex items-center gap-1">See all →</Link>
            </div>
            {Object.entries(fGroups).map(([group,calcs])=>(
              <div key={group}>
                <div className="flex items-center gap-2 mb-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0"/><span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{group}</span></div>
                <div className="space-y-1">
                  {calcs.map(c=>(
                    <Link key={c.slug} href={`/finance/${c.slug}`} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-amber-200 dark:hover:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-all group">
                      <span className="text-lg w-7 text-center flex-shrink-0">{c.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors truncate">{c.title}</p>
                          {c.popular&&<span className="flex-shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">Popular</span>}
                        </div>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{c.desc}</p>
                      </div>
                      <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-200 group-hover:text-amber-400 transition-all group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* QUICK CALC + COMPARE */}
        <section className="grid lg:grid-cols-2 gap-6">
          <div>
            <h2 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">⚡ Quick Calculator</h2>
            <QuickCalc />
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">⚖️ Compare Scenarios</h2>
            <CompareScenario />
          </div>
        </section>

        {/* DID YOU KNOW + AD */}
        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">💡 Did You Know?</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {FACTS.map((f,i)=>(
                <div key={i} className="flex gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                  <span className="text-xl flex-shrink-0">{f.icon}</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Sponsored</h3>
            <div className="ad-box h-64 mb-4"><p className="text-xs text-gray-400">Advertisement · 300×250</p></div>
            <div className="ad-box h-40"><p className="text-xs text-gray-400">Advertisement · 300×150</p></div>
          </aside>
        </section>

        {/* WHY */}
        <section className="bg-gradient-to-br from-teal-600 to-cyan-500 rounded-2xl p-8 text-white text-center">
          <h2 className="font-bold text-xl mb-6">Why HealthWealthTools?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[{i:'🔒',t:'100% Private',d:'All calculations run in your browser. Nothing is ever sent to a server.'},{i:'✅',t:'Science-backed',d:'Mifflin-St Jeor BMR, US Navy body fat, standard compound interest — real formulas.'},{i:'🌍',t:'Works globally',d:'15 currencies, metric and imperial. No region lock-in.'}].map(f=><div key={f.t}><div className="text-3xl mb-2">{f.i}</div><p className="font-bold text-sm mb-1">{f.t}</p><p className="text-xs text-teal-100 leading-relaxed">{f.d}</p></div>)}
          </div>
        </section>
      </div>
    </div>
  );
}
