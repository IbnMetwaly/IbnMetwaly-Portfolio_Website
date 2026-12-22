import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Analytics } from '@vercel/analytics/react';
import { applyDesign } from './lib/apply-design';
import { ThemeProvider } from './context/ThemeContext';
import './i18n';
import './portfolio.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

const Profile = React.lazy(() => import('./pages/Profile'));
const Impact = React.lazy(() => import('./pages/Impact'));

const targets: Record<string,string> = {
  '/about':'about', '/philosophy':'philosophy', '/journey':'journey',
  '/skills':'skills', '/contact':'contact', '/certifications':'certifications',
  '/awards':'recognition'
};

function Portfolio(){
  const {pathname,hash,key} = useLocation();
  const path = pathname.replace(/\/+$/, '').toLowerCase();
  const id = hash === '#story' ? 'about' : hash.slice(1) || targets[path] || 'content';
  const impact = path === '/impact' || path === '/awards' || id === 'impact' || id === 'recognition' || id === 'testimonials';
  React.useLayoutEffect(()=>{
    const target = document.getElementById(id) || document.getElementById('content');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'start'});
  },[key,id]);
  return impact ? <Impact/> : <Profile/>;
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

  React.useLayoutEffect(() => applyDesign(i18n.language.startsWith('ar')), [i18n.language]);

  useEffect(() => {
    // Set document direction based on language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Router>
      <div className="pf-site min-h-screen">
        <Navigation />
        <main id="content" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Routes><Route path="*" element={<Portfolio />} /></Routes>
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
