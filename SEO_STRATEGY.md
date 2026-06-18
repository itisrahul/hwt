# SEO Strategy — HealthWealthTools + WellFiLab

This covers both sites since they're designed to reinforce each other.
Everything below is either already implemented in this codebase or is a
concrete next step you can act on directly.

---

## 1. Dynamic routing — confirmed optimal

Both sites use Next.js App Router with **static generation**:

- HWT: `app/[category]/[slug]/page.tsx` + `generateStaticParams()` returns
  all 36 calculator routes → pre-rendered at build time, served instantly,
  fully crawlable.
- WFL: `app/blog/[slug]/page.tsx` similarly pre-renders every post.

This is the correct setup for SEO — every page is a real static HTML file
with full content in the initial response (no client-side rendering delay
for crawlers). **No change needed here.** As content grows past a few
thousand pages, Next will still handle it; build time grows roughly linearly
and remains in the seconds-to-low-minutes range.

---

## 2. Structured data (schema.org) — what's now live

| Page type | Schema added |
|---|---|
| HWT calculator pages | `WebApplication` (existing) + `BreadcrumbList` (existing) + `FAQPage` (existing, from `calc.faq`) + **`HowTo`** (new — generated from `calc.content.howItWorks`) |
| WFL blog posts | `Article` with `publisher.logo`, `mainEntityOfPage`, `keywords` (existing) |
| WFL score page | `FAQPage` (existing) |

**Why this matters:** `HowTo` + `FAQPage` are the two schema types most
likely to trigger rich results (expandable Q&A, step lists) directly in
Google's search results — increasing click-through rate without needing a
higher ranking position.

**Next step:** as you add `content` blocks to more calculators (see §4),
the `HowTo` schema appears automatically — no extra code needed.

---

## 3. Content depth — the core ranking lever

Google's own guidance and most ranking studies agree: **thin calculator
pages (just a tool + a one-line description) rarely rank** for competitive
terms like "compound interest calculator" because dozens of near-identical
tools already exist.

What's now implemented for **BMI, Compound Interest, SIP, Loan/EMI, and
Retirement** (the 5 highest-intent calculators) is a `content` block with:

1. **Intro** — a unique 2-4 sentence framing (not a copy of the meta description)
2. **How it works** — 3-4 labelled explanation sections (becomes `H3`s under
   an `H2`), e.g. "The EMI formula", "Why early EMIs are mostly interest"
3. **Formula box** — the actual formula in a styled mono block, with a
   `note` for variants (great for "formula" and "how to calculate" queries)
4. **Worked examples** — 3 concrete scenarios with real numbers and results
   (these are exactly the format Google likes to pull into featured snippets)
5. **In-depth use cases** — 4 original insight paragraphs answering "why
   would someone use this" and "what should I do with this result"

Each of these 5 pages now has roughly 600-900 words of unique, on-topic
prose, structured with semantic headings — comparable to a short blog post,
but directly attached to the tool itself.

### Rolling this out to the remaining 31 calculators

`CalcSEOContent` and the `content` field on `Calculator` already handle
this — it degrades gracefully (renders nothing) if `content` is undefined.
To extend to another calculator:

1. Open `config/calculators.ts`, find the calculator's entry
2. Add a `content: { intro, howItWorks, formula?, examples, useCases }`
   block following the same shape as the 5 existing examples
3. Optionally add `pairWith` (see §5)

**Update:** as of the 60-calculator expansion, rich content now also covers
`fd`, `ppf`, `term-insurance`, `salary`, `net-worth`, `macros`, and `sleep`
— bringing the total to 18 of 60 calculators with full content blocks.

**Priority order** for the next batch (based on search volume + commercial
intent): `hra`, `capital-gains`, `health-insurance`, `take-home-salary`,
`car-loan`, `car-insurance`, `emergency-fund`, `water`, `heart-rate`,
`steps`.

---

## 4. Internal linking strategy

Internal links spread "link equity" across the site and help Google
discover and understand the relationship between pages. Three mechanisms
are now in place:

### a) Related Tools (same category) — existing
Sidebar + "More {category} calculators" grid, powered by `getRelated()`.
Already working for all 36 calculators.

### b) Health ↔ Wealth pairing — **new, unique to this site**
The `PairWith` component renders 1-2 links to calculators in the **other**
category, each with an original one-sentence reason connecting them (e.g.
BMI Calculator → Budget Calculator: *"Health and finances follow the same
discipline — track one, and the other often improves too."*).

This is the kind of internal link almost no competing calculator site has,
because it requires the unique "Health + Wealth" framing this brand is built
around. It also varies anchor text naturally (no two pages link with
identical text), which Google's algorithms tend to view favourably compared
to repetitive "click here" or identical anchor patterns.

Currently populated for the 5 flagship calculators. To extend: add a
`pairWith: [{ slug, reason }]` array to any calculator entry.

### c) HWT ↔ WFL cross-linking — existing, both directions
- HWT calculator pages link out to relevant WFL articles (`wflTopics`)
- WFL articles link to the matching HWT calculator (`hwtCalc` pill +
  bottom CTA banner)

### d) WFL topic clusters / pillars — new
`PillarLinks` component: posts sharing a `pillar:` value automatically
cross-link to every other post in that cluster. See `CONTENT_GUIDE.md` for
how to use this when adding new posts. This is the mechanism that will do
most of the internal-linking work once you have hundreds of posts — it
requires zero manual link maintenance.

---

## 5. "Make it unique" — positioning for retail customers

The single differentiator that no generic calculator site or generic
finance blog has is the **explicit Health + Wealth connection**:

- HWT's `pairWith` links frame financial tools next to health tools (and
  vice versa) with a reasoned connection
- WFL's Health-Wealth Score (`/score`) quantifies this connection for the
  user personally
- Cross-site linking means a visitor doing a BMI check can end up reading
  about emergency funds, and a visitor reading about SIPs can end up
  checking their calorie needs — reinforcing the brand's core idea that
  *physical health and financial health are managed the same way: small,
  consistent, measured actions*

For retail customers specifically, this translates into content angles that
generic competitors won't have:
- "What your BMI and your savings rate have in common"
- "The compounding mindset: how the habit that builds wealth also builds
  fitness"
- Calculator results that prompt a relevant article *in the other domain*,
  not just more of the same

Lean into this in titles, meta descriptions, and especially the `intro` and
`useCases` fields of `content` blocks — it's free differentiation that's
hard for competitors to copy without restructuring their entire site.

---

## 6. Technical SEO checklist — status

| Item | Status |
|---|---|
| Static generation for all calculator + blog pages | ✅ Done |
| `sitemap.ts` covering all routes | ✅ Done (both sites) |
| `robots.ts` | ✅ Present (HWT) |
| Canonical URLs via `alternates.canonical` | ✅ Done |
| Open Graph metadata | ✅ Done |
| `FAQPage` schema | ✅ Done |
| `HowTo` schema | ✅ New — auto-generated from `content.howItWorks` |
| `Article` schema with publisher/logo | ✅ Done (WFL) |
| Breadcrumb schema + visible breadcrumbs | ✅ Done (HWT) |
| Number/result overflow fixed (mobile + large values) | ✅ Done |
| Internal linking: same-category | ✅ Done |
| Internal linking: cross-category (unique angle) | ✅ New — `PairWith` |
| Internal linking: topic clusters for scale | ✅ New — `PillarLinks` |
| Content depth for top calculators | ✅ New — 5 flagships, rollout plan above |
| Scalable content pipeline for 500-1000 posts | ✅ New — Markdown + frontmatter, see `CONTENT_GUIDE.md` |

---

## 7. Suggested next actions (not yet done, in priority order)

1. **Roll out `content` blocks** to the 7 priority calculators listed in §3
2. **Add `pairWith`** to 10-15 more calculators, picking genuinely relevant
   cross-category pairs (avoid forcing connections that don't make sense)
3. **Start using `pillar:`** on new WFL posts immediately — even 3-4 posts
   per pillar creates a meaningful cluster
4. **Submit both sitemaps** to Google Search Console if not already done,
   and request indexing for the 5 newly-enriched calculator pages
5. **Monitor Core Web Vitals** in Search Console — the CSS overflow fixes
   in this update should improve mobile usability scores; verify after
   Google re-crawls
