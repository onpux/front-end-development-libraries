import DOMPurify from 'dompurify';
import { marked } from 'marked';

const ALLOWED_TAGS = new Set([
  'a',
  'blockquote',
  'br',
  'code',
  'del',
  'em',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'img',
  'li',
  'ol',
  'p',
  'pre',
  'strong',
  'table',
  'tbody',
  'td',
  'th',
  'thead',
  'tr',
  'ul',
]);

const ALLOWED_ATTRIBUTES = new Set([
  'align',
  'alt',
  'class',
  'colspan',
  'height',
  'href',
  'rowspan',
  'src',
  'title',
  'width',
]);

let activeRemovals;

function isSafeUrl(value, attributeName) {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value.trim(), document.baseURI);

    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return true;
    }

    return attributeName === 'href' && url.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function collectUnsafeMarkdown(tokens, removals) {
  for (const token of tokens) {
    if (token.type === 'html') {
      const markup = token.raw;
      const tagPattern = /<\s*\/?\s*([a-z][a-z0-9:-]*)\b[^>]*>/gi;
      let tagMatch;

      while ((tagMatch = tagPattern.exec(markup)) !== null) {
        const tagName = tagMatch[1].toLowerCase();
        if (!ALLOWED_TAGS.has(tagName)) {
          removals.push(`Removed <${tagName}> element`);
        }
      }

      const eventPattern = /\s(on[a-z][a-z0-9_-]*)\s*(?:=|\s|>)/gi;
      let eventMatch;
      while ((eventMatch = eventPattern.exec(markup)) !== null) {
        removals.push(`Removed ${eventMatch[1].toLowerCase()} attribute`);
      }
    }

    if (
      (token.type === 'link' || token.type === 'image') &&
      !isSafeUrl(token.href, token.type === 'link' ? 'href' : 'src')
    ) {
      removals.push(`Removed unsafe ${token.type === 'link' ? 'href' : 'src'} URL`);
    }

    if (token.tokens) {
      collectUnsafeMarkdown(token.tokens, removals);
    }

    if (token.items) {
      for (const item of token.items) {
        if (item.tokens) {
          collectUnsafeMarkdown(item.tokens, removals);
        }
      }
    }
  }
}

DOMPurify.addHook('uponSanitizeElement', (element, data) => {
  const tagName = data.tagName.toLowerCase();
  if (
    element.nodeType === 1 &&
    !['body', 'head', 'html'].includes(tagName) &&
    !ALLOWED_TAGS.has(tagName)
  ) {
    activeRemovals?.push(`Removed <${tagName}> element`);
  }
});

DOMPurify.addHook('uponSanitizeAttribute', (element, data) => {
  const tagName = element.tagName.toLowerCase();
  const attributeName = data.attrName.toLowerCase();

  if (!ALLOWED_ATTRIBUTES.has(attributeName)) {
    activeRemovals?.push(`Removed ${attributeName} from <${tagName}>`);
    return;
  }

  if (
    (attributeName === 'href' || attributeName === 'src') &&
    !isSafeUrl(data.attrValue, attributeName)
  ) {
    data.keepAttr = false;
    activeRemovals?.push(`Removed unsafe ${attributeName} from <${tagName}>`);
  }
});

DOMPurify.addHook('afterSanitizeAttributes', (element) => {
  if (element.tagName.toLowerCase() !== 'a') {
    return;
  }

  const href = element.getAttribute('href');
  if (!href || !isSafeUrl(href, 'href')) {
    element.removeAttribute('href');
    element.removeAttribute('target');
    element.removeAttribute('rel');
    return;
  }

  const url = new URL(href, document.baseURI);
  if (
    (url.protocol === 'http:' || url.protocol === 'https:') &&
    url.origin !== window.location.origin
  ) {
    element.setAttribute('target', '_blank');
    element.setAttribute('rel', 'noopener noreferrer');
  } else {
    element.removeAttribute('target');
    element.removeAttribute('rel');
  }
});

export function sanitizeMarkdown(source) {
  const removals = [];
  activeRemovals = removals;

  try {
    collectUnsafeMarkdown(marked.lexer(source, { breaks: true, gfm: true }), removals);
    const dirtyHtml = marked.parse(source, { breaks: true, gfm: true });
    const html = DOMPurify.sanitize(dirtyHtml, {
      ALLOWED_ATTR: [...ALLOWED_ATTRIBUTES],
      ALLOWED_TAGS: [...ALLOWED_TAGS],
      ALLOW_DATA_ATTR: false,
      FORBID_ATTR: ['style'],
      FORBID_TAGS: ['embed', 'form', 'iframe', 'math', 'object', 'script', 'style', 'svg'],
      RETURN_TRUSTED_TYPE: false,
    });

    return { html, removed: [...new Set(removals)] };
  } finally {
    activeRemovals = undefined;
  }
}
