import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { validateFreeBookSubmission } from '../utils/catalog';
import { CoverImage } from './CoverImage';
import { ArrowIcon } from './Icons';

interface FreeBookProps {
  onShowToast: (message: string) => void;
}

export const FreeBook: React.FC<FreeBookProps> = ({ onShowToast }) => {
  const cfg = SITE_CONFIG.freeBook;
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateFreeBookSubmission(email, honeypot);
    if (!result.ok) {
      setError(result.error);
      setSubmittedEmail(null);
      return;
    }

    setError(null);
    setSubmittedEmail(result.normalizedEmail);
    setEmail('');
    onShowToast(cfg.successBody);
  };

  return (
    <section id="free" className="wrap free-section">
      <div className="free-card stitch" data-reveal>
        <span className="tape free-tape-left" aria-hidden="true" />
        <span className="tape free-tape-right" aria-hidden="true" />

        <div className="free-grid">
          <div className="free-cover-col">
            <Link
              to={cfg.recipesLinkHref}
              className="free-cover-link"
              aria-label={`Explore ${cfg.cover.title}`}
            >
              <CoverImage
                product={cfg.cover}
                sizes="(max-width:900px) 220px, 320px"
                priority={false}
                decorative
              />
            </Link>
          </div>

          <div className="free-copy-col ruled">
            <span className="eyebrow">{cfg.eyebrow}</span>
            <h2>
              {cfg.headingLine1}
              <br />
              {cfg.headingLine2}
            </h2>
            <p className="free-paragraph">{cfg.paragraph}</p>

            {!submittedEmail ? (
              <form className="free-form" onSubmit={handleSubmit} noValidate>
                <span className="margin-note free-margin-note" aria-hidden="true">
                  {cfg.marginNote}
                </span>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="free-website">Leave this blank</label>
                  <input
                    id="free-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <label htmlFor="free-email" className="free-label">
                  {cfg.emailLabel}
                </label>
                <input
                  id="free-email"
                  name="email"
                  type="email"
                  required
                  className="free-input"
                  placeholder={cfg.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn free-submit">
                  <span>{cfg.submitLabel}</span>
                  <ArrowIcon />
                </button>
              </form>
            ) : null}

            <div aria-live="polite">
              {error ? <p className="free-status">{error}</p> : null}
              {submittedEmail ? (
                <div className="free-success">
                  <CoverImage
                    product={cfg.cover}
                    variant="thumb360"
                    className="free-success-thumb"
                    decorative
                  />
                  <div>
                    <h3>{cfg.successHeading}</h3>
                    <p>
                      {cfg.successBody} ({submittedEmail})
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            <p className="free-consent">
              {cfg.consentPrefix}
              <Link to={cfg.consentLinkHref} className="free-consent-link">
                {cfg.consentLinkLabel}
              </Link>
              .
            </p>

            <Link to={cfg.recipesLinkHref} className="link free-inside-link">
              <span>{cfg.recipesLinkLabel}</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
