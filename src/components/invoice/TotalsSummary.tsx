'use client';

import React from 'react';
import { formatCurrency } from '../../lib/utils';
import { currencies } from '../../lib/currencies';

interface TotalsSummaryProps {
  discountType: 'percentage' | 'fixed' | 'none';
  discountValue: number;
  taxType: 'vat' | 'gst' | 'custom' | 'none';
  taxValue: number;
  amountPaid: number;
  currencyCode: string;
  totals: {
    subtotal: number;
    discount: number;
    tax: number;
    grandTotal: number;
    balanceDue: number;
  };
  onDiscountChange: (type: 'percentage' | 'fixed' | 'none', value: number) => void;
  onTaxChange: (type: 'vat' | 'gst' | 'custom' | 'none', value: number) => void;
  onAmountPaidChange: (value: number) => void;
}

export default function TotalsSummary({
  discountType,
  discountValue,
  taxType,
  taxValue,
  amountPaid,
  currencyCode,
  totals,
  onDiscountChange,
  onTaxChange,
  onAmountPaidChange,
}: TotalsSummaryProps) {
  const selectedCurrency = currencies.find((c) => c.code === currencyCode) || {
    symbol: '$',
    symbolOnLeft: true,
  };

  const handleDiscountValChange = (valStr: string) => {
    let num = parseFloat(valStr);
    if (isNaN(num)) num = 0;
    onDiscountChange(discountType, num);
  };

  const handleTaxValChange = (valStr: string) => {
    let num = parseFloat(valStr);
    if (isNaN(num)) num = 0;
    onTaxChange(taxType, num);
  };

  const handlePaidChange = (valStr: string) => {
    let num = parseFloat(valStr);
    if (isNaN(num)) num = 0;
    onAmountPaidChange(num);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-200 dark:border-zinc-800 pt-6">
      {/* Left Column: Adjustment Controls */}
      <div className="space-y-4">
        {/* Discount Section */}
        <div>
          <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5 block">
            Discount
          </label>
          <div className="flex gap-2">
            <select
              value={discountType}
              onChange={(e) => onDiscountChange(e.target.value as any, discountValue)}
              className="text-xs px-2.5 py-1.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-850 focus:border-zinc-400 focus:outline-none transition-all cursor-pointer w-[40%]"
            >
              <option value="none">No Discount</option>
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount</option>
            </select>
            {discountType !== 'none' && (
              <div className="relative flex rounded shadow-sm flex-1">
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={discountValue === 0 ? '' : discountValue}
                  onChange={(e) => handleDiscountValChange(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="inline-flex items-center px-2.5 rounded-r border border-l-0 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 text-xs">
                  {discountType === 'percentage' ? '%' : selectedCurrency.symbol}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Tax Section */}
        <div>
          <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5 block">
            Tax (Flat rate)
          </label>
          <div className="flex gap-2">
            <select
              value={taxType}
              onChange={(e) => onTaxChange(e.target.value as any, taxValue)}
              className="text-xs px-2.5 py-1.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-850 focus:border-zinc-400 focus:outline-none transition-all cursor-pointer w-[40%]"
            >
              <option value="none">No Tax</option>
              <option value="vat">VAT</option>
              <option value="gst">GST</option>
              <option value="custom">Custom Tax %</option>
            </select>
            {taxType !== 'none' && (
              <div className="relative flex rounded shadow-sm flex-1">
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0"
                  value={taxValue === 0 ? '' : taxValue}
                  onChange={(e) => handleTaxValChange(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="inline-flex items-center px-2.5 rounded-r border border-l-0 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 text-xs">
                  %
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Amount Paid Section */}
        <div>
          <label htmlFor="amount-paid-input" className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5 block">
            Amount Already Paid
          </label>
          <div className="relative flex rounded shadow-sm w-full md:w-[70%]">
            <span className="inline-flex items-center px-2.5 rounded-l border border-r-0 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 text-xs">
              {selectedCurrency.symbol}
            </span>
            <input
              type="number"
              id="amount-paid-input"
              min="0"
              placeholder="0.00"
              value={amountPaid === 0 ? '' : amountPaid}
              onChange={(e) => handlePaidChange(e.target.value)}
              className="w-full text-xs px-2.5 py-1.5 rounded-r border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-zinc-900 dark:text-zinc-100 focus:border-zinc-400 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </div>
      </div>

      {/* Right Column: Computed Invoice Totals */}
      <div className="bg-zinc-50/50 dark:bg-zinc-900/10 border border-zinc-100 dark:border-zinc-900 rounded-lg p-5 flex flex-col justify-between space-y-3 shadow-sm h-fit">
        <div className="space-y-2.5">
          {/* Subtotal */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Subtotal</span>
            <span className="font-medium text-zinc-950 dark:text-zinc-50">
              {formatCurrency(totals.subtotal, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
            </span>
          </div>

          {/* Discount */}
          {discountType !== 'none' && totals.discount > 0 && (
            <div className="flex items-center justify-between text-xs text-green-600 dark:text-green-500">
              <span>Discount {discountType === 'percentage' ? `(${discountValue}%)` : ''}</span>
              <span>
                -{formatCurrency(totals.discount, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>
          )}

          {/* Tax */}
          {taxType !== 'none' && totals.tax > 0 && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">
                Tax ({taxType.toUpperCase()} {taxValue}%)
              </span>
              <span className="font-medium text-zinc-950 dark:text-zinc-50">
                +{formatCurrency(totals.tax, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>
          )}

          {/* Grand Total */}
          <div className="flex items-center justify-between text-sm font-semibold border-t border-zinc-250 dark:border-zinc-800 pt-2.5">
            <span className="text-zinc-900 dark:text-zinc-150">Grand Total</span>
            <span className="text-zinc-950 dark:text-white">
              {formatCurrency(totals.grandTotal, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
            </span>
          </div>

          {/* Amount Paid */}
          {amountPaid > 0 && (
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Amount Paid</span>
              <span>
                {formatCurrency(amountPaid, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>
          )}
        </div>

        {/* Balance Due (Outstanding) */}
        <div className="flex items-center justify-between border-t border-dashed border-zinc-250 dark:border-zinc-800 pt-3 text-sm font-bold bg-zinc-100/40 dark:bg-zinc-900/50 -mx-5 -mb-5 p-4 rounded-b-lg">
          <span className="text-zinc-900 dark:text-zinc-150 uppercase tracking-wider text-xs">Balance Due</span>
          <span className="text-zinc-950 dark:text-white text-base">
            {formatCurrency(totals.balanceDue, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
          </span>
        </div>
      </div>
    </div>
  );
}
