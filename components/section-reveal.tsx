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

    // Give the initial hidden state one paint before observing. Without this
    // frame, sections already in view can receive their visible class before
    // the browser has a chance to animate from the starting position.
    document.body.dataset.revealReady = 'true';
    const frame = window.requestAnimationFrame(() => {
      sections.forEach((section) => observer.observe(section));
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      delete document.body.dataset.revealReady;
    };
  }, []);

  return null;
}
