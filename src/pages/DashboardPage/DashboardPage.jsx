export function DashboardPage() {
  return (
    <section>
      <header style={{ marginBottom: '2rem' }}>
        <h1>Статистика та фінанси</h1>
      </header>

      <div style={{ lineHeight: '1.6' }}>
        <h2>Показники роботи</h2>
        <p>Інформація про статистику та фінансові показники компанії.</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem',
          }}
        >
          <div
            style={{
              padding: '1.5rem',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: 0 }}>Замовлення</h3>
            <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>145</p>
          </div>

          <div
            style={{
              padding: '1.5rem',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: 0 }}>Доходи</h3>
            <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>₴45,200</p>
          </div>

          <div
            style={{
              padding: '1.5rem',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: 0 }}>Клієнти</h3>
            <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>89</p>
          </div>
        </div>
      </div>
    </section>
  );
}
