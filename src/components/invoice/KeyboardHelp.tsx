'use client';

import React, { useState } from 'react';
import { HelpCircle, X, Keyboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KeyboardHelp() {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { keys: ['Ctrl', 'Z'], description: 'Undo last action' },
    { keys: ['Ctrl', 'Y'], description: 'Redo last action' },
    { keys: ['Ctrl', 'Shift', 'I'], description: 'Add new line item' },
    { keys: ['Ctrl', 'S'], description: 'Download invoice PDF' },
    { keys: ['Ctrl', 'P'], description: 'Print / Save as PDF via browser' },
  ];

  return (
    <>
      {/* Floating help button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-3 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 z-40 cursor-pointer"
        title="Keyboard Shortcuts"
      >
        <Keyboard className="w-5 h-5" />
      </button>

      {/* Shortcuts overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-50">
            {/* Modal backdrop tap close */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-xl shadow-2xl p-6 overflow-hidden z-10 font-sans"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <Keyboard className="w-4 h-4 text-zinc-500" />
                  <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-50">
                    Keyboard Shortcuts
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded text-zinc-400 hover:text-zinc-650 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                {shortcuts.map((shortcut, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {shortcut.description}
                    </span>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, keyIdx) => (
                        <React.Fragment key={keyIdx}>
                          <kbd className="inline-flex items-center justify-center px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 font-mono text-[10px] font-semibold text-zinc-600 dark:text-zinc-400 shadow-sm min-w-[20px]">
                            {key === 'Ctrl' && typeof window !== 'undefined' && navigator.platform.indexOf('Mac') !== -1 ? '⌘' : key}
                          </kbd>
                          {keyIdx < shortcut.keys.length - 1 && (
                            <span className="text-zinc-300 dark:text-zinc-700 font-medium">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-3.5 border-t border-zinc-100 dark:border-zinc-900 text-center">
                <p className="text-[10px] text-zinc-400">
                  Press <kbd className="font-mono bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-1 text-zinc-500">Esc</kbd> anytime to close this helper
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
