'use client';

import { useState, type PointerEvent, type ReactNode } from 'react';

const fitCall =
  'https://wa.me/212604008205?text=Hi%20Ahmed%2C%20I%27d%20like%20to%20request%20a%2015-minute%20fit%20call.';

const drafts = [
  { id: 1, name: 'Orbital Workspace', note: 'Expressive · dimensional · memorable' },
  { id: 2, name: 'Glass Command Center', note: 'Polished · practical · reassuring' },
  { id: 3, name: 'Calm Digital Portal', note: 'Editorial · warm · premium' },
];

function HeroCopy({ compact = false, showEyebrow = true, live = false }: {
  compact?: boolean;
  showEyebrow?: boolean;
  live?: boolean;
}) {
  return (
    <div className={`draft-copy${compact ? ' draft-copy-compact' : ''}`}>
      {showEyebrow && (
        <p className="draft-eyebrow">
          <span aria-hidden="true" /> Website and digital support
        </p>
      )}
      <h1>{live ? 'Website design and digital support for small teams' : <>Your digital work,<br />made lighter.</>}</h1>
      <p className="draft-intro">
        {live
          ? 'I’m Ahmed. I build and update websites for nonprofits, consultants, and small businesses. I also help with admin tasks, Google Workspace, and automating repetitive work.'
          : 'Thoughtful websites, smoother systems, and dependable support for mission-driven and expert-led teams.'}
      </p>
      <div className="draft-actions">
        <a className="draft-button draft-button-primary" href={live ? '#contact' : '#draft-review'}>
          {live ? 'Tell me what you need' : 'Get a free website review'}
        </a>
        <a className="draft-button draft-button-quiet" href={live ? '#selected-work' : fitCall}>
          {live ? 'See my work' : 'Book a 15-minute fit call'}
        </a>
      </div>
      <p className="draft-proof">
        <span aria-hidden="true">✓</span> {live ? 'You’ll work directly with me, from first questions through delivery.' : 'Available seven days a week'}
      </p>
    </div>
  );
}

export function DraftNav({ live = false, darkLogo = false }: {
  live?: boolean;
  darkLogo?: boolean;
}) {
  return (
    <header className={live ? 'draft-nav site-nav' : 'draft-nav'}>
      <a className="draft-brand" href="/" aria-label="Ahmed Assist home">
        <img
          className="animated-logo"
          src={live || darkLogo ? '/media/v1/brand-logo-dark.webp' : '/brand-logo-light.png'}
          alt=""
          width="54"
          height="54"
        />
        <span>Ahmed Assist</span>
      </a>
      <nav aria-label={live ? 'Main navigation' : 'Concept navigation'}>
        <a href={live ? '/#services' : '#services'}>Services</a>
        <a href={live ? '/#selected-work' : '#work'}>Work</a>
        <a href={live ? '/#about' : '#about'}>About</a>
        {live && <a href="/#process">How it works</a>}
        <a className="draft-nav-contact" href={live ? '/#contact' : '#draft-review'}>{live ? 'Contact' : 'Let’s talk'}</a>
      </nav>
      {live && (
        <details className="mobile-nav">
          <summary>Menu <span aria-hidden="true">+</span></summary>
          <nav aria-label="Mobile navigation">
            <a href="/#services">Services</a>
            <a href="/#selected-work">Work</a>
            <a href="/#packages">Starting points</a>
            <a href="/#about">About</a>
            <a href="/#process">How it works</a>
            <a href="/#contact">Contact</a>
          </nav>
        </details>
      )}
    </header>
  );
}

export function tiltScene(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--pointer-x', String(2 * (event.clientX - left) / width - 1));
  event.currentTarget.style.setProperty('--pointer-y', String(2 * (event.clientY - top) / height - 1));
}

export function OrbitalWorkspace({ live = false, serviceHeading }: {
  live?: boolean;
  serviceHeading?: ReactNode;
}) {
  return (
    <>
      <section
        className={`header-concept concept-orbit${live ? ' home-orbit' : ''}${serviceHeading ? ' service-orbit' : ''}`}
        aria-label={serviceHeading ? undefined : live ? 'Ahmed Assist introduction' : 'Orbital Workspace header concept'}
        onPointerMove={live ? tiltScene : undefined}
        onPointerLeave={live ? (event) => {
          event.currentTarget.style.removeProperty('--pointer-x');
          event.currentTarget.style.removeProperty('--pointer-y');
        } : undefined}
      >
      {!serviceHeading && <DraftNav live={live} />}
      <div className="concept-grid">
        {serviceHeading ? <div className="draft-copy">{serviceHeading}</div> : <HeroCopy showEyebrow={false} live={live} />}
        <div className="orbit-scene" aria-hidden="true">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-core">
            <div className="core-shine" />
            <img
              className="animated-logo"
              src="/media/v1/brand-logo-dark.webp"
              alt=""
              width={203}
              height={360}
              fetchPriority={live ? 'high' : undefined}
            />
          </div>
          {!serviceHeading && <>
          <div className="orbit-card orbit-card-site">
            <img src="/icon-cursor.svg" alt="" />
            <span>Website</span>
            <strong>Clear & polished</strong>
          </div>
          <div className="orbit-card orbit-card-flow">
            <img src="/icon-flow.svg" alt="" />
            <span>Systems</span>
            <strong>Smooth & simple</strong>
          </div>
          <div className="orbit-card orbit-card-support">
            <img src="/icon-chat.svg" alt="" />
            <span>Support</span>
            <strong>Here when needed</strong>
          </div>
          </>}
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
          <span className="orbit-dot dot-three" />
        </div>
      </div>
      </section>
    </>
  );
}

function CommandCenter() {
  return (
    <section className="header-concept concept-command" aria-label="Glass Command Center header concept">
      <DraftNav />
      <div className="command-grid">
        <HeroCopy />
        <div className="command-scene" aria-hidden="true">
          <div className="command-window">
            <div className="window-bar"><i /><i /><i /><span>ahmed assist / workspace</span></div>
            <div className="window-body">
              <div className="window-sidebar">
                <img className="animated-logo" src="/brand-logo-light.png" alt="" />
                <i /><i /><i /><i />
              </div>
              <div className="window-content">
                <p>Good morning.</p>
                <h2>Everything is moving.</h2>
                <div className="status-row">
                  <div><img src="/icon-check.svg" alt="" /><span>Website</span><b>Updated</b></div>
                  <div><img src="/icon-message.svg" alt="" /><span>Inbox</span><b>Organized</b></div>
                </div>
                <div className="progress-card">
                  <span>Launch progress</span><b>82%</b><i><em /></i>
                </div>
              </div>
            </div>
          </div>
          <div className="command-chip chip-online"><i /> All systems clear</div>
          <div className="command-chip chip-help"><img src="/icon-spark.svg" alt="" /> Practical help, one message away</div>
        </div>
      </div>
      <div className="command-marquee" aria-hidden="true">
        <span>Websites</span><i /> <span>Google Workspace</span><i /> <span>Automations</span><i /> <span>Ongoing support</span>
      </div>
    </section>
  );
}

function DigitalPortal() {
  return (
    <section className="header-concept concept-portal" aria-label="Calm Digital Portal header concept">
      <DraftNav darkLogo />
      <div className="portal-grid">
        <HeroCopy compact />
        <div className="portal-scene" aria-hidden="true">
          <div className="portal-arch portal-arch-back" />
          <div className="portal-arch portal-arch-mid" />
          <div className="portal-photo">
            <img src="/hero-book-laptop.webp" alt="" />
            <div className="portal-photo-wash" />
          </div>
          <div className="portal-note">
            <img src="/icon-spark.svg" alt="" />
            <span>Less digital friction.<br /><strong>More room for your work.</strong></span>
          </div>
          <div className="portal-orb" />
        </div>
      </div>
      <div className="portal-footer">
        <span>Websites</span><span>Systems</span><span>Creative support</span><span>Practical IT help</span>
      </div>
    </section>
  );
}

export function HeaderDrafts() {
  const [active, setActive] = useState(1);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--pointer-x', `${x * 2}`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 2}`);
  }

  return (
    <main className="drafts-page">
      <div className="drafts-topbar">
        <div>
          <a href="/">Ahmed Assist</a>
          <span>/ Header explorations</span>
        </div>
        <p>Move your pointer over each draft to explore the depth.</p>
      </div>
      <div className="draft-switcher" role="tablist" aria-label="Header concepts">
        {drafts.map((draft) => (
          <button
            key={draft.id}
            id={`draft-tab-${draft.id}`}
            role="tab"
            aria-selected={active === draft.id}
            aria-controls={`draft-panel-${draft.id}`}
            onClick={() => setActive(draft.id)}
          >
            <span>0{draft.id}</span>
            <b>{draft.name}</b>
            <small>{draft.note}</small>
          </button>
        ))}
      </div>
      <div className="draft-stage" onPointerMove={handlePointerMove}>
        <div
          id={`draft-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`draft-tab-${active}`}
        >
          {active === 1 && <OrbitalWorkspace />}
          {active === 2 && <CommandCenter />}
          {active === 3 && <DigitalPortal />}
        </div>
      </div>
      <section id="draft-review" className="draft-review">
        <p className="draft-eyebrow"><span aria-hidden="true" /> Direction notes</p>
        <h2>Three different ways to express “dependable digital support.”</h2>
        <div>
          <article><b>01</b><h3>Orbital Workspace</h3><p>The most playful and visibly 3D. Best if the goal is to feel creative, modern, and immediately memorable.</p></article>
          <article><b>02</b><h3>Glass Command Center</h3><p>The clearest service story. It turns the invisible value of organization and support into a tangible working dashboard.</p></article>
          <article><b>03</b><h3>Calm Digital Portal</h3><p>The most refined and editorial. It preserves the warmth of the current photography while adding premium spatial depth.</p></article>
        </div>
      </section>
    </main>
  );
}
