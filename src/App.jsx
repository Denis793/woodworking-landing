import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/shared/context/CartProvider';
import { ModalProvider } from '@/shared/context/ModalProvider';
import { ThemeProvider } from '@/shared/context/ThemeProvider';
import { Modal } from '@/shared/ui/Modal';
import { BackToTop } from '@/shared/ui/BackToTop';
import { Header } from '@/shared/ui/Header';
import { Footer } from '@/shared/ui/Footer';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { CatalogPage } from '@/pages/CatalogPage';
import { ContactsPage } from '@/pages/ContactsPage';
import { CartPage } from '@/pages/CartPage';
import { ProductDetailsPage } from '@/pages/ProductDetailsPage';
import { DashboardPage } from '@/pages/DashboardPage';

export default function App() {
  return (
    <CartProvider>
      <ModalProvider>
        <ThemeProvider>
          <BrowserRouter>
            <div className="app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Modal />
              <BackToTop />
              <Header />

              <main style={{ flex: 1, padding: 'var(--spacing-xl)' }} className="container">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contacts" element={<ContactsPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </BrowserRouter>
        </ThemeProvider>
      </ModalProvider>
    </CartProvider>
  );
}
