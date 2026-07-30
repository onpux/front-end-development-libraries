# Markdown Previewer

Markdown editor with live preview, built for the **Front End Development Libraries** certification (FreeCodeCamp).

## Stack

- React 18
- Vite
- JavaScript (ES2022) — no TypeScript
- Pure CSS — no Bootstrap, no Tailwind
- [marked](https://marked.js.org/) for Markdown rendering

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
