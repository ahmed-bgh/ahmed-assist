'use client';

import { useEffect } from 'react';

export function AnimatedFavicon() {
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][href="/media/v1/brand-logo-dark.webp"]');
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!icon || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const originalHref = icon.href;
    const logo = new Image();
    canvas.width = canvas.height = 64;

    function drawFrame() {
      if (!context || !icon) return;
      const offset = reducedMotion.matches ? 0 : 3 * Math.sin(Date.now() / 650);
      context.clearRect(0, 0, 64, 64);
      context.fillStyle = '#e9fffa';
      context.beginPath();
      context.roundRect(0, 0, 64, 64, 14);
      context.fill();
      const width = 58 * logo.naturalWidth / logo.naturalHeight;
      context.drawImage(logo, (64 - width) / 2, 3 + offset, width, 58);
      icon.href = canvas.toDataURL('image/png');
    }

    let timer: number | undefined;
    function syncAnimation() {
      window.clearInterval(timer);
      if (!logo.complete || !logo.naturalWidth || document.hidden) return;
      drawFrame();
      if (!reducedMotion.matches) timer = window.setInterval(drawFrame, 160);
    }

    logo.onload = syncAnimation;
    logo.src = originalHref;
    reducedMotion.addEventListener('change', syncAnimation);
    document.addEventListener('visibilitychange', syncAnimation);
    return () => {
      window.clearInterval(timer);
      logo.onload = null;
      reducedMotion.removeEventListener('change', syncAnimation);
      document.removeEventListener('visibilitychange', syncAnimation);
      icon.href = originalHref;
    };
  }, []);

  return null;
}
