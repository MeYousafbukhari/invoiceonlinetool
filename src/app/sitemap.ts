import { MetadataRoute } from 'next';
import { localizedSlugs } from '../lib/slugs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://invoiceonlinetool.com';
  const currentDate = new Date();

  const entries: MetadataRoute.Sitemap = [];

  // 1. Add root English (default) pages
  entries.push({
    url: baseUrl,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 1.0,
  });
  entries.push({
    url: `${baseUrl}/free-invoice-generator`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  });
  entries.push({
    url: `${baseUrl}/dashboard`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.7,
  });

  // 2. Add localized pages for remaining 19 languages using their localized focus keywords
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

      // Localized Generator Workspace Page (e.g., /es/generador-de-facturas-gratis)
      entries.push({
        url: `${baseUrl}/${locale}/${slugs.generator}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.8,
      });

      // Localized Dashboard Page (e.g., /es/panel-de-control)
      entries.push({
        url: `${baseUrl}/${locale}/${slugs.dashboard}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
