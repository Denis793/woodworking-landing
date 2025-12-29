import { ProductTile } from '@/shared/ui/ProductTile/ProductTile';

export function ProductList({ title, description, products, hideTitleAndDescription }) {
  return (
    <section>
      {!hideTitleAndDescription && (
        <header style={{ marginBottom: '1.5rem' }}>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {products.map((product) => (
          <ProductTile key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
