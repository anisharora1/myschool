import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileActionBar from './MobileActionBar';
import ScrollToHash from './ScrollToHash';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <ScrollToHash />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-heading focus:font-bold focus:text-teal-deep focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-16 md:pt-20 outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
};

export default Layout;
