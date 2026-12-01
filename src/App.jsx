import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import ErrorBoundary from './components/common/ErrorBoundary';
import ScrollToTop from './components/navigation/ScrollToTop';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/Home/HomePage';

const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const ProductsPage = lazy(() => import('./pages/Products/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetails/ProductDetailsPage'));
const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'));
const IndustriesPage = lazy(() => import('./pages/Industries/IndustriesPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="border border-[#D5DCE4] bg-[#F6F7F9] p-6 font-mono text-xs uppercase tracking-widest text-[#475569]">
        Loading ASU Automations View...
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <MainLayout>
            <AnimatedRoutes />
          </MainLayout>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
