import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { CartSummary } from './CartSummary';

vi.mock('../../hooks/useCartSummary', () => ({
  useCartSummary: () => ({
    totalCount: 2,
    totalPrice: 25.5,
  }),
}));

describe('CartSummary', () => {
  it('renders the cart count and total', () => {
    render(
      <MemoryRouter>
        <CartSummary />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /cart: 2pcs.*\$25\.50/iu })).toBeInTheDocument();
  });
});
