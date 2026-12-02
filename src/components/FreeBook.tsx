import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { subscribe } from '../lib/subscribe';
import { validateFreeBookSubmission, verifyPdfResponse } from '../utils/catalog';
import { CoverImage } from './CoverImage';
import { ArrowIcon } from './Icons';

interface FreeBookProps {
  onShowToast: (message: string) => void;
}

export const FreeBook: React.FC<FreeBookProps> = ({ onShowToast }) => {
  const cfg = SITE_CONFIG.freeBook;
  const subscribeEnabled = SITE_CONFIG.subscribeEnabled;
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSucceeded, setIsSucceeded] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (isSucceeded) {
      successHeadingRef.current?.focus();
    }
  }, [isSucceeded]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Honeypot filled: simulate success without downloading or subscribing
    if (honeypot.trim().length > 0) {
      setError(null);
      setEmail('');
      setHoneypot('');
      setIsSucceeded(true);
      return;
    }

    const result = validateFreeBookSubmission(email, '');
    if (!result.ok) {
      setError(result.error);
      setIsSucceeded(false);
      inputRef.current?.focus();
      return;
    }

    // 1. Loading state
    setError(null);
    setIsSubmitting(true);

    // 2. Fire optional subscribe request without blocking or gating download
    if (subscribeEnabled) {
      void subscribe(result.normalizedEmail).catch((err) => {
        console.warn(
          'Subscribe request failed:',
          err instanceof Error ? err.message : 'unknown error'
        );
      });
    }

    // 3. Fetch and verify PDF before triggering object-URL download & success state
    let objectUrl: string | null = null;
    try {
      const response = await fetch(cfg.pdf.href, { method: 'GET' });
      const contentType = response.headers.get('content-type');
      const blob = response.ok ? await response.blob() : null;
      const check = verifyPdfResponse(
        response.ok,
        response.status,
        contentType,
        blob ? blob.size : 0
      );

      if (!check.ok) {
        console.warn('Free cookbook download unavailable:', check.reason);
        setError(
          "The download isn't available right now. Please try again in a minute."
        );
        setIsSucceeded(false);
        return;
      }

      if (!blob) {
        setError(
          "The download isn't available right now. Please try again in a minute."
        );
        setIsSucceeded(false);
        return;
      }

      objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = cfg.pdf.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();

      // 4. Show success state
      setEmail('');
      setIsSucceeded(true);
      onShowToast('Pull Up a Chair is downloading.');
    } catch (err) {
      console.warn(
        'Free cookbook download unavailable:',
        err instanceof Error ? err.message : 'network error'
      );
      setError(
        "The download isn't available right now. Please try again in a minute."
      );
      setIsSucceeded(false);
    } finally {
      if (objectUrl) {
        const urlToRevoke = objectUrl;
        window.setTimeout(() => URL.revokeObjectURL(urlToRevoke), 1000);
      }
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSucceeded(false);
    setError(null);
    setEmail('');
    setHoneypot('');
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const consentPrefix = subscribeEnabled
    ? cfg.consentSubscribePrefix
    : cfg.consentInstantPrefix;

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

            {!isSucceeded ? (
              <form className="free-form" onSubmit={handleSubmit} noValidate>
                <span className="margin-note free-margin-note" aria-hidden="true">
                  {cfg.marginNote}
                </span>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="free-company">Company</label>
                  <input
                    id="free-company"
                    name="company"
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
                  ref={inputRef}
                  id="free-email"
                  name="email"
                  type="email"
                  required
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'free-email-error' : undefined}
                  className="free-input"
                  placeholder={cfg.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                />
                {error ? (
                  <p id="free-email-error" className="free-status" role="alert">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="btn free-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="free-spinner" aria-hidden="true" />
                      <span>{cfg.submittingLabel}</span>
                    </>
                  ) : (
                    <>
                      <span>{cfg.submitLabel}</span>
                      <ArrowIcon />
                    </>
                  )}
                </button>
              </form>
            ) : null}

            <div aria-live="polite">
              {isSucceeded ? (
                <div className="free-success">
                  <div className="free-success-header">
                    <CoverImage
                      product={cfg.cover}
                      variant="thumb360"
                      className="free-success-thumb"
                      decorative
                    />
                    <div>
                      <h3 ref={successHeadingRef} tabIndex={-1}>
                        {cfg.successHeading}
                      </h3>
                      <p>{cfg.successBody}</p>
                    </div>
                  </div>

                  <a
                    href={cfg.pdf.href}
                    download={cfg.pdf.filename}
                    target="_blank"
                    rel="noopener"
                    className="btn free-download-btn"
                  >
                    <span>{cfg.fallbackCtaLabel}</span>
                    <ArrowIcon />
                  </a>

                  <p className="free-iphone-note">{cfg.iphoneNote}</p>

                  <button
                    type="button"
                    className="free-reset-btn"
                    onClick={handleReset}
                  >
                    {cfg.resetLabel}
                  </button>
                </div>
              ) : null}
            </div>

            <p className="free-consent">
              {consentPrefix}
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
