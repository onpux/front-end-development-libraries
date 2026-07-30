import { useCallback } from 'react';
import Navbar from './components/Navbar/Navbar.jsx';
import Editor from './components/Editor/Editor.jsx';
import Preview from './components/Preview/Preview.jsx';
import StatusBar from './components/StatusBar/StatusBar.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { STORAGE_KEY, DEFAULT_MARKDOWN } from './utils/constants.js';
import './App.css';

/**
 * Root application component.
 *
 * Owns the markdown state (persisted via localStorage) and distributes it
 * to the Editor and Preview panels. Toolbar actions (clear, reset) are
 * defined here because they modify top-level state.
 *
 * Layout structure:
 *   Navbar
 *   Editor | Preview   (flex, side by side)
 *   StatusBar
 */
export default function App() {
  const [markdown, setMarkdown] = useLocalStorage(STORAGE_KEY, DEFAULT_MARKDOWN);

  const handleChange = useCallback(
    (value) => setMarkdown(value),
    [setMarkdown],
  );

  const handleClear = useCallback(
    () => setMarkdown(''),
    [setMarkdown],
  );

  const handleReset = useCallback(
    () => setMarkdown(DEFAULT_MARKDOWN),
    [setMarkdown],
  );

  return (
    <div className="app">
      <Navbar />

      <main className="app__panels">
        <Editor
          value={markdown}
          onChange={handleChange}
          onClear={handleClear}
          onReset={handleReset}
        />
        <Preview source={markdown} />
      </main>

      <StatusBar text={markdown} />
    </div>
  );
}
