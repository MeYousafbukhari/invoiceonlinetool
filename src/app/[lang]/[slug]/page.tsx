import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { localizedSlugs, getPageTypeFromSlug } from '../../../lib/slugs';
import { pageTranslations } from '../../../lib/translations';
import { 
  getHistoryTranslation, 
  getGuidesTranslation, 
  getHelpTranslation, 
  getTermsTranslation, 
  getPrivacyTranslation 
} from '../../../lib/pageContentTranslations';
import { getAllArticles } from '../../../lib/blogReader';
import WorkspaceSlugClient from '../../../components/WorkspaceSlugClient';

interface RouteParams {
  params: Promise<{ lang: string; slug: string }>;
}

// Generate static routes for all 21 languages and their localized slugs
export async function generateStaticParams() {
  const paramsList: { lang: string; slug: string }[] = [];
  
  for (const locale of Object.keys(localizedSlugs)) {
    const slugMap = localizedSlugs[locale];
    if (slugMap) {
      paramsList.push({ lang: locale, slug: slugMap.generator });
      paramsList.push({ lang: locale, slug: slugMap.dashboard });
      paramsList.push({ lang: locale, slug: slugMap.history });
      paramsList.push({ lang: locale, slug: slugMap.guides });
      paramsList.push({ lang: locale, slug: slugMap.help });
      paramsList.push({ lang: locale, slug: slugMap.terms });
      paramsList.push({ lang: locale, slug: slugMap.privacy });
    }
  }
  
  return paramsList;
}

// Dynamic localized SEO metadata generation
export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { lang, slug } = await params;
  
  // Resolve localized page type
  const pageType = getPageTypeFromSlug(lang, slug);
  if (!pageType || pageType === 'landing') {
    return { title: '404 - Page Not Found' };
  }

  const dict = pageTranslations[lang] || pageTranslations.en;
  const canonicalUrl = `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}/${slug}`;

  switch (pageType) {
    case 'generator':
      return {
        title: `${dict.navGenerator} – ${dict.metaTitle}`,
        description: dict.metaDescription,
        alternates: { canonical: canonicalUrl },
      };
    case 'dashboard':
      return {
        title: `${dict.navDashboard} – InvoiceOnlineTool.com`,
        description: dict.metaDescription,
        alternates: { canonical: canonicalUrl },
      };
    case 'history':
      return {
        title: `${getHistoryTranslation(lang).title} – InvoiceOnlineTool.com`,
        description: getHistoryTranslation(lang).desc,
        alternates: { canonical: canonicalUrl },
      };
    case 'guides':
      return {
        title: `${getGuidesTranslation(lang).title} – InvoiceOnlineTool.com`,
        description: getGuidesTranslation(lang).desc,
        alternates: { canonical: canonicalUrl },
      };
    case 'help':
      return {
        title: `${getHelpTranslation(lang).title} – InvoiceOnlineTool.com`,
        description: getHelpTranslation(lang).desc,
        alternates: { canonical: canonicalUrl },
      };
    case 'terms':
      return {
        title: `${getTermsTranslation(lang).title} – InvoiceOnlineTool.com`,
        description: getTermsTranslation(lang).desc,
        alternates: { canonical: canonicalUrl },
      };
    case 'privacy':
      return {
        title: `${getPrivacyTranslation(lang).title} – InvoiceOnlineTool.com`,
        description: getPrivacyTranslation(lang).desc,
        alternates: { canonical: canonicalUrl },
      };
    default:
      return { title: '404 - Page Not Found' };
  }
}

export default async function DynamicSlugPage({ params }: RouteParams) {
  const { lang, slug } = await params;

  // Verify slug and locale match
  const pageType = getPageTypeFromSlug(lang, slug);
  if (!pageType || pageType === 'landing') {
    notFound();
  }

  // Fetch articles from markdown database if we are loading the guides page
  const articles = pageType === 'guides' ? getAllArticles(lang) : [];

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
      <WorkspaceSlugClient pageType={pageType} lang={lang} articles={articles} />
    </Suspense>
  );
}
