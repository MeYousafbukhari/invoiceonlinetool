'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';

const GeneratorWorkspace = dynamic(
  () => import('../../components/invoice/GeneratorWorkspace'),
  { ssr: false }
);

export default function GeneratorPage() {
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
      <GeneratorWorkspace />
    </Suspense>
  );
}
