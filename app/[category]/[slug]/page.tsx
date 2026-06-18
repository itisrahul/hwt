import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBySlug, getRelated, getAllSlugs, type Category } from '@/config/calculators';
import { CalcRenderer } from '@/components/calculators/CalcRenderer';
import { CalcSEOContent } from '@/components/calculators/CalcSEOContent';
import { PairWith } from '@/components/calculators/PairWith';
import { PageActions } from '@/components/calculators/PageActions';
import { CalcHistory } from '@/components/ui/CalcHistory';
import { TrendChart } from '@/components/ui/TrendChart';
import { ExploreCalculators } from '@/components/calculators/ExploreCalculators';
import { StructuredData, BreadcrumbSchema } from '@/components/ui/StructuredData';
import { SITE_NAME, SITE_URL, PARTNER_URL, PARTNER_NAME } from '@/config/site';

export async function generateStaticParams() {
  return getAllSlugs().map(({ category, slug }) => ({ category, slug }));
}

export async function generateMetadata({ params }: { params: { category: string; slug: string } }): Promise<Metadata> {
  const c = getBySlug(params.slug);
  if (!c) return {};
  return {
    title: `${c.title} | ${SITE_NAME}`,
    description: c.metaDesc,
    keywords: c.tags,
    alternates: { canonical: `${SITE_URL}/${c.category}/${c.slug}` },
    openGraph: { title: `${c.title} | ${SITE_NAME}`, description: c.metaDesc, type: 'website' },
  };
}

export default function CalcPage({ params }: { params: { category: string; slug: string } }) {
  const calc = getBySlug(params.slug);
  if (!calc) notFound();

  const related  = getRelated(params.slug, params.category as Category);
  const isH      = calc.category === 'health';
  const tipAccent = isH ? 'bg-teal-500' : 'bg-orange-500';
  const pageUrl  = `${SITE_URL}/${calc.category}/${calc.slug}`;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <StructuredData slug={calc.slug} title={calc.title} desc={calc.metaDesc} url={pageUrl} />
      {calc.faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': calc.faq.map(f => ({
            '@type': 'Question',
            'name': f.q,
            'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
          })),
        }) }} />
      )}
      <BreadcrumbSchema items={[
        { name: 'Home', url: SITE_URL },
        { name: calc.category.charAt(0).toUpperCase() + calc.category.slice(1), url: `${SITE_URL}/${calc.category}` },
        { name: calc.short, url: pageUrl },
      ]} />
      {calc.content && calc.content.howItWorks.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          'name': `How to use the ${calc.title}`,
          'description': calc.content.intro,
          'step': calc.content.howItWorks.map(s => ({
            '@type': 'HowToStep',
            'name': s.title,
            'text': s.body,
          })),
        }) }} />
      )}

      <div className={`h-1 w-full ${isH ? 'bg-gradient-to-r from-teal-500 to-cyan-500' : 'bg-gradient-to-r from-orange-500 to-amber-500'}`} />

      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 flex items-center gap-1.5 mb-4">
          <Link href="/" className="hover:text-gray-600 dark:hover:text-gray-200">Home</Link>
          <span>/</span>
          <Link href={`/${calc.category}`} className="hover:text-gray-600 dark:hover:text-gray-200 capitalize">{calc.category}</Link>
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-300 font-medium">{calc.short}</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-4xl">{calc.icon}</span>
          <div>
            <h1 className="font-extrabold text-2xl md:text-3xl text-gray-900 dark:text-gray-100 leading-tight">{calc.title}</h1>
            <p className="text-gray-500 text-sm mt-1">{calc.desc}</p>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            CALCULATOR — full width, nothing beside it
        ═══════════════════════════════════════════════ */}
        <CalcHistory currentSlug={params.slug} />
        <div id="calc-widget" className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full mt-4">
          <CalcRenderer slug={params.slug} />
        </div>

        {/* Trend tracking — appears automatically once 2+ visits exist, see lib/trendTracking.ts */}
        <TrendChart slug={params.slug} />

        {/* Share / Print / Download */}
        <PageActions calcName={calc.title} calcUrl={pageUrl} />

        {/* Explore related calculators — placed below the calculator and share actions,
            so the calculator itself is always the first thing the user interacts with */}
        <ExploreCalculators related={related} />

        {/* ═══════════════════════════════════════════════
            ORIGINAL SEO CONTENT — explanation, formula,
            worked examples, in-depth use cases
        ═══════════════════════════════════════════════ */}
        {calc.content && (
          <div className="mt-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
            <CalcSEOContent calc={calc} />
          </div>
        )}

        {/* ═══════════════════════════════════════════════
            BELOW THE FOLD
            Layout: [content 3/4] [right sidebar 1/4]
            Right sidebar = Related Tools only (no ads, no promo)
            Left = tips, articles, FAQ, ads
        ═══════════════════════════════════════════════ */}
        <div className="mt-8 grid lg:grid-cols-4 gap-8 items-start">

          {/* ── Left: tips, WFL links, recommendations, FAQ, ads ── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Leaderboard ad */}
            <div className="ad-box h-16 w-full print:hidden">
              <p className="text-xs text-gray-400">Advertisement · 728×90</p>
            </div>

            {/* Expert tips */}
            {calc.tips.length > 0 && (
              <section>
                <h2 className="font-bold text-base text-gray-800 dark:text-gray-200 mb-3">💡 Expert tips</h2>
                <div className="space-y-2">
                  {calc.tips.map((tip, i) => (
                    <div key={i} className="flex gap-3 p-3.5 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                      <span className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5 ${tipAccent}`}>{i + 1}</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Health ↔ Wealth pairing — unique cross-category internal links */}
            <PairWith calc={calc} />

            {/* WellFiLab articles */}
            {calc.wflTopics && calc.wflTopics.length > 0 && (
              <section className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20 rounded-2xl border border-teal-200 dark:border-teal-800 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-bold text-sm text-teal-700 dark:text-teal-400">📖 Learn more on {PARTNER_NAME}</h2>
                  <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-teal-600 hover:underline">Visit ↗</a>
                </div>
                <div className="space-y-2">
                  {calc.wflTopics.map(topic => (
                    <a key={topic.slug} href={`${PARTNER_URL}/blog/${topic.slug}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white dark:bg-gray-900 rounded-xl border border-teal-100 dark:border-teal-900 hover:border-teal-300 hover:shadow-sm transition-all group">
                      <span className="text-base">📝</span>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-teal-700 dark:group-hover:text-teal-400 flex-1">{topic.title}</span>
                      <span className="text-xs text-teal-500">Read →</span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Recommendations */}
            {calc.recommendations && calc.recommendations.length > 0 && (
              <section>
                <h2 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-3">⭐ Recommended by {PARTNER_NAME}</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {calc.recommendations.map(rec => (
                    <a key={rec.url} href={rec.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-orange-300 hover:shadow-sm transition-all group">
                      <span className="text-2xl">{rec.icon}</span>
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors flex-1">{rec.label}</span>
                      <svg className="w-4 h-4 text-gray-300 group-hover:text-orange-400 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ */}
            {calc.faq.length > 0 && (
              <section>
                <h2 className="font-bold text-base text-gray-800 dark:text-gray-200 mb-3">❓ Common questions</h2>
                <div className="space-y-3">
                  {calc.faq.map((item, i) => (
                    <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4">
                      <p className="font-semibold text-sm text-gray-800 dark:text-gray-200 mb-1.5">{item.q}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* More calculators (horizontal scroll on mobile) */}
            {related.length > 0 && (
              <section>
                <h2 className="font-bold text-base text-gray-800 dark:text-gray-200 mb-3">
                  More {calc.category} calculators
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {related.slice(0, 8).map(c => (
                    <Link key={c.slug} href={`/${c.category}/${c.slug}`}
                      className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-3 hover:shadow-sm hover:-translate-y-0.5 transition-all group">
                      <span className="text-lg">{c.icon}</span>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300 group-hover:text-teal-600 dark:group-hover:text-teal-400 truncate">{c.short}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* 300×250 ad */}
            <div className="ad-box h-64 w-full print:hidden">
              <p className="text-xs text-gray-400">Advertisement · 300×250</p>
            </div>

          </div>

          {/* ── Right sidebar: Related Tools list ONLY ── */}
          <aside className="hidden lg:block lg:col-span-1 sticky top-24 space-y-4">
            {related.length > 0 && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Related Tools</h3>
                <ul className="space-y-0.5">
                  {related.map((c, i) => (
                    <li key={c.slug}>
                      <Link href={`/${c.category}/${c.slug}`}
                        className="flex items-center gap-2 px-2 py-2 rounded-lg text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
                        <span className="text-gray-400 font-mono w-4 text-[10px] flex-shrink-0">{i + 1}.</span>
                        <span className="text-base flex-shrink-0">{c.icon}</span>
                        <span className="group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors truncate">{c.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Single small ad below related tools */}
            <div className="ad-box h-52 print:hidden">
              <p className="text-xs text-gray-400">Advertisement · 160×600</p>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
