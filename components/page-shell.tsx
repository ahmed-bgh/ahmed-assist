import type { ReactNode } from 'react';
import { DraftNav, OrbitalWorkspace } from './header-drafts';
import { FooterOrbit } from './footer-orbit';
import { ScrollStreams } from '@/components/scroll-streams';

const email =
  'mailto:Ahmedboughou246@gmail.com?subject=Ahmed%20Assist%20enquiry';
const whats =
  'https://wa.me/212604008205?text=Hi%20Ahmed%2C%20I%27d%20like%20to%20ask%20about%20Ahmed%20Assist.';

export function PageShell({ children, serviceHeading }: {
  children: ReactNode;
  serviceHeading?: ReactNode;
}) {
  return (
    <main id="main" className={serviceHeading ? 'site stream-draft service-stream' : 'site'}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <DraftNav live />
      <div id="content" tabIndex={-1}>
        {serviceHeading && <OrbitalWorkspace live serviceHeading={serviceHeading} />}
        {children}
      </div>
      <footer className="footer">
        <div className="wrap footer-wrap">
          <div className="footer-main">
            <div>
              <a
                className="footer-brand"
                href="/"
                aria-label="Ahmed Assist home"
              >
                <img
                  className="animated-logo"
                  src="/media/v1/brand-logo-dark.webp"
                  alt=""
                  width="72"
                  height="72"
                />
                <span>Ahmed Assist</span>
              </a>
              <h2>Let’s find a clear next step.</h2>
              <p className="footer-tagline">
                Dependable digital support for meaningful work.
              </p>
              <div className="footer-actions">
                <a href={email}>Start by email</a>
                <a href={whats}>Message on WhatsApp</a>
              </div>
            </div>
            <FooterOrbit streams={Boolean(serviceHeading)} />
          </div>
          <div className="footer-bottom">
            <p>© 2026 Ahmed Assist.</p>
            <p>
              <a href="/privacy">Privacy</a> ·{' '}
              <a href="/service-information">Service information</a>
            </p>
          </div>
        </div>
      </footer>
      {serviceHeading && <ScrollStreams />}
    </main>
  );
}
