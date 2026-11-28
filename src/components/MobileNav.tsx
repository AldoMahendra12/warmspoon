import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  return (
    <nav
      id="mobile-nav"
      className={isOpen ? 'mobile-nav is-open' : 'mobile-nav'}
      aria-label="Mobile navigation"
      hidden={!isOpen}
    >
      {SITE_CONFIG.nav.mobile.map((item) => {
        const target = item.href.startsWith('#') ? `/${item.href}` : item.href;
        return (
          <Link key={item.label} to={target} onClick={onClose}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};
