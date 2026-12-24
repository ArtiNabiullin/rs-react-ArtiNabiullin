import type { ProductsType } from '../types/ProductsTypes';

export async function getProducts(id: number): Promise<ProductsType> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);

  if (!response.ok) {
    throw new Error('Error loading products');
  }

  return await response.json();
}
