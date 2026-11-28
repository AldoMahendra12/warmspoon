import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

export const Footer: React.FC = () => {
  const { brand, footer } = SITE_CONFIG;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="brand footer-brand" aria-label="Warmspoon home">
              <img
                src={brand.logoCreamSrc}
                alt={brand.logoAlt}
                width={235}
                height={52}
              />
            </Link>
            <p className="footer-tagline">{brand.tagline}</p>
          </div>

          <div className="footer-cols">
            {footer.columns.map((column) => (
              <div key={column.heading} className="footer-col">
                <strong className="footer-col-heading">{column.heading}</strong>
                {column.links.map((link) => {
                  const target = link.href.startsWith('#')
                    ? `/${link.href}`
                    : link.href;
                  return (
                    <Link key={link.label} to={target}>
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>{brand.copyright}</span>
          <span className="footer-disclaimer">{brand.disclaimer}</span>
        </div>

        {brand.illustrationNote ? (
          <p className="footer-illustration-note">{brand.illustrationNote}</p>
        ) : null}
      </div>
    </footer>
  );
};
