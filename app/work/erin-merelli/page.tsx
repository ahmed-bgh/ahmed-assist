import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Erin Merelli Case Study',
  description:
    'Website expansion, course presentation, and post-purchase email support for Erin Merelli.',
  alternates: { canonical: '/work/erin-merelli' },
};
export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <div className="eyebrow">Case study</div>
        <h1>Erin Merelli</h1>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>Need</h2>
          <p>
            Expanded website and course materials, with practical support around
            the customer journey.
          </p>
          <h2>Ahmed’s contribution</h2>
          <p>
            Ahmed expanded the website, prepared a course presentation, and
            created post-purchase email support as part of ongoing IT and
            personal-assistant work since September 2024.
          </p>
          <h2>What went live</h2>
          <p>
            The agreed website, presentation, and email materials were delivered
            for use in the course experience. No sales or conversion result is
            claimed.
          </p>
          <p><a href="/#erin-merelli">See the website reel</a></p>
          <p>
            <a className="bubble-action" href="https://erinmerelli.com" target="_blank" rel="noreferrer">
              Visit the live website ↗
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
