# 24 New Calculators — Build Plan (36 → 60)

Researched against what Indian finance-calculator competitors actually rank
for (financialcalculator.io, calcguru.in, globalcalqulate.com — see chat
research). Distributed across existing groups + 2 new groups where there
was a genuine gap (Insurance has zero coverage today; Body & Weight/Fitness
needed expansion). Each gets: working formula in lib/calc.ts, a widget,
config entry with tips/faq, and registration in CalcRenderer.

## Finance — Grow Money (existing group, +3)
- `fd` — Fixed Deposit Maturity Calculator (quarterly compounding, India standard)
- `rd` — Recurring Deposit Calculator (monthly contributions, quarterly compounding)
- `ppf` — PPF Calculator (15-year lock-in, current 7.1% rate, tax-free)

## Finance — Borrow Money (existing group, +2)
- `car-loan` — Car Loan EMI Calculator (shorter tenure variant of loan, depreciation note)
- `personal-loan` — Personal Loan EMI Calculator (higher-rate unsecured variant)

## Finance — Plan Ahead (existing group, +3)
- `lean-fire` — Lean FIRE Calculator (minimal-expense FIRE variant)
- `coast-fire` — Coast FIRE Calculator (point where current investments alone reach target)
- `emergency-fund` — Emergency Fund Calculator (3-12 months expenses by job stability)

## Finance — Tax & Pay (existing group, +3)
- `hra` — HRA Exemption Calculator (Section 10(13A), metro/non-metro)
- `capital-gains` — Capital Gains Tax Calculator (STCG/LTCG, equity vs debt vs property)
- `take-home-salary` — Take-Home Salary / CTC Breakup Calculator (distinct from existing `salary`)

## Finance — Tools (existing group, +2)
- `simple-interest` — Simple Interest Calculator (companion to compound, common student/comparison search)
- `discount` — Discount & Sale Price Calculator (% off, stacked discounts — broad retail search volume)

## Finance — Insurance (NEW group, +3) — entirely missing category today
- `term-insurance` — Term Life Insurance Cover Calculator (Human Life Value method)
- `health-insurance` — Health Insurance Cover Calculator (family floater sizing by city tier/age)
- `car-insurance` — Car Insurance Premium Estimator (IDV-based estimate)

## Health — Body & Weight (existing group, +2)
- `waist-hip-ratio` — Waist-to-Hip Ratio Calculator (WHO cardiovascular risk bands)
- `pregnancy-weight-gain` — Pregnancy Weight Gain Calculator (IOM guidelines by pre-pregnancy BMI)

## Health — Nutrition (existing group, +2)
- `protein-intake` — Protein Intake Calculator (g/kg by activity + goal, distinct from macros which is %-split)
- `fiber-intake` — Fiber Intake Calculator (age/sex RDA + gap analysis)

## Health — Fitness (existing group, +3)
- `vo2max` — VO2 Max Estimator (Cooper test / non-exercise formula)
- `pace` — Running Pace & Race Time Calculator (target pace from goal time, splits table)
- `one-rep-max-plates` — Plate Calculator (bar-loading helper, companion to existing one-rm)

## Health — Life (existing group, +1)
- `ovulation` — Ovulation & Fertility Window Calculator (companion to existing due-date)

Total: 3+2+3+3+2+3+2+2+3+1 = 24 ✓ (31 health/finance existing + 24 = ... wait, recompute below)

## Final count check
Existing: 36
New: 24
Final: 60 ✓
