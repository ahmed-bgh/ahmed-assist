import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Remote Admin Support for Small Teams',
  description:
    'Get help keeping documents, PDFs, content, and recurring website updates organized.',
  alternates: { canonical: '/services/admin-support' },
};

export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <h1>Remote admin and website support for small teams</h1>
        <p className="draft-intro">
          Get help keeping documents, PDFs, content, and recurring website
          updates organized.
        </p>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>What I can help with</h2>
          <p>
            I can prepare documents and PDFs, make website edits, and create
            social media graphics from your content. We’ll agree which tasks I
            handle and how often.
          </p>
          <p>
            <a href="/work/erin-merelli">See my work with Erin Merelli</a>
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
