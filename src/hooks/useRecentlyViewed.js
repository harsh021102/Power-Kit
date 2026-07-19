import { useCallback, useSyncExternalStore } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import { STORAGE_KEYS, RECENTLY_VIEWED_LIMIT } from '../constants/config';

/**
 * Recently-viewed component ids, most recent first.
 * Kept in localStorage (not Redux) with a tiny external store so every
 * subscriber re-renders when the list changes.
 */
const listeners = new Set();
let snapshot = readStorage(STORAGE_KEYS.RECENTLY_VIEWED, []);

function emit(next) {
  snapshot = next;
  writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, next);
  listeners.forEach((listener) => listener());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => snapshot;

export function useRecentlyViewed() {
  const ids = useSyncExternalStore(subscribe, getSnapshot);

  const recordView = useCallback((id) => {
    const next = [id, ...snapshot.filter((existing) => existing !== id)].slice(
      0,
      RECENTLY_VIEWED_LIMIT
    );
    emit(next);
  }, []);

  return { recentIds: ids, recordView };
}
