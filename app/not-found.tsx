import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="wrap prose">
          <h1>Page not found</h1>
          <p>The page may have moved, or there may be a typo in the address.</p>
          <div className="draft-actions">
            <a className="button primary" href="/">Back to home</a>
            <a className="draft-button draft-button-quiet" href="/#contact">
              Contact Ahmed
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
