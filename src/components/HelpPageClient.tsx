'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getHelpTranslation } from '../lib/pageContentTranslations';
import { getLocalizedUrl, languagesList, localizedGuideNav } from '../lib/slugs';
import { pageTranslations } from '../lib/translations';
import ThemeToggle from './ThemeToggle';
import { HelpCircle, ChevronDown, Check, Globe, Send, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HelpPageClientProps {
  lang: string;
}

export default function HelpPageClient({ lang }: HelpPageClientProps) {
  const trans = getHelpTranslation(lang);
  const dict = pageTranslations[lang] || pageTranslations.en;

  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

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
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors hidden sm:block"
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
                  href={getLocalizedUrl(l.code, 'help')}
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
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* FAQs Panel */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-8 h-8 text-zinc-800 dark:text-zinc-200" />
              {trans.title}
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {trans.desc}
            </p>
          </div>

          <div className="space-y-3">
            {trans.faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="border border-zinc-200/60 dark:border-zinc-900 rounded-xl bg-white dark:bg-zinc-950/20 overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 text-xs font-bold text-zinc-900 dark:text-zinc-50 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 pt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-100/50 dark:border-zinc-900/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form Panel */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-zinc-700 dark:text-zinc-350" />
              {trans.contactTitle}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {trans.contactDesc}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{trans.formName}</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-450"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{trans.formEmail}</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-450"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{trans.formMsg}</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full bg-zinc-50/50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-450"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white py-3 rounded-lg transition-all shadow cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {trans.formBtn}
            </button>
          </form>

          {submitted && (
            <div className="p-4 rounded-lg bg-green-50/60 dark:bg-green-950/20 border border-green-200/50 text-xs font-semibold text-green-700 dark:text-green-400 text-center">
              {trans.successMsg}
            </div>
          )}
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
