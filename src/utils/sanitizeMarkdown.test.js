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
