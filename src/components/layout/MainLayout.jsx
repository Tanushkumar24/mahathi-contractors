import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';

export default function MainLayout() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="studio-site min-h-screen overflow-x-clip relative w-full">
      {!reducedMotion && <motion.div aria-hidden="true" className="page-progress" style={{ scaleX: scrollYProgress }} />}
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <motion.div key={pathname} initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
