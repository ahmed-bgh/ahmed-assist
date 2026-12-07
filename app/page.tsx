import type { Metadata } from 'next';
import { SectionReveal } from '@/components/section-reveal';
import { SelectedWork } from '@/components/selected-work';
import { EnquiryForm } from '@/components/enquiry-form';
import { OrbitalWorkspace } from '@/components/header-drafts';
import { FooterOrbit } from '@/components/footer-orbit';
import { ScrollStreams } from '@/components/scroll-streams';
import { CompanionDrafts } from '@/components/companion-drafts';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home({ companionDraft = false }: { companionDraft?: boolean }) {
  const email =
    'mailto:Ahmedboughou246@gmail.com?subject=Ahmed%20Assist%20enquiry';
  const whats =
    'https://wa.me/212604008205?text=Hi%20Ahmed%2C%20I%27d%20like%20to%20ask%20about%20Ahmed%20Assist.';
  const packages = [
    [
      'Website Essentials',
      'A clear, welcoming website built around your brand and designed to make it easy for people to understand and contact you.',
      [
        'A 5–10-page website.',
        'Design that reflects your existing brand identity.',
        'No e-commerce.',
      ],
      [
        'Estimated work: 30–50 hours.',
        'At $25/hour: $750–$1,250.',
        'At $30/hour: $900–$1,500.',
      ],
      'You need your first service website or a refreshed online home without an online shop.',
      'Website Essentials',
    ],
    [
      'Business Launch',
      'Launch with a polished website, online shop, and essential visual materials—all working together from day one.',
      [
        'A customized 10–20-page website with e-commerce.',
        'SEO foundations: page titles and descriptions, heading structure, descriptive image text, internal links, and checks of available indexing and sitemap settings.',
        'Optional website maintenance and updates: 5 hours per month.',
        '10 social media graphics to get you started, using your captions and subject-matter content.',
      ],
      [
        'Estimated initial work: 60–120 hours.',
        'At $25/hour: $1,500–$3,000.',
        'At $30/hour: $1,800–$3,600.',
        'Optional maintenance is billed separately. I’ll confirm the rate in writing.',
      ],
      'You’re launching a business that needs an online shop, a larger website, and help keeping it current.',
      'Business Launch',
    ],
    [
      'Ongoing Website & Admin Support',
      'Consistent website, content, and admin support that keeps your business moving.',
      [
        'Website work, from a 5–10-page non-commerce site to a customized 10–20-page website with e-commerce.',
        'SEO foundations plus scheduled website updates and maintenance.',
        '10 initial social media graphics, a branding session and new branding assets.',
        'Email campaign management and 5–10 visual social media posts per week.',
      ],
      [
        'Estimated work: 15–25 hours per week.',
        'At $25/hour: $375–$625/week.',
        'At $30/hour: $450–$750/week.',
        'Recurring work is scheduled and billed separately as agreed with you.',
      ],
      'You want one person to help regularly across your website, visuals, email, and business tasks.',
      'Ongoing Website & Admin Support',
    ],
    [
      'Custom Support',
      'A practical combination of help, shaped around your business and budget.',
      [
        'A tailored combination of the services above.',
        'Priorities and scope designed around your business, needs, and budget.',
        'Hours and price quoted individually after discussing the work.',
      ],
      [
        'A scope conversation comes first.',
        'Hours are agreed around your priorities.',
        'Price is quoted individually.',
        'Any recurring work is billed separately as agreed with you.',
      ],
      'Your needs cross several areas or don’t fit neatly into one package.',
      'Custom Support',
    ],
  ];
  return (
    <main id="main" className="site stream-draft">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'Ahmed Assist',
            url: 'https://ahmed-assist.netlify.app/',
            email: 'mailto:Ahmedboughou246@gmail.com',
            telephone: '+212604008205',
            address: { '@type': 'PostalAddress', addressCountry: 'MA' },
            founder: { '@type': 'Person', name: 'Ahmed Boughou' },
            description:
              'Website, systems, and practical digital support for nonprofits, consultants, coaches, course creators, and small expert-led teams.',
            serviceType: [
              'Website design and maintenance',
              'Digital systems support',
              'Administrative and IT coordination',
            ],
          }),
        }}
      />
      <SectionReveal />
      <a className="skip" href="#services">
        Skip to content
      </a>
      <div id="content">
        <OrbitalWorkspace live />
        <section id="services" tabIndex={-1} className="section tint">
          <div className="wrap">
            <div className="eyebrow">Services</div>
            <h2>How I can help</h2>
            <p className="lede">
              Need to launch a site, finish one you started, or get recurring
              tasks off your list? Start with the work you need help with.
            </p>
            <div className="services">
              <article className="card">
                <h3>Website design and maintenance</h3>
                <p>
                  Website builds, redesigns, edits, and ongoing maintenance for
                  Squarespace, Hostinger, Wix, GoDaddy, and other suitable
                  platforms. This includes clearer structure, navigation,
                  visuals, and trust-building content layouts.
                </p>
                <a className="project-link" href="/services/websites">
                  Explore website services →
                </a>
              </article>
              <article className="card">
                <h3>Remote IT support</h3>
                <p>
                  Get help setting up Google Workspace, organizing access, or managing the tools your small team uses every day.
                </p>
                <a className="project-link" href="/services/remote-it-support">
                  Explore remote IT support →
                </a>
              </article>
              <article className="card">
                <h3>Ongoing admin and website support</h3>
                <p>
                  Recurring website updates, documents, PDFs, and social media graphics.
                </p>
                <a className="project-link" href="/services/admin-support">Explore admin support →</a>
              </article>
              <article className="card">
                <h3>Workflow automation</h3>
                <p>Cut down on repeat tasks with form workflows and post-purchase emails.</p>
                <a className="project-link" href="/services/workflow-automation">Explore workflow automation →</a>
              </article>
            </div>
            <p className="note">
              SEO work focuses on practical foundations: page titles,
              descriptions, heading structure, descriptive image text, internal
              links, and available indexing and sitemap checks.
            </p>
          </div>
        </section>
        <SelectedWork />
        <section id="packages" className="section">
          <div className="wrap">
            <div className="eyebrow">Starting points</div>
            <h2>Choose a starting point. I’ll help shape the details.</h2>
            <div className="rate">
              All prices are in USD. My introductory rate is $25/hour for your
              first three months as a client, then $30/hour. Project ranges are
              estimates based on hours, not fixed-price promises. Before work
              begins, I’ll confirm the scope, estimate, and how any rate change
              will apply to your work in writing. Platform subscriptions,
              domains, paid assets, and other third-party costs are separate.
            </div>
            <div className="packages">
              {packages.map(([name, intro, items, pricing, fit, subject]) => (
                <article className="card package" key={name as string}>
                  <h3>{name}</h3>
                  <p>
                    <strong>{intro}</strong>
                  </p>
                  <details className="package-details">
                    <summary>{name} details and pricing</summary>
                    <div className="detail-group">
                      <h4>Pricing</h4>
                      <ul>
                        {(pricing as string[]).map((item, index) => (
                          <li key={`${String(name)}-price-${index}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="detail-group">
                      <h4>A good fit if</h4>
                      <ul>
                        <li>{fit}</li>
                      </ul>
                    </div>
                    <div className="detail-group">
                      <h4>What’s included</h4>
                      {name === 'Ongoing Website & Admin Support' && (
                        <p className="detail-note">
                          You have access to everything in Website Essentials
                          and Business Launch, plus branding and recurring
                          support:
                        </p>
                      )}
                      <ul>
                        {(items as string[]).map((item, index) => (
                          <li key={`${String(name)}-item-${index}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                  <div className="actions">
                    <a
                      className="button primary"
                      href={`mailto:Ahmedboughou246@gmail.com?subject=${encodeURIComponent(subject as string)}`}

                    >
                      Email about {name}
                    </a>
                    <a
                      className="button secondary"
                      href={`https://wa.me/212604008205?text=${encodeURIComponent(`Hi Ahmed, I'm interested in the ${String(subject)} package.`)}`}

                    >
                      Ask about {name} on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p><a href="/service-information#packages">Compare packages</a></p>
          </div>
        </section>
        <section id="about" className="section">
          <div className="wrap about-grid">
            <div>
              <div className="eyebrow">About Ahmed</div>
              <h2>
                One dependable point of contact for the practical digital work.
              </h2>
              <div id="art-about" />
            </div>
            <div>
              <p>
                I’m Ahmed Boughou, based in Morocco. I work with nonprofits, nonprofit
                consultants, coaches, course creators, and other small
                expert-led teams that need a clearer online presence and
                smoother day-to-day systems.
              </p>
              <p>
                Since January 2023, I’ve worked as Admin and IT Coordinator with
                Impact Curve Global, where I built the organization’s website.
                Since September 2024, I’ve also supported Erin Merelli as an IT
                and Personal Assistant.
              </p>
              <p>
                Recent work includes a visual and messaging redesign plus Google
                Forms workflows for Impact Curve Global; a website expansion,
                course presentation, and post-purchase emails for Erin Merelli;
                and content and section updates that helped complete the Lives
                Transformed website.
              </p>
              <p>
                My work brings together websites, systems, creative support, and
                everyday organization. I listen first, explain options plainly,
                and focus on useful next steps. You work directly with me; we
                scope, estimate, and approve work before anything is published.
                Your access and privacy stay in your control—I will not ask for
                banking details, and I can guide you through sensitive steps
                when needed.
              </p>
            </div>
          </div>
        </section>
        <section id="process" className="section tint">
          <div className="wrap">
            <div className="eyebrow">How it works</div>
            <h2>A clear plan, then steady progress.</h2>
            <div className="steps">
              {[
                [
                  'Tell me what you need.',
                  'Send me a few lines about your team and what you need help with. I can suggest a starting point.',
                ],
                [
                  'Agree on the work.',
                  'I’ll outline the scope, estimated hours, fees, materials needed, and a practical schedule. We agree the work before it is published.',
                ],
                [
                  'Create and review.',
                  'I’ll work through agreed priorities and share work for your feedback.',
                ],
                [
                  'Launch or keep going.',
                  'I’ll help bring the agreed work into use and plan the next priorities within agreed hours.',
                ],
              ].map(([h, p], i) => (
                <div className="step" key={h}>
                  <div className="num">{i + 1}</div>
                  <div>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="wrap contact-grid">
            <div>
              <h2>Tell me what you need</h2>
              <p>
                A few sentences are enough. Tell me what you’re working on and
                where you could use help. I’ll reply with any questions and
                suggest a next step.
              </p>
              <p className="support">
                <a
                  href={email}

                >
                  Email Ahmed
                </a>{' '}
                or{' '}
                <a
                  href="https://wa.me/212604008205?text=Hi%20Ahmed%2C%20I%27d%20like%20to%20request%20a%2015-minute%20call."

                >
                  request a 15-minute call on WhatsApp
                </a>
                .
              </p>
              <div id="art-contact" />
            </div>
            <div>
              <EnquiryForm general />
            </div>
          </div>
        </section>
        <section id="faq" className="section tint">
          <div className="wrap">
            <div className="eyebrow">Questions</div>
            <h2>A few useful answers.</h2>
            <div className="companion-faq-grid">
            <div className="faq">
              {[
                [
                  'Do I need to know which package to choose?',
                  'No. Tell me what you’re trying to do, your priorities, and your budget. I can suggest a starting point or put together a custom scope.',
                ],
                [
                  'Can you help with a website I already have?',
                  'Yes. I can update pages, improve navigation, or help finish a site you started on a platform I support.',
                ],
                [
                  'How does pricing work?',
                  'My rate is $25/hour for your first three months as a client, then $30/hour. The package ranges are estimates based on hours.',
                ],
                [
                  'Can you work on weekends?',
                  'Weekend work may be available when it is agreed in advance. Response times, working times, priorities, and turnaround are confirmed for each engagement; this is not a 24-hour emergency service.',
                ],
                [
                  'What is included in the free website visibility review?',
                  'It is a short written review of your website’s three highest-priority improvements, focused on clarity, navigation, trust, and practical visibility foundations. It does not include implementation or a full redesign plan.',
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <div id="art-faq" />
            </div>
          </div>
        </section>
        <section id="visibility-review" className="section tint">
          <div className="wrap contact-grid">
            <div>
              <h2>Already have a website? Get a free review</h2>
              <p>
                Send me your link and what you’d like to improve. I’ll review
                how clearly your site explains what you do, how easy it is to
                use, and whether the basics are in place for search. I’ll send
                back the three changes I’d make first.
              </p>
              <div id="art-review" />
            </div>
            <EnquiryForm />
          </div>
        </section>
      </div>
      <footer className="footer">
        <div className="wrap footer-wrap">
          <div className="footer-main">
            <div>
              <a
                className="footer-brand"
                href="#main"
                aria-label="Ahmed Assist home"
              >
                <img
                  className="animated-logo"
                  src="/media/v1/brand-logo-dark.webp"
                  alt=""
                  width="72"
                  height="72"
                />
                <span>Ahmed Assist</span>
              </a>
              <h2>Let’s find a clear next step.</h2>
              <p className="footer-tagline">
                Dependable digital support for meaningful work.
              </p>
              <div className="footer-actions">
                <a href={email}>Start by email</a>
                <a href={whats}>Message on WhatsApp</a>
              </div>
            </div>
            <FooterOrbit streams />
          </div>
          <div className="footer-bottom">
            <p>
              © 2026 Ahmed Assist. · <a href="/privacy">Privacy</a> ·{' '}
              <a href="/service-information">Service information</a>
            </p>
            <p>
              Ahmed Assist is independently run.
            </p>
          </div>
        </div>
      </footer>
      {!companionDraft && <ScrollStreams />}
      {!companionDraft && <CompanionDrafts showOptions={false} />}
    </main>
  );
}
