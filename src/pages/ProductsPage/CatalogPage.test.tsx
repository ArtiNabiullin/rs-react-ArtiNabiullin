import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { productsApi } from '../../api/productsApi';
import { store } from '../../store/store';
import type { ProductsType } from '../../types/productsTypes';
import { CatalogPage } from './CatalogPage';

const products: ProductsType[] = [
  {
    id: 1,
    title: 'Test product',
    price: 10,
    description: 'Description',
    category: 'Category',
    image: 'test.png',
  },
];

afterEach(() => {
  store.dispatch(productsApi.util.resetApiState());
  vi.unstubAllGlobals();
});

describe('CatalogPage', () => {
  it('shows products after they load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(products), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    );

    render(
      <Provider store={store}>
        <MemoryRouter>
          <CatalogPage />
        </MemoryRouter>
      </Provider>,
    );

    expect(await screen.findByRole('heading', { name: 'Test product' })).toBeInTheDocument();
  });
});
