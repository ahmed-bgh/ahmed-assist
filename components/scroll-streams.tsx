'use client';

import { useEffect, useRef } from 'react';

export function ScrollStreams() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const page = svg?.parentElement;
    const reveal = svg?.querySelector('clipPath rect');
    if (!svg || !page || !reveal) return;
    const sections = [...page.querySelectorAll('#content > section:not(.home-orbit)')];
    const paths = [...svg.querySelectorAll<SVGPathElement>('.stream-ribbon')];
    const clearance = svg.querySelector('#stream-clearance');
    const protectedAreas = [...page.querySelectorAll(
      '.section > .wrap, .draft-copy, .draft-nav, .orbit-core, .orbit-card, .footer-main > :first-child, .footer-bottom, .footer-sphere',
    )];
    const holes = protectedAreas.map(() => {
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('fill', 'black');
      clearance?.append(rect);
      return rect;
    });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function paint() {
      frame = 0;
      if (!svg || !page || !reveal) return;
      const bounds = page.getBoundingClientRect();
      const width = bounds.width;
      const height = page.offsetHeight;
      const footer = page.querySelector('.footer');
      const footerOrbit = page.querySelector('.footer-orbit')?.getBoundingClientRect();
      const footerTop = footer?.getBoundingClientRect().top ?? bounds.bottom;
      const footerProgress = Math.min(1, Math.max(0, 1 - footerTop / window.innerHeight));
      const readHead = window.innerHeight * (.74 + .26 * footerProgress) - bounds.top;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      reveal.setAttribute('width', String(width));
      protectedAreas.forEach((area, index) => {
        const box = area.getBoundingClientRect();
        const hole = holes[index];
        const rightPadding = area.matches('.section > .wrap')
          ? parseFloat(getComputedStyle(area).paddingRight)
          : 0;
        hole.setAttribute('x', String(box.left - bounds.left - 6));
        hole.setAttribute('y', String(box.top - bounds.top - 6));
        hole.setAttribute('width', String(box.width + 12 - rightPadding));
        hole.setAttribute('height', String(box.height + 12));
      });
      paths.forEach((path, index) => {
        const start = page.querySelector(index ? '.orbit-scene .dot-one' : '.orbit-scene .dot-three')?.getBoundingClientRect();
        const end = page.querySelector(index ? '.stream-footer-light' : '.stream-footer-dark')?.getBoundingClientRect();
        if (!start || !end) return;
        const startY = start.top + start.height / 2 - bounds.top;
        const endY = end.top + end.height / 2 - bounds.top;
        const startX = start.left + start.width / 2 - bounds.left;
        const endX = end.left + end.width / 2 - bounds.left;
        const landingY = footerTop - bounds.top - 12;
        const gutter = Math.min(width * .15, 240);
        const edgeSpace = width <= 650 ? 16 : 26;
        const knots = [{ x: startX, y: startY, spread: 1 }];
        sections.forEach((section, sectionIndex) => {
          const rect = section.getBoundingClientRect();
          const top = rect.top - bounds.top;
          const size = rect.height;
          // Stable variation per section keeps the same bends when scrolling in reverse.
          const rhythm = .5 + .5 * Math.sin(sectionIndex * 9.13);
          const add = (y: number, spread: number, inward = 0) => {
            if (y <= knots[knots.length - 1].y || y >= landingY) return;
            const gap = 3;
            const rightBank = width - 3 - inward;
            const x = rightBank - spread - (index ? 2 * spread + gap : 0);
            knots.push({ x, y, spread });
          };
          add(top, gutter * .07);
          // The section break leaves room for a wide pool across the background.
          add(top + Math.min(22, size * .06), width * (.10 + rhythm * .12));
          const edgeSpread = (edgeSpace - 3 - 3) / 4;
          add(top + Math.min(52, size * .13), edgeSpread);
          add(top + size * .46, edgeSpread * (.75 + rhythm * .25));
          add(top + size * .9, edgeSpread * .65);
        });
        if (landingY > knots[knots.length - 1].y) {
          const approachX = width - (index ? 11 : 5);
          knots.push({ x: approachX, y: landingY, spread: 1 });
          const turnY = (footerOrbit?.top ?? end.top) - bounds.top;
          if (turnY > landingY && turnY < endY) {
            knots.push({ x: approachX, y: turnY, spread: 1 });
          }
        }
        knots.push({ x: endX, y: endY, spread: 1 });
        const edge = (side: number, reverse = false) => {
          const points = reverse ? [...knots].reverse() : knots;
          const x = (point: typeof points[number]) => point.x + side * point.spread;
          return points.reduce((d, point, i) => {
            if (i === 0) return `${reverse ? 'L' : 'M'} ${x(point)} ${point.y}`;
            const previous = points[i - 1];
            const bend = (point.y - previous.y) * .48;
            return `${d} C ${x(previous)} ${previous.y + bend}, ${x(point)} ${point.y - bend}, ${x(point)} ${point.y}`;
          }, '');
        };
        path.setAttribute('d', `${edge(-1)} ${edge(1, true)} Z`);
      });
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      reveal.setAttribute('height', String(reducedMotion.matches || atBottom ? height : Math.max(0, readHead)));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(page);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    page.addEventListener('pointermove', schedule, { passive: true });
    page.addEventListener('transitionend', schedule);
    reducedMotion.addEventListener('change', schedule);
    schedule();
    return () => {
      observer.disconnect();
      holes.forEach((hole) => hole.remove());
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      page.removeEventListener('pointermove', schedule);
      page.removeEventListener('transitionend', schedule);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <svg ref={ref} className="scroll-streams" aria-hidden="true">
      <defs>
        <clipPath id="stream-reveal"><rect width="100%" height="0" /></clipPath>
        <mask id="stream-clearance" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="white" />
        </mask>
        <linearGradient id="stream-violet" x1="0%" x2="100%" y2="0%">
          <stop stopColor="#f3ddfb" stopOpacity=".09" />
          <stop offset=".54" stopColor="#cab8f2" stopOpacity=".26" />
          <stop offset=".82" stopColor="#a395de" stopOpacity=".34" />
          <stop offset="1" stopColor="#8070c5" stopOpacity=".16" />
        </linearGradient>
        <linearGradient id="stream-white" x1="0%" x2="100%" y2="0%">
          <stop stopColor="#e9fffa" stopOpacity=".07" />
          <stop offset=".54" stopColor="#fff" stopOpacity=".23" />
          <stop offset=".82" stopColor="#d9f7f4" stopOpacity=".33" />
          <stop offset="1" stopColor="#c9e7e5" stopOpacity=".14" />
        </linearGradient>
      </defs>
      <g clipPath="url(#stream-reveal)" mask="url(#stream-clearance)">
        <path className="stream-ribbon stream-violet" />
        <path className="stream-ribbon stream-pearl" />
      </g>
    </svg>
  );
}
