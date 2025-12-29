import { Link } from 'react-router-dom';
import { useCart, useModal } from '@/shared/hooks';
import styles from './ProductTile.module.scss';

export function ProductTile({ product }) {
  const { addToCart } = useCart();
  const { showToast } = useModal();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    showToast(`"${product.name}" додано в кошик!`, 'success');
  };

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageWrap}>
        <img src={product.images[0]} alt={product.name} />
      </Link>

      <div className={styles.info}>
        <h3>{product.name}</h3>
        <div className={styles.price}>₴{product.price}</div>

        <div className={styles.actions}>
          <button className={styles.buy} onClick={handleAddToCart}>
            Купити
          </button>
        </div>
      </div>
    </article>
  );
}
