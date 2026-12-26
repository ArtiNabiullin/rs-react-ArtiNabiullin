import { useGetProductsQuery } from '../../api/productsApi';
import { ProductCard } from './ProductCard';

export function CatalogPage() {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  if (isLoading) return <p>Loading products...</p>;
  if (isError) return <p>An error occurred during loading!</p>;

  return (
    <div>
      {products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
