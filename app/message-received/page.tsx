import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Message follow-up',
  robots: { index: false, follow: false },
  alternates: { canonical: '/message-received' },
};

export default function MessageReceived() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="wrap prose">
          <h1>Message follow-up</h1>
          <p>If you just submitted a message, I’ll reply to the email address you provided.</p>
          <a className="bubble-action" href="/#contact">Go to the contact form</a>
        </div>
      </section>
    </PageShell>
  );
}
