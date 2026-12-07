import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = {
  title: 'Website Design & Support',
  description:
    'Website builds, redesigns, edits, and maintenance for nonprofits, consultants, coaches, course creators, and small expert-led teams.',
  alternates: { canonical: '/services/websites' },
};

export default function WebsitesPage() {
  return (
    <PageShell serviceHeading={(
      <>
        <div className="eyebrow">Website services</div>
        <h1>Website design and maintenance for small teams</h1>
        <p className="draft-intro">
          Ahmed Assist builds and improves service websites for nonprofits,
          consultants, coaches, course creators, and other small expert-led
          teams. Work can include structure, navigation, page layouts, content
          placement, forms, e-commerce setup, and practical SEO foundations.
        </p>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <h2>Platforms and scope</h2>
          <p>
            Support is available for Squarespace, Hostinger, Wix, GoDaddy, and
            other suitable platforms. A typical starting point is a 5–10-page
            website using an existing brand. Larger sites and e-commerce are
            scoped separately.
          </p>
          <h2>What SEO foundations mean here</h2>
          <p>
            Page titles and descriptions, logical headings, descriptive image
            text, useful internal links, and checks of the platform’s available
            indexing and sitemap settings. Rankings, traffic, and search
            placement are not guaranteed.
          </p>
          <h2>How work begins</h2>
          <p>
            Ahmed confirms the scope, estimated hours, fees, required materials,
            and schedule before work begins. Domains, subscriptions, paid
            assets, and other third-party costs are separate.
          </p>
          <p>
            <a
              className="button primary"
              href="/#contact"

            >
              Tell me about your website
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
