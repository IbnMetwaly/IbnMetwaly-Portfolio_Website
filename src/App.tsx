import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import './i18n';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Awards = React.lazy(() => import('./pages/Awards'));
const Certifications = React.lazy(() => import('./pages/Certifications'));
const Skills = React.lazy(() => import('./pages/Skills'));
const Contact = React.lazy(() => import('./pages/Contact'));

function NotFound() {
  const { i18n } = useTranslation();
  const arabic = i18n.language === 'ar';
  useEffect(() => {
    document.title = arabic ? 'الصفحة غير موجودة | خالد متولي' : 'Page not found | Khalid Metwaly';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [arabic]);
  return (
    <section className="pt-40 pb-24 px-6 text-center">
      <p className="text-hero-mobile md:text-hero font-bold text-primary-600 dark:text-primary-400">404</p>
      <h1 className="text-h2-mobile md:text-h2 font-bold mb-4">{arabic ? 'الصفحة غير موجودة' : 'Page not found'}</h1>
      <p className="mb-8">{arabic ? 'عذرًا، لم نتمكن من العثور على هذه الصفحة.' : 'Sorry, we could not find that page.'}</p>
      <Link className="inline-block px-6 py-3 rounded-md bg-primary-600 text-white font-semibold" to="/">{arabic ? 'العودة إلى الرئيسية' : 'Return home'}</Link>
    </section>
  );
}

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-lg py-2xl text-neutral-600 dark:text-neutral-300" role="status" aria-live="polite">
      Loading page…
    </div>
  );
}

function AppContent() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set document direction based on language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Router>
      <div className="min-h-screen bg-neutral-50 dark:bg-background-dark-page text-neutral-900 dark:text-neutral-100 transition-colors duration-normal">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:bg-white focus:text-neutral-900 focus:p-3">{i18n.language === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}</a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/philosophy" element={<Navigate to="/about#philosophy" replace />} />
              <Route path="/journey" element={<Navigate to="/about#journey" replace />} />
              <Route path="/impact" element={<Navigate to="/about#impact" replace />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Analytics />
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
