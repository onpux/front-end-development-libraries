# Markdown Previewer

Markdown editor with live preview, built for the **Front End Development Libraries** certification (FreeCodeCamp).

## Stack

- React 18
- Vite
- JavaScript (ES2022) — no TypeScript
- Pure CSS — no Bootstrap, no Tailwind
- [marked](https://marked.js.org/) for Markdown rendering
- DOMPurify for strict HTML sanitization

## Project structure

```
src/
├── components/
│   ├── Navbar/        App title bar
│   ├── Toolbar/       Action buttons (clear, sample, copy)
│   ├── Editor/        Textarea with line-number gutter
│   ├── Preview/       Rendered HTML output
│   └── StatusBar/     Character, word, and line counters
├── hooks/
│   ├── useLocalStorage.js   Persist state across sessions
│   └── useCounts.js         Derive text statistics
├── styles/
│   ├── variables.css         Design tokens (CSS custom properties)
│   ├── global.css            Reset + base typography
│   ├── navbar.css
│   ├── toolbar.css
│   ├── editor.css
│   ├── preview.css
│   └── status-bar.css
├── utils/
│   ├── constants.js          App-wide constants + default markdown
│   └── counters.js           Pure functions for text counting
├── App.jsx              Root layout + state owner
├── App.css              Panel layout (flex)
└── main.jsx             Entry point
```

## Component responsibilities

| Component | Responsibility |
|-----------|---------------|
| **Navbar** | Displays the application title. Purely presentational. |
| **Toolbar** | Renders action buttons (Clear, Sample, Copy). Receives callbacks via props. |
| **Editor** | Textarea for markdown input + synced line-number gutter. Delegates actions to parent via callbacks. |
| **Preview** | Renders markdown as HTML using `marked`. Memoized for performance. |
| **StatusBar** | Shows character, word, and line counts. Uses `useCounts` hook. |

## Features

- Real-time split-pane preview
- Line numbers gutter with scroll sync
- Word, character, and line counters
- Clear / restore sample / copy to clipboard
- Persistence via localStorage
- Dark theme
- Responsive (side-by-side on desktop, stacked on mobile)
- WCAG AA accessible (keyboard navigation, ARIA labels, focus outlines)
- No unnecessary re-renders (memoization where it matters)

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Security model and decisions

This project solves the problem of editing Markdown while seeing an immediate
rendered preview. The editor is local and stores Markdown in local storage.

The preview accepts Markdown typed or pasted by the local user. `marked` output
is sanitized with an explicit HTML tag and attribute allowlist before it is
inserted into the preview. Scriptable URL schemes (`javascript:`, `data:` and
other non-HTTP schemes) are rejected; external links open in a new tab with
`rel="noopener noreferrer"`. The keyboard-operable Security inspector reports
the unsafe elements and attributes removed during sanitization.

Sanitizer regression tests cover script/event removal, unsafe URL schemes,
SVG/MathML and mutation-XSS markup, DOM-clobbering attributes, allowed
`mailto:`/fragment/relative URLs, and protocol-relative external links.

This is a client-side educational tool, not a hosted Markdown publishing
service. Sanitization protects this preview from hostile Markdown, but does
not make arbitrary third-party dependencies or the hosting origin trustworthy.
The editor stores text in local storage. The default sample image is local;
user-authored Markdown can still include remote images, so do not paste secrets
or assume that image URLs are private.

The production build adds a meta Content Security Policy that permits bundled
same-origin scripts, styles, and images, plus same-origin connections, while
blocking objects and foreign form submissions. The default sample image is
bundled locally; no CDN image is needed. The development server does not receive
this policy so Vite HMR continues to work. A meta policy cannot enforce
`frame-ancestors`; that directive requires a response header from a host that
supports it.

Application dependencies are bundled locally; there are no third-party runtime
scripts loaded from a CDN. The sample Markdown references a bundled image, so
script SRI is not applicable to that resource.

DOMPurify is used instead of relying on `marked` to sanitize raw HTML. The
sanitizer allowlist is intentionally narrower than the full HTML language.
Markdown features that require non-allowlisted HTML are discarded rather than
executed. A hand-written regular-expression sanitizer was rejected because it
cannot safely parse nested HTML or browser URL normalization.

The threat model covers hostile Markdown supplied to this browser preview. It
does not cover compromised packages, a compromised hosting origin, browser
extensions, or privacy exposure from HTTPS images loaded from user-provided
Markdown. This is not a multi-user publishing service.

## Verification

```bash
npm ci
npm test
npm run build
npm audit --audit-level=high
```

## License

MIT. See [LICENSE](LICENSE).
