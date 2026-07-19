import { createSlice, nanoid } from '@reduxjs/toolkit';

/** Chrome-level UI state: mobile sidebar/menu visibility and toasts. */
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isSidebarOpen: false, // mobile category sidebar on the Components page
    isMobileMenuOpen: false,
    toasts: [],
  },
  reducers: {
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    closeSidebar(state) {
      state.isSidebarOpen = false;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },
    addToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ message, variant = 'success' }) {
        return { payload: { id: nanoid(), message, variant } };
      },
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const {
  toggleSidebar,
  closeSidebar,
  toggleMobileMenu,
  closeMobileMenu,
  addToast,
  removeToast,
} = uiSlice.actions;
export const selectIsSidebarOpen = (state) => state.ui.isSidebarOpen;
export const selectIsMobileMenuOpen = (state) => state.ui.isMobileMenuOpen;
export const selectToasts = (state) => state.ui.toasts;
export default uiSlice.reducer;
