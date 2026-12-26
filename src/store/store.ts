import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from '../api/productsApi';
import cartReducer from './cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../types/storeTypes';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    cart: cartReducer,
  },

  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(productsApi.middleware);
  },
});
