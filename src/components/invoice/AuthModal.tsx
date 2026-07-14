'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, Mail, Lock, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
  subtitle?: string;
}

export default function AuthModal({ 
  isOpen, 
  onClose, 
  onSuccess,
  title = "Save Invoices to the Cloud",
  subtitle = "Sign up or log in to sync your drafts, manage customers, and access your billing dashboard from any device."
}: AuthModalProps) {
  const { signInWithOtp, signInWithPassword, signUpWithPassword, configured } = useAuth();
  
  const [tab, setTab] = useState<'magic' | 'password'>('magic');
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    setMessage(null);
    
    try {
      const { error, message: successMsg } = await signInWithOtp(email.trim());
      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ 
          type: 'success', 
          text: successMsg || "A magic login link has been sent to your email. Check your inbox!" 
        });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "An unexpected error occurred." });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setLoading(true);
    setMessage(null);
    
    try {
      if (isSignUp) {
        const { error } = await signUpWithPassword(email.trim(), password);
        if (error) {
          setMessage({ type: 'error', text: error.message });
        } else {
          setMessage({ 
            type: 'success', 
            text: "Account registration successful! Check your email for verification, or log in now." 
          });
          setIsSignUp(false);
        }
      } else {
        const { error } = await signInWithPassword(email.trim(), password);
        if (error) {
          setMessage({ type: 'error', text: error.message });
        } else {
          onSuccess();
          onClose();
        }
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "Authentication failed." });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-50 font-sans">
        {/* Backdrop close */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Modal panel container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8"
        >
          {/* Close trigger */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-md text-zinc-400 hover:text-zinc-650 dark:hover:bg-zinc-900 hover:bg-zinc-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Icon Header banner */}
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-50 mb-3 select-none">
            <div className="w-8 h-8 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-4.5 h-4.5 text-zinc-900 dark:text-zinc-100" />
            </div>
            <span className="font-bold text-sm tracking-tight">InvoiceOnlineTool Account</span>
          </div>

          <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2 leading-tight">
            {title}
          </h3>
          
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
            {subtitle}
          </p>

          {!configured && (
            <div className="mb-5 p-3 rounded-lg border border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 text-[10px] leading-relaxed">
              <span className="font-bold">Development Mode:</span> Supabase client environment variables are not configured in your `.env.local`. Login runs in simulated frontend-only mode. Define variables to deploy.
            </div>
          )}

          {/* Form message feedback */}
          {message && (
            <div className={`mb-5 p-3.5 rounded-lg border text-xs leading-relaxed ${
              message.type === 'success'
                ? 'border-green-200 bg-green-50/40 text-green-700 dark:border-green-900/40 dark:bg-green-950/20 dark:text-green-400'
                : 'border-red-200 bg-red-50/40 text-red-700 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400'
            }`}>
              {message.text}
            </div>
          )}

          {/* Authentication tabs toggles */}
          <div className="flex border-b border-zinc-150 dark:border-zinc-900 mb-6">
            <button
              type="button"
              onClick={() => { setTab('magic'); setMessage(null); }}
              className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                tab === 'magic'
                  ? 'border-zinc-900 text-zinc-950 dark:border-zinc-50 dark:text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-650'
              }`}
            >
              Passwordless Login
            </button>
            <button
              type="button"
              onClick={() => { setTab('password'); setMessage(null); }}
              className={`flex-1 text-center py-2 text-xs font-semibold border-b-2 cursor-pointer transition-all ${
                tab === 'password'
                  ? 'border-zinc-900 text-zinc-950 dark:border-zinc-50 dark:text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-650'
              }`}
            >
              Password Auth
            </button>
          </div>

          {/* Magic Link Form */}
          {tab === 'magic' && (
            <form onSubmit={handleMagicLink} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full text-xs font-bold py-2.5 rounded-lg text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Sending link...' : 'Send Magic Link'}
                <Send className="w-3 h-3" />
              </button>
            </form>
          )}

          {/* Password Authentication Form */}
          {tab === 'password' && (
            <form onSubmit={handlePasswordAuth} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider block mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder={isSignUp ? "Create a strong password" : "Enter your account password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs pl-9 pr-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-white focus:border-zinc-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full text-xs font-bold py-2.5 rounded-lg text-white bg-zinc-900 hover:bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {loading 
                  ? 'Processing...' 
                  : isSignUp 
                  ? 'Register Account' 
                  : 'Log In'}
              </button>

              {/* Sign up / Login Toggle footer */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-[10px] text-zinc-450 hover:text-zinc-700 dark:hover:text-zinc-300 font-medium underline"
                >
                  {isSignUp 
                    ? "Already have an account? Log In" 
                    : "Don't have an account? Sign Up"}
                </button>
              </div>
            </form>
          )}

          {/* Guest Continue bypass */}
          <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-900 flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                onSuccess(); // Let them proceed to download
                onClose();
              }}
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
            >
              Continue as Guest (No Cloud Sync)
            </button>
            <p className="text-[9px] text-zinc-400 mt-1 select-none">
              Your invoice download will proceed immediately.
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
