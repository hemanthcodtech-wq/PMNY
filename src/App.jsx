import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SplashScreen from './components/animations/SplashScreen';
import CustomCursor from './components/animations/CustomCursor';
import ScrollProgress from './components/animations/ScrollProgress';
import PageTransition from './components/animations/PageTransition';
import WhatsAppAssistant from './components/common/WhatsAppAssistant';
import MobileActionBar from './components/common/MobileActionBar';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Opportunities = lazy(() => import('./pages/Opportunities'));
const OpportunityDetails = lazy(() => import('./pages/OpportunityDetails'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Partnership = lazy(() => import('./pages/Partnership'));
const BusinessSupport = lazy(() => import('./pages/BusinessSupport'));
const Apply = lazy(() => import('./pages/Apply'));
const SuccessStories = lazy(() => import('./pages/SuccessStories'));
const Gallery = lazy(() => import('./pages/Gallery'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const FundingDisclaimer = lazy(() => import('./pages/FundingDisclaimer'));
const NotFound = lazy(() => import('./pages/NotFound'));

let lenisInstance = null;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#FAF8F2] text-[#081C3D] font-sora text-sm">
              Loading...
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/opportunities/:slug" element={<OpportunityDetails />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/partnership" element={<Partnership />} />
            <Route path="/business-support" element={<BusinessSupport />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faqs" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route path="/funding-disclaimer" element={<FundingDisclaimer />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    lenisInstance = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <SplashScreen />
        <CustomCursor />
        <ScrollProgress />
        <Header />
        <main>
          <AnimatedRoutes />
        </main>
        <Footer />
        <WhatsAppAssistant />
        <MobileActionBar />
      </BrowserRouter>
    </HelmetProvider>
  );
}
