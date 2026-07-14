'use client';

import React from 'react';
import { LineItem } from '../../types/invoice';
import { Trash2, Copy, Plus } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { currencies } from '../../lib/currencies';

interface ItemsTableProps {
  items: LineItem[];
  currencyCode: string;
  onAddItem: () => void;
  onUpdateItem: (itemId: string, field: keyof LineItem, value: any) => void;
  onDeleteItem: (itemId: string) => void;
  onDuplicateItem: (itemId: string) => void;
}

export default function ItemsTable({
  items,
  currencyCode,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onDuplicateItem,
}: ItemsTableProps) {
  const selectedCurrency = currencies.find((c) => c.code === currencyCode) || {
    symbol: '$',
    symbolOnLeft: true,
  };

  const handleNumericChange = (
    itemId: string,
    field: 'quantity' | 'unitPrice' | 'taxRate',
    valueStr: string
  ) => {
    let num = parseFloat(valueStr);
    if (isNaN(num)) num = 0;
    onUpdateItem(itemId, field, num);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
          Invoice Line Items
        </h3>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="overflow-x-auto -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 text-[10px] font-semibold uppercase tracking-wider">
              <th className="py-2.5 pl-0 pr-4 w-[40%]">Item & Description</th>
              <th className="py-2.5 px-3 text-right w-[12%]">Quantity</th>
              <th className="py-2.5 px-3 text-right w-[16%]">Unit Price</th>
              <th className="py-2.5 px-3 text-right w-[12%]">Tax %</th>
              <th className="py-2.5 px-3 text-right w-[14%]">Total</th>
              <th className="py-2.5 pl-3 pr-0 text-right w-[6%]"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-zinc-400 dark:text-zinc-500">
                  No items added. Click &quot;Add Item&quot; to start billing.
                </td>
              </tr>
            ) : (
              items.map((item, index) => {
                const totalAmount = item.quantity * item.unitPrice;
                const taxAmount = totalAmount * (item.taxRate / 100);
                const finalTotal = totalAmount + taxAmount;

                return (
                  <tr key={item.id} className="group hover:bg-zinc-50/30 dark:hover:bg-zinc-900/10 transition-colors">
                    {/* Item Name & Description */}
                    <td className="py-3 pl-0 pr-4">
                      <input
                        type="text"
                        placeholder="Item name"
                        value={item.name}
                        onChange={(e) => onUpdateItem(item.id, 'name', e.target.value)}
                        className="w-full text-sm font-medium bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 dark:hover:border-zinc-800 dark:focus:border-zinc-600 focus:ring-0 focus:outline-none py-0.5 px-0 mb-1 transition-all"
                      />
                      <input
                        type="text"
                        placeholder="Description / notes"
                        value={item.description}
                        onChange={(e) => onUpdateItem(item.id, 'description', e.target.value)}
                        className="w-full text-xs text-zinc-500 dark:text-zinc-400 bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 dark:hover:border-zinc-800 dark:focus:border-zinc-600 focus:ring-0 focus:outline-none py-0.5 px-0 transition-all"
                      />
                    </td>

                    {/* Quantity */}
                    <td className="py-3 px-3 align-top">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        placeholder="1"
                        value={item.quantity === 0 ? '' : item.quantity}
                        onChange={(e) => handleNumericChange(item.id, 'quantity', e.target.value)}
                        className="w-full text-sm text-right bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 dark:hover:border-zinc-800 dark:focus:border-zinc-600 focus:ring-0 focus:outline-none py-0.5 px-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-all"
                      />
                    </td>

                    {/* Unit Price */}
                    <td className="py-3 px-3 align-top">
                      <input
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0.00"
                        value={item.unitPrice === 0 ? '' : item.unitPrice}
                        onChange={(e) => handleNumericChange(item.id, 'unitPrice', e.target.value)}
                        className="w-full text-sm text-right bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 dark:hover:border-zinc-800 dark:focus:border-zinc-600 focus:ring-0 focus:outline-none py-0.5 px-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-all"
                      />
                    </td>

                    {/* Tax % */}
                    <td className="py-3 px-3 align-top">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        placeholder="0"
                        value={item.taxRate === 0 ? '' : item.taxRate}
                        onChange={(e) => handleNumericChange(item.id, 'taxRate', e.target.value)}
                        className="w-full text-sm text-right bg-transparent border-0 border-b border-transparent hover:border-zinc-200 focus:border-zinc-400 dark:hover:border-zinc-800 dark:focus:border-zinc-600 focus:ring-0 focus:outline-none py-0.5 px-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-all"
                      />
                    </td>

                    {/* Total (read-only) */}
                    <td className="py-3 px-3 text-right text-sm font-medium text-zinc-900 dark:text-zinc-100 align-top select-none">
                      {formatCurrency(finalTotal, currencyCode, selectedCurrency.symbol, selectedCurrency.symbolOnLeft)}
                    </td>

                    {/* Actions */}
                    <td className="py-3 pl-3 pr-0 text-right align-top">
                      <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => onDuplicateItem(item.id)}
                          title="Duplicate item"
                          className="p-1 rounded text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:text-zinc-500 dark:hover:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteItem(item.id)}
                          title="Delete item"
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:text-zinc-500 dark:hover:text-red-400 dark:hover:bg-red-950/30"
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

      <button
        type="button"
        onClick={onAddItem}
        className="inline-flex items-center gap-2 text-xs font-semibold py-2 px-3.5 border border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700 bg-white hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900/50 rounded-md text-zinc-800 dark:text-zinc-200 transition-all shadow-sm"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Item (Ctrl+Shift+I)
      </button>
    </div>
  );
}
