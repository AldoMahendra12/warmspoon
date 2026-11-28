import { useEffect } from 'react';

/**
 * Observes elements with `[data-reveal]` and adds `.is-revealed` once they enter
 * or sit above the viewport. Also watches DOM mutations so filtered/re-mounted
 * cards (e.g. shelf mood filters) reveal immediately instead of staying hidden.
 */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const revealAllVisible = (
      els: HTMLElement[],
      observer?: IntersectionObserver
    ) => {
      const vh = window.innerHeight || 900;
      for (const el of els) {
        if (el.classList.contains('is-revealed')) continue;
        const rect = el.getBoundingClientRect();
        if (prefersReduced || rect.top < vh * 1.02) {
          el.classList.add('is-revealed');
          observer?.unobserve(el);
        } else {
          observer?.observe(el);
        }
      }
    };

    const getTargets = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      getTargets().forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    revealAllVisible(getTargets(), observer);

    const onScroll = () => {
      revealAllVisible(getTargets(), observer);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const mutationObserver = new MutationObserver(() => {
      revealAllVisible(getTargets(), observer);
    });
    const root = document.getElementById('main') ?? document.body;
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [routeKey]);
}
