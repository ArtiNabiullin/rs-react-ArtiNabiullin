import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import cartReducer from '../../store/cartSlice';
import { ProductCard } from './ProductCard';
import type { ProductsType } from '../../types/productsTypes';

const product: ProductsType = {
  id: 1,
  title: 'Test product',
  price: 10,
  description: 'Description',
  category: 'Category',
  image: 'test.png',
};

function renderCard(initialCart: Record<number, number> = {}) {
  const testStore = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: initialCart },
  });

  render(
    <Provider store={testStore}>
      <ProductCard product={product} />
    </Provider>,
  );

  return testStore;
}

describe('ProductCard', () => {
  it('adds a product to the cart', () => {
    const testStore = renderCard();

    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(testStore.getState().cart).toEqual({ 1: 1 });
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('increments and decrements cart quantity', () => {
    const testStore = renderCard({ 1: 1 });

    fireEvent.click(screen.getByRole('button', { name: '+' }));
    expect(testStore.getState().cart).toEqual({ 1: 2 });

    fireEvent.click(screen.getByRole('button', { name: '-' }));
    expect(testStore.getState().cart).toEqual({ 1: 1 });
  });

  it('removes a product from the cart', () => {
    const testStore = renderCard({ 1: 1 });

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(testStore.getState().cart).toEqual({});
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument();
  });
});
