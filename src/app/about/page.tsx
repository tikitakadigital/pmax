import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { siteAlternates } from '@/lib/hreflang'
import { breadcrumb } from '@/lib/schema'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://pmax.online/#philipp-enders',
  name: 'Philipp Enders',
  url: 'https://pmax.online/about/',
  jobTitle: 'Founder & Director',
  worksFor: { '@id': 'https://pmax.online/#org' },
  image: {
    '@type': 'ImageObject',
    url: 'https://pmax.online/philipp-enders.webp',
    width: 720,
    height: 844,
    caption: 'Philipp Enders, Founder & Director of pmax',
  },
  knowsAbout: [
    'Generative Engine Optimisation', 'GEO Audit', 'AI Search Visibility',
    'SEO', 'Google Ads', 'Performance Max', 'Meta Ads', 'Paid Social',
    'Server-side Tracking', 'Digital Marketing Strategy',
  ],
  sameAs: [
    'https://www.linkedin.com/in/philippenders/',
    'https://crunchjunkie.io/',
  ],
  description: 'Founder and Director of pmax, a performance marketing and AI visibility agency in Calvià, Mallorca. Co-founder of crunchjunkie, an AI citation tracking platform. 20+ years in digital marketing.',
}

export const metadata: Metadata = {
  title: 'About pmax: Google Ads, SEO & AI agency in Mallorca | pmax',
  description: 'Founded in 2023 in Calvià, Mallorca, by Philipp Enders. Google Ads, SEO and AI visibility in English, German and Spanish. Flat fee, never a % of ad spend.',
  alternates: siteAlternates('/about/'),
}

const jsonLd = [
  breadcrumb([{ name: 'Home', url: 'https://pmax.online/' }, { name: 'About', url: 'https://pmax.online/about/' }]),
  { '@context': 'https://schema.org', '@type': 'AboutPage', url: 'https://pmax.online/about/', name: 'About pmax', about: { '@id': 'https://pmax.online/#org' } },
  person,
]

const stats = [
  { num: '2023', label: 'Founded in Calvià, Mallorca, by Philipp Enders' },
  { num: '3', label: 'Working languages: English, German, Spanish' },
  { num: '0%', label: 'Of your ad spend charged as our fee' },
  { num: '€700', label: 'Day rate behind every proposal' },
]

export default function AboutPage() {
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
              <span>About</span>
            </nav>
            <span className="page-intro-eyebrow">About pmax</span>
            <h1 className="page-intro-title">
              Fewer things, <br /><em>done properly</em>.
            </h1>
            <p className="page-intro-deck">
              pmax is a performance marketing and AI visibility agency in Calvià, Mallorca. Philipp
              Enders founded it in 2023, and he still runs client accounts himself. We manage Google
              Ads, paid social, SEO and AI search visibility for brands across Europe, in English,
              German and Spanish, for a flat monthly fee that is never a percentage of your ad spend.
            </p>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            {stats.map(s => (
              <li key={s.num} className="stat">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <div className="container about-layout">

            <div className="prose reveal">
              <div className="cmp-takeaway">
                <span className="k">The short version</span>
                <p>
                  An agency for Google Ads, paid social, SEO and AI visibility, founded in 2023 and based
                  in Calvià. The founder works on client accounts. A flat fee of €1,500–€5,000 a month,
                  three months minimum, then month to month. Your ad accounts stay in your name, and every
                  significant change gets a written note the same working day.
                </p>
              </div>

              <h2>Why pmax exists</h2>
              <p>
                Most digital marketing agencies sell channels: Google, Meta and a bit of SEO, presented
                in the same deck whatever the business in front of them. Philipp Enders had seen a lot
                of those decks. Before pmax he founded and ran{' '}
                <a href="https://tikitaka.digital" target="_blank" rel="noopener">tikitaka.digital</a>,
                an agency in Hamburg. In 2023 he started pmax in Calvià, Mallorca, with a narrower
                idea: do fewer things, go deeper, and have the technical skill to actually fix a
                tracking setup or rebuild a product feed instead of discussing it in meetings.
              </p>
              <p>
                The principles are the same as in 2023. We take on clients we think we can genuinely
                help. We tell them the truth, including the parts they don&apos;t want to hear. And we
                charge a flat fee, not a percentage of media spend, because we never want a financial
                reason to recommend more advertising than a business needs.
              </p>
              <p>
                Philipp still runs accounts himself and writes most of our journal. Google Ads, paid
                social, SEO, analytics and AI visibility are worked on from Calvià, from the same data
                and towards the same goal, so a budget decision in one channel is checked against what
                it does to the others.
              </p>
              <p>
                Philipp also co-founded{' '}
                <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>,
                an AI citation tracking platform. We use it to track what ChatGPT, Perplexity, Gemini,
                Claude and Google&apos;s AI Overviews say about our clients, and about pmax. In the
                interest of full disclosure: when we recommend it, our founder has a stake in it.
              </p>

              <h2>How we work</h2>
              <p>
                Every engagement follows the same order. It isn&apos;t a methodology with a name, just
                the sequence that stops us from optimising the wrong thing.
              </p>
              <ol>
                <li>
                  <strong>A first call, 30 minutes, free.</strong> You tell us what you want to grow. We
                  tell you honestly whether we&apos;re the right agency for it. Sometimes we aren&apos;t.
                </li>
                <li>
                  <strong>A free diagnosis.</strong> Share read access to your ad accounts and you get a
                  one-page diagnosis with three concrete things to fix. For AI search, our free{' '}
                  <Link href="/services/geo-audit/">GEO audit</Link> shows what AI platforms say about
                  you today and which sources they draw on.
                </li>
                <li>
                  <strong>A listening phase.</strong> Before we suggest anything, we read the accounts
                  and talk to the people who sell, the people who maintain the website, and whoever
                  knows your margins.
                </li>
                <li>
                  <strong>A written plan with a fixed scope:</strong> which channels, which markets and
                  languages, how much creative and landing page work. The monthly fee follows from that
                  scope.
                </li>
                <li>
                  <strong>Measurement before bids.</strong> We agree with you what counts as a
                  conversion and fix how it&apos;s measured before we touch bids or budgets. Change the
                  bids first and the account only gets better at the wrong thing.
                </li>
              </ol>
              <p>Once the work is running, this is what you get:</p>
              <ul>
                <li>
                  <strong>A note for every significant change, the same working day:</strong> what
                  changed, why, what we expect, and when and how we&apos;ll check whether it worked.
                </li>
                <li><strong>One shared change log</strong> with every note, which you can open at any time.</li>
                <li><strong>A short status note every two weeks</strong>, on top of the monthly report.</li>
                <li>
                  <strong>A monthly report</strong> on leads, bookings or revenue from your own systems,
                  checked against what the ad platforms claim.
                </li>
                <li>
                  <strong>Accounts in your name.</strong> Google Ads, Meta, Merchant Center and analytics
                  belong to you. If we stop working together, you keep all of it.
                </li>
              </ul>
              <p>
                The change notes came out of criticism. All five clients who reviewed us on Sortlist in
                November 2026 said they would have liked more detailed progress updates. Since December
                2026, this is how we work with every client.
              </p>

              <h2>What we believe</h2>
              <ul>
                <li><strong>Boring fundamentals first.</strong> Tracking, feeds, structured data and conversion design make most of the difference. Everything else amplifies them.</li>
                <li><strong>Profit, not revenue.</strong> A ROAS figure that ignores margin is marketing fiction. Where we can, targets are set on gross margin, not on turnover.</li>
                <li><strong>Creative is a system, not a sideline.</strong> The algorithm decides which ad to show. You still decide which ads exist.</li>
                <li><strong>AI answers are part of search now.</strong> Buyers ask ChatGPT, Perplexity and Gemini for shortlists. We treat being named there as search work and measure it the same way: a baseline per engine, and the number of answers behind every percentage.</li>
                <li><strong>Honesty compounds.</strong> Telling a client their account isn&apos;t broken, when it isn&apos;t, can cost us a project. We&apos;d rather be the agency people trust when something really is broken.</li>
                <li><strong>Your data stays yours.</strong> Accounts, tracking and reports are set up so you could carry on without us.</li>
              </ul>

              <h2>When we&apos;re not the right fit</h2>
              <p>We would rather say this on the first call than three months in:</p>
              <ul>
                <li>
                  <strong>Your monthly ad spend is lower than our fee.</strong> You&apos;d pay more for
                  management than for the ads. A standardised plan or a one-off audit, so you can run the
                  account yourself, will serve you better.
                </li>
                <li>
                  <strong>You need enquiries within a few weeks from SEO or AI visibility.</strong> Both
                  take months to show results. Paid search is the faster route.
                </li>
                <li>
                  <strong>Nobody can change your website.</strong> Most SEO and AI visibility work
                  happens on the site itself. Without that access, there is little we can do.
                </li>
              </ul>

              <h2>Our work</h2>
              <p>
                Our <Link href="/cases/">work page</Link> has eleven case studies. Nine are pmax
                projects. Two are campaigns Philipp led in 2020, before pmax was founded, and they are
                labelled that way. Every figure we quote comes from one of those pages. A few examples:
              </p>
              <ul>
                <li>
                  <Link href="/cases/training-school-google-ads/">A multi-location training school</Link>{' '}
                  whose dashboard had been counting page views as conversions. We rebuilt the tracking
                  around real enquiries first; the account then produced 2.2× the leads on the same budget.
                </li>
                <li>
                  <Link href="/cases/gabionas/">Gabiona</Link>: Google Shopping and dynamic remarketing
                  across five European markets, with the same Google Ads budget as the year before.
                </li>
                <li>
                  <Link href="/cases/luxaflex/">The Luxaflex dealer network</Link>: paid search rebuilt
                  around brand, generic, local and offer-based searches, with local searches mapped to
                  the nearest dealer.
                </li>
                <li>
                  <Link href="/cases/imero/">IMERO</Link>: Google Ads and landing page work for a
                  regulated SaaS product in 11 languages.
                </li>
                <li>
                  <Link href="/cases/ledxpress/">LEDXpress</Link> and{' '}
                  <Link href="/cases/unisono/">Unisono Luxury Homes</Link>: an SEO rebuild for a
                  European online shop, and SEO, Google Ads, Microsoft Ads and web development run as one
                  weekly programme for a luxury villa brand.
                </li>
                <li>
                  SEO programmes for <Link href="/cases/primundus/">PRIMUNDUS</Link>,{' '}
                  <Link href="/cases/preo/">PREO Software</Link> and{' '}
                  <Link href="/cases/energy-utility/">a B2B energy utility</Link>.
                </li>
              </ul>
              <p>
                The two earlier campaigns, from 2020 and before pmax: a Meta brand campaign for{' '}
                <Link href="/cases/automotive/">Jaguar Land Rover</Link> and LinkedIn event sign-ups
                for <Link href="/cases/vc-investor/">an early-stage VC investor</Link>. We show them
                because the method is the one we still use.
              </p>

              <h2>What clients say</h2>
              <p>
                Clients have reviewed us on Sortlist, Google and Clutch. Our{' '}
                <Link href="/reviews/">reviews page</Link> lists every review with its source and date,
                and quotes what clients criticised as well as what they praised. If you&apos;d like to
                speak to a client in your industry, ask us and we&apos;ll put you in touch.
              </p>

              <h2>What we charge</h2>
              <p>
                A flat monthly fee, typically €1,500–€5,000, depending on the number of channels and the
                scope we agree in writing. Never a percentage of your ad spend: you pay Google, Meta and
                any other platform directly, and we never handle your media budget. Our day rate is €700
                for an eight-hour day. It&apos;s the rate behind our proposals, so you can work out how
                many hours a monthly fee buys. The minimum term is three months, then month to month.
                The details, with published prices from other agencies for comparison, are on our{' '}
                <Link href="/pricing/">pricing page</Link>.
              </p>

              <h2>Certifications &amp; partnerships</h2>
              <p>
                Google Partner. Meta Business Partner. Microsoft Advertising Partner.
                ISO 27001-aligned data handling for client information.
              </p>

              <h2>What we do</h2>
              <p>
                <Link href="/services/google-ads/">Google Ads</Link>,{' '}
                <Link href="/services/paid-social/">paid social</Link>,{' '}
                <Link href="/seo-company-mallorca/">SEO</Link>,{' '}
                <Link href="/services/ai-visibility/">AI search visibility</Link>,{' '}
                <Link href="/services/analytics/">analytics</Link>,{' '}
                <Link href="/services/conversion-design/">conversion design</Link> and{' '}
                <Link href="/services/creative/">creative production</Link>. On top of that,{' '}
                <Link href="/services/visibility-engineering/">Visibility Engineering</Link>, which
                runs SEO, AI visibility, digital PR and reputation as one plan, and the free{' '}
                <Link href="/services/geo-audit/">GEO audit</Link>. Most clients start with one or two
                services. <Link href="/services/">See all services →</Link>
              </p>
            </div>

            <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card-outlined reveal" style={{ padding: 0, overflow: 'hidden' }}>
                <Image
                  src="/philipp-enders.webp"
                  alt="Philipp Enders, Founder &amp; Director of pmax"
                  width={720}
                  height={844}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: 28 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-jelly-mint)', marginBottom: 14 }}>
                    Leadership
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 36, lineHeight: 0.95, color: '#fff', marginBottom: 8 }}>
                    Philipp Enders
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#949494', marginBottom: 14 }}>
                    Founder &amp; Director
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: '#e9e9e9', margin: 0 }}>
                    20+ years in digital marketing. Founder of{' '}
                    <a href="https://tikitaka.digital" target="_blank" rel="noopener" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>tikitaka.digital</a>,
                    {' '}the Hamburg-based agency, before opening pmax in Mallorca in 2023. Co-founder of{' '}
                    <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>CrunchJunkie</a>,
                    {' '}an AI citation tracking platform. Writes most of our journal and still runs
                    accounts personally.
                  </p>
                  <a
                    href="https://www.linkedin.com/in/philippenders/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', gap: 8, marginTop: 18, fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-jelly-mint)' }}
                  >
                    LinkedIn →
                  </a>
                </div>
              </div>

              <div className="card-slate reveal" style={{ padding: 28 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-jelly-mint)', marginBottom: 14 }}>
                  Mallorca HQ
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.55, color: '#fff', margin: 0 }}>
                  Calle Cordova, 5<br />
                  07184 Calvià<br />
                  Mallorca, Spain
                </p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.55, color: '#e9e9e9', margin: '14px 0 0' }}>
                  <a href="tel:+34871242160">+34 871 242 160</a><br />
                  <a href="mailto:hello@pmax.online">hello@pmax.online</a>
                </p>
              </div>

              <div className="reveal" style={{ border: '1px solid var(--color-ultraviolet)', borderRadius: 'var(--radius-card)', padding: 28 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-ultraviolet)', marginBottom: 14 }}>
                  Start a project
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: '#e9e9e9', margin: '0 0 18px' }}>
                  First call is 30 minutes, on us. Tell us what you&apos;re trying to grow, and we&apos;ll
                  tell you whether we&apos;re the right agency for it.
                </p>
                <Link href="/contact/" className="btn-primary" style={{ display: 'flex', justifyContent: 'center' }}>
                  Book a call <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>

          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
