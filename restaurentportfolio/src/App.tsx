import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { initSmoothScroll } from '@/lib/lenis';
import Navbar from '@/components/layout/Navbar';

import Footer from '@/components/layout/Footer';
import PageLoader, { ScrollProgress } from '@/components/layout/PageLoader';
import { CustomCursor } from '@/components/common/StickyMobileCTA';

// Pages — lazy loaded for performance
import { lazy, Suspense } from 'react';

const Home = lazy(() => import('@/pages/Home'));
const RestaurantHome = lazy(() => import('@/pages/RestaurantHome'));
const ShakePlus = lazy(() => import('@/pages/ShakePlus'));
const Sakhdi = lazy(() => import('@/pages/Sakhdi'));
const TwoLakhCampaign = lazy(() => import('@/pages/TwoLakhCampaign'));
const TrendingContent = lazy(() => import('@/pages/TrendingContent'));
const Capabilities = lazy(() => import('@/pages/Capabilities'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Page-level loading fallback
function PageFallback() {
  return (
    <div
      style={{
        minHeight: '50vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#F9F6F0',
      }}
      aria-label="Loading"
    >
      <div className="loader-dots">
        <div className="loader-dot" />
        <div className="loader-dot" />
        <div className="loader-dot" />
      </div>
    </div>
  );
}

function AppLayout() {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);

  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            {/* Homepage */}
            <Route path="/" element={<Home />} />

            {/* Restaurant vertical */}
            <Route path="/work/restaurant" element={<RestaurantHome />} />
            <Route path="/work/shakeplus" element={<ShakePlus />} />
            <Route path="/work/sakhdi" element={<Sakhdi />} />
            <Route path="/work/2-lakh-one-day" element={<TwoLakhCampaign />} />
            <Route path="/work/trending-content" element={<TrendingContent />} />

            {/* Legacy /case-study/ aliases — backward compat for WhatsApp shared links */}
            <Route path="/case-study/2-lakh-one-day" element={<Navigate to="/work/2-lakh-one-day" replace />} />
            <Route path="/case-study/trending-content" element={<Navigate to="/work/trending-content" replace />} />

            {/* Legacy /work/ html-based aliases */}
            <Route path="/work" element={<Navigate to="/work/restaurant" replace />} />

            {/* Studio pages */}
            <Route path="/capabilities" element={<Capabilities />} />
            <Route path="/services" element={<Navigate to="/capabilities" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F9F6F0' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-text-meta)', marginBottom: '16px' }}>
                    NOT FOUND
                  </span>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(3rem,8vw,6rem)', color: 'var(--color-text-primary)', marginBottom: '32px' }}>
                    404
                  </h1>
                  <a href="/" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--color-text-primary)', borderBottom: '1px solid rgba(26,23,20,0.25)', paddingBottom: '2px' }}>
                    Return home →
                  </a>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {/* WhatsApp sticky */}
      <div id="whatsapp-sticky" aria-label="Chat on WhatsApp">
        <a
          href="https://wa.me/917296902012?text=Hi%203dotcreatives!%20I'd%20like%20to%20discuss%20a%20restaurant%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}
