import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HOMESMART_URL } from '../../seo/metadata';
import { MenuIcon, CloseIcon } from '../ui/Icons';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  const isHome = pathname === '/' && !hash;
  const isRegions = pathname === '/regions' || pathname === '/regions/';

  const navLinkClass = (active) =>
    active
      ? 'text-primary font-label font-semibold relative after:content-[""] after:block after:h-0.5 after:bg-primary after:mt-0.5 after:rounded-full'
      : 'text-on-surface/70 hover:text-primary transition-colors font-label font-medium';

  return (
    <header className="fixed top-0 w-full z-50 bg-[#fafaf5]/85 backdrop-blur-md border-b border-primary/5">
      <nav
        aria-label="Primary navigation"
        className="flex justify-between items-center px-6 md:px-8 py-5 max-w-7xl mx-auto"
      >
        <Link
          to="/"
          className="text-xl md:text-2xl font-headline font-bold text-primary uppercase tracking-widest"
        >
          Joe Prindle
        </Link>

        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          <Link className={navLinkClass(isHome)} to="/">
            Home
          </Link>
          <Link className={navLinkClass(isRegions)} to="/regions/">
            Areas Served
          </Link>
          <a
            className="text-on-surface/70 hover:text-primary transition-colors font-label font-medium"
            href={HOMESMART_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Properties
          </a>
          <Link
            className={navLinkClass(pathname === '/' && hash === '#about')}
            to="/#about"
          >
            About
          </Link>
          <Link
            className={navLinkClass(pathname === '/' && hash === '#services')}
            to="/#services"
          >
            Services
          </Link>
          <Link
            to="/#contact"
            className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold tracking-tight active:scale-95 duration-200 transition-all text-center"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden text-primary p-2 rounded-lg hover:bg-primary/5 transition-colors"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#fafaf5]/95 backdrop-blur-md border-t border-primary/10 px-6 py-6 shadow-sm"
        >
          <div className="flex flex-col space-y-4">
            <Link
              className={`font-label py-2 transition-colors ${
                isHome ? 'text-primary font-semibold' : 'text-on-surface font-medium hover:text-primary'
              }`}
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              className={`font-label py-2 transition-colors ${
                isRegions ? 'text-primary font-semibold' : 'text-on-surface font-medium hover:text-primary'
              }`}
              to="/regions/"
              onClick={() => setMenuOpen(false)}
            >
              Areas Served
            </Link>
            <a
              className="text-on-surface font-label font-medium py-2 hover:text-primary transition-colors"
              href={HOMESMART_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Properties
            </a>
            <Link
              className="text-on-surface font-label font-medium py-2 hover:text-primary transition-colors"
              to="/#about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              className="text-on-surface font-label font-medium py-2 hover:text-primary transition-colors"
              to="/#services"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold tracking-tight text-center mt-2"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
