import { createSlice } from '@reduxjs/toolkit';
import { readStorage } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants/config';

/** Favorited component ids — persisted to localStorage (see store.js). */
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { ids: readStorage(STORAGE_KEYS.FAVORITES, []) },
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      state.ids = state.ids.includes(id)
        ? state.ids.filter((existing) => existing !== id)
        : [...state.ids, id];
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const selectFavoriteIds = (state) => state.favorites.ids;
export const selectIsFavorite = (id) => (state) => state.favorites.ids.includes(id);
export default favoritesSlice.reducer;
