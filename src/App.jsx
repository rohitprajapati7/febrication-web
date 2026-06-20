import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import InquiryButton from './components/InquiryButton';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const MachineryPage = lazy(() => import('./pages/MachineryPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

// Scroll to top on route change
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Determine if current page is admin (no header/footer)
function AppLayout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <ScrollReset />
      {!isAdmin && <Header />}
      <main>
        <Suspense fallback={<div className="min-h-screen bg-navy-900 flex items-center justify-center"><div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/machinery" element={<MachineryPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen bg-navy-900 flex items-center justify-center text-center px-4">
                <div>
                  <div className="font-heading text-8xl font-black text-orange-500 mb-4">404</div>
                  <h1 className="font-heading text-4xl font-black text-white mb-4">Page Not Found</h1>
                  <p className="text-steel-400 mb-8">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-orange">Go Home</a>
                </div>
              </div>
            } />
          </Routes>
        </Suspense>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppButton />}
      {!isAdmin && <InquiryButton />}
      {!isAdmin && <ScrollToTop />}
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {loading && <LoadingScreen />}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0f2040',
              color: '#e2e8f0',
              border: '1px solid rgba(255,107,43,0.2)',
            },
          }}
        />
        <AppLayout />
      </BrowserRouter>
    </HelmetProvider>
  );
}
