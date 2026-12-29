export type ProductsType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export interface ProductCardProps {
  product: ProductsType;
}
