'use client';

import { useEffect } from 'react';

/** Adds a small, once-only reveal as each page section enters the viewport. */
export function SectionReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('.hero, .section, .footer'),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    document.body.dataset.revealReady = 'true';
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      delete document.body.dataset.revealReady;
    };
  }, []);

  return null;
}
