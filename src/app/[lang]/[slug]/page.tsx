import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { localizedSlugs, getLocaleAndPageFromSlug, languagesList } from '../../../lib/slugs';
import { pageTranslations } from '../../../lib/translations';

interface RouteParams {
  params: Promise<{ lang: string; slug: string }>;
}

// Generate static routes for all 20 languages and their localized slugs
export async function generateStaticParams() {
  const paramsList: { lang: string; slug: string }[] = [];
  
  for (const locale of Object.keys(localizedSlugs)) {
    const slugMap = localizedSlugs[locale];
    if (slugMap) {
      paramsList.push({ lang: locale, slug: slugMap.generator });
      paramsList.push({ lang: locale, slug: slugMap.dashboard });
    }
  }
  
  return paramsList;
}

// Dynamic localized SEO metadata generation
export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { lang, slug } = await params;
  
  // Resolve localized page type
  const { locale: parsedLocale, pageType } = getLocaleAndPageFromSlug(slug);
  
  // If slug doesn't match the current language path, fallback to 404/notFound metadata
  if (parsedLocale !== lang || !pageType) {
    return { title: '404 - Page Not Found' };
  }

  const dict = pageTranslations[lang] || pageTranslations.en;
  
  if (pageType === 'generator') {
    return {
      title: `${dict.navGenerator} – ${dict.metaTitle}`,
      description: dict.metaDescription,
      alternates: {
        canonical: `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}/${localizedSlugs[lang]?.generator}`,
      },
    };
  } else {
    return {
      title: `${dict.navDashboard} – InvoiceOnlineTool.com`,
      description: dict.metaDescription,
      alternates: {
        canonical: `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}/${localizedSlugs[lang]?.dashboard}`,
      },
    };
  }
}

import WorkspaceSlugClient from '../../../components/WorkspaceSlugClient';

export default async function DynamicSlugPage({ params }: RouteParams) {
  const { lang, slug } = await params;

  // Verify slug and locale match
  const { locale: parsedLocale, pageType } = getLocaleAndPageFromSlug(slug);

  if (parsedLocale !== lang || !pageType) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
          <div className="animate-pulse flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
            Loading Invoicing Workspace...
          </div>
        </div>
      }
    >
      <WorkspaceSlugClient pageType={pageType} lang={lang} />
    </Suspense>
  );
}
