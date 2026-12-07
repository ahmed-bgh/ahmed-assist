import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Lives Transformed Case Study',
  description: 'Website content and section support for Lives Transformed.',
  alternates: { canonical: '/work/lives-transformed' },
};
export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <div className="eyebrow">Case study</div>
        <h1>Lives Transformed</h1>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>Need</h2>
          <p>Help completing a mission-led organization’s website.</p>
          <h2>Ahmed’s contribution</h2>
          <p>
            Ahmed added and refined content and website sections to help move
            the site to completion.
          </p>
          <h2>What went live</h2>
          <p>
            The website was completed and published with the agreed content and
            sections in place. No audience or program-impact result is claimed.
          </p>
          <p><a href="/#lives-transformed">See the website reel</a></p>
          <p>
            <a
              className="bubble-action"
              href="https://livestransformed.org"
              target="_blank"
              rel="noreferrer"
            >
              Visit the live website ↗
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
