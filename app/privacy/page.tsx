import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Privacy Information',
  description:
    'How Ahmed Assist handles website enquiries and basic website measurement.',
  alternates: { canonical: '/privacy' },
};
export default function Page() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="wrap prose">
          <div className="eyebrow">Privacy</div>
          <h1>Privacy information</h1>
          <p>
            <strong>Last updated:</strong> 3 December 2026
          </p>
          <p>
            Ahmed Assist is run by Ahmed Boughou in Morocco. This notice
            explains how I handle messages and requests sent through this site.
          </p>
          <h2>When you contact me</h2>
          <p>
            Netlify hosts the site and processes form submissions. The forms ask
            for your name, email address, and message. The website address is
            required for a website review and optional for a general message.
            I use these details to respond and, if you ask, discuss working
            together. Submitting a form does not subscribe you to marketing.
          </p>
          <p>
            If you contact me by email or WhatsApp, that provider also handles
            your message. Please leave passwords, payment information, and
            sensitive documents out of your first message.
          </p>
          <h2>Website measurement</h2>
          <p>
            Ahmed Assist does not currently load a separate analytics provider.
            Netlify processes traffic as part of hosting the website.
          </p>
          <h2>Privacy requests</h2>
          <p>
            To ask what information I hold about you or request a correction or
            deletion, email{' '}
            <a href="mailto:Ahmedboughou246@gmail.com?subject=Privacy%20question">
              Ahmedboughou246@gmail.com
            </a>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}
