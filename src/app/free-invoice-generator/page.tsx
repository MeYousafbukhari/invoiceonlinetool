import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { pageTranslations } from '../../lib/translations';
import WorkspaceSlugClient from '../../components/WorkspaceSlugClient';

export async function generateMetadata(): Promise<Metadata> {
  const dict = pageTranslations.en;
  return {
    title: `${dict.navGenerator} – ${dict.metaTitle}`,
    description: dict.metaDescription,
    alternates: {
      canonical: `https://invoiceonlinetool.com/free-invoice-generator`,
    },
  };
}

export default function RootGeneratorPage() {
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
      <WorkspaceSlugClient pageType="generator" lang="en" />
    </Suspense>
  );
}
