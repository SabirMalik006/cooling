import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './animations/gsap';
import useScrollToHash from './hooks/useScrollToHash';
import LenisProvider, { useLenisRef } from './components/layout/LenisProvider';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactUsPage from './pages/ContactUsPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import ServicesPage from './pages/ServicesPage';
import ServiceCategoryPage from './pages/ServiceCategoryPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AdminPage from './pages/AdminPage';
import LegalPage from './pages/LegalPage';

function RoutesWithScroll() {
  const lenisRef = useLenisRef();
  useScrollToHash(lenisRef);

  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {!isAdmin && <Header />}
      <main id="main">
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:categorySlug" element={<ServiceCategoryPage />} />
          <Route path="/services/:categorySlug/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 400);
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <BrowserRouter>
      <LenisProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RoutesWithScroll />
      </LenisProvider>
    </BrowserRouter>
  );
}
