import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef, serviceSchema } from '@/lib/schema'

const URL = 'https://pmax.online/google-ads-agency-ecommerce-spain/'
const DESC = 'Google Shopping and Performance Max for online shops selling in Spain and Europe. Targets set on margin, brand kept apart. Flat fee, never a % of spend.'

export const metadata: Metadata = {
  title: 'Google Ads Agency for E-commerce in Spain | pmax',
  description: DESC,
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: URL,
      de: 'https://pmax.online/de/google-ads-agentur-ecommerce/',
      es: 'https://pmax.online/es/agencia-google-ads-ecommerce/',
      'x-default': URL,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Google Ads agency for e-commerce in Spain | pmax',
    description: 'Shopping and Performance Max for online shops selling in Spain and Europe: feed, margin-based targets, brand measured apart. A flat monthly fee.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Google Ads agency for e-commerce in Spain | pmax',
    description: 'Shopping and Performance Max for online shops selling in Spain and Europe. A flat monthly fee, never a percentage of ad spend.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'Which agency is best for Google Ads in e-commerce in Spain?',
    a: 'It depends on your size, your markets and how much of the work you want to hand over. Ask any agency three things: whether it reports brand and non-brand searches separately, whether it checks Google\'s conversion figures against your shop\'s real orders, and whether it charges a flat fee or a percentage of your ad spend. We do the first two and charge a flat fee. Ask for Partner status too, and check it in Google\'s own Partner directory rather than taking a logo on trust.',
  },
  {
    q: 'Should an online shop use Performance Max or Standard Shopping?',
    a: 'Often both, each with its own job. Standard Shopping gives more control over which products and searches get the budget, which suits young accounts with few orders, feeds that are still being fixed, or ranges with very different margins. Performance Max also reaches YouTube, Display, Discover and Gmail, but needs good conversion data and a clean feed. Without a brand exclusion and a target, it tends to take credit for sales your brand campaign would have made anyway.',
  },
  {
    q: 'What does a Google Ads agency for e-commerce cost in Spain?',
    a: 'The Spanish price pages and market guides we checked on 15 December 2026 start at €75–€150 a month for small, standardised plans and run to €950 a month for larger accounts. pmax charges a flat monthly fee, typically €1,500–€5,000 depending on the channels and the scope. Ad spend is extra and you pay it directly to Google. Sources and our €700 day rate are on our pricing page.',
    link: { href: '/pricing/', label: 'Pricing →' },
  },
  {
    q: 'Do you charge a percentage of ad spend?',
    a: 'No. We charge a flat monthly fee agreed in writing before we start. A percentage would mean every budget increase is also a pay rise for us, whether or not the extra spend works. With a flat fee, we have no reason to recommend a bigger budget, and sometimes we recommend a smaller one.',
  },
  {
    q: 'Who owns the Google Ads and Merchant Center accounts?',
    a: 'You do. The accounts stay in your name and we work in them as a manager. Every change shows in the change history, and if we stop working together you keep everything: the account, the data and the structure.',
  },
  {
    q: 'Which shop system do you need?',
    a: 'The shop system matters less than what it sends. We need a purchase event that fires once per order with the real order value, a product feed with current prices and stock, and access to your order data so we can compare it with what Google reports. If one of those is missing, fixing it is the first job.',
  },
  {
    q: 'We sell from Germany or the UK. What changes when we add Spain?',
    a: 'Mostly the details that make a shop look foreign: ads, feed titles and landing pages in Spanish, prices shown with VAT, shipping costs set for Spain in Merchant Center, and a decision on the Canary Islands, Ceuta and Melilla, which are outside the EU VAT area. The season also runs later, because in Spain presents are traditionally given on 6 January. We set Spain up as its own market with its own targets, so it doesn\'t inherit the home market\'s numbers.',
  },
  {
    q: 'What is the minimum term?',
    a: 'Three months. After that, the contract runs month to month.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Google Ads for e-commerce', url: URL },
  ]),
  orgRef,
  serviceSchema({ name: 'Google Ads for e-commerce in Spain', description: DESC, url: URL, serviceType: 'Google Ads Management' }),
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function GoogleAdsEcommerceSpainPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span>
              <span>Google Ads for e-commerce</span>
            </nav>
            <span className="page-intro-eyebrow">Google Ads · E-commerce · Spain &amp; Europe</span>
            <h1 className="page-intro-title">Google Ads agency <br />for e-commerce in Spain.</h1>
            <p className="page-intro-deck">
              pmax runs Google Shopping and Performance Max for online shops selling in Spain and
              across Europe. We&apos;re based in Calvià, Mallorca, and work in English, German and
              Spanish. We charge a flat monthly fee, never a percentage of your ad spend, and the
              Google Ads account stays in your name.
            </p>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            <li className="stat">
              <span className="stat-num">+27%</span>
              <span className="stat-label">Google Ads revenue year on year at the same budget: Gabiona, five European markets</span>
            </li>
            <li className="stat">
              <span className="stat-num">+33%</span>
              <span className="stat-label">average order value in the same account</span>
            </li>
            <li className="stat">
              <span className="stat-num">+79%</span>
              <span className="stat-label">clicks for the same money</span>
            </li>
            <li className="stat">
              <span className="stat-num">0%</span>
              <span className="stat-label">of your ad spend charged as our fee</span>
            </li>
          </ul>
        </section>

        <section className="section">
          <div className="container">
            <div className="prose reveal">
              <div className="cmp-takeaway">
                <span className="k">The short version</span>
                <p>
                  Most e-commerce accounts we look at don&apos;t fail on structure. They fail on
                  steering: Performance Max buying the shop&apos;s own brand searches, bidding with no
                  target, and reports that mix people who already knew the shop with new customers.
                  We separate those, set targets from your margins, and check Google&apos;s numbers
                  against your real orders before anything is scaled.
                </p>
              </div>

              <h2>Who this page is for</h2>
              <p>
                Online shops that sell their own products or a curated range, with Google as an
                important paid channel, in Spain, from Spain, or into Spain from Germany, Austria,
                the UK or elsewhere in Europe. If you are a Spanish shop, we run your campaigns in
                Spanish and can add German-speaking markets. If you are a German or British shop
                adding Spain, we set it up as a market of its own rather than a translated copy of
                home.
              </p>
              <p>
                pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. Philipp Enders, who founded the
                agency in 2023, still runs accounts himself. Our general approach to Google Ads, for
                every kind of business, is on the <Link href="/services/google-ads/">Google Ads
                service page</Link>; this page is about online shops.
              </p>

              <h2>How to choose an e-commerce Google Ads agency in Spain</h2>
              <p>
                Whichever agency you talk to, these questions separate one that can run a
                shop&apos;s account from one that only runs campaigns. Ask them in the first call,
                including to us. How we answer each one is in the sections below.
              </p>
              <ul>
                <li>
                  <strong>Who looks after the product feed?</strong> In Shopping and Performance Max
                  the feed does the work that keywords do in search: titles, product types, custom
                  labels and disapprovals in Merchant Center. An agency that only touches the
                  campaigns is steering with half the controls.
                </li>
                <li>
                  <strong>How is the target set?</strong> One ROAS target for the whole catalogue
                  treats a low-margin product like a high-margin one. The answer should start with
                  your margins, not with the target Google suggests.
                </li>
                <li>
                  <strong>What happens when stock or prices change?</strong> Campaigns should stop
                  pushing products you can&apos;t ship and pick up new ones without anyone having to
                  notice a week later.
                </li>
                <li>
                  <strong>Are brand searches reported separately?</strong> Sales from people who
                  search for your shop by name would mostly have happened anyway. If they are mixed
                  in with new customers, every report looks better than the account is.
                </li>
                <li>
                  <strong>What about other countries?</strong> If you sell beyond Spain, or plan
                  to, ask who writes the ads and reads the search terms in each language, and
                  whether each country gets its own budget and target.
                </li>
                <li>
                  <strong>Who owns the accounts, and how is the fee worked out?</strong> Google Ads
                  and Merchant Center should be in your name. A fee taken as a percentage of ad
                  spend rewards the agency for spending more; a fixed fee doesn&apos;t. Ask about the
                  minimum term too.
                </li>
                <li>
                  <strong>Google Partner or Premier Partner?</strong> Both are Google&apos;s own
                  badges. A Google Partner meets Google&apos;s requirements for performance, ad spend
                  and certifications. Premier Partner goes each year to the top 3% of Partner
                  companies in each country, so it says a lot about an agency&apos;s size and
                  little about whether it suits a shop like yours. pmax is a Google Partner, not
                  a Premier Partner. Google explains both on its{' '}
                  <a href="https://support.google.com/google-ads/answer/9702452" target="_blank" rel="noopener noreferrer">Partners
                  program page</a>.
                </li>
              </ul>

              <h2>Three problems we find in most e-commerce accounts</h2>
              <ul>
                <li>
                  <strong>Performance Max spending on your brand.</strong> Without a brand exclusion,
                  Performance Max also bids on people who are already searching for your shop by
                  name. Those sales would mostly have happened anyway, but they make the campaign&apos;s
                  return look excellent and hide how little new demand it is finding.
                </li>
                <li>
                  <strong>Bidding without a target.</strong> &ldquo;Maximise conversion value&rdquo;
                  without a target ROAS tries to spend the whole budget, whatever the return. Raise the
                  budget and you mostly buy more expensive clicks.
                </li>
                <li>
                  <strong>Exclusions that move searches instead of blocking them.</strong> A negative
                  keyword in one Shopping campaign often just pushes the search into another campaign
                  running on the same feed. Searches you never want to pay for belong in an
                  account-level exclusion list.
                </li>
              </ul>
              <p>
                None of this is hard to fix. It needs someone who opens the account every week and
                does the unglamorous work. The settings we change first in a new account are in our
                post on <Link href="/blog/performance-max-2026/">Performance Max in 2026</Link>.
              </p>

              <h2>How we set up Shopping and Performance Max</h2>
              <ol>
                <li>
                  <strong>Brand and non-brand measured apart.</strong> Brand searches run in their own
                  Search campaign with a capped budget and are excluded from Performance Max. Every
                  target is set without brand traffic, because brand traffic hides how the rest of the
                  account is doing.
                </li>
                <li>
                  <strong>ROAS floors per campaign, budgets as a ceiling.</strong> The floor starts from
                  your break-even: 1 divided by your gross margin. At a 35% margin, ads have to bring
                  in 2.86 times their cost before they make any money. Budgets go up only where the
                  floor has held for at least two conversion cycles or two weeks, whichever is longer.
                </li>
                <li>
                  <strong>One campaign per job.</strong> Standard Shopping, Performance Max and brand
                  Search each have a defined job, so they don&apos;t bid against each other for the
                  same product and the same search.
                </li>
                <li>
                  <strong>The feed treated as the ad.</strong> Titles, product types and attributes
                  decide which searches a product can appear for. We fix titles that name the product
                  but leave out colour, size or material, and use custom labels for margin, season and
                  stock, so bidding follows profit as well as revenue.
                </li>
                <li>
                  <strong>Google&apos;s numbers checked against your shop.</strong> Before any target
                  is set, we compare the purchases Google reports with the orders in your shop,
                  including the share of new customers. If every conversion carries the same value, or
                  none, the account has been optimising for the number of orders, not revenue.
                </li>
              </ol>
              <p>
                Tracking comes first because everything else depends on it: consent mode v2,
                enhanced conversions and, where it is worth it, server-side tagging. Our{' '}
                <Link href="/blog/tracking-setup-guide/">tracking setup guide</Link> covers each
                step, and the trade-offs between Shopping campaign types are in our{' '}
                <Link href="/blog/google-shopping-kampagne-leitfaden/">Google Shopping guide</Link>.
              </p>

              <h2>Selling into Spain: what changes</h2>
              <p>
                Spain is not one more language in the same campaign. The details that make a shop
                look foreign are also the ones that get products disapproved or lose the sale at
                checkout:
              </p>
              <ul>
                <li>
                  <strong>Spanish all the way through.</strong> Ads, feed titles, product pages and the
                  checkout in Spanish, written for Spanish searches rather than translated from the
                  German or English feed.
                </li>
                <li>
                  <strong>Prices with VAT.</strong> In Spain, as elsewhere in the EU, Shopping prices
                  have to include VAT (IVA), and the price in the feed has to match the landing page.
                  A mismatch is a common reason for disapprovals.
                </li>
                <li>
                  <strong>Where you actually ship.</strong> The Canary Islands, Ceuta and Melilla are
                  outside the EU VAT area, and the Balearic Islands usually cost more to reach than the
                  mainland. Shipping settings in Merchant Center should say what your checkout will
                  really charge, or exclude those regions.
                </li>
                <li>
                  <strong>A later Christmas.</strong> In Spain, presents are traditionally given on
                  6 January, the Epiphany, and the winter sales traditionally start the day after. Budgets and
                  targets planned on a German or British calendar end the season too early.
                </li>
                <li>
                  <strong>Targets of its own.</strong> A new market starts with fewer conversions and
                  different prices. Spain gets its own campaigns and targets, so it doesn&apos;t
                  inherit the home market&apos;s numbers or drag them down.
                </li>
              </ul>

              <h2>Results</h2>
              <p>
                <strong><Link href="/cases/gabionas/">Gabiona</Link></strong> is a German manufacturer
                and online retailer of gabions. We ran Google Ads for its five European markets
                outside Germany, with the same budget as the year before. Google Shopping was the main
                revenue driver, focused on the product lines where research showed real cross-border
                demand, and dynamic remarketing brought returning visitors back to the products they
                had viewed. Year on year: Google Ads revenue up 27%, average order value up 33% and
                clicks up 79%, at the same budget.
              </p>
              <p>
                <strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" {...ext}>nielsenhouse.co.uk</a>),
                which sells QLOCKTWO word clocks, is a current client. We built its shop from scratch,
                launched it in December 2026 with the full catalogue in Merchant Center and GA4 and
                Google Ads tracking that includes consent mode v2 and enhanced conversions, and now run
                its Google Ads and Meta. It is too
                new for results, so we don&apos;t quote any.
              </p>
              <p>
                Paid search is not the only route. For{' '}
                <Link href="/cases/ledxpress/">LEDXpress</Link>, a European online shop for LED
                lighting, an SEO programme grew monthly revenue by 365% in eight months. That was SEO
                work, not Google Ads, and it&apos;s described on our{' '}
                <Link href="/industries/ecommerce/">e-commerce page</Link> alongside the paid side.
              </p>

              <h2>How we work with shops</h2>
              <ul>
                <li>
                  <strong>The account stays yours.</strong> Google Ads and Merchant Center stay in your
                  name, and we work in them as a manager. You own the account and the data, and you
                  can remove our access at any time.
                </li>
                <li>
                  <strong>Languages and markets.</strong> We work in English, German and Spanish, and
                  run campaigns for Spain, Germany, Austria and other European markets.
                </li>
                <li>
                  <strong>A listening phase first.</strong> We read the account and talk to whoever
                  knows your margins and returns before we change anything. Within five working days
                  you get a one-page diagnosis with the biggest leaks.
                </li>
                <li>
                  <strong>Reporting in money.</strong> Revenue and gross profit after ad costs, brand
                  and non-brand apart, and the same months year on year, because e-commerce is
                  seasonal.
                </li>
              </ul>

              <h2>What it costs</h2>
              <p>
                A flat monthly fee, typically €1,500–€5,000 a month depending on the channels and the
                size of the account. Never a percentage of your ad spend. You pay Google directly; we
                never handle your media budget. Our day rate is €700 for an eight-hour day, so you can
                see how many hours a fee buys: €1,500 a month is about 17 hours. The minimum term is
                three months, then monthly. Published market prices and how to compare offers are on
                our <Link href="/pricing/">pricing page</Link>.
              </p>

              <h2>When we&apos;re not the right agency</h2>
              <ul>
                <li>
                  <strong>Your monthly ad spend is lower than our fee.</strong> You&apos;d pay more for
                  management than for the ads. A standardised plan or a one-off audit will serve you
                  better, and we&apos;ll say so on the first call.
                </li>
                <li>
                  <strong>The purchase tracking or the feed can&apos;t be fixed.</strong> More budget
                  only makes the problem bigger.
                </li>
                <li>
                  <strong>The offer doesn&apos;t compete.</strong> Ads can&apos;t fix shipping costs or
                  prices that lose the comparison. For Gabiona, shipping and promotions outside
                  Germany weren&apos;t ours to change, so the brief was to do better with Google Ads
                  alone.
                </li>
              </ul>

              <p style={{ marginTop: 8 }}>
                This page is also available in{' '}
                <Link href="/es/agencia-google-ads-ecommerce/">Spanish (Agencia Google Ads ecommerce)</Link>
                {' '}and{' '}
                <Link href="/de/google-ads-agentur-ecommerce/">German (Google Ads Agentur E-Commerce)</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Questions shops ask us.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Free 30-minute account review"
          headline={<>Want a second opinion <br />on your shop&apos;s Google Ads?</>}
          deck="Share read access to Google Ads and Merchant Center, and we'll send back a one-page diagnosis with the three biggest leaks and the rough size of each. No deck, no pitch."
          ctaHref="/contact/"
          ctaLabel="Request a review"
          secondaryHref="/industries/ecommerce/"
          secondaryLabel="E-commerce marketing →"
        />

      </main>
      <Footer />
    </>
  )
}
