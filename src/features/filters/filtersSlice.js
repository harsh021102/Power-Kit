import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  category: 'all',
  tags: [],
  sort: 'popular',
};

/** Catalog filtering/sorting UI state. */
const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.category = action.payload;
    },
    toggleTag(state, action) {
      const tag = action.payload;
      state.tags = state.tags.includes(tag)
        ? state.tags.filter((t) => t !== tag)
        : [...state.tags, tag];
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
    clearFilters() {
      return initialState;
    },
  },
});

export const { setCategory, toggleTag, setSort, clearFilters } = filtersSlice.actions;
export const selectCategory = (state) => state.filters.category;
export const selectTags = (state) => state.filters.tags;
export const selectSort = (state) => state.filters.sort;
export const selectHasActiveFilters = (state) =>
  state.filters.category !== 'all' || state.filters.tags.length > 0;
export default filtersSlice.reducer;
