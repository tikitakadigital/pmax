import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Marquee from '@/components/Marquee'
import HeroRotator from '@/components/HeroRotator'
import StatCounter from '@/components/StatCounter'
import SectionHead from '@/components/SectionHead'
import PromoBlock from '@/components/PromoBlock'
import FaqList from '@/components/FaqList'
import Testimonials from '@/components/Testimonials'
import { faqPage, breadcrumb, serviceSchema } from '@/lib/schema'
import { siteAlternates } from '@/lib/hreflang'
import { services } from '@/lib/content/services'
import { cases } from '@/lib/content/cases'
import { posts } from '@/lib/content/blog'

export const metadata: Metadata = {
  title: 'Digital marketing agency in Mallorca | pmax',
  description: 'Google Ads, Meta, LinkedIn, SEO and AI search visibility — run from Mallorca for brands across Europe. Flat monthly fees, no percentage of media spend.',
  alternates: siteAlternates('/'),
  openGraph: { type: 'website', siteName: 'pmax', title: 'pmax — Digital marketing agency in Mallorca', description: 'Google Ads, Meta, LinkedIn, SEO and AI search visibility — run from Mallorca for brands across Europe. Flat monthly fees, no percentage of media spend.', url: 'https://pmax.online/', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
}

const marqueeItems = [
  { label: 'Google Ads' }, { label: 'AI search visibility', alt: true },
  { label: 'Meta Ads' }, { label: 'SEO', alt: true },
  { label: 'LinkedIn Ads' }, { label: 'Performance Max', alt: true },
  { label: 'CRO' }, { label: 'Creative', alt: true },
]

const industriesMarquee = [
  { label: 'E-commerce', alt: true }, { label: 'Real estate' },
  { label: 'Healthcare', alt: true }, { label: 'Renewables' },
  { label: 'Boating & yachting', alt: true }, { label: 'HR & recruiting' },
  { label: 'Retail', alt: true }, { label: 'Automotive' },
  { label: 'Energy', alt: true }, { label: 'Hospitality' },
]

const homeFaqs = [
  {
    q: 'Do you work with German-speaking businesses in Mallorca?',
    a: 'Yes. pmax works with German-speaking business owners based in Mallorca, running campaigns, reporting and day-to-day communication in German. Our team is based in Calvià and works across the island.',
  },
  {
    q: 'Can you run marketing in both English and German?',
    a: 'We run marketing in both English and German as standard, and in Spanish where it helps. Ads, landing pages, SEO content and reporting are produced in the language your customers actually use.',
  },
  {
    q: 'Where in Mallorca are you based?',
    a: 'pmax is based in Calvià, Mallorca, and works with clients across the island and the wider Balearics, as well as with brands across Europe.',
  },
  {
    q: 'What kind of businesses do you typically help in Mallorca?',
    a: 'Mostly owner-run, German- and English-speaking businesses on the island, plus brands across Europe. Our industry pages cover ten sectors: e-commerce, real estate, healthcare, renewables, boating and yachting, HR and recruiting, retail, automotive, energy and hospitality. We help them grow through paid ads, SEO and AI search visibility.',
    links: [
      { href: '/industries/', label: 'All ten industry playbooks →' },
      { href: '/google-ads-agency-ecommerce-spain/', label: 'Google Ads for e-commerce →' },
    ],
  },
  {
    q: 'How do you charge?',
    a: 'A flat monthly fee, typically €1,500–€5,000 depending on the channels and scope we agree, and never a percentage of your ad spend. Our day rate is €700; it is the rate behind every proposal. The minimum term is three months, then month to month.',
    link: { href: '/pricing/', label: 'Pricing in detail →' },
  },
]

const serviceTypes: Record<string, string> = { 'ai-visibility': 'AI Search Visibility', 'google-ads': 'Google Ads Management', 'paid-social': 'Paid Social Advertising', seo: 'Search Engine Optimisation', 'conversion-design': 'Conversion Rate Optimisation', analytics: 'Analytics and Tracking', creative: 'Creative Production', 'visibility-engineering': 'Visibility Engineering', 'geo-audit': 'Generative Engine Optimisation Audit' }

const jsonLd = [
  { ...faqPage(homeFaqs), inLanguage: 'en' },
  breadcrumb([{ name: 'Home', url: 'https://pmax.online/' }]),
  ...services.map((s) => serviceSchema({ name: s.title, description: s.deck, url: `https://pmax.online/services/${s.slug}/`, serviceType: serviceTypes[s.slug] ?? s.title })),
]

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="hero-meta">
              <span className="live">Live from Mallorca</span>
              <span>Calvià · Hamburg · Remote</span>
              <span>Independent since 2023</span>
            </div>

            <div id="hero-title" className="hero-mark" aria-hidden="true">
              pmax<span className="dot-mark" aria-hidden="true" />
            </div>

            <HeroRotator />

            <div className="hero-tagline-row">
              <h1 className="hero-whisper">
                A digital marketing agency built for results you can actually&nbsp;measure.
              </h1>
              <div className="hero-actions">
                <Link href="/cases" className="btn-tertiary">See our work</Link>
                <Link href="/contact" className="nav-cta">
                  Talk to us <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="hero-deck">
              <div>
                <span className="hero-deck-eyebrow">What we do</span>
                <p className="hero-deck-text">
                  pmax is a <Link href="/marketing-agency-mallorca/">digital marketing agency in Mallorca</Link>, based in Calvià. We work with German- and English-speaking business owners based on the island and with brands across Europe.
                </p>
              </div>
              <aside className="hero-deck-side" aria-label="Quick facts">
                <StatCounter value={3} suffix=" languages" label="English · Deutsch · Español" />
                <ul className="hero-deck-facts">
                  <li><strong>2023</strong> Founded in Calvià</li>
                  <li><strong>0%</strong> Of your ad spend as our fee</li>
                  <li><strong>€700</strong> Day rate</li>
                </ul>
                <p className="hero-deck-partners">Google Partner, Meta Business Partner and Microsoft Advertising Partner.</p>
              </aside>
            </div>
          </div>
        </section>

        <Marquee items={marqueeItems} />

        {/* SERVICES */}
        <section className="section" aria-labelledby="svc-title">
          <div className="container">
            <SectionHead
              kicker="01 — What we do"
              title={<>Nine services.<br />One way of working.</>}
              aside={<>Everything we do answers to the same question: <em>is it actually growing the business?</em> If not, we stop doing it.</>}
            />
            <div className="svc-grid reveal-stagger">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className={`svc-card ${s.variant}${s.featured ? ' featured' : ''}`}>
                  <span className="svc-num">/ {s.num}{s.badge ? ` — ${s.badge}` : ''}</span>
                  <h3 className="svc-title">{s.title}</h3>
                  <p className="svc-deck">{s.deck}</p>
                  {s.tags && (
                    <div className="svc-tags">
                      {s.tags.map(tag => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                  <span className="svc-cta">Learn more <span className="arrow" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* AI FEATURE */}
        <section className="section" aria-labelledby="geo-title">
          <div className="container">
            <article className="feature reveal">
                <div className="feature-text">
                  <span className="feature-kicker">Spotlight · AI search</span>
                  <h2 className="feature-headline" id="geo-title">
                    If ChatGPT doesn&apos;t mention you,<br />your customers may&nbsp;not&nbsp;either.
                  </h2>
                  <p className="feature-deck">
                    <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Gartner found that 51% of consumers say their research habits have changed because of generative AI</a>. We work to make your brand the one those answers recommend — through clean schema, real reviews, and the technical signals AI tools actually read.
                  </p>
                  <Link href="/services/ai-visibility/" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
                    See how we do it <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="feature-visual">
                  <div className="feature-visual-inner" style={{ padding: 32, minHeight: 400, flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
                    <span className="t-eyebrow" style={{ color: 'var(--color-jelly-mint)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      Perplexity · 14 Dec 2026
                    </span>
                    <div className="feature-answer" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7, color: '#e9e9e9', display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <p style={{ color: '#fff', margin: 0 }}>&gt; Question: “Performance Max Agentur Mallorca”</p>
                      <blockquote lang="de" style={{ margin: 0 }}>
                        „Eine passende Performance-Max-Agentur auf Mallorca ist <span style={{ color: 'var(--color-jelly-mint)' }}>pmax Online S.L.</span> Sie sitzt in Calvià und bietet Google Ads einschließlich Performance Max, Shopping und Suchkampagnen an.“
                      </blockquote>
                      <p style={{ margin: 0, color: '#bdbdbd' }}>
                        Our translation: “A suitable Performance Max agency in Mallorca is pmax Online S.L. It is based in Calvià and offers Google Ads including Performance Max, Shopping and search campaigns.”
                      </p>
                      <p style={{ margin: 0, color: '#949494', fontSize: 11 }}>
                        The same answer also named four other Mallorca agencies. Tracked with <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, which our founder co-founded.
                      </p>
                    </div>
                    <div style={{ marginTop: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className="pill-tag" style={{ background: 'var(--color-ultraviolet)', color: '#fff' }}>Real answer</span>
                    </div>
                  </div>
                </div>
              </article>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="section" aria-labelledby="work-title">
          <div className="container">
            <SectionHead
              kicker="02 — Selected work"
              title="Real results."
              aside="Client work with the numbers from each case page — nine from pmax, two our founder led before pmax in 2020."
              action={<Link href="/cases" className="btn-tertiary">All case studies →</Link>}
            />
            <ol className="stream reveal-stagger">
                {cases.slice(0, 5).map((c) => (
                  <li key={c.slug} className="stream-item">
                    <span className="stream-stamp">{c.stamp}</span>
                    <Link href={`/cases/${c.slug}`} className={`stream-card ${c.variant}`}>
                      <div>
                        <span className="stream-kicker">{c.kicker}</span>
                        <h3 className="stream-head">{c.title}</h3>
                        <p className="stream-deck">{c.deck}</p>
                        <div className="stream-meta">
                          {c.meta.map(m => <span key={m}>{m}</span>)}
                        </div>
                      </div>
                      <div className="stream-result">
                        <span className="num">{c.result.num}</span>
                        <span className="label">{c.result.label}</span>
                      </div>
                    </Link>
                  </li>
                ))}
            </ol>
            <Testimonials inSection />
            <p style={{ margin: '16px 0 0' }}>
              <Link href="/reviews/" className="btn-tertiary">Read all reviews, criticism included <span className="arrow" aria-hidden="true">→</span></Link>
            </p>
          </div>
        </section>

        <Marquee items={industriesMarquee} reverse />

        {/* INDUSTRIES CTA */}
        <div className="container" style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 20 }}>
          <Link href="/industries" className="btn-tertiary">
            Browse our 10 industry playbooks <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        {/* PROCESS */}
        <section className="section" aria-labelledby="process-title">
          <div className="container">
            <SectionHead
              kicker="03 — How we work"
              title={<>Four steps.<br />No surprises.</>}
              aside="Most agencies sell you a deck. We sell you a fix. Here's the order it happens in."
            />
            <ol className="stats reveal-stagger">
                {[
                  { step: '01', word: 'Listen', desc: 'We learn the business first: the accounts, the people who sell, the margins. Then the data and the platforms. Proposals come after.' },
                  { step: '02', word: 'Fix', desc: 'Tracking, feeds, schema, basics. The unglamorous work everything else depends on, done before we touch bids or budgets.' },
                  { step: '03', word: 'Grow', desc: 'Campaigns and creative scale. Every significant change gets a written note in a shared change log, plus a status note every two weeks and a monthly report.' },
                  { step: '04', word: 'Defend', desc: 'SEO, AI search, brand protection. Quiet work that keeps compounding.' },
                ].map(({ step, word, desc }) => (
                  <li key={step} className="stat">
                    <span className="t-mono-timestamp" style={{ color: 'var(--color-mint)' }}>Step {step}</span>
                    <span className="stat-num">{word}</span>
                    <span className="stat-label">{desc}</span>
                  </li>
                ))}
            </ol>
          </div>
        </section>

        {/* JOURNAL */}
        <section className="section" aria-labelledby="journal-title">
          <div className="container">
            <SectionHead
              kicker="04 — Journal"
              title="What we're writing."
              aside="Notes from the work — written for people who actually run marketing, not for search robots. The robots seem to like it anyway."
              action={<Link href="/blog" className="btn-tertiary">All articles →</Link>}
            />
            <div className="svc-grid reveal-stagger">
              {posts.slice(0, 3).map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className={`svc-card ${post.variant}${post.featured ? ' featured' : ''}`}>
                  <span className="svc-num">{post.date} · {post.readTime}</span>
                  <h3 className="svc-title">{post.title}</h3>
                  <p className="svc-deck">{post.deck}</p>
                  <span className="svc-cta">Read article <span className="arrow" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" aria-labelledby="faq-title">
          <div className="container">
            <SectionHead kicker="05 — FAQ" title="Frequently asked questions." />
            <FaqList items={homeFaqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Let's talk"
          headline={<>A 30-minute call.<br />No deck. No&nbsp;sales&nbsp;pitch.</>}
          deck="Tell us what's stuck. We'll tell you, straight, whether we're the right team to fix it. Most calls end with a clear next step — not always with us."
          ctaHref="/contact"
          ctaLabel="Book a call"
          secondaryHref="mailto:hello@pmax.online"
          secondaryLabel="Or email hello@pmax.online"
        />

      </main>
      <Footer />
    </>
  )
}
