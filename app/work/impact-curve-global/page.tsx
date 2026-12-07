import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Impact Curve Global Case Study',
  description:
    'Website, forms, IT, and administrative coordination work for Impact Curve Global.',
  alternates: { canonical: '/work/impact-curve-global' },
};
export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <div className="eyebrow">Case study</div>
        <h1>Impact Curve Global</h1>
      </>
    )}>
      <Case />
    </PageShell>
  );
}
function Case() {
  return (
    <section className="section page-hero">
      <div className="wrap prose">
        <h2>Need</h2>
        <p>
          A clearer website presence and dependable forms and digital
          coordination.
        </p>
        <h2>Ahmed’s contribution</h2>
        <p>
          Ahmed built the organization’s website, later refreshed its visual
          presentation and messaging, supported Google Forms workflows, and has
          provided ongoing IT and administrative coordination since January
          2023.
        </p>
        <h2>What went live</h2>
        <p>
          The organization has a completed website and working forms that
          support its day-to-day operations. No traffic, conversion, or
          fundraising result is claimed.
        </p>
        <p><a href="/#impact-curve-global">See the website reel</a></p>
        <p>
          <a
            className="bubble-action"
            href="https://impactcurveglobal.com"
            target="_blank"
            rel="noreferrer"
          >
            Visit the live website ↗
          </a>
        </p>
      </div>
    </section>
  );
}
