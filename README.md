# HealthWealthTools (hwt)

Free health and finance calculators. Next.js 14, TypeScript, Tailwind.

## Run
```bash
npm install
npm run dev   # http://localhost:3001
```

## Add a calculator (3 steps)
1. Add entry to `config/calculators.ts`
2. Create widget: `components/calculators/widgets/{health|finance}/YourCalc.tsx`
   - Must use `export default function YourCalc()`
   - Import from `../../shared` (Shell, MoneyIn, PctIn, NumIn, Stat, Box, etc.)
3. Add one line to `components/calculators/CalcRenderer.tsx`

## Structure
```
config/calculators.ts   ← all calculator metadata (single source of truth)
config/site.ts          ← site name, URL, partner
lib/calc.ts             ← all pure math functions
lib/utils.ts            ← helpers
components/
  layout/               ← Navbar, Footer, ThemeProvider
  ui/AdSlot.tsx
  calculators/
    shared.tsx           ← Shell, Stat, Box, MoneyIn, PctIn, NumIn, etc.
    CalcRenderer.tsx     ← slug → widget map
    widgets/
      health/            ← one file per health calculator
      finance/           ← one file per finance calculator
app/
  layout.tsx
  page.tsx               ← homepage (50/50 health/finance grid)
  [category]/page.tsx    ← /health and /finance
  [category]/[slug]/page.tsx  ← individual calculator
```

## Deploy
```bash
git init && git add . && git commit -m "initial"
# Import at vercel.com — auto-deploys on push
```
