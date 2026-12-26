import { decreaseCart, deleteFromCart, increaseCart } from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/store';
import type { ProductCardProps } from '../../types/ProductsTypes';

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.cart[product.id] || 0);

  return (
    <div>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <p>{product.description}</p>
      {count > 0 ? (
        <div>
          <button type="button" onClick={() => dispatch(decreaseCart(product.id))}>
            -
          </button>
          <span>{count}</span>
          <button type="button" onClick={() => dispatch(increaseCart(product.id))}>
            +
          </button>
          <button type="button" onClick={() => dispatch(deleteFromCart(product.id))}>
            Remove
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => dispatch(increaseCart(product.id))}>
          Add to cart
        </button>
      )}
    </div>
  );
}
