import { useMemo } from 'react';
import { useGetProductsQuery } from '../api/productsApi';
import { useAppSelector } from '../store/store';

export function useCartSummary() {
  const cartItems = useAppSelector((state) => state.cart);
  const { data: products, isLoading } = useGetProductsQuery();

  return useMemo(() => {
    const cartProducts = products?.filter((product) => cartItems[product.id] > 0) || [];
    const totalCount = cartProducts?.reduce((sum, product) => sum + cartItems[product.id], 0);
    const totalPrice = cartProducts?.reduce(
      (sum, product) => sum + product.price * cartItems[product.id],
      0,
    );

    return {
      cartProducts,
      totalCount,
      totalPrice,
      isLoading,
    };
  }, [cartItems, products, isLoading]);
}
