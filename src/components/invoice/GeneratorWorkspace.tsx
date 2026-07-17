'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useInvoiceState } from '../../hooks/useInvoiceState';
import { useKeyPress } from '../../hooks/useKeyPress';
import { useAuth } from '../../context/AuthContext';
import CompanyForm from './CompanyForm';
import ClientForm from './ClientForm';
import DetailsForm from './DetailsForm';
import ItemsTable from './ItemsTable';
import TotalsSummary from './TotalsSummary';
import InvoicePreview from './InvoicePreview';
import KeyboardHelp from './KeyboardHelp';
import ThemeToggle from '../ThemeToggle';
import AuthModal from './AuthModal';
import { 
  FileText, 
  Download, 
  Printer, 
  RotateCcw, 
  Undo2, 
  Redo2, 
  BookOpen, 
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Plus,
  Trash2,
  Cloud,
  CloudOff,
  User,
  LogOut,
  LayoutDashboard,
  Globe,
  ChevronDown,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLocalizedUrl, languagesList, localizedGuideNav } from '../../lib/slugs';

export default function GeneratorWorkspace({ lang = 'en' }: { lang?: string }) {
  const { user, signOut } = useAuth();
  
  const {
    invoice,
    catalog,
    syncing,
    undo,
    redo,
    canUndo,
    canRedo,
    updateCompany,
    updateClient,
    updateDetails,
    addItem,
    updateItem,
    deleteItem,
    duplicateItem,
    updateDiscount,
    updateTax,
    updateNotes,
    updateTerms,
    updateAmountPaid,
    resetInvoice,
    loadSample,
    regenerateInvoiceNumber,
    loadInvoice,
    createNewInvoice,
    deleteInvoice,
    totals,
  } = useInvoiceState();

  const searchParams = useSearchParams();
  const idParam = searchParams ? searchParams.get('id') : null;

  useEffect(() => {
    if (idParam && catalog.length > 0) {
      const match = catalog.find(
        (inv) => inv.id === idParam || inv.details.invoiceNumber === idParam
      );
      if (match && invoice.id !== match.id) {
        loadInvoice(match);
      }
    }
  }, [idParam, catalog, loadInvoice, invoice.id]);

  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Validate form before exporting
  const validateForm = (): boolean => {
    const errors: string[] = [];
    if (!invoice.company.name.trim()) errors.push("Company Name is required.");
    if (!invoice.client.name.trim()) errors.push("Client Name is required.");
    
    // Email validation
    if (!invoice.client.email.trim()) {
      errors.push("Client Email is required.");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(invoice.client.email.trim())) {
        errors.push("Client Email format is invalid.");
      }
    }
    
    if (!invoice.details.invoiceNumber.trim()) errors.push("Invoice Number is required.");
    if (!invoice.details.issueDate) errors.push("Issue Date is required.");
    if (!invoice.details.dueDate) errors.push("Due Date is required.");
    if (invoice.items.length === 0) errors.push("At least one line item is required.");
    
    // Check line items empty names
    invoice.items.forEach((item, idx) => {
      if (!item.name.trim()) {
        errors.push(`Line Item #${idx + 1} must have a name.`);
      }
    });

    setValidationErrors(errors);
    return errors.length === 0;
  };

  // The actual high-res PDF compiler engine
  const triggerActualDownloadPDF = async () => {
    setIsExporting(true);
    setValidationErrors([]);

    const captureElement = document.getElementById('invoice-preview-pdf-capture');
    if (!captureElement) {
      alert("Failed to export PDF. Capture element not found.");
      setIsExporting(false);
      return;
    }

    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      // Step 1: For any non-base64 image URLs, fetch and convert to base64
      // so html2canvas never hits a CORS tainted-canvas block.
      const toBase64 = async (url: string): Promise<string> => {
        const res = await fetch(url);
        const blob = await res.blob();
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      };

      const imgEls = Array.from(captureElement.querySelectorAll('img')) as HTMLImageElement[];
      await Promise.all(
        imgEls.map(async (img) => {
          if (img.src && !img.src.startsWith('data:')) {
            try {
              img.src = await toBase64(img.src);
            } catch {
              // If fetch fails (e.g. opaque resource), leave src as-is
            }
          }
        })
      );

      // Step 2: Wait for all images inside the capture container to fully paint.
      // Root cause of the original error: the hidden div with the logo img
      // (even a data: URL) may not have finished rendering by the time
      // html2canvas starts scanning the DOM.
      await Promise.all(
        (Array.from(captureElement.querySelectorAll('img')) as HTMLImageElement[]).map(
          (img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((resolve) => {
                  img.onload = () => resolve();
                  img.onerror = () => resolve(); // resolve on error so PDF is not blocked
                })
        )
      );

      // Step 3: Capture high-DPI screenshot and write to PDF
      const canvas = await html2canvas(captureElement, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      if (!canvas || canvas.width === 0) throw new Error('Blank canvas — nothing was rendered.');

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = 210;
      const pageH = (canvas.height * pageW) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pageW, pageH, undefined, 'FAST');
      pdf.save(`${invoice.details.invoiceNumber || 'invoice'}.pdf`);

      const confetti = (await import('canvas-confetti')).default;
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 4000);
    } catch (primaryError) {
      console.warn('Primary PDF capture failed, retrying without logo:', primaryError);
      // Fallback: hide the logo and retry — covers any remaining edge-case
      try {
        const html2canvas = (await import('html2canvas')).default;
        const { jsPDF } = await import('jspdf');

        const logoImg = captureElement.querySelector('img[alt="Company Logo"]') as HTMLImageElement | null;
        const savedSrc = logoImg?.getAttribute('src') ?? null;
        if (logoImg) { logoImg.style.visibility = 'hidden'; logoImg.removeAttribute('src'); }

        const canvas = await html2canvas(captureElement, {
          scale: 3, useCORS: true, logging: false, backgroundColor: '#ffffff',
        });

        if (logoImg) {
          logoImg.style.visibility = '';
          if (savedSrc) logoImg.setAttribute('src', savedSrc);
        }

        if (!canvas || canvas.width === 0) throw new Error('Blank canvas on fallback.');

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const pageW = 210;
        pdf.addImage(imgData, 'PNG', 0, 0, pageW, (canvas.height * pageW) / canvas.width, undefined, 'FAST');
        pdf.save(`${invoice.details.invoiceNumber || 'invoice'}.pdf`);

        setExportSuccess(true);
        setTimeout(() => setExportSuccess(false), 4000);
      } catch (fallbackError) {
        console.error('PDF fallback also failed:', fallbackError);
        alert('PDF generation failed. Try removing the company logo and download again.');
      }
    } finally {
      setIsExporting(false);
    }
  };

  // PDF Export wrapper verifying authentication status
  const handleDownloadPDF = () => {
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!user) {
      // If user is guest, trigger sign-in prompt first
      setIsAuthModalOpen(true);
    } else {
      triggerActualDownloadPDF();
    }
  };

  // Browser Print handler
  const handlePrint = () => {
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.print();
  };

  // Bind keyboard shortcuts using custom hooks
  useKeyPress({ key: 'z', ctrlOrMeta: true }, undo);
  useKeyPress({ key: 'y', ctrlOrMeta: true }, redo);
  useKeyPress({ key: 'i', ctrlOrMeta: true, shift: true }, addItem);
  useKeyPress({ key: 's', ctrlOrMeta: true }, handleDownloadPDF);
  useKeyPress({ key: 'p', ctrlOrMeta: true }, handlePrint);

  // Extract initials for user profile badge
  const getUserInitials = () => {
    if (!user?.email) return 'U';
    return user.email.substring(0, 2).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 font-sans transition-colors duration-200">
      {/* Top Header Workspace Navigation */}
      <header className="sticky top-0 z-30 w-full border-b border-zinc-200/80 dark:border-zinc-900 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md no-print px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-250 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" className="w-4 h-4 rounded-sm object-cover" alt="InvoiceOnlineTool Logo" />
            <span className="font-bold text-sm text-zinc-900 dark:text-zinc-50 tracking-tight">
              InvoiceOnlineTool<span className="text-zinc-500 font-medium">.com</span>
            </span>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2.5">
          {/* Dashboard Link (visible always to manage records) */}
          <Link
            href={getLocalizedUrl(lang, 'dashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          {/* Guides / Blog Link */}
          <Link
            href={getLocalizedUrl(lang, 'guides')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 px-3 py-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 rounded-lg shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{localizedGuideNav[lang] || localizedGuideNav.en}</span>
          </Link>

          {/* Language selector */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-2.5 py-2 rounded-lg shadow-sm">
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{languagesList.find(l => l.code === lang)?.name || 'English'}</span>
              <ChevronDown className="w-3 h-3 text-zinc-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1 max-h-64 overflow-y-auto">
              {languagesList.map((l) => (
                <Link
                  key={l.code}
                  href={getLocalizedUrl(l.code, 'generator')}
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

          {/* Undo / Redo */}
          <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg p-0.5 bg-white dark:bg-zinc-950 shadow-sm">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 disabled:opacity-30 disabled:pointer-events-none hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 disabled:opacity-30 disabled:pointer-events-none hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <ThemeToggle />

          {/* User Profile Sync Button */}
          {user ? (
            <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 rounded-lg p-1 bg-white dark:bg-zinc-950 shadow-sm">
              <div 
                className="w-6.5 h-6.5 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-[10px] font-bold flex items-center justify-center cursor-help"
                title={`Logged in as ${user.email}. Invoices synced to database.`}
              >
                {getUserInitials()}
              </div>
              <button
                type="button"
                onClick={() => signOut()}
                title="Log Out"
                className="p-1 text-zinc-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="text-xs font-bold bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white text-white px-3 py-2 rounded-lg transition-all shadow-sm cursor-pointer"
            >
              Log In
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Validation Errors Panel */}
        <AnimatePresence>
          {validationErrors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 flex gap-3 text-red-850 dark:text-red-300 no-print"
            >
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold mb-1">Please fix the following validation errors:</h4>
                <ul className="list-disc pl-5 text-xs space-y-0.5">
                  {validationErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Toast */}
        <AnimatePresence>
          {exportSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-6 z-40 p-4 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border border-zinc-800 dark:border-zinc-200 flex items-center gap-3 shadow-xl max-w-sm no-print font-sans"
            >
              <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
              <div>
                <p className="text-xs font-bold">Invoice generated successfully!</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">Your high-quality PDF has started downloading.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* LEFT SIDE: Invoice Form Panel */}
          <div className="w-full lg:w-1/2 no-print space-y-6 bg-white dark:bg-zinc-950 border border-zinc-250/60 dark:border-zinc-900 rounded-xl p-6 sm:p-8 shadow-sm">
            
            {/* Invoice Catalog Selector */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pb-5 border-b border-zinc-100 dark:border-zinc-900">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                  Active Invoice Document
                </span>
                {catalog.length > 0 ? (
                  <div className="relative">
                    <select
                      value={invoice.id}
                      onChange={(e) => {
                        const selected = catalog.find((i) => i.id === e.target.value);
                        if (selected) loadInvoice(selected);
                      }}
                      className="text-xs font-bold py-1.5 pl-3 pr-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 focus:outline-none cursor-pointer appearance-none shadow-sm"
                    >
                      {catalog.map((inv) => (
                        <option key={inv.id} value={inv.id}>
                          {inv.details.invoiceNumber} - {inv.client.companyName || inv.client.name || 'Untitled Client'}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-450">
                      <svg className="fill-current h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                ) : (
                  <span className="text-xs text-zinc-500 font-semibold">Creating draft...</span>
                )}
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={createNewInvoice}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700 bg-white hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900/50 rounded-lg text-zinc-800 dark:text-zinc-200 shadow-sm cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Invoice
                </button>
                {catalog.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this invoice?")) {
                        deleteInvoice(invoice.id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 border border-red-100 hover:border-red-200 dark:border-red-950 dark:hover:border-red-900 bg-red-50 hover:bg-red-100/50 dark:bg-red-950/20 dark:hover:bg-red-950/40 rounded-lg text-red-600 dark:text-red-400 shadow-sm cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                )}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="flex flex-wrap gap-2.5 pb-6 border-b border-zinc-100 dark:border-zinc-900 items-center justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-4 py-2 rounded-lg transition-all shadow disabled:opacity-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isExporting ? 'Generating...' : 'Download PDF'}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 bg-white hover:bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/80 px-4 py-2 rounded-lg transition-all shadow-sm cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Invoice
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={loadSample}
                  title="Load a pre-filled sample invoice"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 px-2.5 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-md transition-all cursor-pointer font-medium"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Sample Data
                </button>
                <button
                  type="button"
                  onClick={resetInvoice}
                  title="Reset form to empty invoice"
                  className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 px-2.5 py-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md transition-all cursor-pointer font-medium animate-pulse-once"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Form
                </button>
              </div>
            </div>

            {/* Cloud sync status feedback */}
            {user && (
              <div className="flex items-center gap-2 text-[10px] text-green-600 dark:text-green-500 bg-green-50/30 dark:bg-green-950/10 border border-green-200/50 dark:border-green-900/40 p-2.5 rounded-lg select-none">
                <Cloud className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {syncing ? 'Syncing workspace to database...' : 'Cloud sync active. Your changes are automatically saved to Supabase.'}
                </span>
              </div>
            )}

            {/* Input Sections */}
            <CompanyForm data={invoice.company} onChange={updateCompany} />
            <hr className="border-zinc-100 dark:border-zinc-900" />
            
            <ClientForm data={invoice.client} onChange={updateClient} />
            <hr className="border-zinc-100 dark:border-zinc-900" />
            
            <DetailsForm 
              data={invoice.details} 
              onChange={updateDetails} 
              onRegenerateNumber={regenerateInvoiceNumber} 
            />
            <hr className="border-zinc-100 dark:border-zinc-900" />
            
            <ItemsTable
              items={invoice.items}
              currencyCode={invoice.details.currency}
              onAddItem={addItem}
              onUpdateItem={updateItem}
              onDeleteItem={deleteItem}
              onDuplicateItem={duplicateItem}
            />

            <TotalsSummary
              discountType={invoice.discountType}
              discountValue={invoice.discountValue}
              taxType={invoice.taxType}
              taxValue={invoice.taxValue}
              amountPaid={invoice.amountPaid}
              currencyCode={invoice.details.currency}
              totals={totals}
              onDiscountChange={updateDiscount}
              onTaxChange={updateTax}
              onAmountPaidChange={updateAmountPaid}
            />

            {/* Notes & Terms Inputs */}
            <hr className="border-zinc-100 dark:border-zinc-900" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="invoice-notes" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
                  Notes / Payment Instructions
                </label>
                <textarea
                  id="invoice-notes"
                  placeholder="e.g. Please wire funds to Account #12345..."
                  value={invoice.notes}
                  onChange={(e) => updateNotes(e.target.value)}
                  rows={3}
                  className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-all duration-200 resize-none"
                />
              </div>

              <div>
                <label htmlFor="invoice-terms" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
                  Terms & Conditions
                </label>
                <textarea
                  id="invoice-terms"
                  placeholder="e.g. Net 30. Service fees apply on late payments..."
                  value={invoice.terms}
                  onChange={(e) => updateTerms(e.target.value)}
                  rows={3}
                  className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-all duration-200 resize-none"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Live Invoice Preview Panel */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-24 max-h-[calc(100vh-140px)] lg:overflow-y-auto pr-0 lg:pr-2 space-y-4">
            <div className="flex items-center justify-between no-print px-1.5">
              <span className="text-xs font-semibold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider">
                Live Invoice Preview
              </span>
              <span className="text-[10px] text-zinc-400">
                A4 proportions. Auto-updates in real-time.
              </span>
            </div>

            <div className="print-paper">
              <InvoicePreview data={invoice} totals={totals} />
            </div>
          </div>
        </div>
      </main>

      {/* Hidden, pixel-locked container for high-quality PDF rendering captures */}
      <div className="absolute left-[-9999px] top-[-9999px] no-print">
        <div id="invoice-preview-pdf-capture" className="pdf-render-container p-12">
          <InvoicePreview data={invoice} totals={totals} />
        </div>
      </div>

      {/* Auth Modal Sign-In/Sign-Up Trigger */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={triggerActualDownloadPDF}
      />

      {/* Keyboard Shortcuts Floating Guide */}
      <KeyboardHelp />
    </div>
  );
}
