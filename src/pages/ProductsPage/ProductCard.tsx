import { decreaseCart, deleteFromCart, increaseCart } from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/store';
import type { ProductCardProps } from '../../types/productsTypes';
import './ProductCard.css';

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.cart[product.id] || 0);

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={product.image} alt={product.title} />
      </div>
      <h3>{product.title}</h3>
      <p className="product-card__price">${product.price.toFixed(2)}</p>
      <p className="product-card__category">{product.category}</p>
      <p className="product-card__description">{product.description}</p>
      {count > 0 ? (
        <div className="product-card__controls">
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
    </article>
  );
}
