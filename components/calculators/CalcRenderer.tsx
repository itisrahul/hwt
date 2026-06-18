'use client';
import dynamic from 'next/dynamic';
import { CalcError } from './CalcError';
export { CalcActions } from './CalcActions';


const loading = () => (
  <div className="flex items-center justify-center p-16 text-gray-400">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"/>
      <p className="text-sm">Loading calculator…</p>
    </div>
  </div>
);

const WIDGETS: Record<string, React.ComponentType> = {
  // ── Health ────────────────────────────────────────
  'bmi':             dynamic(() => import('./widgets/health/BMICalc'),           { loading, ssr: false }),
  'ideal-weight':    dynamic(() => import('./widgets/health/IdealWeightCalc'),   { loading, ssr: false }),
  'body-fat':        dynamic(() => import('./widgets/health/BodyFatCalc'),       { loading, ssr: false }),
  'weight-loss':     dynamic(() => import('./widgets/health/WeightLossCalc'),   { loading, ssr: false }),
  'calories':        dynamic(() => import('./widgets/health/CalorieCalc'),       { loading, ssr: false }),
  'water':           dynamic(() => import('./widgets/health/WaterCalc'),         { loading, ssr: false }),
  'macros':          dynamic(() => import('./widgets/health/MacroCalc'),         { loading, ssr: false }),
  'heart-rate':      dynamic(() => import('./widgets/health/HeartRateCalc'),     { loading, ssr: false }),
  'calories-burned': dynamic(() => import('./widgets/health/CalBurnedCalc'),     { loading, ssr: false }),
  'steps':           dynamic(() => import('./widgets/health/StepsCalc'),         { loading, ssr: false }),
  'sleep':           dynamic(() => import('./widgets/health/SleepCalc'),         { loading, ssr: false }),
  'age':             dynamic(() => import('./widgets/health/AgeCalc'),           { loading, ssr: false }),
  'due-date':        dynamic(() => import('./widgets/health/DueDateCalc'),       { loading, ssr: false }),
  // ── Finance ───────────────────────────────────────
  'compound':        dynamic(() => import('./widgets/finance/CompoundCalc'),     { loading, ssr: false }),
  'sip':             dynamic(() => import('./widgets/finance/SIPCalc'),          { loading, ssr: false }),
  'savings-goal':    dynamic(() => import('./widgets/finance/SavingsGoalCalc'), { loading, ssr: false }),
  'investment-goal': dynamic(() => import('./widgets/finance/InvGoalCalc'),      { loading, ssr: false }),
  'loan':            dynamic(() => import('./widgets/finance/LoanCalc'),         { loading, ssr: false }),
  'mortgage':        dynamic(() => import('./widgets/finance/LoanCalc'),         { loading, ssr: false }),
  'debt-payoff':     dynamic(() => import('./widgets/finance/DebtPayoffCalc'),   { loading, ssr: false }),
  'retirement':      dynamic(() => import('./widgets/finance/RetirementCalc'),   { loading, ssr: false }),
  'fire':            dynamic(() => import('./widgets/finance/FIRECalc'),         { loading, ssr: false }),
  'budget':          dynamic(() => import('./widgets/finance/BudgetCalc'),       { loading, ssr: false }),
  'net-worth':       dynamic(() => import('./widgets/finance/NetWorthCalc'),     { loading, ssr: false }),
  'money-last':      dynamic(() => import('./widgets/finance/MoneyLastCalc'),    { loading, ssr: false }),
  'income-tax':      dynamic(() => import('./widgets/finance/IncomeTaxCalc'),    { loading, ssr: false }),
  'salary':          dynamic(() => import('./widgets/finance/SalaryCalc'),       { loading, ssr: false }),
  'gst':             dynamic(() => import('./widgets/finance/GSTCalc'),          { loading, ssr: false }),
  'currency':        dynamic(() => import('./widgets/finance/CurrencyCalc'),     { loading, ssr: false }),
  'inflation':       dynamic(() => import('./widgets/finance/InflationCalc'),    { loading, ssr: false }),
  'tip':             dynamic(() => import('./widgets/finance/TipCalc'),          { loading, ssr: false }),
  'rent-buy':       dynamic(() => import('./widgets/finance/RentBuyCalc'),        { loading, ssr: false }),
  'epf':            dynamic(() => import('./widgets/finance/EPFCalc'),            { loading, ssr: false }),
  'one-rm':         dynamic(() => import('./widgets/health/OneRMCalc'),          { loading, ssr: false }),
  'blood-pressure': dynamic(() => import('./widgets/health/BloodPressureCalc'),   { loading, ssr: false }),
  'fd-vs-mf':       dynamic(() => import('./widgets/finance/FDvsMFCalc'),          { loading, ssr: false }),
  // ── New calculators (36 → 60 expansion) ────────────
  // Finance — Grow Money
  'fd':              dynamic(() => import('./widgets/finance/FDCalc'),            { loading, ssr: false }),
  'rd':              dynamic(() => import('./widgets/finance/RDCalc'),            { loading, ssr: false }),
  'ppf':             dynamic(() => import('./widgets/finance/PPFCalc'),           { loading, ssr: false }),
  // Finance — Borrow Money
  'car-loan':        dynamic(() => import('./widgets/finance/CarLoanCalc'),       { loading, ssr: false }),
  'personal-loan':   dynamic(() => import('./widgets/finance/PersonalLoanCalc'),  { loading, ssr: false }),
  // Finance — Plan Ahead
  'lean-fire':       dynamic(() => import('./widgets/finance/LeanFIRECalc'),      { loading, ssr: false }),
  'coast-fire':      dynamic(() => import('./widgets/finance/CoastFIRECalc'),     { loading, ssr: false }),
  'emergency-fund':  dynamic(() => import('./widgets/finance/EmergencyFundCalc'), { loading, ssr: false }),
  // Finance — Tax & Pay
  'hra':             dynamic(() => import('./widgets/finance/HRACalc'),           { loading, ssr: false }),
  'capital-gains':   dynamic(() => import('./widgets/finance/CapitalGainsCalc'),  { loading, ssr: false }),
  'take-home-salary':dynamic(() => import('./widgets/finance/TakeHomeCalc'),      { loading, ssr: false }),
  // Finance — Tools
  'simple-interest': dynamic(() => import('./widgets/finance/SimpleInterestCalc'),{ loading, ssr: false }),
  'discount':        dynamic(() => import('./widgets/finance/DiscountCalc'),      { loading, ssr: false }),
  // Finance — Insurance (new group)
  'term-insurance':  dynamic(() => import('./widgets/finance/TermInsuranceCalc'), { loading, ssr: false }),
  'health-insurance':dynamic(() => import('./widgets/finance/HealthInsuranceCalc'),{ loading, ssr: false }),
  'car-insurance':   dynamic(() => import('./widgets/finance/CarInsuranceCalc'),  { loading, ssr: false }),
  // Health — Body & Weight
  'waist-hip-ratio':       dynamic(() => import('./widgets/health/WaistHipRatioCalc'),       { loading, ssr: false }),
  'pregnancy-weight-gain': dynamic(() => import('./widgets/health/PregnancyWeightGainCalc'), { loading, ssr: false }),
  // Health — Nutrition
  'protein-intake':  dynamic(() => import('./widgets/health/ProteinIntakeCalc'),  { loading, ssr: false }),
  'fiber-intake':    dynamic(() => import('./widgets/health/FiberIntakeCalc'),    { loading, ssr: false }),
  // Health — Fitness
  'vo2max':              dynamic(() => import('./widgets/health/VO2MaxCalc'),     { loading, ssr: false }),
  'pace':                dynamic(() => import('./widgets/health/PaceCalc'),       { loading, ssr: false }),
  'one-rep-max-plates':  dynamic(() => import('./widgets/health/PlateLoadCalc'),  { loading, ssr: false }),
  // Health — Life
  'ovulation':       dynamic(() => import('./widgets/health/OvulationCalc'),      { loading, ssr: false }),
};

export function CalcRenderer({ slug }: { slug: string }) {
  const Widget = WIDGETS[slug];
  if (!Widget) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <div className="text-5xl mb-3">🚧</div>
        <p className="font-semibold">Calculator coming soon</p>
      </div>
    );
  }
  return <CalcError><Widget /></CalcError>;
}
