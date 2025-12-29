import { useParams } from 'react-router-dom';
import { products } from '@/entities/product/products.mock';
import { ProductDetailsLayout } from '@/shared/ui/ProductDetailsLayout';

export function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <p>Товар не знайдено</p>;
  }

  return <ProductDetailsLayout product={product} />;
}
