import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, CornerDownLeft, Package } from 'lucide-react';
import {
  selectIsPaletteOpen,
  openPalette,
  closePalette,
} from '../../features/search/searchSlice';
import { useComponentIndex } from '../../hooks/useComponentIndex';
import { useHotkey, isCommandK, isSlash } from '../../hooks/useHotkey';
import { searchComponents } from '../../services/searchService';
import { componentPath } from '../../constants/routes';
import { getCategory } from '../../constants/categories';
import { cn } from '../../utils/cn';

const MAX_RESULTS = 8;

/**
 * ⌘K / Ctrl+K command palette: fuzzy search with keyboard navigation and
 * live suggestions. Popular components are suggested when the query is empty.
 */
export default function CommandPalette() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isOpen = useSelector(selectIsPaletteOpen);
  const { components } = useComponentIndex();
  const [query, setLocalQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useHotkey(isCommandK, useCallback(() => dispatch(openPalette()), [dispatch]));
  useHotkey(isSlash, useCallback(() => dispatch(openPalette()), [dispatch]));

  const results = useMemo(() => {
    if (!query.trim()) {
      return [...components]
        .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
        .slice(0, MAX_RESULTS);
    }
    return searchComponents(components, query).slice(0, MAX_RESULTS);
  }, [components, query]);

  useEffect(() => {
    if (isOpen) {
      setLocalQuery('');
      setActiveIndex(0);
      // Focus after the enter animation mounts the input.
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => setActiveIndex(0), [query]);

  const close = useCallback(() => dispatch(closePalette()), [dispatch]);

  const select = useCallback(
    (component) => {
      close();
      navigate(componentPath(component.id));
    },
    [close, navigate]
  );

  const onKeyDown = (event) => {
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    }
    if (event.key === 'Enter' && results[activeIndex]) {
      select(results[activeIndex]);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-secondary/50 backdrop-blur-sm dark:bg-black/60"
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search components"
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-lifted"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-border px-5">
              <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                autoFocus
                value={query}
                onChange={(event) => setLocalQuery(event.target.value)}
                placeholder="Search components by name, tag or category…"
                aria-label="Search components"
                className="h-14 w-full bg-transparent text-base text-text placeholder:text-muted focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-border bg-surface-raised px-2 py-1 text-[11px] font-medium text-muted sm:block">
                ESC
              </kbd>
            </div>

            <ul role="listbox" aria-label="Search results" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-4 py-10 text-center text-sm text-muted">
                  No components match “{query}”.
                </li>
              )}
              {results.map((component, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={component.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => select(component)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        isActive ? 'bg-primary/10' : 'hover:bg-surface-raised'
                      )}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-raised">
                        <Package className="h-4 w-4 text-primary" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-text">
                          {component.title}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {getCategory(component.category).label} · {component.description}
                        </span>
                      </span>
                      {isActive && (
                        <CornerDownLeft className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-border bg-surface-raised px-5 py-2.5 text-xs text-muted">
              Navigate with ↑ ↓ · Select with Enter
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
