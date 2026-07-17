import { MetadataRoute } from 'next';
import { localizedSlugs } from '../lib/slugs';
import { getAllArticles } from '../lib/blogReader';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://invoiceonlinetool.com';
  const currentDate = new Date();

  const entries: MetadataRoute.Sitemap = [];

  // 1. Add English default root-level page paths
  const englishKeys: { url: string; priority: number }[] = [
    { url: baseUrl, priority: 1.0 },
    { url: `${baseUrl}/free-invoice-generator`, priority: 0.9 },
    { url: `${baseUrl}/dashboard`, priority: 0.7 },
    { url: `${baseUrl}/invoice-history`, priority: 0.7 },
    { url: `${baseUrl}/guides`, priority: 0.7 },
    { url: `${baseUrl}/invoicing-support`, priority: 0.7 },
    { url: `${baseUrl}/terms-of-service`, priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, priority: 0.5 },
  ];

  englishKeys.forEach(({ url, priority }) => {
    entries.push({
      url,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority,
    });
  });

  // 2. Add English default blog article pages dynamically
  const englishArticles = getAllArticles('en');
  for (const article of englishArticles) {
    entries.push({
      url: `${baseUrl}/guides/${article.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  // 3. Add localized pages for all remaining 20 languages using their focus keywords
  for (const locale of Object.keys(localizedSlugs)) {
    if (locale === 'en') continue;

    const slugs = localizedSlugs[locale];
    if (slugs) {
      // Localized Landing Page (e.g., /es)
      entries.push({
        url: `${baseUrl}/${locale}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.9,
      });

      // Localized subpages
      const pageKeys: { key: keyof typeof slugs; priority: number }[] = [
        { key: 'generator', priority: 0.8 },
        { key: 'dashboard', priority: 0.6 },
        { key: 'history', priority: 0.6 },
        { key: 'guides', priority: 0.6 },
        { key: 'help', priority: 0.6 },
        { key: 'terms', priority: 0.4 },
        { key: 'privacy', priority: 0.4 },
      ];

      pageKeys.forEach(({ key, priority }) => {
        entries.push({
          url: `${baseUrl}/${locale}/${slugs[key]}`,
          lastModified: currentDate,
          changeFrequency: 'weekly',
          priority,
        });
      });

      // Localized blog articles for this language dynamically
      const localeArticles = getAllArticles(locale);
      for (const article of localeArticles) {
        entries.push({
          url: `${baseUrl}/${locale}/${slugs.guides}/${article.slug}`,
          lastModified: currentDate,
          changeFrequency: 'weekly',
          priority: 0.5,
        });
      }
    }
  }

  return entries;
}
