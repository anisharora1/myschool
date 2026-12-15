import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaPhoneAlt } from 'react-icons/fa';
import { navLinks, site } from '../data/site';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-teal shadow-[var(--shadow-nav)] border-b-2 border-gold/40">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 rounded-full pr-2 focus-visible:outline-3 focus-visible:outline-gold"
        >
          <img
            src="/schoollogo.webp"
            alt={`${site.name} logo`}
            width={44}
            height={44}
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-gold object-cover shadow-sm"
          />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-base sm:text-lg font-extrabold tracking-wide text-white">
              {site.shortName}
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold-text">
              {site.locationShort}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center rounded-full px-3 py-2 text-sm font-heading font-bold whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'bg-gold text-teal-deep shadow-sm'
                      : 'text-white/95 hover:bg-white/15 hover:text-gold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Quick Call CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={`tel:${site.phone}`}
            className="inline-flex items-center gap-2 rounded-full bg-cta px-4 py-2 text-sm font-heading font-bold text-white shadow-sm hover:bg-cta-hover transition-colors duration-200 whitespace-nowrap"
          >
            <FaPhoneAlt className="text-xs" aria-hidden="true" />
            <span>Call Us</span>
          </a>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-teal-dark text-white hover:bg-white/15 transition-colors cursor-pointer"
        >
          {isOpen ? <HiX size={24} aria-hidden="true" /> : <HiMenu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-teal-dark border-t border-white/15 shadow-xl"
        >
          <ul className="mx-auto max-w-7xl flex flex-col gap-1 px-4 py-4">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center rounded-xl px-4 py-3 text-base font-heading font-bold transition-colors ${
                      isActive
                        ? 'bg-gold text-teal-deep'
                        : 'text-white hover:bg-white/10 hover:text-gold'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 mt-1 border-t border-white/15">
              <a
                href={`tel:${site.phone}`}
                className="flex items-center justify-center gap-2 rounded-full bg-cta px-4 py-3 text-base font-heading font-bold text-white hover:bg-cta-hover transition-colors"
              >
                <FaPhoneAlt aria-hidden="true" />
                <span>Call {site.phoneDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
