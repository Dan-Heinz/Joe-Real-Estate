import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Regions from './pages/Regions';
import NotFound from './pages/NotFound';

function ScrollToLocation() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let attempts = 0;
      let rafId;

      const scrollToTarget = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts < 10) {
          attempts += 1;
          rafId = window.requestAnimationFrame(scrollToTarget);
        }
      };

      rafId = window.requestAnimationFrame(scrollToTarget);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash, key]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToLocation />
      <div className="bg-surface flex flex-col min-h-screen">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/regions" element={<Regions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
