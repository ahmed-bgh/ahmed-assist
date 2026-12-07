import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Digital Systems & Ongoing Support',
  description:
    'Practical support for forms, email systems, Google Workspace, website updates, automations, and digital operations.',
  alternates: { canonical: '/services/digital-support' },
};

export default function DigitalSupportPage() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="wrap prose">
          <div className="eyebrow">Digital support</div>
          <h1>
            Practical systems support without adding another full-time role.
          </h1>
          <p>
            Ahmed Assist supports small teams with Google Workspace, forms,
            documents, PDFs, newsletters, post-purchase email, client portals,
            workflow automations, website access, recurring updates, and
            practical IT coordination.
          </p>
          <h2>Service boundaries</h2>
          <p>
            Work is limited to the access, priorities, and hours agreed with
            you. Sensitive account actions stay under your control; Ahmed can
            guide you through steps when direct access is not appropriate. This
            is not cybersecurity, legal, accounting, or 24-hour emergency
            support.
          </p>
          <h2>Ongoing work</h2>
          <p>
            Recurring support is scheduled and billed only after the
            responsibilities, hours, priorities, and review rhythm are agreed in
            writing.
          </p>
          <p>
            <a
              className="button primary"
              href="/#contact"

            >
              Start an enquiry
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
