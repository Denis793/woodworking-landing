import { useState } from 'react';
import styles from './Footer.module.scss';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Введіть коректний email');
      return;
    }
    // simple placeholder behavior: log and show thank-you
    console.log('Subscribe:', email);
    setStatus('Дякуємо! Ви підписані');
    setEmail('');
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h4>Студія Деревообробки</h4>
          <p>Різьблені вироби та меблі на замовлення — натуральні матеріали, ручна робота.</p>
        </div>

        <div className={styles.contacts}>
          <h5>Контакти</h5>
          <address>
            <div>
              Телефон: <a href="tel:+380671234567">+38 (067) 123-45-67</a>
            </div>
            <div>
              Email: <a href="mailto:info@woodstudio.ua">info@woodstudio.ua</a>
            </div>
            <div>Адреса: м. Київ, вул. Лісова, 12</div>
          </address>
        </div>

        <div className={styles.socials}>
          <h5>Ми в соцмережах</h5>
          <div className={styles.icons}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={styles.icon}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.5 6.5h.01"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={styles.icon}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.12 8.44 9.95v-7.05H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.87 3.77-3.87 1.09 0 2.23.2 2.23.2v2.44h-1.25c-1.23 0-1.61.77-1.61 1.56v1.88h2.74l-.44 2.9h-2.3v7.05C18.34 21.19 22 17.06 22 12.07z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className={styles.icon}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22 2L2 8.5l5.5 1.9L9 21l4.5-3 4.5 3 1.5-10.6L22 2z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.subscribe}>
          <h5>Підписка на новини</h5>
          <form onSubmit={handleSubmit} className={styles.form}>
            <input
              type="email"
              placeholder="Ваш email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              aria-label="email"
            />
            <button type="submit" className={styles.button}>
              Підписатися
            </button>
          </form>
          {status && <div className={styles.status}>{status}</div>}
        </div>
      </div>

      <div className={styles.copy}>© 2025 Студія Деревообробки. Всі права захищені.</div>
    </footer>
  );
}
