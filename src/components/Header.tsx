import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { BagIcon, MenuIcon } from './Icons';
import { MobileNav } from './MobileNav';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

export const Header: React.FC<HeaderProps> = ({ bagCount, onOpenBag }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const updateHeaderHeight = () => {
      const h = Math.round(node.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--header-h', `${h}px`);
    };

    updateHeaderHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateHeaderHeight);
      return () => window.removeEventListener('resize', updateHeaderHeight);
    }

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <div className="wrap header-wrap nav-row">
        <nav className="main-nav" aria-label="Main navigation">
          {SITE_CONFIG.nav.desktop.map((item) => {
            const target = item.href.startsWith('#') ? `/${item.href}` : item.href;
            return (
              <Link key={item.label} to={target}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link to="/" className="brand" aria-label="Warmspoon home">
          <img
            src={SITE_CONFIG.brand.logoNavySrc}
            alt={SITE_CONFIG.brand.logoAlt}
            width={198}
            height={44}
          />
        </Link>

        <div className="nav-right">
          <button
            type="button"
            className="bag-btn"
            onClick={onOpenBag}
            aria-label={`Bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
          >
            <BagIcon />
            <span className="bag-label">Bag</span>
            <span className="bag-badge" aria-hidden="true">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            className="hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
};
