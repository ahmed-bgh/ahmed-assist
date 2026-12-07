import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Website review follow-up',
  robots: { index: false, follow: false },
  alternates: { canonical: '/thank-you' },
};

export default function Page() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="wrap prose">
          <h1>Website review follow-up</h1>
          <p>
            If you just submitted a review request, I’ll look at the website
            you shared and reply to the email address you provided.
          </p>
          <p>
            <a className="button primary" href="/#visibility-review">
              Go to the website review form
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
