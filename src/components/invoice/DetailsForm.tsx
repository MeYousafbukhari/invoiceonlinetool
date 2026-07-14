'use client';

import React from 'react';
import { InvoiceDetails } from '../../types/invoice';
import { currencies } from '../../lib/currencies';
import { languages } from '../../lib/languages';
import { RefreshCw } from 'lucide-react';

interface DetailsFormProps {
  data: InvoiceDetails;
  onChange: (field: keyof InvoiceDetails, value: string) => void;
  onRegenerateNumber: () => void;
}

export default function DetailsForm({ data, onChange, onRegenerateNumber }: DetailsFormProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-4">
          Invoice Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Invoice Number with Auto Generate */}
          <div>
            <label htmlFor="invoice-number" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Invoice Number <span className="text-red-500">*</span>
            </label>
            <div className="relative flex rounded-md shadow-sm">
              <input
                type="text"
                id="invoice-number"
                placeholder="INV-2026-0001"
                value={data.invoiceNumber}
                onChange={(e) => onChange('invoiceNumber', e.target.value)}
                className="w-full text-sm px-3.5 py-2 rounded-l-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
                required
              />
              <button
                type="button"
                onClick={onRegenerateNumber}
                title="Auto Generate Number"
                className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Payment Terms */}
          <div>
            <label htmlFor="payment-terms" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Payment Terms
            </label>
            <div className="relative">
              <select
                id="payment-terms"
                value={data.paymentTerms}
                onChange={(e) => onChange('paymentTerms', e.target.value)}
                className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200 cursor-pointer appearance-none"
              >
                <option value="Due on Receipt">Due on Receipt</option>
                <option value="Net 7">Net 7 Days</option>
                <option value="Net 14">Net 14 Days</option>
                <option value="Net 30">Net 30 Days</option>
                <option value="Net 45">Net 45 Days</option>
                <option value="Net 60">Net 60 Days</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-zinc-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Issue Date */}
          <div>
            <label htmlFor="issue-date" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Issue Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="issue-date"
              value={data.issueDate}
              onChange={(e) => onChange('issueDate', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
              required
            />
          </div>

          {/* Due Date */}
          <div>
            <label htmlFor="due-date" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="due-date"
              value={data.dueDate}
              onChange={(e) => onChange('dueDate', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
              required
            />
          </div>

          {/* Currency (100+ support) */}
          <div>
            <label htmlFor="currency" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Currency
            </label>
            <div className="relative">
              <select
                id="currency"
                value={data.currency}
                onChange={(e) => onChange('currency', e.target.value)}
                className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200 cursor-pointer appearance-none"
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name} ({currency.symbol})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-zinc-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Language Selection */}
          <div>
            <label htmlFor="language" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Invoice Language
            </label>
            <div className="relative">
              <select
                id="language"
                value={data.language}
                onChange={(e) => onChange('language', e.target.value)}
                className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200 cursor-pointer appearance-none"
              >
                {Object.entries(languages).map(([code, lang]) => (
                  <option key={code} value={code}>
                    {lang.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-zinc-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
