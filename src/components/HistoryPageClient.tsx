'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInvoiceState } from '../hooks/useInvoiceState';
import { getHistoryTranslation } from '../lib/pageContentTranslations';
import { getLocalizedUrl, languagesList, localizedGuideNav } from '../lib/slugs';
import { pageTranslations } from '../lib/translations';
import ThemeToggle from './ThemeToggle';
import { 
  FileText, 
  Trash2, 
  Edit, 
  Plus, 
  Search, 
  Calendar, 
  DollarSign, 
  ChevronDown, 
  Check, 
  Globe 
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HistoryPageClientProps {
  lang: string;
}

export default function HistoryPageClient({ lang }: HistoryPageClientProps) {
  const { catalog, deleteInvoice } = useInvoiceState();
  const [search, setSearch] = useState('');
  
  const trans = getHistoryTranslation(lang);
  const dict = pageTranslations[lang] || pageTranslations.en;

  const filtered = (catalog || []).filter(inv => {
    const num = (inv.details?.invoiceNumber || '').toLowerCase();
    const client = (inv.client?.companyName || inv.client?.name || '').toLowerCase();
    return num.includes(search.toLowerCase()) || client.includes(search.toLowerCase());
  });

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
                  href={getLocalizedUrl(l.code, 'history')}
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
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {trans.title}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl">
            {trans.desc}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-xs">
            <span className="absolute inset-y-0 left-3 flex items-center text-zinc-400 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder={trans.searchPlaceholder}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-zinc-400 shadow-sm"
            />
          </div>

          <Link
            href={getLocalizedUrl(lang, 'generator')}
            className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-4 py-2.5 rounded-lg transition-all shadow"
          >
            <Plus className="w-4 h-4" />
            {dict.pricingCTA}
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed border-zinc-200 dark:border-zinc-800 p-12 text-center rounded-xl bg-white/20 dark:bg-zinc-950/10">
            <FileText className="w-10 h-10 text-zinc-350 dark:text-zinc-700 mx-auto mb-3" />
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{trans.noDrafts}</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-900 text-[10px] font-bold uppercase tracking-wider text-zinc-450 dark:text-zinc-500">
                    <th className="py-3 px-5">{trans.tableNum}</th>
                    <th className="py-3 px-4">{trans.tableClient}</th>
                    <th className="py-3 px-4">{trans.tableDate}</th>
                    <th className="py-3 px-4 text-right">{trans.tableTotal}</th>
                    <th className="py-3 px-5 text-right">{trans.tableActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900 text-xs">
                  {filtered.map(inv => {
                    const total = (inv.items || []).reduce((acc, it) => acc + (it.quantity * it.unitPrice), 0);
                    return (
                      <tr key={inv.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 transition-colors">
                        <td className="py-4 px-5 font-bold text-zinc-900 dark:text-white">
                          #{inv.details?.invoiceNumber || "UNTITLED"}
                        </td>
                        <td className="py-4 px-4 text-zinc-650 dark:text-zinc-300 font-medium">
                          {inv.client?.companyName || inv.client?.name || "No Client"}
                        </td>
                        <td className="py-4 px-4 text-zinc-500 dark:text-zinc-400">
                          {inv.details?.dueDate || "N/A"}
                        </td>
                        <td className="py-4 px-4 text-right font-extrabold text-zinc-900 dark:text-white">
                          {inv.details?.currency || "$"} {total.toFixed(2)}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`${getLocalizedUrl(lang, 'generator')}?id=${inv.id}`}
                              className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => {
                                if (confirm("Delete this draft?")) {
                                  deleteInvoice(inv.id);
                                }
                              }}
                              className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-400 hover:text-red-650 dark:text-zinc-550 dark:hover:text-red-400 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200/60 dark:border-zinc-900 bg-white dark:bg-zinc-950 py-8 px-6 lg:px-12 mt-12 text-center text-[10px] text-zinc-450 dark:text-zinc-500">
        <p className="mb-2">&copy; {new Date().getFullYear()} InvoiceOnlineTool.com. {dict.footerDesc}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={getLocalizedUrl(lang, 'generator')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Generator</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'dashboard')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Dashboard</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'history')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors font-bold">History</Link>
          <span>•</span>
          <Link href={getLocalizedUrl(lang, 'guides')} className="hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">Guides</Link>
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
