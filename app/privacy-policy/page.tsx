import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy Policy' };
export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-6">Privacy Policy</h1>
      <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 leading-relaxed">
        <p>HealthWealthTools does not collect personal data. All calculations happen in your browser and no inputs are sent to our servers.</p>
        <p>We use Google AdSense to display advertisements. Google may use cookies to serve relevant ads. You can opt out via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">Google Ad Settings</a>.</p>
        <p>We use standard web analytics (page views only) to understand which calculators are most useful. No personally identifiable information is collected.</p>
        <p>Last updated: {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}
