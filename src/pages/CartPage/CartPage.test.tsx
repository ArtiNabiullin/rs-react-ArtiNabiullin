import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CartPage } from './CartPage';

vi.mock('../../hooks/useCartSummary');

import { useCartSummary } from '../../hooks/useCartSummary';

const mockedUseCartSummary = vi.mocked(useCartSummary);

describe('CartPage', () => {
  it('shows loading state', () => {
    mockedUseCartSummary.mockReturnValue({
      cartProducts: [],
      totalCount: 0,
      totalPrice: 0,
      isLoading: true,
    });

    render(<CartPage />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows empty state', () => {
    mockedUseCartSummary.mockReturnValue({
      cartProducts: [],
      totalCount: 0,
      totalPrice: 0,
      isLoading: false,
    });

    render(<CartPage />);

    expect(screen.getByText('Cart is empty')).toBeInTheDocument();
  });
});
