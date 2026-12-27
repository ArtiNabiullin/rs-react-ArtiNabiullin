import cartReducer from '../store/cartSlice';

import type { store } from '../store/store';

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export type CartSliceState = {
  cart: ReturnType<typeof cartReducer>;
};
