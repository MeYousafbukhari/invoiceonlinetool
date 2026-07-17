import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articleSlugsMap } from '../../../lib/blogArticles';
import { getArticleBySlug } from '../../../lib/blogReader';
import ArticlePageClient from '../../../components/ArticlePageClient';

interface RouteParams {
  params: Promise<{ articleSlug: string }>;
}

export async function generateStaticParams() {
  const englishSlugs = articleSlugsMap.en;
  return Object.values(englishSlugs).map((slug) => ({
    articleSlug: slug,
  }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { articleSlug } = await params;

  const article = getArticleBySlug('en', articleSlug);
  if (!article) {
    return { title: '404 - Article Not Found' };
  }

  return {
    title: `${article.metaTitle} – InvoiceOnlineTool.com`,
    description: article.metaDescription,
    alternates: {
      canonical: `https://invoiceonlinetool.com/guides/${articleSlug}`,
    },
  };
}

export default async function EnglishFallbackArticlePage({ params }: RouteParams) {
  const { articleSlug } = await params;

  const article = getArticleBySlug('en', articleSlug);
  if (!article) {
    notFound();
  }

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
      '@id': `https://invoiceonlinetool.com/guides/${articleSlug}`,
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
        <ArticlePageClient lang="en" article={article} />
      </Suspense>
    </>
  );
}
