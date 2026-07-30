import { useMemo } from 'react';
import { marked } from 'marked';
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
  const html = useMemo(() => {
    try {
      return marked.parse(source, { breaks: true, gfm: true });
    } catch {
      return '<p style="color: var(--error)">Failed to render markdown.</p>';
    }
  }, [source]);

  return (
    <section className="preview" aria-label="Markdown preview">
      <div className="preview__header">Preview</div>

      <div
        id="preview"
        className="preview__content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
