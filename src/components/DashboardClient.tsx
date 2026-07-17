'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInvoiceState } from '../hooks/useInvoiceState';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { 
  formatCurrency, 
  formatDate 
} from '../lib/utils';
import { getLocalizedUrl } from '../lib/slugs';
import { currencies } from '../lib/currencies';
import {
  FileText,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
  Users,
  CreditCard,
  Settings,
  ArrowRight,
  ChevronRight,
  LogOut,
  Calendar,
  AlertCircle,
  Search,
  FileCheck,
  Edit2,
  Trash2,
  Cloud,
  User,
  ShieldCheck,
  Mail,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardPage({ lang = 'en' }: { lang?: string }) {
  const { 
    user, 
    signOut, 
    loading, 
    role, 
    signInWithOtp, 
    signInWithPassword, 
    signUpWithPassword, 
    configured 
  } = useAuth();
  
  const { catalog, deleteInvoice, syncing } = useInvoiceState();
  
  const [searchTerm, setSearchTerm] = useState('');
  
  // Local sign-in form states if not logged in
  const [authTab, setAuthTab] = useState<'magic' | 'password'>('magic');
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setAuthLoading(true);
    setAuthMessage(null);
    try {
      const { error, message } = await signInWithOtp(email.trim());
      if (error) {
        setAuthMessage({ type: 'error', text: error.message });
      } else {
        setAuthMessage({ 
          type: 'success', 
          text: message || "A magic link has been sent to your email. Check your inbox!" 
        });
      }
    } catch (err: any) {
      setAuthMessage({ type: 'error', text: err.message || "An unexpected error occurred." });
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePasswordAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setAuthLoading(true);
    setAuthMessage(null);
    try {
      if (isSignUp) {
        const { error } = await signUpWithPassword(email.trim(), password);
        if (error) {
          setAuthMessage({ type: 'error', text: error.message });
        } else {
          setAuthMessage({ 
            type: 'success', 
            text: "Account registration successful! Verify via email link, or sign in now." 
          });
          setIsSignUp(false);
        }
      } else {
        const { error } = await signInWithPassword(email.trim(), password);
        if (error) {
          setAuthMessage({ type: 'error', text: error.message });
        }
      }
    } catch (err: any) {
      setAuthMessage({ type: 'error', text: err.message || "Authentication failed." });
    } finally {
      setAuthLoading(false);
    }
  };

  // Helper to calculate totals for a specific invoice dynamically
  const calculateInvoiceTotals = (inv: any) => {
    const subtotal = (inv.items || []).reduce((sum: number, item: any) => {
      const price = Number(item.unitPrice) || 0;
      const qty = Number(item.quantity) || 0;
      return sum + (price * qty);
    }, 0);

    const discount = inv.discountType === 'percentage' 
      ? subtotal * ((inv.discountValue || 0) / 100)
      : inv.discountType === 'fixed'
      ? (inv.discountValue || 0)
      : 0;

    const subtotalAfterDiscount = Math.max(0, subtotal - discount);
    
    const flatTax = inv.taxType !== 'none' 
      ? subtotalAfterDiscount * ((inv.taxValue || 0) / 100)
      : 0;

    const itemsTax = (inv.items || []).reduce((sum: number, item: any) => {
      const price = Number(item.unitPrice) || 0;
      const qty = Number(item.quantity) || 0;
      const itemSub = price * qty;
      return sum + (itemSub * ((item.taxRate || 0) / 100));
    }, 0);

    const grandTotal = subtotalAfterDiscount + flatTax + itemsTax;
    const balanceDue = Math.max(0, grandTotal - (inv.amountPaid || 0));

    return {
      subtotal,
      discount,
      tax: flatTax + itemsTax,
      grandTotal,
      balanceDue,
    };
  };

  // Compute live aggregates across the entire catalog list
  const computeDashboardStats = () => {
    let totalInvoiced = 0;
    let totalOutstanding = 0;
    let totalPaid = 0;
    let overdueCount = 0;

    catalog.forEach((inv) => {
      const { grandTotal, balanceDue } = calculateInvoiceTotals(inv);
      
      totalInvoiced += grandTotal;
      totalOutstanding += balanceDue;
      totalPaid += (inv.amountPaid || 0);

      // Check if overdue
      const isPaid = balanceDue <= 0 || inv.status === 'paid';
      const isPastDue = inv.details.dueDate ? new Date(inv.details.dueDate) < new Date() : false;
      if (!isPaid && isPastDue) {
        overdueCount++;
      }
    });

    return {
      totalInvoiced,
      totalOutstanding,
      totalPaid,
      overdueCount,
    };
  };

  const stats = computeDashboardStats();

  const filteredInvoices = catalog.filter(inv =>
    inv.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (inv.client.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.details.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 1. Loading Session Gate
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center font-sans text-zinc-500 text-xs">
        <div className="animate-pulse flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 animate-ping" />
          Loading dashboard session...
        </div>
      </div>
    );
  }

  // 2. Authentication Gate (Gated Full Page Login Interface)
  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4 font-sans transition-colors duration-250">
        <div className="w-full max-w-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6">
          
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 flex items-center justify-center shadow-sm mb-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" className="w-5.5 h-5.5 rounded-md object-cover" alt="InvoiceOnlineTool Logo" />
            </div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white leading-tight">
              Invoicing Dashboard
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs leading-normal">
              Log in to view client history, manage invoice drafts, and sync documents to the cloud.
            </p>
          </div>

          {!configured && (
            <div className="p-3 rounded-lg border border-amber-250 bg-amber-50/30 dark:border-amber-900/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 text-[10px] leading-relaxed">
              <span className="font-bold">Development Mode:</span> Configure credentials in `.env.local` to active real logins & sync.
            </div>
          )}

          {authMessage && (
            <div className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
              authMessage.type === 'success'
                ? 'border-green-200 bg-green-50/40 text-green-700 dark:border-green-900/40 dark:bg-green-950/20 dark:text-green-455'
                : 'border-red-200 bg-red-50/40 text-red-700 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-455'
            }`}>
              {authMessage.text}
            </div>
          )}

          {/* Tab Selector */}
          <div className="flex border-b border-zinc-150 dark:border-zinc-900">
            <button
              type="button"
              onClick={() => { setAuthTab('magic'); setAuthMessage(null); }}
              className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                authTab === 'magic'
                  ? 'border-zinc-900 text-zinc-950 dark:border-zinc-50 dark:text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-650'
              }`}
            >
              Magic Link
            </button>
            <button
              type="button"
              onClick={() => { setAuthTab('password'); setAuthMessage(null); }}
              className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                authTab === 'password'
                  ? 'border-zinc-900 text-zinc-950 dark:border-zinc-50 dark:text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-650'
              }`}
            >
              Password Auth
            </button>
          </div>

          {authTab === 'magic' ? (
            <form onSubmit={handleMagicLink} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-405 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full text-xs font-bold py-2.5 rounded-lg text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {authLoading ? 'Sending link...' : 'Send Magic Link'}
              </button>
            </form>
          ) : (
            <form onSubmit={handlePasswordAuth} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-405 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder={isSignUp ? "Create a secure password" : "Enter password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-405 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="w-full text-xs font-bold py-2.5 rounded-lg text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all shadow cursor-pointer disabled:opacity-50"
              >
                {authLoading ? 'Processing...' : isSignUp ? 'Create Account' : 'Log In'}
              </button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-[10px] text-zinc-450 hover:text-zinc-700 dark:hover:text-zinc-300 font-medium underline cursor-pointer"
                >
                  {isSignUp ? "Already have an account? Log In" : "Don't have an account? Sign Up"}
                </button>
              </div>
            </form>
          )}

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-900 flex justify-center gap-4">
            <Link
              href={getLocalizedUrl(lang, 'generator')}
              className="text-xs font-bold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors"
            >
              Go to Workspace
            </Link>
            <span className="text-zinc-200 dark:text-zinc-800">|</span>
            <Link
              href={getLocalizedUrl(lang, 'landing')}
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-850 dark:text-zinc-450 dark:hover:text-zinc-200 transition-colors"
            >
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    );
  }

  // 3. Authenticated Dashboard Layout
  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 flex flex-col font-sans transition-colors duration-250">
      
      {/* Dashboard Top Navbar */}
      <header className="sticky top-0 z-30 w-full border-b border-zinc-200/80 dark:border-zinc-900 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href={getLocalizedUrl(lang, 'landing')} className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" className="w-5 h-5 rounded-md object-cover" alt="InvoiceOnlineTool Logo" />
            <span className="font-bold text-base text-zinc-900 dark:text-zinc-50 tracking-tight">
              InvoiceOnlineTool<span className="text-zinc-500 font-medium">.com</span>
            </span>
          </Link>
          <span className="text-zinc-200 dark:text-zinc-800">/</span>
          <span className="text-xs font-semibold text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded">
            Dashboard
          </span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          <div className="flex items-center gap-2.5 border border-zinc-200 dark:border-zinc-880 rounded-lg p-1 bg-white dark:bg-zinc-950 shadow-sm select-none">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 px-1">
              {user.email}
            </span>
            <button
              type="button"
              onClick={() => signOut()}
              className="p-1 rounded text-zinc-450 hover:text-red-500 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <Link
            href={getLocalizedUrl(lang, 'generator')}
            className="text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-105 dark:text-zinc-950 hover:bg-zinc-850 dark:hover:bg-white px-3.5 py-2 rounded-lg transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Invoice
          </Link>
        </div>
      </header>

      {/* Workspace Wrapper */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex flex-col md:flex-row">
        
        {/* Left Side Navigation Menu */}
        <aside className="w-full md:w-64 border-r border-zinc-200/80 dark:border-zinc-900 p-6 space-y-7 shrink-0 bg-white/40 dark:bg-zinc-950/20">
          <div className="space-y-1.5">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Invoicing</h3>
            <div className="space-y-1">
              {[
                { label: "Dashboard", icon: <DollarSign className="w-3.5 h-3.5" />, active: true },
                { label: "Invoice History", icon: <FileText className="w-3.5 h-3.5" />, count: catalog.length },
                { label: "Recurring Billing", icon: <Calendar className="w-3.5 h-3.5" />, badge: "Premium" },
                { label: "Estimates & Quotes", icon: <FileCheck className="w-3.5 h-3.5" />, badge: "Premium" },
              ].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`w-full flex items-center justify-between text-xs px-3 py-2 rounded-md transition-all cursor-pointer ${
                    item.active
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold shadow-sm'
                      : 'text-zinc-650 hover:text-zinc-900 dark:text-zinc-450 dark:hover:text-zinc-200 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/30'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && <span className="text-[10px] bg-zinc-100 dark:bg-zinc-900 text-zinc-500 px-1.5 py-0.5 rounded-full font-semibold">{item.count}</span>}
                  {item.badge && <span className="text-[8px] bg-zinc-200 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">{item.badge}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Directory</h3>
            <div className="space-y-1">
              {[
                { label: "Customers Book", icon: <Users className="w-3.5 h-3.5" />, badge: "Premium" },
                { label: "Payment Gateways", icon: <CreditCard className="w-3.5 h-3.5" />, badge: "Premium" },
                { label: "Settings", icon: <Settings className="w-3.5 h-3.5" /> },
              ].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="w-full flex items-center justify-between text-xs px-3 py-2 rounded-md text-zinc-650 hover:text-zinc-900 dark:text-zinc-450 dark:hover:text-zinc-200 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && <span className="text-[8px] bg-zinc-200 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">{item.badge}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-900">
            <Link
              href={getLocalizedUrl(lang, 'generator')}
              className="w-full flex items-center gap-2 text-xs px-3 py-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 rounded-md transition-all font-semibold"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              Generator Workspace
            </Link>
          </div>
        </aside>

        {/* Right Side Content Pane */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-8 overflow-y-auto">
          {/* Cloud Sync Header Banner with RBAC status info */}
          {role === 'admin' ? (
            <div className="bg-zinc-950 text-white dark:bg-zinc-900 dark:border-zinc-800 border border-zinc-850 p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
              <div className="space-y-1.5 z-10">
                <div className="flex items-center gap-2 text-indigo-400 dark:text-indigo-400">
                  <Cloud className="w-4.5 h-4.5" />
                  <h1 className="text-sm font-bold tracking-tight text-white">
                    Administrator Master Control Active
                  </h1>
                </div>
                <p className="text-xs text-zinc-400 dark:text-zinc-400 leading-relaxed max-w-xl">
                  Logged in as <span className="font-bold text-zinc-200">{user.email}</span> (Admin). The dashboard is currently displaying all invoices across all profiles in the Supabase database.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/60">
                  System Admin
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-green-50/20 dark:bg-green-950/10 border border-green-200/50 dark:border-green-900/40 p-6 rounded-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
              <div className="space-y-1.5 z-10">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <Cloud className="w-4.5 h-4.5" />
                  <h1 className="text-sm font-bold tracking-tight">
                    User Invoicing Dashboard Active
                  </h1>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-450 leading-relaxed max-w-xl">
                  Logged in as <span className="font-bold text-zinc-700 dark:text-zinc-300">{user.email}</span>. Displaying your personal client transactions history. All edits auto-save.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-green-600 dark:text-green-500 uppercase tracking-wider bg-green-50/40 dark:bg-green-950/40 px-2 py-0.5 rounded border border-green-200/30">
                  Online Sync
                </span>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Total Invoiced",
                value: formatCurrency(stats.totalInvoiced, 'USD', '$', true),
                change: `${catalog.length} document${catalog.length !== 1 ? 's' : ''} total`,
                icon: <DollarSign className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />,
              },
              {
                label: "Outstanding Balance",
                value: formatCurrency(stats.totalOutstanding, 'USD', '$', true),
                change: stats.overdueCount > 0 ? `${stats.overdueCount} overdue document(s)` : "All balances paid",
                icon: <Clock className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />,
                highlight: stats.totalOutstanding > 0
              },
              {
                label: "Amount Paid",
                value: formatCurrency(stats.totalPaid, 'USD', '$', true),
                change: "Total receipts collected",
                icon: <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-500" />,
              },
              {
                label: "Workspace Conversion",
                value: catalog.length > 0 
                  ? `${Math.round(((catalog.length - stats.overdueCount) / catalog.length) * 100)}%`
                  : "100%",
                change: "On-time payment score",
                icon: <TrendingUp className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />,
              }
            ].map((stat, i) => (
              <div
                key={i}
                className={`bg-white dark:bg-zinc-950 border rounded-xl p-5 shadow-sm space-y-3 transition-all ${
                  stat.highlight 
                    ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-50/10'
                    : 'border-zinc-250 dark:border-zinc-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    {stat.label}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 flex items-center justify-center shadow-sm shrink-0">
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.highlight && <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                    <span className={`text-[10px] font-medium ${stat.highlight ? 'text-amber-600 dark:text-amber-500' : 'text-zinc-500 dark:text-zinc-450'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Invoices Table list */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-250/60 dark:border-zinc-900 rounded-xl shadow-sm p-6 space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="font-bold text-sm text-zinc-900 dark:text-white">Documents Catalog</h2>
                <p className="text-[10px] text-zinc-450 dark:text-zinc-500">Manage real user invoices drafts and exports below.</p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-60">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search invoice ID or client..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs pl-9 pr-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/30 text-zinc-900 dark:text-zinc-150 focus:border-zinc-400 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-900 text-zinc-450 font-semibold uppercase tracking-wider text-[9px] pb-2">
                    <th className="py-2.5 pr-4 w-[20%]">Invoice ID</th>
                    <th className="py-2.5 px-3 w-[25%]">Client</th>
                    <th className="py-2.5 px-3 w-[15%]">Due Date</th>
                    <th className="py-2.5 px-3 text-right w-[15%]">Grand Total</th>
                    <th className="py-2.5 px-3 text-right w-[12%]">Balance Due</th>
                    <th className="py-2.5 px-3 text-center w-[8%]">Status</th>
                    <th className="py-2.5 pl-3 pr-0 text-right w-[5%]"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {filteredInvoices.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-zinc-400 dark:text-zinc-500">
                        {catalog.length === 0 
                          ? 'No invoices created yet. Go to generator to create your first invoice.' 
                          : 'No matching records found.'}
                      </td>
                    </tr>
                  ) : (
                    filteredInvoices.map((inv) => {
                      const { grandTotal, balanceDue } = calculateInvoiceTotals(inv);
                      const selectedCurrency = currencies.find((c) => c.code === inv.details.currency) || {
                        symbol: '$',
                        symbolOnLeft: true,
                      };

                      const isPaid = balanceDue <= 0 || inv.status === 'paid';
                      const isPastDue = inv.details.dueDate ? new Date(inv.details.dueDate) < new Date() : false;
                      const displayStatus = isPaid ? 'Paid' : isPastDue ? 'Overdue' : inv.status || 'Sent';

                      return (
                        <tr key={inv.id} className="group hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 transition-colors">
                          <td className="py-3.5 pr-4 font-bold text-zinc-900 dark:text-zinc-100">
                            <Link href={`${getLocalizedUrl(lang, 'generator')}?id=${inv.id}`} className="hover:underline">
                              {inv.details.invoiceNumber}
                            </Link>
                          </td>
                          <td className="py-3.5 px-3 text-zinc-650 dark:text-zinc-300 font-medium">
                            {inv.client.companyName || inv.client.name || 'Untitled Client'}
                          </td>
                          <td className="py-3.5 px-3 text-zinc-450 select-none">
                            {inv.details.dueDate ? formatDate(inv.details.dueDate) : '-'}
                          </td>
                          <td className="py-3.5 px-3 text-right font-semibold text-zinc-900 dark:text-zinc-150">
                            {formatCurrency(grandTotal, inv.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                          </td>
                          <td className="py-3.5 px-3 text-right font-medium text-zinc-500">
                            {formatCurrency(balanceDue, inv.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                          </td>
                          <td className="py-3.5 px-3 text-center select-none">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide ${
                              displayStatus === 'Paid'
                                ? 'bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400'
                                : displayStatus === 'Overdue'
                                ? 'bg-red-50 text-red-750 dark:bg-red-950/20 dark:text-red-400'
                                : 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400'
                            }`}>
                              {displayStatus}
                            </span>
                          </td>
                          <td className="py-3.5 pl-3 pr-0 text-right">
                            <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Link
                                href={`${getLocalizedUrl(lang, 'generator')}?id=${inv.id}`}
                                title="Edit Document"
                                className="p-1 rounded text-zinc-400 hover:text-zinc-800 dark:text-zinc-500 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete invoice ${inv.details.invoiceNumber}?`)) {
                                    deleteInvoice(inv.id);
                                  }
                                }}
                                title="Delete Document"
                                className="p-1 rounded text-zinc-450 hover:text-red-650 hover:bg-red-50 dark:text-zinc-505 dark:hover:text-red-400 dark:hover:bg-red-950/20 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center pt-2">
              <Link
                href={getLocalizedUrl(lang, 'generator')}
                className="text-[10px] font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors flex items-center gap-1"
              >
                Go to invoicing workspace
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
