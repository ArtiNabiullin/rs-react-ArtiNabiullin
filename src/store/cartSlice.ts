import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState: Record<number, number> = {};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state[productId] = (state[productId] ?? 0) + 1;
    },
  },
});

export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
