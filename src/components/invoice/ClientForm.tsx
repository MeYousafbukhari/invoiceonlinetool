'use client';

import React from 'react';
import { ClientInfo } from '../../types/invoice';

interface ClientFormProps {
  data: ClientInfo;
  onChange: (field: keyof ClientInfo, value: string) => void;
}

export default function ClientForm({ data, onChange }: ClientFormProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-4">
          Client Information (Recipient)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="client-name" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Client Contact Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="client-name"
              placeholder="e.g. Jane Doe"
              value={data.name}
              onChange={(e) => onChange('name', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
              required
            />
          </div>

          <div>
            <label htmlFor="client-company" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Client Company Name
            </label>
            <input
              type="text"
              id="client-company"
              placeholder="e.g. Acme Corp"
              value={data.companyName}
              onChange={(e) => onChange('companyName', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="client-address" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Address
            </label>
            <textarea
              id="client-address"
              placeholder="Street, City, State, ZIP, Country"
              value={data.address}
              onChange={(e) => onChange('address', e.target.value)}
              rows={2}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200 resize-none"
            />
          </div>

          <div>
            <label htmlFor="client-email" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="client-email"
              placeholder="client@company.com"
              value={data.email}
              onChange={(e) => onChange('email', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
              required
            />
          </div>

          <div>
            <label htmlFor="client-phone" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Phone
            </label>
            <input
              type="tel"
              id="client-phone"
              placeholder="+1 (555) 000-0000"
              value={data.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="client-tax" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Tax Number (VAT/GST/EIN)
            </label>
            <input
              type="text"
              id="client-tax"
              placeholder="e.g. EU987654321"
              value={data.taxId}
              onChange={(e) => onChange('taxId', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
