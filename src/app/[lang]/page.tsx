import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageTranslations } from '../../lib/translations';
import { languagesList } from '../../lib/slugs';
import { getAllArticles } from '../../lib/blogReader';
import LandingPageClient from '../../components/LandingPageClient';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return languagesList.map((l) => ({
    lang: l.code,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dict = pageTranslations[lang] || pageTranslations.en;

  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: `https://invoiceonlinetool.com${lang === 'en' ? '' : `/${lang}`}`,
      languages: languagesList.reduce((acc, l) => {
        acc[l.code] = `https://invoiceonlinetool.com${l.code === 'en' ? '' : `/${l.code}`}`;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  // Validate language exists, otherwise render 404
  const hasLang = languagesList.some((l) => l.code === lang);
  if (!hasLang) {
    notFound();
  }

  const dict = pageTranslations[lang] || pageTranslations.en;
  
  // Read top 3 articles for the landing page grid dynamically
  const articles = getAllArticles(lang);
  const topArticles = articles.slice(0, 3);

  return <LandingPageClient lang={lang} dict={dict} topArticles={topArticles} />;
}
