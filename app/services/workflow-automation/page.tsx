import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Workflow Automation for Small Teams',
  description:
    'Reduce repeat work with Google Forms workflows and post-purchase email.',
  alternates: { canonical: '/services/workflow-automation' },
};

export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <h1>Workflow automation for small teams</h1>
        <p className="draft-intro">
          Reduce repeat work with Google Forms workflows and post-purchase
          email.
        </p>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>What I can help with</h2>
          <p>
            Start with one task your team repeats. Tell me what starts it, what
            you do by hand, and what should happen next. I’ll suggest a setup
            based on the tools you already use.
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
