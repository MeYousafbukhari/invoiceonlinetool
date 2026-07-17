'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { BlogArticle } from '../lib/blogArticles';

// Dynamic load workspaces with ssr: false to guarantee client-only execution (prevent window/localStorage errors)
const GeneratorWorkspace = dynamic(
  () => import('./invoice/GeneratorWorkspace'),
  { ssr: false }
);

const DashboardClient = dynamic(
  () => import('./DashboardClient'),
  { ssr: false }
);

const HistoryPageClient = dynamic(
  () => import('./HistoryPageClient'),
  { ssr: false }
);

const GuidesPageClient = dynamic(
  () => import('./GuidesPageClient'),
  { ssr: false }
);

const HelpPageClient = dynamic(
  () => import('./HelpPageClient'),
  { ssr: false }
);

const TermsPageClient = dynamic(
  () => import('./TermsPageClient'),
  { ssr: false }
);

const PrivacyPageClient = dynamic(
  () => import('./PrivacyPageClient'),
  { ssr: false }
);

interface WorkspaceSlugClientProps {
  pageType: 'generator' | 'dashboard' | 'history' | 'guides' | 'help' | 'terms' | 'privacy';
  lang: string;
  articles?: BlogArticle[];
}

export default function WorkspaceSlugClient({ pageType, lang, articles }: WorkspaceSlugClientProps) {
  switch (pageType) {
    case 'generator':
      return <GeneratorWorkspace lang={lang} />;
    case 'dashboard':
      return <DashboardClient lang={lang} />;
    case 'history':
      return <HistoryPageClient lang={lang} />;
    case 'guides':
      return <GuidesPageClient lang={lang} articles={articles || []} />;
    case 'help':
      return <HelpPageClient lang={lang} />;
    case 'terms':
      return <TermsPageClient lang={lang} />;
    case 'privacy':
      return <PrivacyPageClient lang={lang} />;
    default:
      return <GeneratorWorkspace lang={lang} />;
  }
}
