import { useCartSummary } from '../../hooks/useCartSummary';
import { ProductCard } from '../ProductsPage/ProductCard';
import './CartPage.css';

export function CartPage() {
  const { cartProducts, totalCount, totalPrice, isLoading } = useCartSummary();

  if (isLoading) {
    return <p className="catalog-status">Loading...</p>;
  }
  if (cartProducts?.length === 0) {
    return <p className="catalog-status">Cart is empty</p>;
  }

  return (
    <div className="cart-page">
      <div className="cart-page__summary">
        <p>Total items: {totalCount}</p>
        <p>Total price: ${totalPrice?.toFixed(2)}</p>
      </div>
      <div className="cart-page__grid">
        {cartProducts?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
