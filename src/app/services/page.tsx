import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import { siteAlternates } from '@/lib/hreflang'
import { breadcrumb, orgRef } from '@/lib/schema'
import { services } from '@/lib/content/services'

export const metadata: Metadata = {
  title: 'Services: Google Ads, SEO & AI visibility | pmax',
  description: 'Nine services: Google Ads, paid social, SEO, AI visibility (GEO), tracking, CRO and creative. Flat monthly fee, never a % of ad spend. Free GEO audit.',
  alternates: siteAlternates('/services/'),
}

const faqs = [
  { q: 'What services does pmax offer?', a: 'pmax offers nine services: Visibility Engineering (our flagship programme that runs GEO, SEO, digital PR and reputation as one plan), AI search visibility (GEO), Google Ads (Search, Shopping, Performance Max, Demand Gen and YouTube, plus Microsoft Advertising for search), paid social (Meta, LinkedIn, TikTok, Pinterest), SEO (technical, content, multilingual, local), conversion design (landing pages, forms, checkouts and A/B testing), analytics and tracking (GA4, server-side tagging, Consent Mode v2, CRM-fed offline conversions), creative production (video, static and UGC ads for paid media), and the GEO audit (a free initial review of how AI platforms represent your brand).' },
  { q: 'Can I start with just one service?', a: 'Yes, and most clients do. A business with tracking problems starts with analytics, an online shop often with Google Ads, a brand that AI answers get wrong with the free GEO audit. We add services when the numbers show they would pay off, not because a package says so.' },
  { q: 'What size of business does pmax typically work with?', a: 'Owner-led businesses on Mallorca and brands across Europe that sell in English, German or Spanish, from a single online shop to a franchise network with dozens of locations. What matters more than size is whether the work can move your business. We are not the right fit if your monthly ad spend is lower than our fee, if you need enquiries within a few weeks from SEO or AI visibility (paid search is the faster route), or if nobody on your side can change the website. We will tell you on the first call.' },
  { q: 'Do you charge a percentage of media spend?', a: 'No. We charge a flat monthly fee, typically €1,500–€5,000 depending on the channels and scope we agree in writing. A percentage of spend creates the wrong incentive: an agency earns more by recommending a bigger budget. A flat fee lets us recommend what is right for your business, which sometimes means spending less. You pay Google, Meta and other platforms directly.', link: { href: '/pricing/', label: 'Pricing and how to compare agencies →' } },
  { q: 'Where is pmax based and which markets do you serve?', a: 'We are based in Calvià, Mallorca. We work for businesses on Mallorca and the Balearics and for companies in Spain and across Europe, in English, German and Spanish. Our case studies include clients in Germany and on Mallorca, an online shop advertising in five European markets and a software company running campaigns in 11 languages.' },
  { q: 'How long are pmax retainers?', a: 'The minimum term is three months. After that, contracts roll month to month. We never lock clients in beyond what is fair — if we are not delivering, you should be able to leave easily.' },
]

const jsonLd = [
  breadcrumb([{ name: 'Home', url: 'https://pmax.online/' }, { name: 'Services', url: 'https://pmax.online/services/' }]),
  orgRef,
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
]

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <span>Services</span>
            </nav>
            <span className="page-intro-eyebrow">01 — What we do</span>
            <h1 className="page-intro-title">
              Performance marketing,<br />built like <em>engineering</em>.
            </h1>
            <p className="page-intro-deck">
              Nine services. One operating system. We don&apos;t sell channels in isolation — we run a system where Google Ads, Meta, SEO, AI search and analytics all work from the same data and the same goal: profitable growth you can actually measure.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <header className="section-head reveal">
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">All services</div>
                <h2 className="section-head-title">Pick a&nbsp;starting&nbsp;point.</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
                <p className="section-head-aside" style={{ margin: 0 }}>Most clients start with one or two services and grow into a fuller programme as the numbers come in. We&apos;re happy either way.</p>
                <Link href="/cases/" className="btn-tertiary">See client results →</Link>
              </div>
            </header>

            <div className="svc-grid reveal-stagger">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}/`} className={`svc-card ${s.variant}${s.featured ? ' featured' : ''}`}>
                  <span className="svc-num">{s.num}{s.badge ? ` · ${s.badge}` : ''}</span>
                  <h3 className="svc-title">{s.title}</h3>
                  <p className="svc-deck">{s.deck}</p>
                  {s.tags && (
                    <div className="svc-tags">
                      {s.tags.map(tag => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                  <span className="svc-cta">See the method <span className="arrow" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <header className="section-head reveal">
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">Where to start</div>
                <h2 className="section-head-title">Which service fits your&nbsp;situation.</h2>
              </div>
            </header>
            <div className="prose reveal">
              <p>You don&apos;t need all nine. Start where the biggest leak is. These are the situations we hear most often on a first call, and where we usually begin.</p>
              <ul>
                <li><strong>You can&apos;t say which campaigns bring customers.</strong> Start with <Link href="/services/analytics/">analytics and tracking</Link>. Until Google and Meta count real enquiries and sales, every other service optimises on guesswork.</li>
                <li><strong>You run Google Ads, but the leads or sales don&apos;t add up.</strong> <Link href="/services/google-ads/">Google Ads</Link>: conversions fixed first, then the account structure, then bidding. Campaigns aimed at Spain have their own page: <Link href="/google-ads-agency-spain/">Google Ads in Spain</Link>.</li>
                <li><strong>You run an online shop.</strong> <Link href="/google-ads-agency-ecommerce-spain/">Google Ads for e-commerce</Link> covers Shopping, Performance Max and the product feed, with targets set on margin rather than revenue.</li>
                <li><strong>You need new demand, not just the searches that already exist.</strong> <Link href="/services/paid-social/">Paid social</Link>, on the platform that matches how your customers buy, with <Link href="/services/creative/">creative production</Link> if your team can&apos;t supply new ads every week.</li>
                <li><strong>Visitors arrive but don&apos;t enquire or buy.</strong> <Link href="/services/conversion-design/">Conversion design</Link> before more budget: the landing page, the form, the booking flow or the checkout.</li>
                <li><strong>Organic search is the gap.</strong> <Link href="/services/seo/">SEO</Link>, starting with a technical audit and a backlog your developers can work from.</li>
                <li><strong>AI answers get you wrong, or leave you out.</strong> Start with the free <Link href="/services/geo-audit/">GEO audit</Link>. If the gaps are worth closing, ongoing <Link href="/services/ai-visibility/">AI search visibility</Link> work follows.</li>
                <li><strong>You want SEO, AI visibility and PR as one plan.</strong> <Link href="/services/visibility-engineering/">Visibility Engineering</Link> runs them with one backlog and one monthly report, instead of three suppliers with three reports.</li>
              </ul>
              <p>Prefer to look by sector? Our <Link href="/industries/">industry pages</Link> show how we approach ten of them, from e-commerce and real estate to healthcare and hospitality. Not sure at all? That is what the first call is for.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <header className="section-head reveal">
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">How we work</div>
                <h2 className="section-head-title">The same way, whichever service.</h2>
              </div>
            </header>
            <div className="prose reveal">
              <ul>
                <li><strong>We start by listening.</strong> We read your accounts and talk to the people who sell, the people who run the website and whoever knows your margins. Then you get a written plan with a fixed scope.</li>
                <li><strong>Measurement before bids.</strong> We agree what counts as a conversion and fix how it is measured before we touch bids or budgets.</li>
                <li><strong>A note for every significant change:</strong> what changed, why, what we expect and when we will check. Every note goes into one shared change log you can open at any time.</li>
                <li><strong>A short status note every two weeks</strong> and a <strong>monthly report</strong> on leads, bookings or revenue from your own systems, checked against what the ad platforms claim.</li>
                <li><strong>Accounts in your name.</strong> Google Ads, Meta, Merchant Center and analytics belong to you, and you pay ad spend directly to the platforms. We never handle your media budget.</li>
              </ul>

              <h2>What it costs</h2>
              <p>A flat monthly fee, typically €1,500–€5,000, depending on the number of channels and the scope we agree in writing. Never a percentage of your ad spend. Our day rate of €700 is the rate behind every proposal, so you can work out how many hours a fee buys. The minimum term is three months, then month to month. The details, with published prices from other agencies for comparison, are on our <Link href="/pricing/">pricing page</Link>.</p>
              <p>pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. Clients have reviewed us on Sortlist, Google and Clutch; our <Link href="/reviews/">reviews page</Link> lists every review with its source and date, criticism included.</p>
            </div>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 64, paddingBottom: 96 }}>
          <div className="promo reveal">
            <div>
              <span className="promo-eyebrow">Start a project</span>
              <h2 className="promo-headline">Want to talk through a&nbsp;service?</h2>
              <p className="promo-deck">The first call is 30 minutes and free. We&apos;ll look at where you are now and tell you honestly which one or two services would make the biggest difference, or whether we&apos;re the right agency at all.</p>
            </div>
            <Link href="/contact/" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
              Book a call <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="section faq-section" aria-labelledby="faq-h">
          <div className="container">
            <header className="section-head reveal" style={{ marginBottom: 24 }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">FAQ</div>
                <h2 className="section-head-title" id="faq-h">Questions, answered.</h2>
              </div>
            </header>
            <FaqList items={faqs} />
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
