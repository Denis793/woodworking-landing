import styles from './ContactsPage.module.scss';

export function ContactsPage() {
  return (
    <section>
      <h1>Контакти</h1>
      <p className={styles.subtitle}>Зв'яжіться з нами будь-яким зручним для вас способом</p>

      <div className={styles.contactsGrid}>
        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>📍</div>
          <h3>Адреса</h3>
          <p>
            вул. Деревообробна, 123
            <br />
            Київ, Україна, 01001
          </p>
        </div>

        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>📞</div>
          <h3>Телефон</h3>
          <p>
            <a href="tel:+380501234567">+38 (050) 123-45-67</a>
            <br />
            <a href="tel:+380631234567">+38 (063) 123-45-67</a>
          </p>
        </div>

        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>✉️</div>
          <h3>Email</h3>
          <p>
            <a href="mailto:info@woodworking.ua">info@woodworking.ua</a>
            <br />
            <a href="mailto:orders@woodworking.ua">orders@woodworking.ua</a>
          </p>
        </div>

        <div className={styles.contactCard}>
          <div className={styles.contactIcon}>🕐</div>
          <h3>Режим роботи</h3>
          <p>
            Пн–Пт: 9:00 – 18:00
            <br />
            Сб–Нд: 10:00 – 16:00
          </p>
        </div>
      </div>

      <div className={styles.formSection}>
        <h2>Напишіть нам</h2>
        <form className={styles.contactForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Ім'я</label>
            <input type="text" id="name" name="name" placeholder="Ваше ім'я" required />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="your@email.com" required />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Телефон</label>
            <input type="tel" id="phone" name="phone" placeholder="+38 (0XX) XXX-XX-XX" />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">Повідомлення</label>
            <textarea id="message" name="message" placeholder="Ваше повідомлення..." rows="5" required></textarea>
          </div>

          <button type="submit" className={styles.submitButton}>
            Відправити повідомлення
          </button>
        </form>
      </div>

      <div className={styles.mapSection}>
        <h2>Наше місцезнаходження</h2>
        <div className={styles.mapPlaceholder}>
          <p>Карта буде доступна після налаштування</p>
        </div>
      </div>
    </section>
  );
}
