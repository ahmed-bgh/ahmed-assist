import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Remote IT & Google Workspace Support',
  description:
    'Get practical help with Google Workspace, forms, and website access.',
  alternates: { canonical: '/services/remote-it-support' },
};

export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <h1>Remote IT and Google Workspace support</h1>
        <p className="draft-intro">
          Get practical help with Google Workspace, forms, and website access.
        </p>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>What I can help with</h2>
          <p>
            I can help set up or organize the tools your team uses and talk you
            through account changes. We’ll agree which tasks and response times
            you need before work starts.
          </p>
          <p>
            <a href="/work/impact-curve-global">
              See my work with Impact Curve Global
            </a>
          </p>
          <p>
            <a href="/service-information">
              See how pricing and scheduling work
            </a>
          </p>
          <a className="button primary" href="/#contact">
            Tell me what you need
          </a>
        </div>
      </section>
    </PageShell>
  );
}
