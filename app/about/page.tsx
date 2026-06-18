import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'About', description: 'About HealthWealthTools — free calculators for health and finance.' };
export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-6">About HealthWealthTools</h1>
      <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
        <p>HealthWealthTools is a free collection of health and finance calculators built to give you instant, science-backed answers without any signup, tracking or cost.</p>
        <p>Every calculation runs entirely in your browser — no data ever leaves your device.</p>
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-6">Health tools</h2>
        <p>Our health calculators use established formulas: Mifflin-St Jeor for BMR, the US Navy method for body fat percentage, and clinical ideal weight formulas.</p>
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-6">Finance tools</h2>
        <p>Our finance calculators use standard financial maths: compound interest, amortization, the 4% retirement withdrawal rule. They support 15 currencies.</p>
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-6">Privacy</h2>
        <p>We do not collect personal data. We use Google AdSense to display ads that help keep the service free. Ads are clearly marked and never interfere with calculators.</p>
      </div>
    </div>
  );
}
