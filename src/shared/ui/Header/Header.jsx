import { Link } from 'react-router-dom';
import { useCart } from '@/shared/hooks';
import { useTheme } from '@/shared/context/ThemeProvider';
import styles from './Header.module.scss';

export function Header() {
  const { getTotalCount } = useCart();
  const cartCount = getTotalCount();
  const { theme, toggle } = useTheme();

  return (
    <header className={styles.header}>
      <h1>
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          Студія Деревообробки
        </Link>
      </h1>
      <nav>
        <Link to="/" className={styles.navLink}>
          Головна
        </Link>
        <Link to="/catalog" className={styles.navLink}>
          Каталог
        </Link>
        <Link to="/about" className={styles.navLink}>
          Про компанію
        </Link>
        <Link to="/contacts" className={styles.navLink}>
          Контакти
        </Link>
        <Link to="/dashboard" className={styles.navLink}>
          Фінанси
        </Link>
        <Link to="/cart" className={styles.cartLink}>
          🛒
          {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
        </Link>
        <button className={styles.themeToggle} onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  );
}
