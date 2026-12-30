import { useGetProductsQuery } from '../../api/productsApi';
import { ProductCard } from './ProductCard';
import { CartSummary } from '../../components/CartSummary/CartSummary';
import './CatalogPage.css';

export function CatalogPage() {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  if (isLoading) return <p className="catalog-status">Loading products...</p>;
  if (isError)
    return (
      <p className="catalog-status catalog-status--error">An error occurred during loading!</p>
    );

  return (
    <>
      <CartSummary />
      <div className="catalog-grid">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
