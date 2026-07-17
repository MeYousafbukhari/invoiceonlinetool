import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { localizedSlugs } from '../../../../lib/slugs';
import { blogArticles, articleSlugsMap } from '../../../../lib/blogArticles';
import ArticlePageClient from '../../../../components/ArticlePageClient';

interface RouteParams {
  params: Promise<{ lang: string; slug: string; subslug: string }>;
}

// Helper to match localized subslug to core English article keys
function getArticleKeyFromSubslug(locale: string, subslug: string): string | null {
  const slugsMap = articleSlugsMap[locale] || articleSlugsMap.en;
  for (const [key, val] of Object.entries(slugsMap)) {
    if (val === subslug) {
      return key;
    }
  }
  return null;
}

// Generate static routes for all 21 languages and their 5 localized articles (105 paths)
export async function generateStaticParams() {
  const paramsList: { lang: string; slug: string; subslug: string }[] = [];

  for (const locale of Object.keys(localizedSlugs)) {
    const parentSlug = localizedSlugs[locale]?.guides;
    if (parentSlug) {
      const slugsMap = articleSlugsMap[locale] || articleSlugsMap.en;
      for (const subslug of Object.values(slugsMap)) {
        paramsList.push({
          lang: locale,
          slug: parentSlug,
          subslug: subslug,
        });
      }
    }
  }

  return paramsList;
}

// Dynamic localized Article SEO metadata generation
export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { lang, slug, subslug } = await params;

  // Validate directory slug matches language configuration
  const validParentSlug = localizedSlugs[lang]?.guides;
  if (!validParentSlug || validParentSlug !== slug) {
    return { title: '450 - Page Not Found' };
  }

  const articleKey = getArticleKeyFromSubslug(lang, subslug);
  if (!articleKey) {
    return { title: '404 - Article Not Found' };
  }

  const article = blogArticles[lang]?.[articleKey] || blogArticles.en[articleKey];
  if (!article) {
    return { title: '404 - Article Not Found' };
  }

  const canonicalUrl = `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}/${slug}/${subslug}`;

  return {
    title: `${article.metaTitle} – InvoiceOnlineTool.com`,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function LocalizedArticlePage({ params }: RouteParams) {
  const { lang, slug, subslug } = await params;

  const validParentSlug = localizedSlugs[lang]?.guides;
  if (!validParentSlug || validParentSlug !== slug) {
    notFound();
  }

  const articleKey = getArticleKeyFromSubslug(lang, subslug);
  if (!articleKey) {
    notFound();
  }

  const article = blogArticles[lang]?.[articleKey] || blogArticles.en[articleKey];
  if (!article) {
    notFound();
  }

  const canonicalUrl = `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}/${slug}/${subslug}`;

  // Structured JSON-LD Data for BlogPosting Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': article.metaTitle,
    'description': article.metaDescription,
    'image': `https://invoiceonlinetool.com/images/blog/${article.slug}.webp`,
    'author': {
      '@type': 'Organization',
      'name': 'InvoiceOnlineTool.com Editorial Team',
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'InvoiceOnlineTool.com',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://invoiceonlinetool.com/logo.png',
      },
    },
    'datePublished': '2026-07-17T08:00:00Z',
    'dateModified': '2026-07-17T08:00:00Z',
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
            <div className="animate-pulse flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
              Loading Article...
            </div>
          </div>
        }
      >
        <ArticlePageClient lang={lang} article={article} />
      </Suspense>
    </>
  );
}
