'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getGuidesTranslation } from '../lib/pageContentTranslations';
import { getLocalizedUrl, languagesList, localizedGuideNav } from '../lib/slugs';
import { pageTranslations } from '../lib/translations';
import ThemeToggle from './ThemeToggle';
import { BookOpen, Calendar, ChevronDown, Check, Globe, ArrowRight } from 'lucide-react';

interface GuidesPageClientProps {
  lang: string;
}

export default function GuidesPageClient({ lang }: GuidesPageClientProps) {
  const trans = getGuidesTranslation(lang);
  const dict = pageTranslations[lang] || pageTranslations.en;
  
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-250 flex flex-col justify-between">
      
      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-30 w-full border-b border-zinc-200/60 dark:border-zinc-900 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md px-6 lg:px-12 py-3.5 flex items-center justify-between">
        <Link href={getLocalizedUrl(lang, 'landing')} className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" className="w-5 h-5 rounded-md object-cover" alt="Logo" />
          <span className="font-bold text-base text-zinc-900 dark:text-zinc-50 tracking-tight">
            InvoiceOnlineTool<span className="text-zinc-500 font-medium">.com</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href={getLocalizedUrl(lang, 'generator')}
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors hidden sm:block"
          >
            {dict.navGenerator}
          </Link>
          <Link
            href={getLocalizedUrl(lang, 'dashboard')}
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors hidden sm:block"
          >
            {dict.navDashboard}
          </Link>
          <Link
            href={getLocalizedUrl(lang, 'guides')}
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors hidden sm:block font-bold"
          >
            {localizedGuideNav[lang] || localizedGuideNav.en}
          </Link>
          
          <ThemeToggle />

          {/* Language selector */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800/80 px-2.5 py-1.5 rounded-lg">
              <Globe className="w-3.5 h-3.5" />
              <span>{languagesList.find(l => l.code === lang)?.name || 'English'}</span>
              <ChevronDown className="w-3 h-3 text-zinc-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1 max-h-64 overflow-y-auto">
              {languagesList.map((l) => (
                <Link
                  key={l.code}
                  href={getLocalizedUrl(l.code, 'guides')}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                    l.code === lang
                      ? 'bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white font-bold'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50'
                  }`}
                >
                  <span>{l.name}</span>
                  {l.code === lang && <Check className="w-3.5 h-3.5 text-zinc-900 dark:text-white" />}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* ── Content ── */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-8">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 backdrop-blur text-[10px] font-semibold text-zinc-650 dark:text-zinc-400 shadow-sm select-none">
            <BookOpen className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-150" />
            Invoicing Guides
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {trans.title}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
            {trans.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {trans.articles.map((art, index) => {
            const isActive = activeArticle === index;
            return (
              <article 
                key={index} 
                className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900 rounded-xl p-6 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-200"
              >
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mb-3">
                  <span>{art.category}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{art.date}</span>
                  </div>
                </div>

                <h2 className="text-lg font-bold text-zinc-950 dark:text-white mb-2">
                  {art.title}
                </h2>
                
                <p className="text-xs text-zinc-550 dark:text-zinc-400 leading-relaxed mb-4">
                  {art.excerpt}
                </p>

                {isActive ? (
                  <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-900 space-y-4 text-xs text-zinc-600 dark:text-zinc-350 leading-relaxed">
                    {art.content.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                    <button
                      onClick={() => setActiveArticle(null)}
                      className="mt-2 text-[10px] font-bold text-zinc-900 dark:text-white hover:underline cursor-pointer"
                    >
                      Close Guide
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveArticle(index)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-zinc-900 dark:text-white hover:underline cursor-pointer"
                  >
                    Read Full Guide
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200/60 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-8 px-6 lg:px-12 mt-12 text-center text-[10px] text-zinc-450 dark:text-zinc-500">
        <p className="mb-2">&copy; {new Date().getFullYear()} InvoiceOnlineTool.com. {dict.footerDesc}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={getLocalizedUrl(lang, 'generator')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Generator</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'dashboard')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Dashboard</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'history')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">History</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'guides')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors font-bold">Guides</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'help')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Support</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'terms')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Terms</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'privacy')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Privacy</Link>
        </div>
      </footer>

    </div>
  );
}
