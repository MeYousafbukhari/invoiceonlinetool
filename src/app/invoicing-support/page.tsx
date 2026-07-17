import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { getHelpTranslation } from '../../lib/pageContentTranslations';
import WorkspaceSlugClient from '../../components/WorkspaceSlugClient';

export async function generateMetadata(): Promise<Metadata> {
  const trans = getHelpTranslation('en');
  return {
    title: `${trans.title} – InvoiceOnlineTool.com`,
    description: trans.desc,
    alternates: {
      canonical: `https://invoiceonlinetool.com/invoicing-support`,
    },
  };
}

export default function RootSupportPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
          <div className="animate-pulse flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
            Loading Help Center...
          </div>
        </div>
      }
    >
      <WorkspaceSlugClient pageType="help" lang="en" />
    </Suspense>
  );
}
