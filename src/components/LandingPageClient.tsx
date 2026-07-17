'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Printer, 
  ShieldCheck, 
  Globe, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  Check, 
  ChevronDown,
  FileText,
  Download,
  Clock,
  Star,
  Users,
  Lock,
  CreditCard,
  CheckCircle,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { PageTranslation } from '../lib/translations';
import { getLocalizedUrl, languagesList, localizedSlugs, localizedGuideNav } from '../lib/slugs';
import { blogArticles, articleSlugsMap } from '../lib/blogArticles';

interface LandingPageClientProps {
  lang: string;
  dict: PageTranslation;
}

export default function LandingPageClient({ lang, dict }: LandingPageClientProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const featureIcons = [
    <Zap key="0" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
    <Download key="1" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
    <ShieldCheck key="2" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
    <Globe key="3" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
    <RotateCcw key="4" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
    <Layers key="5" className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
  ];

  const useCaseIcons = [
    <Users key="0" className="w-4 h-4" />,
    <CreditCard key="1" className="w-4 h-4" />,
    <FileText key="2" className="w-4 h-4" />,
    <CheckCircle key="3" className="w-4 h-4" />,
  ];

  const sectionTitles: Record<string, { heading: string; desc: string }> = {
    en: {
      heading: "Latest Invoicing Guides & Resources",
      desc: "Stay up to date with professional invoicing tips, VAT/GST compliance rules, and payment strategies."
    },
    es: {
      heading: "Últimas Guías de Facturación y Recursos",
      desc: "Mantente al día con consejos de facturación profesional, guías de impuestos y cobros rápidos."
    },
    uk: {
      heading: "Останні інструкції та корисні матеріали",
      desc: "Дізнайтеся про правила виставлення рахунків, нарахування ПДВ та швидке отримання виплат."
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-250">
      
      {/* ── Navigation ── */}
      <nav aria-label="Main navigation" className="sticky top-0 z-35 w-full border-b border-zinc-200/60 dark:border-zinc-900 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md px-6 lg:px-12 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" className="w-5 h-5 rounded-md object-cover" alt="InvoiceOnlineTool Logo" />
          <span className="font-bold text-base text-zinc-900 dark:text-zinc-50 tracking-tight">
            InvoiceOnlineTool<span className="text-zinc-500 font-medium">.com</span>
          </span>
        </div>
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
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors hidden sm:block"
          >
            {localizedGuideNav[lang] || localizedGuideNav.en}
          </Link>
          
          <ThemeToggle />

          {/* Glowing language selector */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800/80 px-2.5 py-1.5 rounded-lg select-none">
              <Globe className="w-3.5 h-3.5" />
              <span>{languagesList.find(l => l.code === lang)?.name || 'English'}</span>
              <ChevronDown className="w-3 h-3 text-zinc-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1 max-h-64 overflow-y-auto">
              {languagesList.map((l) => (
                <Link
                  key={l.code}
                  href={getLocalizedUrl(l.code, 'landing')}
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

          <Link
            href={getLocalizedUrl(lang, 'generator')}
            className="text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-zinc-850 dark:hover:bg-white px-3.5 py-2 rounded-lg transition-all shadow-sm"
          >
            {dict.pricingCTA}
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Hero">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-zinc-250/30 dark:bg-zinc-900/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />

        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 backdrop-blur text-[10px] font-semibold text-zinc-650 dark:text-zinc-400 shadow-sm select-none">
            <Sparkles className="w-3 h-3 text-amber-500" aria-hidden="true" />
            {dict.heroBadge}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1] max-w-4xl mx-auto">
            {dict.heroHeading}{" "}
            <span className="text-zinc-550 dark:text-zinc-450">
              {dict.heroHeadingSub}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {dict.heroDesc}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-3">
            <Link
              href={getLocalizedUrl(lang, 'generator')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              {dict.ctaStart}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center text-sm font-semibold text-zinc-600 bg-white hover:bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/80 px-6 py-3 rounded-lg transition-all shadow-sm"
            >
              {dict.ctaLearn}
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {dict.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-lg font-extrabold text-zinc-900 dark:text-white tracking-tight">{stat.value}</div>
                <div className="text-[10px] font-medium text-zinc-450 dark:text-zinc-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Mockup */}
        <div className="max-w-5xl mx-auto px-6 pt-16" aria-label="Invoice generator mockup">
          <div className="relative rounded-xl border border-zinc-200/80 dark:border-zinc-900 bg-white/50 dark:bg-zinc-900/10 p-2 shadow-2xl backdrop-blur-sm">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-100 dark:bg-zinc-950 aspect-[16/10] flex flex-col">
              <div className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-900 text-[10px] text-zinc-450 dark:text-zinc-500 px-10 py-1 rounded border border-zinc-200/60 dark:border-zinc-800/50">
                  invoiceonlinetool.com{lang === 'en' ? '' : `/${lang}`}/{localizedSlugs[lang]?.generator || 'free-invoice-generator'}
                </div>
                <div className="w-12 h-2.5 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <div className="flex-1 flex overflow-hidden">
                <div className="w-1/2 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 p-4 space-y-4 overflow-y-auto">
                  <div className="space-y-1">
                    <div className="w-20 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="w-full h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                  </div>
                  <div className="space-y-1">
                    <div className="w-16 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="w-full h-12 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                  </div>
                  <div className="space-y-2">
                    <div className="w-24 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="flex gap-2">
                      <div className="flex-1 h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50" />
                      <div className="w-20 h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50" />
                    </div>
                  </div>
                </div>

                <div className="w-1/2 bg-zinc-50/50 dark:bg-zinc-950/20 p-4 flex flex-col items-center justify-start overflow-y-auto">
                  <div className="w-full max-w-[220px] bg-white dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-900 rounded shadow-md aspect-[1/1.414] p-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-900 rounded" />
                        <div className="w-16 h-4 bg-zinc-150 dark:bg-zinc-900 rounded" />
                      </div>
                      <div className="space-y-1.5 pt-2">
                        <div className="w-12 h-1.5 bg-zinc-200 dark:bg-zinc-850 rounded" />
                        <div className="w-24 h-1.5 bg-zinc-200 dark:bg-zinc-850 rounded" />
                      </div>
                      <div className="w-full border-t border-zinc-100 dark:border-zinc-850 pt-2 space-y-1">
                        <div className="flex justify-between"><div className="w-14 h-1.5 bg-zinc-150 dark:bg-zinc-850 rounded" /><div className="w-6 h-1.5 bg-zinc-150 dark:bg-zinc-850 rounded" /></div>
                        <div className="flex justify-between"><div className="w-16 h-1.5 bg-zinc-150 dark:bg-zinc-850 rounded" /><div className="w-8 h-1.5 bg-zinc-150 dark:bg-zinc-850 rounded" /></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center border-t border-zinc-100 dark:border-zinc-850 pt-2">
                      <div className="w-10 h-2 bg-zinc-200 dark:bg-zinc-850 rounded" />
                      <div className="w-12 h-3 bg-zinc-900 dark:bg-zinc-100 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-20 max-w-5xl mx-auto px-6 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Process">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {dict.howItWorksHeading}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {dict.howItWorksDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.steps.map((step, index) => (
            <div key={index} className="relative group space-y-4">
              <div className="text-4xl font-black text-zinc-200 dark:text-zinc-900 select-none">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                {step.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-12 text-center">
          <Link
            href={getLocalizedUrl(lang, 'generator')}
            className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-5 py-2.5 rounded-lg transition-all shadow"
          >
            {dict.ctaButton}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Features">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {dict.featuresHeading}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {dict.featuresDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dict.features.map((feature, i) => (
            <div key={i} className="p-6 rounded-xl border border-zinc-200/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-950/20 hover:border-zinc-350 dark:hover:border-zinc-800 transition-all duration-200 space-y-3.5">
              <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200/40 dark:border-zinc-800/50 flex items-center justify-center shadow-sm">
                {featureIcons[i % featureIcons.length]}
              </div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{feature.title}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className="py-20 bg-zinc-100/30 dark:bg-zinc-950/20 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Use cases">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {dict.useCasesHeading}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {dict.useCasesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.useCases.map((useCase, i) => (
              <div key={i} className="bg-white dark:bg-zinc-950 border border-zinc-200/70 dark:border-zinc-900/80 p-5 rounded-xl shadow-sm space-y-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 flex items-center justify-center text-zinc-650 dark:text-zinc-300">
                  {useCaseIcons[i % useCaseIcons.length]}
                </div>
                <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{useCase.title}</h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Pricing">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {dict.pricingHeading}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {dict.pricingDesc}
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-900 rounded-2xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[8px] font-extrabold px-3 py-1 rounded-bl-lg uppercase tracking-wide">
            Active Plan
          </div>

          <div className="p-8 space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">{dict.pricingPlanTitle}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{dict.pricingPlanDesc}</p>
            </div>

            <div className="flex items-baseline gap-1 select-none">
              <span className="text-5xl font-black text-zinc-900 dark:text-white tracking-tight">{dict.pricingFree}</span>
              <span className="text-xs font-medium text-zinc-450 dark:text-zinc-500">/ forever</span>
            </div>

            <div className="space-y-3 border-t border-zinc-100 dark:border-zinc-900 pt-6">
              {dict.pricingPlanFeatures.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-zinc-650 dark:text-zinc-350">{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={getLocalizedUrl(lang, 'generator')}
                className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white py-3 rounded-lg transition-all shadow cursor-pointer"
              >
                {dict.pricingCTA}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <p className="text-[10px] text-center text-zinc-400 dark:text-zinc-500 mt-2.5 select-none">
                {dict.pricingNoCard}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16">
          {dict.trust.map((item, i) => (
            <div key={i} className="text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900/60 flex items-center justify-center mx-auto mb-1">
                {i === 0 ? <Lock className="w-4 h-4 text-zinc-900 dark:text-zinc-100" /> : i === 1 ? <Clock className="w-4 h-4 text-zinc-900 dark:text-zinc-100" /> : <Star className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />}
              </div>
              <h3 className="text-xs font-bold text-zinc-950 dark:text-white">{item.title}</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Latest Invoicing Guides (Blog Grid) ── */}
      <section className="py-20 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Guides & Resources">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {sectionTitles[lang]?.heading || sectionTitles.en.heading}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {sectionTitles[lang]?.desc || sectionTitles.en.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.keys(blogArticles[lang] || blogArticles.en).slice(0, 3).map((key) => {
              const article = (blogArticles[lang] || blogArticles.en)[key];
              const parentSlug = localizedSlugs[lang]?.guides || 'guides';
              const prefix = lang === 'en' ? '' : `/${lang}`;
              const articleUrl = `${prefix}/${parentSlug}/${article.slug}`;

              return (
                <div 
                  key={key} 
                  className="bg-white dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={`/images/blog/${article.slug}.webp`} 
                      alt={article.title}
                      className="w-full aspect-[16/10] object-cover bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-900"
                    />
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-3 text-[10px] uppercase font-bold text-zinc-450 dark:text-zinc-500">
                        <span>{article.category}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
                        {article.sections[0]?.body || ""}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <Link
                      href={articleUrl}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-900 hover:text-zinc-950 dark:text-white dark:hover:text-zinc-200 transition-colors group"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 max-w-3xl mx-auto px-6 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="FAQ">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {dict.faqHeading}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {dict.faqDesc}
          </p>
        </div>

        <div className="space-y-4">
          {dict.faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div key={index} className="border border-zinc-200/60 dark:border-zinc-900 rounded-xl bg-white dark:bg-zinc-950/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 text-xs font-bold text-zinc-900 dark:text-zinc-50 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-250 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-100/50 dark:border-zinc-900/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 text-center" aria-label="Get started">
        <div className="bg-zinc-950 text-white dark:bg-zinc-900 dark:border-zinc-800 border border-zinc-850 p-8 sm:p-12 rounded-2xl shadow-xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[150px] bg-zinc-800/20 dark:bg-zinc-950/30 blur-[80px] rounded-full pointer-events-none" aria-hidden="true" />
          
          <h2 className="text-3xl font-extrabold tracking-tight leading-tight max-w-2xl mx-auto">{dict.ctaBannerHeading}</h2>
          <p className="text-xs text-zinc-450 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">{dict.ctaBannerDesc}</p>
          
          <div className="pt-2">
            <Link
              href={getLocalizedUrl(lang, 'generator')}
              className="inline-flex items-center gap-2 text-xs font-bold text-zinc-950 bg-white hover:bg-zinc-50 px-6 py-3 rounded-lg transition-all shadow cursor-pointer"
            >
              {dict.ctaBannerButton}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <p className="text-[10px] text-zinc-500 mt-2 select-none">{dict.ctaBannerNoCard}</p>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200/60 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-10 px-6 lg:px-12" role="contentinfo">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" className="w-4.5 h-4.5 rounded-md object-cover" alt="InvoiceOnlineTool Logo" />
            <span className="font-bold text-sm text-zinc-900 dark:text-zinc-50 tracking-tight">
              InvoiceOnlineTool<span className="text-zinc-500 font-medium">.com</span>
            </span>
          </div>

          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed text-center max-w-sm">
            {dict.footerDesc}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4 text-[10px] text-zinc-450 dark:text-zinc-500 font-medium">
            <Link href={getLocalizedUrl(lang, 'generator')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">{dict.navGenerator}</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'dashboard')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">{dict.navDashboard}</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'history')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">History</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'guides')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Guides</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'help')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Support & Help</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'terms')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Terms</Link>
            <span aria-hidden="true">•</span>
            <Link href={getLocalizedUrl(lang, 'privacy')} className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Privacy</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
