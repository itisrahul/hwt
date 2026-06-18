import { getAllSlugs } from '@/config/calculators';
import { SITE_URL }    from '@/config/site';

export default function sitemap() {
  const calcs = getAllSlugs().map(({ category, slug }) => ({
    url:             `${SITE_URL}/${category}/${slug}`,
    changeFrequency: 'monthly' as const,
    priority:        0.8,
  }));

  const staticPages = [
    { url: SITE_URL,                       changeFrequency: 'weekly'  as const, priority: 1.0 },
    { url: `${SITE_URL}/health`,           changeFrequency: 'weekly'  as const, priority: 0.9 },
    { url: `${SITE_URL}/finance`,          changeFrequency: 'weekly'  as const, priority: 0.9 },
    { url: `${SITE_URL}/about`,            changeFrequency: 'yearly'  as const, priority: 0.4 },
    { url: `${SITE_URL}/contact`,          changeFrequency: 'yearly'  as const, priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy`,   changeFrequency: 'yearly'  as const, priority: 0.2 },
  ];

  return [...staticPages, ...calcs];
}
