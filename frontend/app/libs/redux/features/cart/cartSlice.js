import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const PRODUCT_PRICES = {
  "detox-kadha": 499,
  "neem-powder": 499,
};

const getCanonicalItem = (item) => ({
  ...item,
  price:
    Object.prototype.hasOwnProperty.call(PRODUCT_PRICES, item.id)
      ? PRODUCT_PRICES[item.id]
      : item.price,
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    restoreCart: (state, action) => {
      state.items = action.payload.map(getCanonicalItem);
    },

    addToCart: (state, action) => {
      const product = getCanonicalItem(action.payload);

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.price = product.price;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.items.find((item) => item.id === id);

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  restoreCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;