import { useCartSummary } from '../../components/useCartSummary';
import { ProductCard } from '../ProductsPage/ProductCard';

export function CartPage() {
  const { cartProducts, totalCount, totalPrice, isLoading } = useCartSummary();

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (cartProducts?.length === 0) {
    return <p>Cart is empty</p>;
  }

  return (
    <div>
      <div>
        <p>Total items: {totalCount}</p>
        <p>Total price: ${totalPrice?.toFixed(2)}</p>
      </div>
      <div>
        {cartProducts?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
