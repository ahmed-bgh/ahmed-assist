'use client';

import type { PointerEvent } from 'react';

function moveLight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const target = event.currentTarget;
  const bounds = target.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  target.style.setProperty('--tilt-x', `${y * -32}deg`);
  target.style.setProperty('--tilt-y', `${x * 32}deg`);
  target.style.setProperty('--light-x', `${35 + x * 45}%`);
  target.style.setProperty('--light-y', `${24 + y * 35}%`);
}

export function BubbleButtonDrafts() {
  return (
    <main className="bubble-preview">
      <header>
        <a className="draft-brand" href="/">Ahmed Assist</a>
        <a href="/">Back to website</a>
      </header>
      <section aria-labelledby="bubble-title">
        <h1 id="bubble-title">The Bubble Button</h1>
        <p>Move over the bubble to tilt it. Press it to get in touch.</p>
        <div className="bubble-stage">
          <a className="bubble-cta" href="/#contact" aria-label="Tell me what you need" onPointerMove={moveLight}
            onPointerLeave={(event) => {
              for (const property of ['--tilt-x', '--tilt-y', '--light-x', '--light-y']) {
                event.currentTarget.style.removeProperty(property);
              }
            }}>
            <span className="bubble-float">
              <span className="bubble-sphere">
                <span className="bubble-label">Tell me what<br />you need</span>
              </span>
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
