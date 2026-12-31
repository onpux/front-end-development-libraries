import { useMemo } from 'react';
import { sanitizeMarkdown } from '../../utils/sanitizeMarkdown.js';
import '../../styles/preview.css';

/**
 * Renders the markdown source as HTML in real time.
 *
 * Configures `marked` to use GFM (tables, autolinks, strikethrough)
 * and line-break preservation (one newline = <br>).
 *
 * @param {object} props
 * @param {string} props.source  Raw markdown text
 */
export default function Preview({ source }) {
  const rendered = useMemo(() => {
    try {
      return sanitizeMarkdown(source);
    } catch (error) {
      console.error('Unable to render the Markdown preview.', error);
      return {
        html: '<p>Failed to render markdown.</p>',
        removed: [],
      };
    }
  }, [source]);

  return (
    <section className="preview" aria-label="Markdown preview">
      <div className="preview__header">Preview</div>

      <div
        id="preview"
        className="preview__content"
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
      <details className="preview__security">
        <summary>
          Security inspector: {rendered.removed.length} unsafe items removed
        </summary>
        {rendered.removed.length > 0 ? (
          <ul>
            {rendered.removed.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>No unsafe markup was removed.</p>
        )}
      </details>
    </section>
  );
}
