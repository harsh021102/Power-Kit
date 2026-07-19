import { createSlice } from '@reduxjs/toolkit';
import { readStorage } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants/config';

/** Resolve the initial theme: stored preference, else OS preference. */
function getInitialMode() {
  const stored = readStorage(STORAGE_KEYS.THEME);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: getInitialMode() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
    setTheme(state, action) {
      state.mode = action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const selectThemeMode = (state) => state.theme.mode;
export default themeSlice.reducer;
