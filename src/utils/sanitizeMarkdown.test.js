import { describe, expect, it } from 'vitest';
import { sanitizeMarkdown } from './sanitizeMarkdown.js';

describe('sanitizeMarkdown', () => {
  it('removes script elements and reports them in the inspector', () => {
    const result = sanitizeMarkdown('<script>alert(1)</script>');

    expect(result.html).not.toMatch(/<script\b/i);
    expect(result.removed).toContain('Removed <script> element');
  });

  it('removes event-handler attributes from images', () => {
    const result = sanitizeMarkdown(
      '<img src="https://example.test/image.png" onerror="alert(1)">',
    );

    expect(result.html).not.toMatch(/\bonerror\b/i);
    expect(result.removed).toContain('Removed onerror from <img>');
  });

  it('blocks javascript and data URLs', () => {
    const result = sanitizeMarkdown(
      '[unsafe](javascript:alert(1))\n\n![unsafe](data:image/svg+xml,<svg>)',
    );

    expect(result.html).not.toMatch(/(?:javascript|data):/i);
    expect(result.removed).toContain('Removed unsafe href from <a>');
    expect(result.removed).toContain('Removed unsafe src from <img>');
  });

  it('blocks vbscript and data:text/html URLs', () => {
    const result = sanitizeMarkdown(
      '[vbscript](vbscript:alert(1))\n\n[data](data:text/html,<script>alert(1)</script>)',
    );

    const parsed = new DOMParser().parseFromString(result.html, 'text/html');
    expect([...parsed.querySelectorAll('a')].every(link => !link.hasAttribute('href'))).toBe(true);
    expect(result.html).not.toMatch(/(?:vbscript|data):/i);
  });

  it('removes MathML and mutation-XSS markup', () => {
    const result = sanitizeMarkdown(
      '<math><mi>x</mi></math>\n\n' +
        '<math><mtext><table><mglyph><style><!--</style>' +
        '<img title="--><img src=x onerror=alert(1)>"></mglyph></table></mtext></math>',
    );
    const parsed = new DOMParser().parseFromString(result.html, 'text/html');

    expect(parsed.querySelector('math, mi, mtext, mglyph, style, img')).toBeNull();
    expect([...parsed.querySelectorAll('*')].some(element =>
      [...element.attributes].some(attribute => /^on/i.test(attribute.name)),
    )).toBe(false);
  });

  it('removes DOM-clobbering id and name attributes', () => {
    const result = sanitizeMarkdown(
      '<a id="location" name="cookie" href="/safe">safe</a>',
    );
    const parsed = new DOMParser().parseFromString(result.html, 'text/html');
    const link = parsed.querySelector('a');

    expect(link.getAttribute('href')).toBe('/safe');
    expect(link.hasAttribute('id')).toBe(false);
    expect(link.hasAttribute('name')).toBe(false);
  });

  it('preserves mailto, fragment, and relative links', () => {
    const result = sanitizeMarkdown(
      '[mail](mailto:user@example.test)\n\n[fragment](#/route)\n\n[relative](/route)',
    );
    const parsed = new DOMParser().parseFromString(result.html, 'text/html');

    expect([...parsed.querySelectorAll('a')].map(link => link.getAttribute('href'))).toEqual([
      'mailto:user@example.test',
      '#/route',
      '/route',
    ]);
  });

  it('treats protocol-relative URLs as external links', () => {
    const result = sanitizeMarkdown('[external](//evil.example/path)');
    const parsed = new DOMParser().parseFromString(result.html, 'text/html');
    const link = parsed.querySelector('a');

    expect(link.getAttribute('href')).toBe('//evil.example/path');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('removes SVG content and event handlers', () => {
    const result = sanitizeMarkdown('<svg onload="alert(1)"><circle /></svg>');

    expect(result.html).not.toMatch(/<svg\b|\bonload\b/i);
    expect(result.removed).toContain('Removed <svg> element');
  });

  it('adds safe rel attributes to external links', () => {
    const result = sanitizeMarkdown('[external](https://example.test/page)');
    const documentFragment = new DOMParser().parseFromString(result.html, 'text/html');
    const link = documentFragment.querySelector('a');

    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('preserves ordinary Markdown', () => {
    const result = sanitizeMarkdown('# Safe heading\n\n**Safe text**');

    expect(result.html).toContain('<h1>Safe heading</h1>');
    expect(result.html).toContain('<strong>Safe text</strong>');
  });
});
