'use client';

import { useEffect, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import './orbital-art.css';

const slots = ['about', 'contact', 'faq', 'review'];
const options = ['Pearl glass', 'Frosted jade', 'Opal porcelain'];
const shapes = [
  [
    "M82 88h76v60H82z M105 109a15 15 0 1 0 30 0a15 15 0 1 0-30 0 M98 143q22-28 44 0",
    "M76 92h88v58H76z M77 93l43 34 43-34",
    "M80 78h55a8 8 0 0 1 8 8v35a8 8 0 0 1-8 8h-29l-19 15v-15h-7a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8z M99 96a10 10 0 1 1 15 9q-6 3-6 8m0 7h.1 M151 107h9a8 8 0 0 1 8 8v27a8 8 0 0 1-8 8h-3v13l-16-13h-21a8 8 0 0 1-8-8v-4 M131 137l6 6 13-13",
    "M76 90h79v57H76z M76 103h79 M146 134a19 19 0 1 0 0 .1 M160 149l14 14"
  ],
  [
    "M120 78l41 16v28q-5 25-41 41-36-16-41-41V94z M103 120l12 12 23-27",
    "M74 119l92-34-29 70-18-22-21 18 3-23z M101 128l65-43",
    "M81 91h68v46H81z M98 105h36m-36 13h23 M91 148h69V99",
    "M79 145l37-52 44 52z M98 145l39-54 35 54z M109 117h35"
  ],
  [
    "M120 85v71m-39-59q24-12 39 6 15-18 39-6v52q-25-10-39 7-14-17-39-7z",
    "M85 97q17-22 35 0 18-22 35 0 15 22-35 58-50-36-35-58z",
    "M91 109a29 29 0 0 1 58 0q0 14-16 29h-26q-16-15-16-29z M108 148h24m-19 9h14",
    "M120 80l12 28 30 12-30 12-12 28-12-28-30-12 30-12z M151 83v18m-9-9h18"
  ]
];

export function CompanionDrafts({ showOptions = true }: { showOptions?: boolean }) {
  const [option, setOption] = useState(0);
  const [mounts, setMounts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounts(slots.map(slot => document.getElementById(`art-${slot}`)).filter((node): node is HTMLElement => !!node));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let frame = 0;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const paint = () => {
      frame = 0;
      mounts.forEach(mount => {
        const { top, height } = mount.getBoundingClientRect();
        const offset = Math.max(-1, Math.min(1, (innerHeight / 2 - top - height / 2) / (innerHeight / 2)));
        mount.style.setProperty('--travel', motion.matches ? '0px' : `${offset * 24}px`);
        mount.style.setProperty('--turn', motion.matches ? '0deg' : `${offset * 22}deg`);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [mounts]);

  return (
    <>
      {showOptions && <fieldset className="orbital-options" aria-label="Artwork drafts">
        {options.map((name, index) => (
          <button key={name} type="button" title={name} aria-label={name}
            aria-pressed={option === index} onClick={() => setOption(index)} />
        ))}
      </fieldset>}
      {mounts.map((mount, beat) => createPortal(
        <OrbitalArt option={option} beat={beat} />, mount, mount.id,
      ))}
    </>
  );
}

function OrbitalArt({ option, beat }: { option: number; beat: number }) {
  const [energized, setEnergized] = useState(false);
  const id = `orbital-fill-${beat}`;
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const scene = event.currentTarget;
    const bounds = scene.getBoundingClientRect();
    scene.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 24}deg`);
    scene.style.setProperty('--tilt-y', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 32}deg`);
  };
  return (
    <div className="orbital-art" data-option={option} data-chapter={beat} data-energized={energized}
      onPointerMove={tilt} onPointerLeave={event => {
        event.currentTarget.style.removeProperty('--tilt-x');
        event.currentTarget.style.removeProperty('--tilt-y');
      }}>
      <div className="orbital-drift" aria-hidden="true">
        <div className="orbital-halo" />
        <div className="orbital-ring" />
        <div className="orbital-ring orbital-ring-cross" />
        <svg viewBox="0 0 240 240" className="orbital-emblem" focusable="false">
          <defs>
            <linearGradient id={id} x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#ffffff" />
              <stop offset="1" stopColor="#b2dadd" />
            </linearGradient>
          </defs>
          <path className="orbital-relief" d={shapes[option][beat]} />
          <path d={shapes[option][beat]} stroke={`url(#${id})`} />
        </svg>
        <i className="orbital-moon" /><i className="orbital-moon orbital-moon-small" />
      </div>
      <button className="orbital-interact" type="button"
        aria-label={`Expand the ${slots[beat]} illustration’s orbit`}
        aria-pressed={energized} onClick={() => setEnergized(value => !value)} />
    </div>
  );
}
