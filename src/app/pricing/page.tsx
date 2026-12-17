import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'

const URL = 'https://pmax.online/pricing/'

export const metadata: Metadata = {
  title: 'Google Ads Agency Pricing: Flat Monthly Fee | pmax',
  description: 'What a Google Ads agency costs, with published prices from Spain and the UK, and what pmax charges: a flat monthly fee, never a percentage of ad spend.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: URL,
      de: 'https://pmax.online/de/preise/',
      es: 'https://pmax.online/es/precios/',
      'x-default': URL,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Google Ads agency pricing | pmax: a flat monthly fee',
    description: 'How Google Ads agencies charge, what others publish (with sources), and what pmax charges: €1,500–€5,000 a month, never a percentage of ad spend.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Google Ads agency pricing | pmax',
    description: 'A flat monthly fee, never a percentage of ad spend. Published market prices with sources, and how to compare offers.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'How much does a Google Ads agency cost?',
    a: 'It depends on how much work the fee buys. In Spain, the standardised plans we found published start at €75–€150 a month for small accounts and run to €950 a month; in the UK, market guides quote management fees from £250–£400 a month for small businesses up to £5,000 or more. Prices checked on 15 December 2026, sources listed on this page. Your ad spend is paid on top, directly to Google.',
  },
  {
    q: 'Is a flat fee better than a percentage of ad spend?',
    a: 'A flat fee doesn\'t reward the agency for raising your budget; a percentage does. With a percentage, every budget increase is also a pay rise for the agency, whether or not the extra spend works. For accounts with a fairly stable budget, a flat fee is the more transparent model.',
  },
  {
    q: 'How much does pmax charge?',
    a: 'A flat monthly fee, typically €1,500–€5,000 a month depending on the number of channels and the scope we agree. Never a percentage of your ad spend.',
  },
  {
    q: 'Do you have a day rate?',
    a: 'Yes: €700 for an eight-hour day, about €87.50 an hour. It is the rate behind our proposals, so you can work out how many hours a monthly fee buys: €1,500 a month is about 17 hours. Ongoing management is still billed as one flat monthly fee.',
  },
  {
    q: 'Is ad spend included in the fee?',
    a: 'No. You pay Google, Meta and any other platform directly from your own accounts. Our fee covers our work only, and we never handle your media budget.',
  },
  {
    q: 'What is the minimum term?',
    a: 'Three months. After that, the contract runs month to month.',
  },
  {
    q: 'Does the fee cover more than Google Ads?',
    a: 'It covers the scope we agree in writing. That can be Google Ads alone, Google Ads with paid social, or our Visibility Engineering programme, which can include paid media within the same fee and includes AI visibility tracking.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Pricing', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span>
              <span>Pricing</span>
            </nav>
            <span className="page-intro-eyebrow">Pricing · Google Ads &amp; paid media</span>
            <h1 className="page-intro-title page-intro-title--long">Google Ads agency pricing. <br />A flat fee, in writing.</h1>
            <p className="page-intro-deck">
              pmax charges a flat monthly fee for Google Ads and paid media management, typically
              €1,500–€5,000 a month depending on the channels and the scope. Never a percentage of
              your ad spend. You pay Google and Meta directly. The minimum term is three months,
              then monthly. Below: how agencies charge, what others publish, and how to compare offers.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc extra={[{ label: 'Questions, answered', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">The short version</span>
                <p>
                  A Google Ads fee is a number of hours. A €150 plan and a €1,500 retainer can both be
                  fair prices; they just buy very different amounts of work. Ask every agency how many
                  hours its fee includes, and whether the fee rises when your ad budget does.
                </p>
              </div>

              <h2>Three ways agencies charge</h2>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Model</th><th>How it works</th><th>For</th><th>Against</th></tr></thead>
                  <tbody>
                    <tr><th>Flat monthly fee</th><td>One amount a month, whatever you spend on ads</td><td>You know what you pay. The agency earns nothing extra when you spend more</td><td>A low fee also means few hours</td></tr>
                    <tr><th>Percentage of ad spend</th><td>A share of what you pay Google, commonly 10–20% in the guides below</td><td>Scales with the account</td><td>The agency earns more when your budget goes up, whether or not it works</td></tr>
                    <tr><th>Hourly or day rate</th><td>You pay for the time worked</td><td>You pay only for what is used</td><td>Hard to budget for</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                We charge a flat fee for a simple reason. If we took a percentage, recommending a bigger
                budget would raise our income. With a flat fee, whatever you save on clicks stays with
                you, and when we tell you to spend less, you can take that at face value.
              </p>

              <h2>What other agencies publish</h2>
              <p>
                Prices checked on 15 December 2026 on each source page. They change, so check them
                before you decide. Figures are as published; where a page doesn&apos;t say whether VAT
                is included, we don&apos;t either.
              </p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Source</th><th>Market</th><th>Published price</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href="https://www.todobravo.es/tarifas/google-ads-sem/" {...ext}>TodoBravo</a></th>
                      <td>Spain, agency price page</td>
                      <td>€99/month (€199 setup), €149/month (€299 setup), €250/month (€499 setup) for its three published plans</td>
                    </tr>
                    <tr>
                      <th><a href="https://jrcweb.es/precios-google-ads/" {...ext}>JRC Web</a></th>
                      <td>Spain, agency price page</td>
                      <td>€150, €290, €490 or €950 a month + VAT, by recommended ad spend (up to €500, €1,500, €3,000, or more)</td>
                    </tr>
                    <tr>
                      <th><a href="https://www.cyberclick.es/numerical-blog/cuanto-cuesta-contratar-una-agencia-google-ads-en-espana" {...ext}>Cyberclick</a></th>
                      <td>Spain, market guide</td>
                      <td>From €75–€200/month for basic plans, €300–€600/month for medium or advanced campaigns, over €600/month for large accounts</td>
                    </tr>
                    <tr>
                      <th><a href="https://oneppcagency.co.uk/pricing/" {...ext}>One PPC Agency</a></th>
                      <td>UK, agency price page</td>
                      <td>£360, £450 or £720 a month, by ad spend band; hourly work at £90 an hour + VAT; no percentage of ad spend</td>
                    </tr>
                    <tr>
                      <th><a href="https://ppcgeeks.co.uk/ppc/google-ads-management-pricing/" {...ext}>PPC Geeks</a></th>
                      <td>UK, market guide</td>
                      <td>Management £300–£5,000+ a month (small businesses from £250–£400); setup £250–£1,500; percentage model 10–20% of spend</td>
                    </tr>
                    <tr>
                      <th><a href="https://anicca.co.uk/blog/ppc-agency-costs-to-manage-google-ads-pay-per-click/" {...ext}>Anicca Digital</a></th>
                      <td>UK, market guide</td>
                      <td>Individuals or small agencies from £350/month; larger or accredited agencies a minimum of about £1,000/month; percentage model typically 10–15%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Why a €150 fee and a €1,500 fee aren&apos;t the same service</h2>
              <p>
                Divide a monthly fee by the agency&apos;s hourly rate and you know how many hours
                you&apos;re buying. Our rate is €700 for an eight-hour day, about €87.50 an hour. At
                that rate, €150 buys less than two hours a month: time to look at an account, not to
                work on it. €1,500 buys about 17 hours, and €5,000 about 57.
              </p>
              <p>
                Ask every agency you talk to for its own rate, or for the hours its fee includes. Some
                publish it: One PPC Agency lists £90 an hour next to packages from £360 a month. If a
                package were billed at that rate, it would buy four hours a month.
              </p>
              <p>
                Whether that&apos;s enough depends on the account. One search campaign for a local
                business needs far less time than an online shop running Shopping and Performance Max
                in several markets. What fills the hours in a Google Ads account that works:
              </p>
              <ul>
                <li>Reviewing search terms every week and excluding the ones that spend without selling.</li>
                <li>Adjusting bid targets and budgets one change at a time, then waiting to see the effect.</li>
                <li>Keeping brand and non-brand searches apart, so brand traffic doesn&apos;t flatter the numbers.</li>
                <li>Checking that the conversions Google counts match your real orders or enquiries.</li>
                <li>Telling you what happened and what we&apos;ll do next.</li>
              </ul>

              <h2>What our fee covers</h2>
              <ul>
                <li>Full management of the account: bids, budgets, keywords, exclusions, ads and the Shopping feed.</li>
                <li>Reporting when you need it, showing what changed and why.</li>
                <li>The Google Ads account stays in your name. If we stop working together, you keep all of it.</li>
                <li>You pay Google and Meta directly. We never handle your media budget.</li>
                <li>Minimum term of three months; after that, month to month.</li>
              </ul>
              <p>
                The fee covers the scope we agree in writing before we start: which channels, which
                markets and languages, and how much creative and landing page work. That can be{' '}
                <Link href="/services/google-ads/">Google Ads</Link> alone, Google Ads with{' '}
                <Link href="/services/paid-social/">paid social</Link>, or our{' '}
                <Link href="/services/visibility-engineering/">Visibility Engineering</Link> programme,
                which can include paid media within the same fee and includes AI visibility tracking.
                pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. All services are on the{' '}
                <Link href="/services/">services page</Link>.
              </p>
              <p>
                What clients say about working with us, criticism included, is on our{' '}
                <Link href="/reviews/">reviews page</Link>.
              </p>

              <h2>When we&apos;re not worth it</h2>
              <p>
                If your monthly Google Ads spend is lower than our fee, we&apos;re probably not the right
                fit: you&apos;d pay more for management than for the ads. A standardised plan like the
                ones in the table above, or a one-off audit so you can run the account yourself, will
                serve you better. We&apos;ll say so on the first call.
              </p>

              <h2>Questions to ask any agency before you sign</h2>
              <ol>
                <li>How many hours a month does the fee include?</li>
                <li>Does the Google Ads account stay in my name?</li>
                <li>Is there a minimum term or a setup fee?</li>
                <li>What happens to the fee if I raise or cut my ad budget?</li>
                <li>How do you measure sales: with Google&apos;s numbers or with my real orders?</li>
              </ol>

              <div className="prose-callout">
                <div className="prose-callout-kicker">Why we price this way</div>
                <p>
                  The longer argument against percentage-of-spend pricing is in our journal:{' '}
                  <Link href="/blog/agency-pricing-honest/">why we charge flat fees, not a percentage of media spend</Link>.
                </p>
              </div>

              <p style={{ marginTop: 8 }}>
                This page is also available in{' '}
                <Link href="/de/preise/">German (Preise)</Link> and{' '}
                <Link href="/es/precios/">Spanish (Precios)</Link>.
              </p>
            </>} />
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Questions, answered.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Get a fixed price"
          headline={<>Tell us the scope. <br />We&apos;ll send you a number.</>}
          deck="A 30-minute call about your account, your markets and your budget. Afterwards you get a monthly fee in writing, or an honest note that a cheaper plan would serve you better."
          ctaHref="/contact/"
          ctaLabel="Book a call"
          secondaryHref="/services/google-ads/"
          secondaryLabel="Our Google Ads service →"
        />

      </main>
      <Footer />
    </>
  )
}
