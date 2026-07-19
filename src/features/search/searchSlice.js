import { createSlice } from '@reduxjs/toolkit';

/** Global search UI state. YAML/content data never lives in Redux. */
const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    isPaletteOpen: false, // ⌘K / Ctrl+K command palette
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    clearQuery(state) {
      state.query = '';
    },
    openPalette(state) {
      state.isPaletteOpen = true;
    },
    closePalette(state) {
      state.isPaletteOpen = false;
    },
  },
});

export const { setQuery, clearQuery, openPalette, closePalette } = searchSlice.actions;
export const selectQuery = (state) => state.search.query;
export const selectIsPaletteOpen = (state) => state.search.isPaletteOpen;
export default searchSlice.reducer;
