import { useEffect } from 'react';

type KeyCombo = {
  key: string;
  ctrlOrMeta?: boolean;
  shift?: boolean;
  alt?: boolean;
};

export function useKeyPress(combo: KeyCombo, callback: (e: KeyboardEvent) => void) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const matchKey = event.key.toLowerCase() === combo.key.toLowerCase();
      const matchCtrlOrMeta = combo.ctrlOrMeta ? (event.ctrlKey || event.metaKey) : true;
      const matchShift = combo.shift !== undefined ? event.shiftKey === combo.shift : true;
      const matchAlt = combo.alt !== undefined ? event.altKey === combo.alt : true;

      // If we require ctrlOrMeta and it isn't pressed, skip
      if (combo.ctrlOrMeta && !(event.ctrlKey || event.metaKey)) return;
      
      if (matchKey && matchCtrlOrMeta && matchShift && matchAlt) {
        event.preventDefault();
        callback(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [combo, callback]);
}
