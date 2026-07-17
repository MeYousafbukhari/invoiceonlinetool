import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { getPrivacyTranslation } from '../../lib/pageContentTranslations';
import WorkspaceSlugClient from '../../components/WorkspaceSlugClient';

export async function generateMetadata(): Promise<Metadata> {
  const trans = getPrivacyTranslation('en');
  return {
    title: `${trans.title} – InvoiceOnlineTool.com`,
    description: trans.desc,
    alternates: {
      canonical: `https://invoiceonlinetool.com/privacy-policy`,
    },
  };
}

export default function RootPrivacyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
          <div className="animate-pulse flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
            Loading Privacy...
          </div>
        </div>
      }
    >
      <WorkspaceSlugClient pageType="privacy" lang="en" />
    </Suspense>
  );
}
