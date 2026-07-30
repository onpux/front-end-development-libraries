import { useMemo } from 'react';
import { countCharacters, countWords, countLines } from '../utils/counters.js';

/**
 * Derives character, word, and line counts from a text string.
 *
 * Returns memoized values that only recompute when the text changes.
 *
 * @param {string} text
 * @returns {{ chars: number, words: number, lines: number }}
 */
export function useCounts(text) {
  return useMemo(
    () => ({
      chars: countCharacters(text),
      words: countWords(text),
      lines: countLines(text),
    }),
    [text],
  );
}
