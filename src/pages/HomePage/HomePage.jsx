import { Link } from 'react-router-dom';
import styles from './HomePage.module.scss';

export function HomePage() {
  return (
    <section>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Студія Деревообробки</h1>
          <p>Ми створюємо унікальні вироби з дерева, які поєднують красу, функціональність та якість.</p>
          <p>
            Кожен предмет виготовляється вручну з любов'ю до деталей та з використанням натуральних матеріалів найвищої
            якості.
          </p>
        </div>
        <div className={styles.heroImage}>
          <img src="/img/shelf.jpg" alt="Деревяні вироби" />
        </div>
      </div>

      <div className={styles.ctaSection}>
        <h2>Готові до нових можливостей?</h2>
        <p>Виберіть ідеальний виріб із нашої колекції</p>
        <Link to="/catalog" className={styles.ctaButton}>
          Переглянути Каталог
        </Link>
      </div>

      <div className={styles.features}>
        <div className={styles.featureCard}>
          <h3>🎯 Якість</h3>
          <p>Кожен виріб проходить ретельну перевірку якості перед доставкою</p>
        </div>
        <div className={styles.featureCard}>
          <h3>🚚 Доставка</h3>
          <p>Швидка та надійна доставка по всій території України</p>
        </div>
        <div className={styles.featureCard}>
          <h3>🛡️ Гарантія</h3>
          <p>Ми гарантуємо якість наших виробів протягом довгого часу</p>
        </div>
      </div>
    </section>
  );
}
