import { useState } from 'react';
import { ProductFilter } from '@/shared/ui/ProductFilter';
import { ProductList } from '@/shared/ui/ProductList';
import { products } from '@/entities/product/products.mock';
import styles from './CatalogPage.module.scss';

export function CatalogPage() {
  const [filteredProducts, setFilteredProducts] = useState(products);

  return (
    <div className={styles.catalogContainer}>
      <div className={styles.catalogHeader}>
        <h1>Каталог товарів</h1>
        <p className={styles.catalogSubtitle}>Деревʼяні вироби та аксесуари</p>
      </div>

      <div className={styles.catalogContent}>
        <ProductFilter products={products} onFiltersChange={setFilteredProducts} />
        <div className={styles.productListWrapper}>
          <ProductList products={filteredProducts} hideTitleAndDescription />
        </div>
      </div>
    </div>
  );
}
