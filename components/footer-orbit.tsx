'use client';

import { tiltScene } from './header-drafts';

export function FooterOrbit({ streams = false }: { streams?: boolean }) {
  return (
    <div
      className="footer-orbit"
      aria-hidden="true"
      onPointerMove={tiltScene}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--pointer-x');
        currentTarget.style.removeProperty('--pointer-y');
      }}
    >
      {streams && (
        <>
          <span className="stream-footer-dot stream-footer-dark" />
          <span className="stream-footer-dot stream-footer-light" />
        </>
      )}
      <div className="footer-sphere">
        <img className="animated-logo" src="/media/v1/brand-logo-dark.webp" alt="" width="98" height="98" />
      </div>
    </div>
  );
}
