import { Link } from 'react-router';
import './CartSummary.css';
import { useCartSummary } from '../../hooks/useCartSummary';

export function CartSummary() {
  const { totalCount, totalPrice } = useCartSummary();

  return (
    <Link to="/cart" className="cart-summary">
      <span>Cart: {totalCount}pcs</span>
      <span>${totalPrice.toFixed(2)}</span>
    </Link>
  );
}
