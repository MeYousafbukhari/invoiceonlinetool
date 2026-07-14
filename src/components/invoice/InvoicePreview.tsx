'use client';

import React from 'react';
import { Invoice } from '../../types/invoice';
import { languages } from '../../lib/languages';
import { currencies } from '../../lib/currencies';
import { formatCurrency, formatDate } from '../../lib/utils';

interface InvoicePreviewProps {
  data: Invoice;
  totals: {
    subtotal: number;
    discount: number;
    tax: number;
    grandTotal: number;
    balanceDue: number;
  };
  isDraft?: boolean;
}

export default function InvoicePreview({ data, totals, isDraft = true }: InvoicePreviewProps) {
  const langCode = data.details.language || 'en';
  const dict = languages[langCode]?.dictionary || languages.en.dictionary;
  
  const selectedCurrency = currencies.find((c) => c.code === data.details.currency) || {
    symbol: '$',
    symbolOnLeft: true,
  };

  return (
    <div className="w-full bg-white text-zinc-900 p-8 sm:p-12 rounded-lg shadow-md border border-zinc-200/80 font-sans print:shadow-none print:border-none print:p-0 min-h-[842px] flex flex-col justify-between">
      <div>
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-zinc-150 pb-8">
          <div>
            {data.company.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.company.logo}
                alt="Company Logo"
                className="max-h-16 max-w-[200px] object-contain mb-4"
                crossOrigin={data.company.logo.startsWith('data:') ? undefined : 'anonymous'}
              />
            ) : (
              <div className="text-zinc-300 font-bold text-2xl tracking-tight mb-4 select-none">
                {data.company.name ? data.company.name.split(' ')[0].toUpperCase() : 'INVOICE'}
              </div>
            )}
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 select-none">
              {dict.invoice}
            </h1>
            <p className="text-xs text-zinc-500 font-medium mt-1">
              {dict.invoiceNumber}: <span className="font-semibold text-zinc-800">{data.details.invoiceNumber || 'INV-XXXX'}</span>
            </p>
          </div>

          <div className="text-left sm:text-right space-y-1.5 text-xs">
            {data.company.name && <p className="font-bold text-sm text-zinc-900">{data.company.name}</p>}
            {data.company.address && (
              <p className="text-zinc-500 whitespace-pre-line leading-relaxed max-w-[250px] sm:ml-auto">
                {data.company.address}
              </p>
            )}
            {data.company.email && (
              <p className="text-zinc-500">
                <span className="font-semibold text-zinc-700">{dict.email}:</span> {data.company.email}
              </p>
            )}
            {data.company.phone && (
              <p className="text-zinc-500">
                <span className="font-semibold text-zinc-700">{dict.phone}:</span> {data.company.phone}
              </p>
            )}
            {data.company.website && (
              <p className="text-zinc-500">
                <span className="font-semibold text-zinc-700">{dict.website}:</span> {data.company.website}
              </p>
            )}
            {data.company.taxId && (
              <p className="text-zinc-500">
                <span className="font-semibold text-zinc-700">{dict.taxId}:</span> {data.company.taxId}
              </p>
            )}
          </div>
        </div>

        {/* Invoice Meta and Client details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-b border-zinc-100">
          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-3 select-none">
              {dict.billTo}
            </h2>
            <div className="space-y-1 text-xs">
              {data.client.name && <p className="font-bold text-zinc-900">{data.client.name}</p>}
              {data.client.companyName && <p className="font-semibold text-zinc-800">{data.client.companyName}</p>}
              {data.client.address && (
                <p className="text-zinc-500 whitespace-pre-line leading-relaxed max-w-[250px]">
                  {data.client.address}
                </p>
              )}
              {data.client.email && (
                <p className="text-zinc-500">
                  <span className="font-semibold text-zinc-700">{dict.email}:</span> {data.client.email}
                </p>
              )}
              {data.client.phone && (
                <p className="text-zinc-500">
                  <span className="font-semibold text-zinc-700">{dict.phone}:</span> {data.client.phone}
                </p>
              )}
              {data.client.taxId && (
                <p className="text-zinc-500">
                  <span className="font-semibold text-zinc-700">{dict.taxId}:</span> {data.client.taxId}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 text-xs sm:text-right">
            <div className="flex sm:justify-end gap-4">
              <span className="text-zinc-400 min-w-[80px] font-medium">{dict.date}:</span>
              <span className="text-zinc-800 font-semibold">{formatDate(data.details.issueDate, langCode)}</span>
            </div>
            <div className="flex sm:justify-end gap-4">
              <span className="text-zinc-400 min-w-[80px] font-medium">{dict.dueDate}:</span>
              <span className="text-zinc-800 font-semibold">{formatDate(data.details.dueDate, langCode)}</span>
            </div>
            {data.details.paymentTerms && (
              <div className="flex sm:justify-end gap-4">
                <span className="text-zinc-400 min-w-[80px] font-medium">{dict.paymentTerms}:</span>
                <span className="text-zinc-800 font-semibold">{data.details.paymentTerms}</span>
              </div>
            )}
            <div className="flex sm:justify-end gap-4">
              <span className="text-zinc-400 min-w-[80px] font-medium">{dict.balanceDue}:</span>
              <span className="text-zinc-900 font-bold text-sm bg-zinc-50 px-2 py-0.5 rounded">
                {formatCurrency(totals.balanceDue, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>
          </div>
        </div>

        {/* Invoice Table */}
        <table className="w-full text-left border-collapse my-8 text-xs">
          <thead>
            <tr className="border-b border-zinc-200 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
              <th className="py-2.5 pl-0 pr-4 w-[45%]">{dict.item}</th>
              <th className="py-2.5 px-3 text-right w-[12%]">{dict.quantity}</th>
              <th className="py-2.5 px-3 text-right w-[18%]">{dict.unitPrice}</th>
              {data.items.some((i) => i.taxRate > 0) && (
                <th className="py-2.5 px-3 text-right w-[10%]">{dict.taxRate}</th>
              )}
              <th className="py-2.5 pl-3 pr-0 text-right w-[15%]">{dict.total}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {data.items.map((item) => {
              const itemSubtotal = item.quantity * item.unitPrice;
              const itemTax = itemSubtotal * (item.taxRate / 100);
              const itemTotal = itemSubtotal + itemTax;
              const hasTaxCol = data.items.some((i) => i.taxRate > 0);

              return (
                <tr key={item.id}>
                  <td className="py-3.5 pl-0 pr-4">
                    <p className="font-bold text-zinc-900">{item.name || 'Untitled Item'}</p>
                    {item.description && <p className="text-zinc-500 text-[10px] mt-0.5 leading-relaxed">{item.description}</p>}
                  </td>
                  <td className="py-3.5 px-3 text-right text-zinc-800 font-medium">{item.quantity}</td>
                  <td className="py-3.5 px-3 text-right text-zinc-800 font-medium">
                    {formatCurrency(item.unitPrice, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                  </td>
                  {hasTaxCol && (
                    <td className="py-3.5 px-3 text-right text-zinc-500">{item.taxRate > 0 ? `${item.taxRate}%` : '-'}</td>
                  )}
                  <td className="py-3.5 pl-3 pr-0 text-right font-bold text-zinc-900">
                    {formatCurrency(itemTotal, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Invoice Summary Totals */}
        <div className="flex justify-end pt-4">
          <div className="w-full sm:w-[50%] space-y-2.5 text-xs border-t border-zinc-150 pt-4">
            <div className="flex justify-between">
              <span className="text-zinc-400">{dict.subtotal}</span>
              <span className="font-medium text-zinc-900">
                {formatCurrency(totals.subtotal, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>

            {data.discountType !== 'none' && totals.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>
                  {dict.discount} {data.discountType === 'percentage' ? `(${data.discountValue}%)` : ''}
                </span>
                <span>
                  -{formatCurrency(totals.discount, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                </span>
              </div>
            )}

            {data.taxType !== 'none' && totals.tax > 0 && (
              <div className="flex justify-between">
                <span className="text-zinc-400">
                  {data.taxType.toUpperCase()} ({data.taxValue}%)
                </span>
                <span className="font-medium text-zinc-900">
                  +{formatCurrency(totals.tax, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                </span>
              </div>
            )}

            <div className="flex justify-between font-bold border-t border-zinc-150 pt-2.5 text-sm text-zinc-900">
              <span>{dict.grandTotal}</span>
              <span>
                {formatCurrency(totals.grandTotal, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>

            {data.amountPaid > 0 && (
              <div className="flex justify-between text-zinc-500">
                <span>{dict.amountPaid}</span>
                <span>
                  {formatCurrency(data.amountPaid, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                </span>
              </div>
            )}

            <div className="flex justify-between font-bold border-t border-dashed border-zinc-150 pt-3 text-sm text-zinc-900 bg-zinc-50/50 px-3 py-2 rounded">
              <span>{dict.balanceDue}</span>
              <span className="text-base text-zinc-950">
                {formatCurrency(totals.balanceDue, data.details.currency, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes and Terms Footer */}
      <div className="mt-12 pt-6 border-t border-zinc-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-[10px] leading-relaxed text-zinc-400">
        {data.notes && (
          <div>
            <h3 className="font-bold text-zinc-700 uppercase tracking-wider mb-1.5 select-none">{dict.notes}</h3>
            <p className="whitespace-pre-line">{data.notes}</p>
          </div>
        )}
        {data.terms && (
          <div>
            <h3 className="font-bold text-zinc-700 uppercase tracking-wider mb-1.5 select-none">{dict.terms}</h3>
            <p className="whitespace-pre-line">{data.terms}</p>
          </div>
        )}
      </div>
    </div>
  );
}
