import { useEffect } from 'react';

/**
 * Bind a global keyboard shortcut.
 * @param {(event: KeyboardEvent) => boolean} matcher - return true when the event matches
 * @param {(event: KeyboardEvent) => void} handler
 */
export function useHotkey(matcher, handler) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (matcher(event)) {
        event.preventDefault();
        handler(event);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [matcher, handler]);
}

/** True for ⌘K (mac) / Ctrl+K. */
export const isCommandK = (event) =>
  (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

/** True for a bare "/" pressed outside of an input. */
export const isSlash = (event) =>
  event.key === '/' &&
  !event.metaKey &&
  !event.ctrlKey &&
  !['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) &&
  !event.target?.isContentEditable;
