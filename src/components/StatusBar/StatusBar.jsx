import { useCounts } from '../../hooks/useCounts.js';
import '../../styles/status-bar.css';

/**
 * Bottom status bar displaying document statistics.
 *
 * Derives counts from the current text via the useCounts hook.
 * Pure presentational — no business logic.
 *
 * @param {object} props
 * @param {string} props.text  Current editor content
 */
export default function StatusBar({ text }) {
  const { chars, words, lines } = useCounts(text);

  return (
    <footer className="statusbar" role="status" aria-label="Document statistics">
      <span className="statusbar__item" title="Characters">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M1.75 3h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5ZM4 7.75A.75.75 0 0 1 4.75 7h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 4 7.75ZM2.75 11.5a.75.75 0 0 0 0 1.5h10.5a.75.75 0 0 0 0-1.5H2.75Z" />
        </svg>
        {chars} chars
      </span>

      <span className="statusbar__item" title="Words">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M4.25 1.5c-.69 0-1.25.56-1.25 1.25v10.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V2.75c0-.69-.56-1.25-1.25-1.25h-7.5ZM2.5 2.75A1.75 1.75 0 0 1 4.25 1h7.5A1.75 1.75 0 0 1 13.5 2.75v10.5A1.75 1.75 0 0 1 11.75 15h-7.5A1.75 1.75 0 0 1 2.5 13.25V2.75ZM8 4.25a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0V8h-1.5a.75.75 0 0 1 0-1.5h1.5V5A.75.75 0 0 1 8 4.25Z" />
        </svg>
        {words} words
      </span>

      <span className="statusbar__item" title="Lines">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M2 3.75A.75.75 0 0 1 2.75 3h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 3.75ZM2 8a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 8Zm0 4.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" />
        </svg>
        {lines} lines
      </span>
    </footer>
  );
}
