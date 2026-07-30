import '../../styles/toolbar.css';

/**
 * Toolbar with action buttons for the editor panel.
 *
 * @param {object}   props
 * @param {Function} props.onClear   Resets the editor to empty
 * @param {Function} props.onReset   Restores the default markdown sample
 * @param {Function} props.onCopy    Copies editor content to clipboard
 */
export default function Toolbar({ onClear, onReset, onCopy }) {
  return (
    <div className="toolbar" role="toolbar" aria-label="Editor actions">
      <button
        className="toolbar__btn"
        onClick={onClear}
        title="Clear editor"
        aria-label="Clear editor content"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d="M5.75 1.5h4.5a.75.75 0 0 1 .75.75v.75H5V2.25a.75.75 0 0 1 .75-.75ZM3.5 3.75V3h2V2.25A2.25 2.25 0 0 1 7.75 0h.5A2.25 2.25 0 0 1 10.5 2.25V3h2v.75h-.344l-.97 11.145a2 2 0 0 1-1.992 1.855H6.806a2 2 0 0 1-1.992-1.855L3.844 3.75H3.5Zm1.5 0h6l-.938 11.02a.5.5 0 0 1-.498.464H6.436a.5.5 0 0 1-.498-.464L5 3.75Z" />
        </svg>
        Clear
      </button>

      <button
        className="toolbar__btn"
        onClick={onReset}
        title="Restore sample"
        aria-label="Restore default markdown sample"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d="M3.75 1.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75V2.25a.75.75 0 0 0-.75-.75h-8.5Zm0-1.5h8.5A2.25 2.25 0 0 1 14.5 2.25v11.5A2.25 2.25 0 0 1 12.25 16h-8.5A2.25 2.25 0 0 1 1.5 13.75V2.25A2.25 2.25 0 0 1 3.75 0ZM8 4a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5A.75.75 0 0 1 8 4Z" />
        </svg>
        Sample
      </button>

      <button
        className="toolbar__btn"
        onClick={onCopy}
        title="Copy to clipboard"
        aria-label="Copy markdown to clipboard"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25v-7.5Z" />
          <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25v-7.5Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25h-7.5Z" />
        </svg>
        Copy
      </button>
    </div>
  );
}
