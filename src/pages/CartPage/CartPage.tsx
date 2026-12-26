import { useGetProductsQuery } from '../../api/productsApi';
import { useAppSelector } from '../../store/store';
import { ProductCard } from '../ProductsPage/ProductCard';

export function CartPage() {
  const cartItem = useAppSelector((state) => state.cart);
  const { data: products } = useGetProductsQuery();
  const cartProducts = products?.filter((product) => cartItem[product.id] > 0) || [];
  const totalCount = cartProducts?.reduce((sum, product) => sum + cartItem[product.id], 0);
  const totalPrice = cartProducts?.reduce(
    (sum, product) => sum + product.price * cartItem[product.id],
    0,
  );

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
