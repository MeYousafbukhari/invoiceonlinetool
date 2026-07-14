'use client';

import React, { useRef } from 'react';
import { CompanyInfo } from '../../types/invoice';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';

interface CompanyFormProps {
  data: CompanyInfo;
  onChange: (field: keyof CompanyInfo, value: string) => void;
}

export default function CompanyForm({ data, onChange }: CompanyFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Logo image size should be less than 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('logo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onChange('logo', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider mb-4">
          Company Information (Sender)
        </h3>
        
        {/* Logo Upload Section */}
        <div className="mb-5">
          <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2 block">
            Company Logo
          </label>
          <div className="flex items-center gap-4">
            {data.logo ? (
              <div className="relative group w-24 h-24 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.logo}
                  alt="Company Logo Preview"
                  className="max-w-full max-h-full object-contain"
                />
                <button
                  type="button"
                  onClick={removeLogo}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-200"
                  aria-label="Remove Logo"
                >
                  <Trash2 className="w-5 h-5 text-red-400" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-24 border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-lg flex flex-col items-center justify-center text-zinc-400 hover:text-zinc-500 dark:text-zinc-500 dark:hover:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-900/30 transition-all duration-200"
              >
                <Upload className="w-5 h-5 mb-1.5" />
                <span className="text-[10px] font-medium px-2 text-center">Upload (Max 2MB)</span>
              </button>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleLogoUpload}
              accept="image/*"
              className="hidden"
            />
            {data.logo && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                Change Logo
              </button>
            )}
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="company-name" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="company-name"
              placeholder="e.g. Acme Corp"
              value={data.name}
              onChange={(e) => onChange('name', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="company-address" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Address
            </label>
            <textarea
              id="company-address"
              placeholder="Street, City, State, ZIP, Country"
              value={data.address}
              onChange={(e) => onChange('address', e.target.value)}
              rows={2}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200 resize-none"
            />
          </div>

          <div>
            <label htmlFor="company-email" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Email
            </label>
            <input
              type="email"
              id="company-email"
              placeholder="billing@acme.com"
              value={data.email}
              onChange={(e) => onChange('email', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="company-phone" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Phone
            </label>
            <input
              type="tel"
              id="company-phone"
              placeholder="+1 (555) 000-0000"
              value={data.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="company-website" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Website
            </label>
            <input
              type="url"
              id="company-website"
              placeholder="acme.com"
              value={data.website}
              onChange={(e) => onChange('website', e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 focus:outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="company-tax" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
              Tax Number (VAT/GST/EIN)
            </label>
            <input
              type="text"
              id="company-tax"
              placeholder="e.g. EU123456789"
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
