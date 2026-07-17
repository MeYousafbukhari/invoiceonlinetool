'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Dynamic load workspaces with ssr: false to guarantee client-only execution (prevent window/localStorage errors)
const GeneratorWorkspace = dynamic(
  () => import('./invoice/GeneratorWorkspace'),
  { ssr: false }
);

const DashboardClient = dynamic(
  () => import('./DashboardClient'),
  { ssr: false }
);

interface WorkspaceSlugClientProps {
  pageType: 'generator' | 'dashboard';
  lang: string;
}

export default function WorkspaceSlugClient({ pageType, lang }: WorkspaceSlugClientProps) {
  if (pageType === 'generator') {
    return <GeneratorWorkspace />;
  }
  
  return <DashboardClient lang={lang} />;
}
