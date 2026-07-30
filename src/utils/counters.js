/**
 * Count characters excluding newlines and leading/trailing whitespace.
 * Matches the convention of word processors and code editors.
 */
export function countCharacters(text) {
  return text.trim().length;
}

/**
 * Count words by splitting on whitespace.
 * Returns 0 for empty or whitespace-only strings.
 */
export function countWords(text) {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Count lines by splitting on newline characters.
 * A string with no newlines counts as 1 line.
 * An empty string counts as 0 lines.
 */
export function countLines(text) {
  if (text.length === 0) return 0;
  return text.split('\n').length;
}
