'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Search, Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { CALCULATORS, getGroups, type Category } from '@/config/calculators';
import { SITE_NAME, PARTNER_URL, PARTNER_NAME } from '@/config/site';

export function Navbar() {
  const [open,  setOpen]  = useState<Category | null>(null);
  const [mob,   setMob]   = useState(false);
  const [srch,  setSrch]  = useState(false);
  const [q,     setQ]     = useState('');
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const ref  = useRef<HTMLDivElement>(null);
  const iRef = useRef<HTMLInputElement>(null);

  const results = q.trim().length > 1
    ? CALCULATORS.filter(c =>
        c != null &&
        c.title.toLowerCase().includes(q.toLowerCase()) ||
        (c != null && c.tags.some(t => t.includes(q.toLowerCase())))
      ).slice(0, 7)
    : [];

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  useEffect(() => { if (srch) iRef.current?.focus(); }, [srch]);

  return (
    <header
      className="sticky top-0 z-50 bg-white/97 dark:bg-gray-950/97 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm"
      ref={ref}
    >
      {/* Partner strip */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 text-white text-xs text-center py-1.5 px-4 hidden sm:block">
        Also visit{' '}
        <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline">
          {PARTNER_NAME}
        </a>{' '}
        — wellness &amp; finance articles, guides and recommendations
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-14 gap-2">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mr-4 flex-shrink-0" onClick={() => setOpen(null)}>
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-extrabold text-sm leading-tight">
                <span className="text-teal-600 dark:text-teal-400">Health</span>
                <span className="text-amber-500 dark:text-amber-400">Wealth</span>
              </div>
              <div className="font-bold text-xs text-gray-400 leading-tight">Tools</div>
            </div>
          </Link>

          {/* Desktop nav — mega-menu dropdowns only, no ugly "All Health" links */}
          <nav className="hidden md:flex items-center flex-1 gap-0.5">
            {(['health', 'finance'] as Category[]).map(key => {
              const active = open === key;
              return (
                <button
                  key={key}
                  onMouseEnter={() => setOpen(key)}
                  onClick={() => setOpen(active ? null : key)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                    active
                      ? key === 'health'
                        ? 'text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30'
                        : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {key === 'health' ? '🌿 Health' : '💰 Finance'}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${active ? 'rotate-180' : ''}`} />
                </button>
              );
            })}

            <Link href="/about"
              className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all">
              About
            </Link>

            <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer"
              className="ml-1 flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/30 rounded-xl transition-all border border-teal-200 dark:border-teal-800">
              {PARTNER_NAME} ↗
            </a>
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => setSrch(s => !s)}
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setMob(m => !m)}
              aria-label="Menu"
            >
              {mob ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {srch && (
          <div className="pb-3 relative">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                ref={iRef}
                type="search"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search 60 calculators…"
                className="w-full pl-10 pr-10 py-2.5 text-sm border-2 border-gray-400 dark:border-gray-500 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:border-teal-500 transition-all"
              />
              {q && (
                <button onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {results.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl z-50 overflow-hidden mt-1">
                {results.map(c => (
                  <button
                    key={c.slug}
                    onClick={() => { router.push(`/${c.category}/${c.slug}`); setSrch(false); setQ(''); }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left border-b border-gray-100 dark:border-gray-800 last:border-0 transition-colors"
                  >
                    <span className="text-xl flex-shrink-0">{c.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{c.title}</p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{c.desc}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                      c.category === 'health'
                        ? 'bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400'
                        : 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400'
                    }`}>{c.category}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mega menu dropdown */}
      {open && (
        <div
          className="hidden md:block absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b-2 border-gray-200 dark:border-gray-700 shadow-xl z-40"
          onMouseLeave={() => setOpen(null)}
        >
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex gap-10 flex-wrap">
              {Object.entries(getGroups(open)).map(([group, calcs]) => (
                <div key={group} className="min-w-44">
                  <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${
                    open === 'health' ? 'text-teal-600 dark:text-teal-400' : 'text-amber-600 dark:text-amber-400'
                  }`}>{group}</h3>
                  <ul className="space-y-0.5">
                    {calcs.map(c => (
                      <li key={c.slug}>
                        <Link
                          href={`/${open}/${c.slug}`}
                          onClick={() => setOpen(null)}
                          className="flex items-center gap-2 py-1.5 px-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <span>{c.icon}</span>
                          <span>{c.short}</span>
                          {c.popular && <span className="ml-auto text-[10px] text-gray-300 dark:text-gray-600">★</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mob && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 max-h-[80vh] overflow-y-auto">
          {(['health', 'finance'] as Category[]).map(key => (
            <div key={key}>
              <div className={`px-4 py-3 text-xs font-bold uppercase tracking-widest border-b border-gray-100 dark:border-gray-800 ${
                key === 'health' ? 'text-teal-600 bg-teal-50 dark:bg-teal-950/20' : 'text-amber-600 bg-amber-50 dark:bg-amber-950/20'
              }`}>{key === 'health' ? '🌿 Health' : '💰 Finance'}</div>
              {CALCULATORS.filter(c => c.category === key).map(c => (
                <Link
                  key={c.slug}
                  href={`/${key}/${c.slug}`}
                  onClick={() => setMob(false)}
                  className="flex items-center gap-3 px-5 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-900 transition-colors"
                >
                  <span>{c.icon}</span><span>{c.short}</span>
                </Link>
              ))}
            </div>
          ))}
          <div className="p-4 space-y-2 border-t border-gray-200 dark:border-gray-800">
            <Link href="/about" onClick={() => setMob(false)} className="block py-2 text-sm text-gray-600 dark:text-gray-300">About</Link>
            <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer" className="block py-2 text-sm font-semibold text-teal-600">{PARTNER_NAME} ↗</a>
          </div>
        </div>
      )}
    </header>
  );
}
