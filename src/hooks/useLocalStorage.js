import { useState, useCallback } from 'react';

/**
 * Persists a value in localStorage and keeps it in sync with React state.
 *
 * Reads from localStorage on init. If the key doesn't exist or parsing
 * fails, falls back to the provided initial value.
 *
 * @param {string} key   localStorage key
 * @param {*}      fallback  Default value when nothing is stored
 * @returns {[*, Function]}
 */
export function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  });

  const setAndPersist = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        try {
          localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage full or unavailable — fail silently
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, setAndPersist];
}
