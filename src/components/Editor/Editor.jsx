import { useRef, useCallback } from 'react';
import Toolbar from '../Toolbar/Toolbar.jsx';
import '../../styles/editor.css';

/**
 * Markdown editor panel with line numbers gutter.
 *
 * Renders a textarea alongside a synced-scroll line-number gutter.
 * Delegates toolbar actions (clear, reset, copy) to the parent via callbacks.
 *
 * @param {object}   props
 * @param {string}   props.value       Current editor content
 * @param {Function} props.onChange    Called with the new text value
 * @param {Function} props.onClear     Resets to empty string
 * @param {Function} props.onReset     Restores default sample
 */
export default function Editor({ value, onChange, onClear, onReset }) {
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);

  /** Sync gutter scroll with textarea scroll */
  const handleScroll = useCallback(() => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, []);

  /** Forward changes to parent */
  const handleChange = useCallback(
    (e) => {
      onChange(e.target.value);
    },
    [onChange],
  );

  /** Copy content to clipboard */
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(value).catch(() => {
      // Fallback: silently ignore — clipboard API may be unavailable
    });
  }, [value]);

  /** Generate line numbers from content */
  const lineCount = Math.max(value.split('\n').length, 1);
  const lines = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <section className="editor" aria-label="Markdown editor">
      <Toolbar onClear={onClear} onReset={onReset} onCopy={handleCopy} />

      <div className="editor__body">
        <div ref={gutterRef} className="editor__gutter" aria-hidden="true">
          {lines.map((n) => (
            <div key={n} className="editor__gutter-line">
              {n}
            </div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          id="editor"
          className="editor__textarea"
          value={value}
          onChange={handleChange}
          onScroll={handleScroll}
          spellCheck={false}
          aria-label="Editor content"
          placeholder="Write your markdown here..."
        />
      </div>
    </section>
  );
}
