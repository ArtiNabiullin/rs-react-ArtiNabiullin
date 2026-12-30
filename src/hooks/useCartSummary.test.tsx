import { configureStore } from '@reduxjs/toolkit';
import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import cartReducer from '../store/cartSlice';
import { useCartSummary } from './useCartSummary';

const products = [
  {
    id: 1,
    title: 'First',
    price: 10,
    description: 'Description',
    category: 'Category',
    image: 'first.png',
  },
];

vi.mock('../api/productsApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../api/productsApi')>();

  return {
    ...actual,
    useGetProductsQuery: () => ({ data: products, isLoading: false }),
  };
});

describe('useCartSummary', () => {
  it('calculates items and price from cart IDs and product data', () => {
    const testStore = configureStore({
      reducer: { cart: cartReducer },
      preloadedState: { cart: { 1: 3 } },
    });

    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={testStore}>{children}</Provider>
    );
    const { result } = renderHook(() => useCartSummary(), { wrapper });

    expect(result.current).toMatchObject({
      cartProducts: products,
      totalCount: 3,
    });
    expect(result.current.totalPrice).toBe(30);
  });
});
