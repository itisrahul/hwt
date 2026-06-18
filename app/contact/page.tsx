import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Contact' };
export default function ContactPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">Contact</h1>
      <p className="text-gray-500 mb-6 text-sm">Found a bug or want to suggest a calculator? We would love to hear from you.</p>
      <div className="space-y-4">
        <div><label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Your name</label><input type="text" placeholder="Name" className="w-full px-4 py-3 rounded-xl border-2 border-gray-400 dark:border-gray-500 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-teal-500"/></div>
        <div><label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Email</label><input type="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border-2 border-gray-400 dark:border-gray-500 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-teal-500"/></div>
        <div><label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Message</label><textarea rows={5} placeholder="Your message…" className="w-full px-4 py-3 rounded-xl border-2 border-gray-400 dark:border-gray-500 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:border-teal-500 resize-none"/></div>
        <button className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-sm transition-all">Send message</button>
      </div>
    </div>
  );
}
