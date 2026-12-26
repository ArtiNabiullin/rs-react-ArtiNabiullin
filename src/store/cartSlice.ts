import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState: Record<number, number> = {};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    increaseCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state[productId] = (state[productId] ?? 0) + 1;
    },

    decreaseCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;

      if (!state[productId]) return;

      if (state[productId] === 1) {
        delete state[productId];
      } else {
        state[productId] -= 1;
      }
    },

    deleteFromCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      delete state[productId];
    },
  },
});

export const { increaseCart } = cartSlice.actions;
export const { decreaseCart } = cartSlice.actions;
export const { deleteFromCart } = cartSlice.actions;
export default cartSlice.reducer;
