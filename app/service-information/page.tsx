import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
export const metadata: Metadata = {
  title: 'Service Information',
  description:
    'How Ahmed Assist scopes, estimates, and delivers website and digital support.',
  alternates: { canonical: '/service-information' },
};
export default function Page() {
  return (
    <PageShell serviceHeading={(
      <>
        <div className="eyebrow">Working together</div>
        <h1>Service information</h1>
      </>
    )}>
      <section className="section page-hero">
        <div className="wrap prose">
          <p>
            This is a plain-language overview of the published offer. It is not
            a substitute for the written scope and terms agreed for a specific
            engagement.
          </p>
          <h2>Scope and approval</h2>
          <p>
            Before work begins, Ahmed outlines the work, estimated hours, fees,
            materials, third-party costs, and expected schedule. Work is
            published or put into use after the agreed review and approval
            steps.
          </p>
          <h2>Pricing</h2>
          <p>
            Published project ranges are estimates based on hours, not
            fixed-price promises. The introductory rate shown on the homepage is
            $25 USD per hour for a client’s first three months, then $30 USD per
            hour. Any recurring work and rate changes are confirmed in writing.
            Domains, platform subscriptions, paid assets, and other third-party
            costs are separate.
          </p>
          <h2>Availability and boundaries</h2>
          <p>
            Working times, response expectations, priorities, and turnaround are
            agreed for each engagement. Weekend work may be available by
            arrangement. Ahmed Assist is not a 24-hour emergency, cybersecurity,
            legal, accounting, or financial service.
          </p>
          <h2>Access and privacy</h2>
          <p>
            You retain control of your accounts. Ahmed will not ask for banking
            details and can guide you through sensitive steps when sharing
            direct access is not appropriate.
          </p>
        </div>
      </section>
      <section id="packages" className="section tint">
        <div className="wrap">
          <div className="eyebrow">At a glance</div>
          <h2>Compare the starting points.</h2>
          <p className="lede">
            Use this quick guide to see which type of support best fits the work
            in front of you.
          </p>
          <div className="comparison desktop-comparison">
            <table aria-label="Compare website and support packages">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Website Essentials</th>
                  <th scope="col">Business Launch</th>
                  <th scope="col">Ongoing Website & Admin Support</th>
                  <th scope="col">Custom Support</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    'Website',
                    '5–10 pages; existing brand',
                    '10–20 pages; customized',
                    'Both scopes, scheduled over time',
                    'As agreed',
                  ],
                  [
                    'E-commerce',
                    'No',
                    'Included',
                    'Included when needed',
                    'As agreed',
                  ],
                  [
                    'SEO',
                    'Foundational',
                    'Foundational setup',
                    'Foundational setup',
                    'As agreed',
                  ],
                  [
                    'Maintenance',
                    'Not included',
                    'Optional 5 hours/month; billed separately as agreed with the client',
                    'Monthly and weekly support; billed separately as agreed with the client',
                    'As agreed',
                  ],
                  [
                    'Social visuals',
                    'Not included',
                    '10 initial graphics',
                    '10 initial graphics + 5–10 posts/week',
                    'As agreed',
                  ],
                  [
                    'Hours',
                    '30–50/project',
                    '60–120 initial + optional maintenance',
                    '15–25/week',
                    'Individually quoted',
                  ],
                ].map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th scope="row" key={c}>
                          {c}
                        </th>
                      ) : (
                        <td key={`${r[0]}-${i}`}>{c}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mobile-comparison">
            {[
              [
                'Website Essentials',
                '5–10-page website using your existing brand',
                'SEO foundations · no e-commerce',
                '30–50 hours per project',
              ],
              [
                'Business Launch',
                '10–20-page customized website with e-commerce',
                'SEO foundations · 10 initial graphics · optional maintenance',
                '60–120 initial hours + optional maintenance',
              ],
              [
                'Ongoing Website & Admin Support',
                'Flexible website scope with ongoing practical support',
                'SEO foundations · branding · email and social support · weekly care',
                '15–25 hours per week',
              ],
              [
                'Custom Support',
                'A tailored mix of services',
                'Scope, hours, and price agreed together',
                'Quoted individually',
              ],
            ].map(([name, scope, includes, hours]) => (
              <article className="compare-card" key={name}>
                <h3>{name}</h3>
                <dl>
                  <div>
                    <dt>Website</dt>
                    <dd>{scope}</dd>
                  </div>
                  <div>
                    <dt>Included</dt>
                    <dd>{includes}</dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{hours}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
