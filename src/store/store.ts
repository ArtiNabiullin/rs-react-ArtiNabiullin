import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { productsApi } from '../api/productsApi';
import cartReducer from './cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, CartSliceState, RootState } from '../types/storeTypes';
import { loadCartFromStorage, saveCartToStorage } from '../storage/storage';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

const cartListenerMiddleware = createListenerMiddleware<CartSliceState>();

cartListenerMiddleware.startListening({
  predicate: (_action, currentState, previousState) => {
    return currentState.cart !== previousState.cart;
  },
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState();
    saveCartToStorage(state.cart);
  },
});

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    cart: cartReducer,
  },

  preloadedState: {
    cart: loadCartFromStorage(),
  },

  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware()
      .prepend(cartListenerMiddleware.middleware)
      .concat(productsApi.middleware);
  },
});
