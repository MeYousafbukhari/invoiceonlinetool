import React from 'react';
import { Metadata } from 'next';
import { pageTranslations } from '../lib/translations';
import { languagesList } from '../lib/slugs';
import { getAllArticles } from '../lib/blogReader';
import LandingPageClient from '../components/LandingPageClient';

export async function generateMetadata(): Promise<Metadata> {
  const dict = pageTranslations.en;

  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: `https://invoiceonlinetool.com`,
      languages: languagesList.reduce((acc, l) => {
        acc[l.code] = `https://invoiceonlinetool.com${l.code === 'en' ? '' : `/${l.code}`}`;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}

export default function RootPage() {
  const dict = pageTranslations.en;
  
  // Read top 3 articles for English landing page dynamically
  const articles = getAllArticles('en');
  const topArticles = articles.slice(0, 3);

  return <LandingPageClient lang="en" dict={dict} topArticles={topArticles} />;
}
