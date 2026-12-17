import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'
import { testimonials, SORTLIST_PROFILE } from '@/lib/content/testimonials'

const URL = 'https://pmax.online/reviews/'
const GOOGLE_PROFILE = 'https://maps.google.com/?cid=17191292933684607201'
const CLUTCH_PROFILE = 'https://clutch.co/profile/pmax-online-sl'

// Visible reviews only. No Review or AggregateRating schema (owner decision):
// see the note in src/lib/content/testimonials.ts.
export const metadata: Metadata = {
  title: 'Client Reviews of pmax, Criticism Included | pmax',
  description: 'Every pmax review with source and date: Sortlist, Google and Clutch, as of 15 December 2026. What clients criticised, and what we changed because of it.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: URL,
      de: 'https://pmax.online/de/erfahrungen/',
      es: 'https://pmax.online/es/opiniones/',
      'x-default': URL,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'pmax reviews: what clients say, criticism included',
    description: 'Reviews on Sortlist, Google and Clutch with source and date, the one thing all five Sortlist reviewers criticised, and what we changed.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'pmax reviews, criticism included',
    description: 'Every review with source and date, what clients criticised, and how to check agency reviews before you hire.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'What do clients say about pmax?',
    a: 'Five clients reviewed us on Sortlist in November 2026, all with 5 out of 5. They praised working with us as a partner, plain explanations, and the time we took to understand their product and audience. All five also said the same thing could be better: they wanted more detailed progress updates.',
  },
  {
    q: 'Where can I find independent reviews of pmax?',
    a: 'On Sortlist (5 reviews, 5.0), on our Google Business Profile (2 reviews, 5.0) and on Clutch (1 verified review, 5.0), as of 15 December 2026. One of the two Google reviews is from a member of our founder\'s family.',
  },
  {
    q: 'Why were all the Sortlist reviews posted within two days?',
    a: 'Because we asked our clients for a review at the same time, in November 2026, and they answered within two days. It is not a sign of anything else, but it is worth knowing when you read the dates.',
  },
  {
    q: 'What did pmax change after the criticism?',
    a: 'Since December 2026, every significant change to an account gets a short written note the same working day: what changed, why, what we expect, and when and how we will check whether it worked. All notes go into one shared change log the client can open at any time, and every two weeks there is a short status note on top of the monthly report.',
  },
  {
    q: 'Can I talk to a pmax client?',
    a: 'Yes. On request, we put you in touch with a client from a similar industry.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Reviews', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

const ORDER = ['Klaus G. Roelcke', 'Maximilian Madl', 'Arslan Avakov', 'Christian Dreise', 'Adrian Valea']
const sortlistReviews = ORDER.map(name => testimonials.find(t => t.name === name)!).filter(Boolean)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmt = (d: string) => {
  const [y, m, day] = d.split('-')
  return `${Number(day)} ${MONTHS[Number(m) - 1]} ${y}`
}

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span>
              <span>Reviews</span>
            </nav>
            <span className="page-intro-eyebrow">Reviews · as of 15 December 2026</span>
            <h1 className="page-intro-title page-intro-title--long">What clients say about pmax. <br />Criticism included.</h1>
            <p className="page-intro-deck">
              Five clients have reviewed us on Sortlist, all with 5 out of 5. On Google we have two
              reviews (5.0), on Clutch one verified review (5.0). This page lists every one of them with
              its source and date, what our clients criticised, and what we changed because of it.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc extra={[{ label: 'Questions, answered', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">The short version</span>
                <p>
                  Eight reviews on three platforms, all rated 5.0. That is still a small number. One of the two
                  Google reviews is from a member of our founder&apos;s family. All five Sortlist reviewers
                  asked for more detailed progress updates; since December 2026, every significant change
                  gets a written note the same day.
                </p>
              </div>

              <h2>All ratings at a glance</h2>
              <p>As shown on each platform on 15 December 2026.</p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Platform</th><th>Rating</th><th>Reviews</th><th>Worth knowing</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href={SORTLIST_PROFILE} {...ext}>Sortlist</a></th>
                      <td>5.0 out of 5</td>
                      <td>5</td>
                      <td>Named reviewers with company and role; all posted on 16 and 17 November 2026, after we asked</td>
                    </tr>
                    <tr>
                      <th><a href={GOOGLE_PROFILE} {...ext}>Google</a></th>
                      <td>5.0 out of 5</td>
                      <td>2</td>
                      <td>One review is from a member of our founder&apos;s family. Google marks the reviews as not verified</td>
                    </tr>
                    <tr>
                      <th><a href={CLUTCH_PROFILE} {...ext}>Clutch</a></th>
                      <td>5.0 out of 5</td>
                      <td>1</td>
                      <td>Verified by Clutch; the reviewer chose to stay anonymous</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Reviews on Sortlist</h2>
              <p>
                The reviews are public on <a href={SORTLIST_PROFILE} {...ext}>our Sortlist profile</a>.
                Sortlist asks every reviewer about the goal of the project, what went well and what could
                have been better. All five reviews arrived on 16 and 17 November 2026, because we asked our
                clients at the same time. The reviews are written in German. Below are short excerpts in
                the original, each followed by our own English translation; the full text is on Sortlist.
              </p>
              {sortlistReviews.map(r => (
                <figure key={r.name} className="case-quote review-quote">
                  <blockquote lang="de">„{r.quote.de}“</blockquote>
                  <p className="review-tr">Our translation: “{r.quote.en}”</p>
                  <figcaption>
                    <cite>{r.name}, {r.role.en}, {r.company} · {r.service.en} · {fmt(r.date)} · Sortlist</cite>
                  </figcaption>
                </figure>
              ))}

              <h2>What our clients criticised</h2>
              <p>
                All five reviewers made the same point: they would have liked more detailed progress
                updates. Maximilian Madl wrote: <span lang="de">„Regelmäßigere Updates zum
                Kampagnenfortschritt und zu den nächsten geplanten Aktivitäten hätten es uns erleichtert,
                den Überblick zu behalten.“</span> (Our translation: “More regular updates on campaign
                progress and on the next planned activities would have made it easier for us to keep
                track.”) Klaus G. Roelcke would have liked <span lang="de">„bei einigen Anpassungen der
                Kampagnen etwas ausführlichere Erklärungen zu den jeweiligen Beweggründen“</span> (our
                translation: “somewhat more detailed explanations of the reasons behind some of the
                campaign adjustments”).
              </p>

              <h2>What we changed</h2>
              <p>Since December 2026, this is how we work with every client:</p>
              <ol>
                <li>
                  <strong>A note for every significant change, the same working day.</strong> Budget
                  shifts, bidding or structure changes, new campaigns, changes to the content plan: each one
                  gets a short written note saying what changed, why, what we expect, and when and how we
                  will check whether it worked.
                </li>
                <li>
                  <strong>One shared change log.</strong> Every note goes into a single log that the
                  client can open at any time, so nobody has to dig through emails to find out why
                  something was done.
                </li>
                <li>
                  <strong>A short status note every two weeks.</strong> Five to ten lines: what we did,
                  what we saw, what&apos;s next. It comes on top of the monthly report, not instead of it.
                </li>
              </ol>

              <h2>Reviews on Google</h2>
              <p>
                Our <a href={GOOGLE_PROFILE} {...ext}>Google Business Profile</a> shows two reviews, both
                with five stars. One of the two is from a member of our founder&apos;s family. We
                don&apos;t quote it here, and you should weigh it accordingly.
              </p>
              <p>
                The other is from Geoff Main, a Google Local Guide; on 15 December 2026 Google showed it as
                posted about six months earlier. He writes that he has worked with Philipp and his agency for more
                than ten years, across Google Ads, Meta Ads, SEO and, more recently, AI visibility. Those
                ten years include Philipp&apos;s work before pmax: the agency itself was founded in 2023.
              </p>

              <h2>Review on Clutch</h2>
              <p>
                On <a href={CLUTCH_PROFILE} {...ext}>Clutch</a> we have one verified review, rated 5.0. It
                was posted on 22 May 2026 by the Business Head of an e-commerce company in the Netherlands
                with 1–10 employees, who chose to stay anonymous. The project is listed as “Digital
                Marketing for E-Commerce Company”, running since July 2025 and still ongoing.
              </p>
              <p>
                Clutch&apos;s summary of the review reports a significant increase in monthly revenue,
                organic clicks, conversion rate and average ranking position, and describes us as
                responsive, transparent and punctual. The sub-ratings are 5.0 for quality, cost and
                willingness to refer, and 4.5 for schedule, the one score below five.
              </p>

              <h2>How to check agency reviews in Mallorca</h2>
              <p>
                Reviews tell you a lot if you read them closely. This applies to our reviews as much as to
                anyone else&apos;s:
              </p>
              <ol>
                <li>
                  <strong>Look at the number behind the stars.</strong> Five stars from two reviews say less
                  than 4.6 from forty.
                </li>
                <li>
                  <strong>Check the dates.</strong> Many reviews on a few days usually means the agency
                  asked its clients at once. That is normal (ours arrived within two days for exactly that
                  reason), but it says nothing about the years in between.
                </li>
                <li>
                  <strong>Check whether reviewers can be identified.</strong> A full name, a role and a
                  company you can look up are worth more than initials.
                </li>
                <li>
                  <strong>Check what the platform verifies.</strong> Some platforms confirm that the
                  reviewer was a real client; others, including Google, publish reviews without verifying
                  them.
                </li>
                <li>
                  <strong>Look for criticism.</strong> An agency that only shows praise either received no
                  criticism or left it out.
                </li>
                <li>
                  <strong>Look for relationship disclosures.</strong> Reviews from family, friends or
                  business partners should be marked as such.
                </li>
                <li>
                  <strong>Ask for a reference you can call.</strong> A twenty-minute conversation with a
                  client in your industry tells you more than any rating.
                </li>
              </ol>
              <p>
                Our case studies with numbers are on the <Link href="/cases/">work page</Link>, and what we
                charge is on the <Link href="/pricing/">pricing page</Link>. If you would like to speak to
                one of our clients, we&apos;re happy to put you in touch.
              </p>

              <p style={{ marginTop: 8 }}>
                This page is also available in{' '}
                <Link href="/de/erfahrungen/">German (Erfahrungen)</Link> and{' '}
                <Link href="/es/opiniones/">Spanish (Opiniones)</Link>.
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
          eyebrow="Talk to a client"
          headline={<>Ask for a reference. <br />We&apos;ll put you in touch.</>}
          deck="Tell us your industry and what you want to know. We'll connect you with a client who can tell you what working with us is like, including what they'd change."
          ctaHref="/contact/"
          ctaLabel="Get in touch"
          secondaryHref="/cases/"
          secondaryLabel="Our case studies →"
        />

      </main>
      <Footer />
    </>
  )
}
