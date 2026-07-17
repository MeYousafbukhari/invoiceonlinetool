'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BlogArticle } from '../lib/blogArticles';
import { getLocalizedUrl, languagesList, localizedSlugs, getLocalizedArticleSlug } from '../lib/slugs';
import { pageTranslations } from '../lib/translations';
import ThemeToggle from './ThemeToggle';
import { Globe, ChevronDown, Check, ArrowRight, BookOpen, Clock, User, Share2 } from 'lucide-react';

interface ArticlePageClientProps {
  lang: string;
  article: BlogArticle;
}

export default function ArticlePageClient({ lang, article }: ArticlePageClientProps) {
  const dict = pageTranslations[lang] || pageTranslations.en;
  const [scrollProgress, setScrollProgress] = useState(0);

  // Reading progress tracker
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-250 flex flex-col justify-between">
      
      {/* ── Reading Progress Bar ── */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-zinc-900 dark:bg-white z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-30 w-full border-b border-zinc-200/60 dark:border-zinc-900 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md px-6 lg:px-12 py-3.5 flex items-center justify-between">
        <Link href={getLocalizedUrl(lang, 'landing')} className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" className="w-5 h-5 rounded-md object-cover" alt="Logo" />
          <span className="font-bold text-base text-zinc-900 dark:text-zinc-50 tracking-tight">
            InvoiceOnlineTool<span className="text-zinc-550 font-medium">.com</span>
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
          
          <ThemeToggle />

          {/* Language selector */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800/80 px-2.5 py-1.5 rounded-lg">
              <Globe className="w-3.5 h-3.5" />
              <span>{languagesList.find(l => l.code === lang)?.name || 'English'}</span>
              <ChevronDown className="w-3 h-3 text-zinc-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1 max-h-64 overflow-y-auto">
              {languagesList.map((l) => {
                const parentSlug = localizedSlugs[l.code]?.guides || 'guides';
                const articleSlug = getLocalizedArticleSlug(l.code, article.key);
                const prefix = l.code === 'en' ? '' : `/${l.code}`;
                const articleUrl = `${prefix}/${parentSlug}/${articleSlug}`;

                return (
                  <Link
                    key={l.code}
                    href={articleUrl}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                      l.code === lang
                        ? 'bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white font-bold'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>{l.name}</span>
                    {l.code === lang && <Check className="w-3.5 h-3.5 text-zinc-900 dark:text-white" />}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* ── Main Content Area ── */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Table of Contents & Sticky Conversion CTA (4 cols) */}
        <aside className="lg:col-span-4 hidden lg:block space-y-6">
          <div className="sticky top-24 space-y-6">
            
            {/* Table of Contents card */}
            <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-900 rounded-xl p-5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-450 dark:text-zinc-500 mb-4 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Table of Contents
              </h3>
              <nav className="space-y-3">
                {article.sections.map((sec, idx) => (
                  <a
                    key={idx}
                    href={`#section-${idx}`}
                    className="block text-xs text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors font-medium border-l border-zinc-200 dark:border-zinc-800 pl-3.5 py-0.5 hover:border-zinc-900 dark:hover:border-white"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>

            {/* Sticky Sidebar CTA */}
            <div className="relative overflow-hidden bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-md text-white">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-zinc-700 to-transparent opacity-30 rounded-full blur-xl" />
              <h4 className="font-bold text-sm mb-2 leading-tight">Need to Create a Professional Invoice Right Now?</h4>
              <p className="text-[11px] text-zinc-400 mb-4 leading-relaxed">
                Generate clean, tax-compliant PDF invoices instantly in your browser. No sign-up, no hidden fees, 100% free.
              </p>
              <Link
                href={getLocalizedUrl(lang, 'generator')}
                className="w-full flex items-center justify-between text-xs font-bold bg-white text-zinc-950 px-4 py-2.5 rounded-lg hover:bg-zinc-100 transition-colors group"
              >
                <span>{dict.ctaBannerButton}</span>
                <ArrowRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

          </div>
        </aside>

        {/* Right Side: Article Body (8 cols) */}
        <article className="lg:col-span-8 space-y-8">
          
          {/* Header Metadata */}
          <div className="space-y-4">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 rounded-md">
              {article.category}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 dark:text-zinc-500 font-medium select-none">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {article.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.date}
              </span>
            </div>
          </div>

          {/* Hero Banner (WebP Banner Image) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={`/images/blog/${article.key}.webp`} 
            alt={article.title}
            className="w-full aspect-[16/9] object-cover rounded-2xl shadow-sm border border-zinc-200/50 dark:border-zinc-900 bg-zinc-100 dark:bg-zinc-900"
          />

          {/* Article Text Content */}
          <div className="space-y-8 text-[13px] text-zinc-650 dark:text-zinc-300 leading-relaxed font-normal">
            {article.sections.map((sec, idx) => (
              <div key={idx} id={`section-${idx}`} className="space-y-3 scroll-mt-24">
                <h2 className="text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                  {sec.heading}
                </h2>
                <p>{sec.body}</p>

                {/* Strategic Inline CTA after Section 2 */}
                {idx === 1 && (
                  <div className="my-8 bg-zinc-50 dark:bg-zinc-900/35 border border-zinc-200/50 dark:border-zinc-900 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1 text-center sm:text-left">
                      <p className="font-bold text-xs text-zinc-900 dark:text-white">Save time on administrative tasks</p>
                      <p className="text-[10px] text-zinc-500">Automate calculations, tax rates, and client details instantly.</p>
                    </div>
                    <Link
                      href={getLocalizedUrl(lang, 'generator')}
                      className="flex items-center gap-1.5 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 px-4 py-2.5 rounded-lg transition-colors group whitespace-nowrap"
                    >
                      <span>Create Invoice</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Social Share & Footer Metadata */}
          <div className="border-t border-zinc-200 dark:border-zinc-900 pt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }}
                className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 px-3 py-2 rounded-lg transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                Copy Share Link
              </button>
            </div>
            <Link
              href={getLocalizedUrl(lang, 'guides')}
              className="text-xs font-semibold text-zinc-900 hover:underline dark:text-white"
            >
              &larr; Back to all Guides
            </Link>
          </div>

        </article>

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200/60 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-8 px-6 lg:px-12 mt-12 text-center text-[10px] text-zinc-450 dark:text-zinc-500">
        <p className="mb-2">&copy; {new Date().getFullYear()} InvoiceOnlineTool.com. {dict.footerDesc}</p>
        <div className="flex justify-center gap-4">
          <Link href={getLocalizedUrl(lang, 'terms')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">{dict.navGenerator}</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'privacy')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">{dict.navDashboard}</Link>
        </div>
      </footer>

    </div>
  );
}
