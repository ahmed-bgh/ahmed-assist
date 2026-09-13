import { SectionReveal } from '@/components/section-reveal';
import { SelectedWork } from '@/components/selected-work';

export default function Home() {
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
        'Advanced SEO: page titles and descriptions, heading structure, descriptive image text, internal links, and checks of available indexing and sitemap settings.',
        'Monthly website maintenance and updates: 5 hours at $30/hour.',
        '10 social media graphics to get you started, using your captions and subject-matter content.',
      ],
      [
        'Estimated initial work: 60–120 hours.',
        'At $25/hour: $1,500–$3,000.',
        'At $30/hour: $1,800–$3,600.',
        'Maintenance: $150 for 5 hours/month, billed separately as agreed with you.',
      ],
      'You’re launching a business that needs an online shop, a larger website, and help keeping it current.',
      'Business Launch',
    ],
    [
      'Personal Assistant',
      'Consistent website, content, and admin support that keeps your business moving.',
      [
        'Website work, from a 5–10-page non-commerce site to a customized 10–20-page website with e-commerce.',
        'Optimized SEO and monthly plus weekly website updates or maintenance.',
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
      'Personal Assistant',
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
    <main id="main" className="site">
      <SectionReveal />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="header">
        <div className="wrap header-in">
          <a className="brand" href="#main" aria-label="Ahmed Assist home">
            <img
              className="brand-mark"
              src="/ahmed-assist-logo.png"
              alt="Ahmed Assist"
              width="64"
              height="64"
            />
          </a>
          <nav className="nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#process">How it works</a>
            <a href="#kind-words">Kind words</a>
            <a href="#contact">Contact</a>
          </nav>
          <details className="mobile-nav">
            <summary>
              Menu <span aria-hidden="true">+</span>
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#services">Services</a>
              <a href="#packages">Starting points</a>
              <a href="#about">About</a>
              <a href="#process">How it works</a>
              <a href="#kind-words">Kind words</a>
              <a href="#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>
      <div id="content">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <p className="eyebrow">Websites, creative & practical support</p>
              <h1>
                Websites, creative help, and practical support for your next
                step.
              </h1>
              <p>
                I’m Ahmed, a freelance website, creative, and administrative
                support partner. I help independent professionals and small
                businesses get established online and keep the practical work
                moving with clear estimates and support shaped around your
                priorities.
              </p>
              <div className="actions">
                <a className="button primary" href={email}>
                  Email Ahmed
                </a>
                <a className="button secondary" href={whats}>
                  Message on WhatsApp
                </a>
              </div>
              <p className="support">
                Working directly with me · Clear hourly estimates · Scheduled
                support seven days a week
              </p>
            </div>
          </div>
        </section>
        <section id="services" className="section tint">
          <div className="wrap">
            <div className="eyebrow">Services</div>
            <h2>You know your work. I can help with the practical side.</h2>
            <p className="lede">
              Starting a business brings plenty of unfamiliar tasks. I can help
              you turn your plans into a website, prepare visual content, and
              organize the work that keeps things moving.
            </p>
            <div className="services">
              <article className="card">
                <h3>Websites</h3>
                <p>
                  New websites and updates using Wix, Squarespace, Hostinger,
                  GoDaddy, and AI-assisted website development where
                  appropriate.
                </p>
              </article>
              <article className="card">
                <h3>Creative and email support</h3>
                <p>
                  Canva graphics, visual social posts, video editing, and email
                  campaign support with Flodesk, Mailchimp, and Brevo.
                </p>
              </article>
              <article className="card">
                <h3>Practical business help</h3>
                <p>
                  Research, administrative coordination, marketing essentials,
                  and help making useful AI prompts part of your workflow.
                </p>
              </article>
            </div>
            <p className="note">
              If you feel like I can help, please don’t hesitate to ask.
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
                    <summary>Package details & pricing</summary>
                    <div className="detail-group">
                      <h4>Pricing</h4>
                      <ul>
                        {(pricing as string[]).map((item, index) => (
                          <li key={`${name}-price-${index}`}>{item}</li>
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
                      {name === 'Personal Assistant' && (
                        <p className="detail-note">
                          You have access to everything in Website Essentials
                          and Business Launch, plus branding and recurring
                          support:
                        </p>
                      )}
                      <ul>
                        {(items as string[]).map((item, index) => (
                          <li key={`${name}-item-${index}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                  <div className="actions">
                    <a
                      className="button primary"
                      href={`mailto:Ahmedboughou246@gmail.com?subject=${encodeURIComponent(subject as string)}`}
                    >
                      Email about this package
                    </a>
                    <a
                      className="button secondary"
                      href={`https://wa.me/212604008205?text=${encodeURIComponent(`Hi Ahmed, I'm interested in the ${subject} package.`)}`}
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap">
            <div className="eyebrow">At a glance</div>
            <h2>Compare the starting points.</h2>
            <p className="lede">
              Use this quick guide to see which type of support best fits the
              work in front of you.
            </p>
            <div className="comparison desktop-comparison">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Website Essentials</th>
                    <th>Business Launch</th>
                    <th>Personal Assistant</th>
                    <th>Custom Support</th>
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
                    ['SEO', 'Foundational', 'Advanced', 'Optimized'],
                    [
                      'Maintenance',
                      'Not included',
                      '5 hours/month; billed separately as agreed with the client',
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
                      '60–120 initial + monthly maintenance',
                      '15–25/week',
                      'Individually quoted',
                    ],
                  ].map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={`${r[0]}-${i}`}>
                          {i === 0 ? <strong>{c}</strong> : c}
                        </td>
                      ))}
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
                  'Foundational SEO · no e-commerce',
                  '30–50 hours per project',
                ],
                [
                  'Business Launch',
                  '10–20-page customized website with e-commerce',
                  'Advanced SEO · 10 initial graphics · monthly maintenance',
                  '60–120 initial hours + monthly maintenance',
                ],
                [
                  'Personal Assistant',
                  'Flexible website scope with ongoing practical support',
                  'Optimized SEO · branding · email and social support · weekly care',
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
        <section id="about" className="section">
          <div className="wrap about-grid">
            <div>
              <div className="eyebrow">About Ahmed</div>
              <h2>Practical support, thoughtfully delivered.</h2>
            </div>
            <div>
              <p>
                I’m Ahmed, based in Morocco. I help independent professionals
                and small businesses turn their ideas into a clearer online
                presence and smoother day-to-day work.
              </p>
              <p>
                Since January 2023, I’ve worked as Admin and IT Coordinator with
                Impact Curve Global, where I built the organization’s website.
                Since September 2024, I’ve also supported Erin Merelli as an IT
                and Personal Assistant.
              </p>
              <p>
                My work brings together websites, creative support, and everyday
                organization. I listen first, explain the options plainly, and
                focus on useful next steps. When we work together, you deal
                directly with me and we agree priorities, hours, and timing from
                the start.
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
                  'Email or WhatsApp me with your business, priorities, and the package you’re considering. You don’t need a perfect brief.',
                ],
                [
                  'Agree on the work.',
                  'I’ll outline the scope, estimated hours, fees, materials needed, and a practical schedule.',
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
        <section id="kind-words" className="section">
          <div className="wrap testimonial">
            <div className="eyebrow">Kind words</div>
            <h2>Kind words, shared with permission.</h2>
            <div className="empty">
              There are no published testimonials yet. If we’ve worked together,
              I’d be glad to hear about your experience.
            </div>
            <div className="actions">
              <a
                className="button primary"
                href="mailto:Ahmedboughou246@gmail.com?subject=Testimonial%20for%20Ahmed%20Assist"
              >
                Email a testimonial
              </a>
            </div>
            <p className="privacy">
              I’ll confirm your permission before publishing anything. Only
              approved testimonials and display names appear publicly.
            </p>
          </div>
        </section>
        <section id="faq" className="section tint">
          <div className="wrap">
            <div className="eyebrow">Questions</div>
            <h2>A few useful answers.</h2>
            <div className="faq">
              {[
                [
                  'Do I need to know which package to choose?',
                  'No. Tell me what you’re trying to do, your priorities, and your budget. I can suggest a starting point or put together a custom scope.',
                ],
                [
                  'Do you only work with death doulas?',
                  'No. I welcome death doulas and people starting their practices, as well as other independent professionals and small businesses. Ahmed Assist is my independent business and is not officially affiliated with Deathschool.',
                ],
                [
                  'How does pricing work?',
                  'My rate is $25/hour for your first three months as a client, then $30/hour. The package ranges are estimates based on hours.',
                ],
                [
                  'Can you work on weekends?',
                  'Yes. I offer scheduled support seven days a week. Working times, priorities, and turnaround are agreed together; this does not mean 24-hour coverage or immediate replies.',
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section">
          <div className="wrap contact-grid">
            <div>
              <div className="eyebrow">Contact</div>
              <h2>What could you use a hand with?</h2>
            </div>
            <div>
              <p>
                Tell me a little about your business, what you need, and when
                you hope to get started. I’ll help you find a practical next
                step.
              </p>
              <div className="actions">
                <a className="button primary" href={email}>
                  Email Ahmed
                </a>
                <a className="button secondary" href={whats}>
                  Message on WhatsApp
                </a>
              </div>
              <p className="support">
                Ahmedboughou246@gmail.com
                <br />
                +212 604 008 205
                <br />
                Based in Morocco · Scheduled support seven days a week
              </p>
            </div>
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
                  src="/ahmed-assist-logo.png"
                  alt="Ahmed Assist"
                  width="72"
                  height="72"
                />
              </a>
              <p className="footer-tagline">
                Thoughtful support for the work that moves you forward.
              </p>
            </div>
            <div className="footer-contact">
              <span>Tell me what you need — we’ll find a clear next step.</span>
              <div>
                <a href={email}>Start by email</a>
                <a href={whats}>Message on WhatsApp</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Ahmed Assist.</p>
            <p>
              Ahmed Assist is independently run and not affiliated with
              Deathschool.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
