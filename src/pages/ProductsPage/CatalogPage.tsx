import { useGetProductsQuery } from '../../api/productsApi';

export function CatalogPage() {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  if (isLoading) return <p>Loading products...</p>;
  if (isError) return <p>An error occurred during loading!</p>;

  return (
    <div>
      {products?.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.title} />
          <h3>{product.title}</h3>
          <p>{product.price}</p>
          <p>{product.category}</p>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  );
}
