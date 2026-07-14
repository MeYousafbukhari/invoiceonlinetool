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
import ThemeToggle from '../components/ThemeToggle';

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const features = [
    {
      icon: <Zap className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "Create Invoices in 30 Seconds",
      description: "Split-pane live editor lets you fill in client details, billing addresses, and line items while your professional invoice preview updates in real-time. Faster than any invoice template."
    },
    {
      icon: <Download className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "High-Quality A4 PDF Download",
      description: "Download pixel-perfect A4 PDF invoices at 3× resolution. No cropping, no watermarks, no scaling errors — looks exactly like a professionally printed corporate billing document."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "No Sign-Up, No Registration Required",
      description: "Start invoicing immediately — no account, no email, no credit card. Your billing data stays private in your own browser. Drafts auto-save locally and restore on your next visit."
    },
    {
      icon: <Globe className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "100+ Global Currencies & Tax Support",
      description: "Supports automatic symbol placement and formatting for USD, EUR, GBP, JPY, INR, PKR, AED, SAR, and 100+ other currencies. Configure VAT, GST, or custom tax rates per invoice or per item."
    },
    {
      icon: <RotateCcw className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "Undo / Redo History & Draft Recovery",
      description: "Made a mistake? Undo and redo up to 50 workspace state changes instantly. Your in-progress invoice draft auto-restores even after closing the browser tab."
    },
    {
      icon: <Layers className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />,
      title: "Multi-Invoice Dashboard & Cloud Sync",
      description: "Manage multiple client invoices from one organized workspace. Sign in to unlock Supabase cloud sync — access, edit, and track your invoices from any device, anywhere."
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Enter Your Business & Client Details",
      description: "Fill in your company name, logo, billing address, and client information. Add your invoice number, issue date, and payment due date."
    },
    {
      step: "02",
      title: "Add Line Items, Taxes & Discounts",
      description: "List your services or products with quantities and unit prices. Apply VAT, GST or custom tax rates. Add a discount — percentage or fixed amount. See totals update live."
    },
    {
      step: "03",
      title: "Preview, Download & Send",
      description: "Review your professional invoice in the live A4 preview panel. Click Download PDF to get a high-resolution invoice file, or Print directly from your browser."
    },
  ];

  const useCases = [
    { icon: <Users className="w-4 h-4" />, title: "Freelancers", desc: "Bill clients for design, development, writing, or consulting work with itemized service invoices." },
    { icon: <CreditCard className="w-4 h-4" />, title: "Small Businesses", desc: "Generate tax-compliant invoices with VAT/GST for your products or retainer services." },
    { icon: <FileText className="w-4 h-4" />, title: "Independent Contractors", desc: "Create professional billing statements for project-based or hourly contract work." },
    { icon: <CheckCircle className="w-4 h-4" />, title: "Agencies & Studios", desc: "Issue branded invoices for digital marketing, media production, or creative agency services." },
  ];

  const faqs = [
    {
      question: "Is this invoice generator really 100% free?",
      answer: "Yes — completely free with no hidden fees, no watermarks on downloaded PDFs, no invoice count limits, and absolutely no credit card required. Create unlimited professional invoices forever at no cost."
    },
    {
      question: "Do I need to sign up or create an account?",
      answer: "No account or registration is needed to start invoicing. You can create and download professional PDF invoices instantly. Optionally create a free account to unlock cloud sync and access your invoices from any device at any time."
    },
    {
      question: "How do I download my invoice as a PDF?",
      answer: "Click the 'Download PDF' button in the invoice workspace. The generator compiles your invoice at 3× high-DPI resolution into a properly proportioned A4 PDF file. You can also use 'Print Invoice' to save as PDF via your browser's built-in engine."
    },
    {
      question: "Does this support VAT, GST, and custom taxes?",
      answer: "Yes. You can apply VAT, GST, or a custom flat tax percentage to the entire invoice or configure individual tax rates per line item. This makes InvoiceOnlineTool.com suitable for tax-compliant billing in the UK, EU, Australia, India, Pakistan, and any other country."
    },
    {
      question: "Is this invoice generator good for freelancers?",
      answer: "Absolutely. InvoiceOnlineTool.com is purpose-built for freelancers, independent contractors, consultants, and agencies who need to send professional invoices quickly. You can itemize services, set custom payment terms, add notes, and download a branded PDF — all without any software to install."
    },
    {
      question: "Which currencies does the invoice maker support?",
      answer: "Over 100 global currencies are supported including USD ($), EUR (€), GBP (£), JPY (¥), CAD ($), AUD ($), INR (₹), PKR (₨), AED (د.إ), SAR (﷼), and many more — each with correct symbol placement and local number formatting."
    },
    {
      question: "Is my invoice data private and secure?",
      answer: "Your data stays in your own browser. All invoice information, client details, and uploaded logos are stored locally using browser LocalStorage — nothing is sent to our servers unless you choose to sign in for cloud sync. Clearing your browser cache removes stored drafts."
    },
    {
      question: "Can I create multiple invoices?",
      answer: "Yes. The workspace lets you create and manage multiple invoice drafts. Switch between them using the document selector, create new ones, or delete old drafts. Sign in to sync all your invoices to the cloud database."
    },
  ];

  const trustStats = [
    { value: "100%", label: "Free Forever" },
    { value: "No Sign-Up", label: "Start Immediately" },
    { value: "100+", label: "Currencies Supported" },
    { value: "A4 PDF", label: "Perfect Quality" },
  ];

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
            href="/generator"
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-105 transition-colors hidden sm:block"
          >
            Invoice Generator
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-105 transition-colors hidden sm:block"
          >
            Dashboard
          </Link>
          <ThemeToggle />
          <Link
            href="/generator"
            className="text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-zinc-850 dark:hover:bg-white px-3.5 py-2 rounded-lg transition-all shadow-sm"
          >
            Create Free Invoice
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-zinc-200/60 dark:border-zinc-900" aria-label="Hero">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-zinc-250/30 dark:bg-zinc-900/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />

        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 backdrop-blur text-[10px] font-semibold text-zinc-650 dark:text-zinc-400 shadow-sm">
            <Sparkles className="w-3 h-3 text-amber-500" aria-hidden="true" />
            No Sign-Up Required &nbsp;•&nbsp; 100% Free &nbsp;•&nbsp; No Watermarks
          </div>

          {/* Primary H1 — optimized for "free invoice generator" */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1] max-w-4xl mx-auto">
            Free Invoice Generator —{" "}
            <span className="text-zinc-500 dark:text-zinc-400">
              Create Professional Invoices Online in Seconds
            </span>
          </h1>

          {/* LSI-rich subtitle paragraph */}
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            The fastest free online invoice maker for freelancers, independent contractors, and small businesses. Create and download professional A4 PDF invoices with VAT/GST tax support, 100+ global currencies, custom billing templates, and automatic draft saving — no registration required.
          </p>

          {/* Primary CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-3">
            <Link
              href="/generator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              Start Free Invoice Generator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center text-sm font-semibold text-zinc-600 bg-white hover:bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800/80 px-6 py-3 rounded-lg transition-all shadow-sm"
            >
              See How It Works
            </Link>
          </div>

          {/* Trust micro-stats */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustStats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-lg font-extrabold text-zinc-900 dark:text-white tracking-tight">{stat.value}</div>
                <div className="text-[10px] font-medium text-zinc-450 dark:text-zinc-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* App Preview Mockup */}
        <div className="max-w-5xl mx-auto px-6 pt-16" aria-label="Invoice generator workspace preview">
          <div className="relative rounded-xl border border-zinc-200/80 dark:border-zinc-900 bg-white/50 dark:bg-zinc-900/10 p-2 shadow-2xl backdrop-blur-sm">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-100 dark:bg-zinc-950 aspect-[16/10] flex flex-col">
              {/* Browser chrome */}
              <div className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-900 text-[10px] text-zinc-450 dark:text-zinc-500 px-10 py-1 rounded border border-zinc-200/60 dark:border-zinc-800/50">
                  invoiceonlinetool.com/generator
                </div>
                <div className="w-12 h-2.5 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>

              {/* Workspace body */}
              <div className="flex-1 flex overflow-hidden">
                {/* Left forms panel */}
                <div className="w-1/2 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 p-4 space-y-4 overflow-y-auto">
                  <div className="space-y-1">
                    <div className="w-20 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="w-full h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                  </div>
                  <div className="space-y-1">
                    <div className="w-16 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="w-full h-12 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="w-14 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                      <div className="w-full h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                    </div>
                    <div className="space-y-1">
                      <div className="w-14 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
                      <div className="w-full h-8 bg-zinc-50 dark:bg-zinc-900 rounded border border-zinc-200/50 dark:border-zinc-800" />
                    </div>
                  </div>
                </div>

                {/* Right A4 preview panel */}
                <div className="w-1/2 bg-zinc-50 dark:bg-zinc-900/40 p-6 flex items-center justify-center">
                  <div className="w-[80%] aspect-[1/1.4] bg-white border border-zinc-200/80 rounded shadow-md p-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <div className="w-12 h-6 bg-zinc-900 rounded" />
                          <div className="w-16 h-2.5 bg-zinc-800 rounded" />
                        </div>
                        <div className="w-16 h-2 bg-zinc-250 rounded" />
                      </div>
                      <div className="flex justify-between border-t border-zinc-100 pt-3">
                        <div className="space-y-1">
                          <div className="w-10 h-1.5 bg-zinc-300 rounded" />
                          <div className="w-20 h-1 bg-zinc-200 rounded" />
                        </div>
                        <div className="space-y-1">
                          <div className="w-14 h-1.5 bg-zinc-300 rounded" />
                          <div className="w-10 h-1.5 bg-zinc-300 rounded" />
                        </div>
                      </div>
                      <div className="border-t border-zinc-150 pt-3 space-y-2">
                        <div className="flex justify-between">
                          <div className="w-16 h-1.5 bg-zinc-300 rounded" />
                          <div className="w-8 h-1.5 bg-zinc-300 rounded" />
                        </div>
                        <div className="flex justify-between border-t border-zinc-100 pt-2">
                          <div className="space-y-1">
                            <div className="w-24 h-2 bg-zinc-900 rounded" />
                            <div className="w-20 h-1.5 bg-zinc-300 rounded" />
                          </div>
                          <div className="w-10 h-2 bg-zinc-900 rounded" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-3 border-t border-zinc-100">
                      <div className="w-1/2 space-y-1">
                        <div className="flex justify-between">
                          <div className="w-10 h-1.5 bg-zinc-300 rounded" />
                          <div className="w-8 h-1.5 bg-zinc-400 rounded" />
                        </div>
                        <div className="flex justify-between font-bold border-t border-zinc-150 pt-1">
                          <div className="w-12 h-2 bg-zinc-900 rounded" />
                          <div className="w-10 h-2 bg-zinc-950 rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-20 max-w-5xl mx-auto px-6" aria-labelledby="how-heading">
        <div className="text-center mb-14 space-y-3">
          <h2 id="how-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Create a Professional Invoice in 3 Simple Steps
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            No learning curve. No complicated forms. Go from blank to a download-ready PDF invoice in under 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col gap-4">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[calc(100%_-_16px)] w-full h-px bg-zinc-200 dark:bg-zinc-800 z-0" aria-hidden="true" />
              )}
              <div className="relative z-10 w-12 h-12 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center font-extrabold text-sm shadow-md shrink-0">
                {step.step}
              </div>
              <div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50 mb-1.5">{step.title}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-6 py-3 rounded-lg shadow transition-all"
          >
            Create Your Invoice Now — It&apos;s Free
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section id="features" className="py-20 border-t border-zinc-200/60 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-900/5" aria-labelledby="features-heading">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <h2 id="features-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Everything You Need in a Free Invoice Generator
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
              Professional invoicing features — VAT/GST support, multi-currency billing, PDF export, and cloud sync — completely free for freelancers and businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white dark:bg-zinc-900/30 border border-zinc-200/80 dark:border-zinc-900 rounded-xl p-6 shadow-sm hover:shadow transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200/50 dark:border-zinc-800 mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50 mb-2">{feature.title}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who Is This For? ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 border-t border-zinc-200/60 dark:border-zinc-900" aria-labelledby="usecases-heading">
        <div className="text-center mb-12 space-y-3">
          <h2 id="usecases-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Built for Freelancers, Contractors & Small Businesses
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Whether you bill by the hour, by project, or on a retainer — our free online invoice maker handles it all.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases.map((uc, i) => (
            <div key={i} className="bg-white dark:bg-zinc-900/30 border border-zinc-200/80 dark:border-zinc-900 rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200/50 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                {uc.icon}
              </div>
              <div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50 mb-1">{uc.title}</h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-450 leading-relaxed">{uc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing / Free validation ── */}
      <section className="py-20 border-t border-zinc-200/60 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-900/5" aria-labelledby="pricing-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 space-y-3">
            <h2 id="pricing-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              100% Free Invoice Generator — Forever
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No subscription. No premium tier. No invoice limits. Free for freelancers, contractors, and small businesses — always.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-900 rounded-xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 max-w-2xl mx-auto">
            <div className="p-8 md:col-span-8 space-y-6">
              <div>
                <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white">Free Invoice Generator Plan</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Full-featured billing software. No limits. No hidden costs.</p>
              </div>
              <ul className="text-xs space-y-2.5" role="list">
                {[
                  "Unlimited invoice creation & PDF downloads",
                  "100+ global currencies with proper formatting",
                  "VAT, GST, and custom tax rates per item",
                  "Freelancer & small business invoice templates",
                  "No watermarks or branding overlays on PDFs",
                  "Offline browser LocalStorage draft saving",
                  "Undo / Redo workspace state history",
                  "Optional cloud sync with free account",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center shrink-0 border border-zinc-200/50 dark:border-zinc-800">
                      <Check className="w-2.5 h-2.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                    </div>
                    <span className="text-zinc-650 dark:text-zinc-350">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:col-span-4 border-t md:border-t-0 md:border-l border-zinc-250 dark:border-zinc-900 flex flex-col justify-center items-center text-center space-y-4">
              <div>
                <div className="text-3xl font-extrabold text-zinc-900 dark:text-white">$0</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider mt-1">Free Forever</div>
              </div>
              <Link
                href="/generator"
                className="w-full text-xs font-bold text-center bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-zinc-850 dark:hover:bg-white py-2.5 rounded-lg transition-all shadow-sm"
              >
                Create Free Invoice
              </Link>
              <p className="text-[10px] text-zinc-400 select-none">No credit card. No sign-up needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust / Privacy Section ── */}
      <section className="py-20 max-w-5xl mx-auto px-6 border-t border-zinc-200/60 dark:border-zinc-900" aria-labelledby="trust-heading">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200/50 dark:border-zinc-800 shadow-sm">
              <Lock className="w-4.5 h-4.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50">Your Data Stays Private</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">
              All invoice data is stored only in your browser's LocalStorage. Nothing is uploaded to any server without your explicit permission. Your client details and billing information remain 100% private.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200/50 dark:border-zinc-800 shadow-sm">
              <Clock className="w-4.5 h-4.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50">Auto-Save & Draft Recovery</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">
              Your invoice draft saves automatically as you type. If you close the browser tab and return later, your work will be right where you left it — no need to start your billing document from scratch.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200/50 dark:border-zinc-800 shadow-sm">
              <Star className="w-4.5 h-4.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-50">Works Anywhere, On Any Device</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed">
              Fully responsive and mobile-friendly. Create professional invoices on your phone, tablet, or desktop browser. No software to install. Works on Windows, macOS, iOS, and Android.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-20 max-w-3xl mx-auto px-6 border-t border-zinc-200/60 dark:border-zinc-900" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white text-center mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mb-12">
          Everything you need to know about our free invoice generator.
        </p>

        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => {
            const isFaqActive = activeFaq === i;

            return (
              <div
                key={i}
                role="listitem"
                className="border border-zinc-200 dark:border-zinc-900 rounded-lg bg-white dark:bg-zinc-950 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  aria-expanded={isFaqActive}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-450 transition-transform duration-200 ${isFaqActive ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>

                <AnimatePresence initial={false}>
                  {isFaqActive && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-900 pt-3 bg-zinc-50/30 dark:bg-zinc-900/5">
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

      {/* ── Final CTA Banner ── */}
      <section className="py-20 border-t border-zinc-200/60 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-900/5" aria-label="Call to action">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Ready to Create Your First Professional Invoice?
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Join thousands of freelancers and small businesses using our free invoice generator. No sign-up. No subscription. Just professional billing — instantly.
          </p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            Open Free Invoice Generator
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <p className="text-[10px] text-zinc-400 select-none">Free forever. No watermarks. No credit card required.</p>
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
            Free online invoice generator for freelancers, contractors & small businesses. Create professional PDF invoices with VAT/GST support, 100+ currencies & no sign-up required.
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4 text-[10px] text-zinc-400 dark:text-zinc-500">
            <Link href="/generator" className="hover:text-zinc-900 dark:hover:text-zinc-300 font-medium transition-colors">Invoice Generator</Link>
            <span aria-hidden="true">•</span>
            <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-zinc-300 font-medium transition-colors">Dashboard</Link>
            <span aria-hidden="true">•</span>
            <Link href="/generator" className="hover:text-zinc-900 dark:hover:text-zinc-300 font-medium transition-colors">Free Invoice Template</Link>
            <span aria-hidden="true">•</span>
            <Link href="/generator" className="hover:text-zinc-900 dark:hover:text-zinc-300 font-medium transition-colors">PDF Invoice Maker</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
