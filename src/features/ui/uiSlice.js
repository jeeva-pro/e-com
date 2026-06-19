import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  cartOpen: false,
  wishlistOpen: false,
  notificationsOpen: false,
  quickViewProduct: null,
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleCart: (state) => {
      state.cartOpen = !state.cartOpen;
    },
    toggleWishlistDrawer: (state) => {
      state.wishlistOpen = !state.wishlistOpen;
    },
    toggleNotifications: (state) => {
      state.notificationsOpen = !state.notificationsOpen;
    },
    openQuickView: (state, action) => {
      state.quickViewProduct = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewProduct = null;
    },
    showToast: (state, action) => {
      state.toast = action.payload;
    },
    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  toggleCart,
  toggleWishlistDrawer,
  toggleNotifications,
  openQuickView,
  closeQuickView,
  showToast,
  clearToast,
} = uiSlice.actions;
export default uiSlice.reducer;
