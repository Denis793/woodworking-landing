import { useRef, useState } from 'react';
import { useCart } from '@/shared/hooks';
import { products } from '@/entities/product/products.mock';
import styles from './ProductDetailsLayout.module.scss';

export function ProductDetailsLayout({ product }) {
  const aboutRef = useRef(null);
  const specsRef = useRef(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth' });

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setQuantity(1);
  };

  const recommendedProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className={styles.wrapper}>
      <div className={styles.topSection}>
        <div className={styles.imageContainer}>
          <img src={product.images[0]} alt={product.name} className={styles.image} />
        </div>

        <div className={styles.infoContainer}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.description}>{product.shortDescription}</p>

          <div className={styles.price}>{product.price} грн</div>

          <div className={styles.quantitySection}>
            <label>Кількість:</label>
            <div className={styles.quantityControls}>
              <button className={styles.quantityBtn} onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className={styles.quantityInput}
              />
              <button className={styles.quantityBtn} onClick={() => setQuantity((q) => q + 1)}>
                +
              </button>
            </div>
          </div>

          <button className={styles.buyButton} onClick={handleAddToCart}>
            Додати в кошик
          </button>

          <div className={styles.nav}>
            <button onClick={() => scrollTo(aboutRef)} className={styles.navBtn}>
              Про товар
            </button>
            <button onClick={() => scrollTo(specsRef)} className={styles.navBtn}>
              Характеристики
            </button>
          </div>
        </div>
      </div>

      <section ref={aboutRef} className={styles.section}>
        <h2>Про товар</h2>
        <p>{product.description}</p>
      </section>

      <section ref={specsRef} className={styles.section}>
        <h2>Характеристики</h2>
        <div className={styles.specsList}>
          {product.specs.map((s) => (
            <div key={s.label} className={styles.specItem}>
              <span className={styles.specLabel}>{s.label}:</span>
              <span className={styles.specValue}>{s.value}</span>
            </div>
          ))}
        </div>
      </section>

      {recommendedProducts.length > 0 && (
        <section className={styles.recommendedSection}>
          <h2>Рекомендовані товари</h2>
          <div className={styles.recommendedGrid}>
            {recommendedProducts.map((p) => (
              <a key={p.id} href={`/product/${p.id}`} className={styles.recommendedCard}>
                <img src={p.images[0]} alt={p.name} />
                <h4>{p.name}</h4>
                <p className={styles.recommendedPrice}>{p.price} грн</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
