import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { getHistoryTranslation } from '../../lib/pageContentTranslations';
import WorkspaceSlugClient from '../../components/WorkspaceSlugClient';

export async function generateMetadata(): Promise<Metadata> {
  const trans = getHistoryTranslation('en');
  return {
    title: `${trans.title} – InvoiceOnlineTool.com`,
    description: trans.desc,
    alternates: {
      canonical: `https://invoiceonlinetool.com/invoice-history`,
    },
  };
}

export default function RootHistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
          <div className="animate-pulse flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
            Loading History...
          </div>
        </div>
      }
    >
      <WorkspaceSlugClient pageType="history" lang="en" />
    </Suspense>
  );
}
