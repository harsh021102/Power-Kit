import { configureStore } from '@reduxjs/toolkit';
import theme, { selectThemeMode } from '../../features/theme/themeSlice';
import search from '../../features/search/searchSlice';
import filters from '../../features/filters/filtersSlice';
import favorites, { selectFavoriteIds } from '../../features/favorites/favoritesSlice';
import ui from '../../features/ui/uiSlice';
import { writeStorage } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants/config';

/**
 * Redux holds UI state only (theme, search, filters, favorites, chrome).
 * Component content (YAML, metadata, docs) is fetched lazily through
 * services/contentService and cached there — never stored here.
 */
export const store = configureStore({
  reducer: { theme, search, filters, favorites, ui },
});

// Persist the durable slices. Cheap change-detection avoids redundant writes.
let lastTheme = null;
let lastFavorites = null;
store.subscribe(() => {
  const state = store.getState();
  const mode = selectThemeMode(state);
  const favoriteIds = selectFavoriteIds(state);

  if (mode !== lastTheme) {
    lastTheme = mode;
    writeStorage(STORAGE_KEYS.THEME, mode);
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }
  if (favoriteIds !== lastFavorites) {
    lastFavorites = favoriteIds;
    writeStorage(STORAGE_KEYS.FAVORITES, favoriteIds);
  }
});
