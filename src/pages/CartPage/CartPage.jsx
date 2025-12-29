import { Link } from 'react-router-dom';
import { useCart } from '@/shared/hooks';
import { products } from '@/entities/product/products.mock';
import { ProductTile } from '@/shared/ui/ProductTile';
import styles from './CartPage.module.scss';

export function CartPage() {
  const { cartItems, removeFromCart, clearCart, updateQuantity } = useCart();

  const cartItemsWithDetails = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.id);
    return {
      ...item,
      price: product?.price || 0,
      name: product?.name || 'Невідомий товар',
      image: product?.images?.[0] || '/img/default.jpg',
    };
  });

  const calculateItemTotal = (item) => item.price * item.quantity;
  const totalPrice = cartItemsWithDetails.reduce((sum, item) => sum + calculateItemTotal(item), 0);

  const cartItemIds = new Set(cartItems.map((item) => item.id));
  const recommendedProducts = products.filter((p) => !cartItemIds.has(p.id)).slice(0, 4);

  if (cartItems.length === 0) {
    return (
      <section>
        <h1>Кошик</h1>
        <div className={styles.emptyCart}>
          <p className={styles.emptyMessage}>Ваш кошик порожній</p>
          <p className={styles.emptySubtext}>Виберіть товари з нашого каталогу</p>
          <Link to="/catalog" className={styles.emptyButton}>
            Перейти до Каталогу
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h1>Кошик</h1>

      <div className={styles.cartContainer}>
        <div className={styles.cartItems}>
          <div className={styles.cartHeader}>
            <div className={styles.colProduct}>Товар</div>
            <div className={styles.colPrice}>Ціна</div>
            <div className={styles.colQuantity}>Кількість</div>
            <div className={styles.colTotal}>Сума</div>
            <div className={styles.colAction}></div>
          </div>

          {cartItemsWithDetails.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.colProduct}>
                <Link to={`/product/${item.id}`} className={styles.productLink}>
                  <img src={item.image} alt={item.name} className={styles.productImage} />
                  <span>{item.name}</span>
                </Link>
              </div>
              <div className={styles.colPrice}>
                <span className={styles.priceValue}>{item.price} грн</span>
              </div>
              <div className={styles.colQuantity}>
                <div className={styles.quantityControl}>
                  <button
                    className={styles.quantityBtn}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Зменшити кількість"
                  >
                    −
                  </button>
                  <span className={styles.quantityValue}>{item.quantity}</span>
                  <button
                    className={styles.quantityBtn}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Збільшити кількість"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className={styles.colTotal}>
                <span className={styles.totalValue}>{calculateItemTotal(item)} грн</span>
              </div>
              <div className={styles.colAction}>
                <button
                  className={styles.removeButton}
                  onClick={() => removeFromCart(item.id)}
                  title="Видалити з кошика"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cartSummary}>
          <h2>Підсумок</h2>

          <div className={styles.summaryRow}>
            <span>Кількість товарів:</span>
            <span className={styles.summaryValue}>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Кількість позицій:</span>
            <span className={styles.summaryValue}>{cartItems.length}</span>
          </div>

          <div className={styles.summaryDivider}></div>

          <div className={styles.summaryRow + ' ' + styles.totalRow}>
            <span>Загальна сума:</span>
            <span className={styles.totalValue}>{totalPrice} грн</span>
          </div>

          <button className={styles.checkoutButton}>Оформити замовлення</button>

          <button className={styles.continueShopping} onClick={() => (window.location.href = '/catalog')}>
            Продовжити покупки
          </button>

          <button className={styles.clearButton} onClick={clearCart}>
            Очистити кошик
          </button>
        </div>
      </div>

      {recommendedProducts.length > 0 && (
        <div className={styles.recommendedSection}>
          <h2>Також рекомендуємо</h2>
          <p className={styles.recommendedSubtext}>Популярні товари, які вам можуть сподобатися</p>
          <div className={styles.recommendedGrid}>
            {recommendedProducts.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
