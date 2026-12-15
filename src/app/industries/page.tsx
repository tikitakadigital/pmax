import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import IndustryOverview from '@/components/IndustryOverview'
import { siteAlternates } from '@/lib/hreflang'
import { breadcrumb, orgRef, faqPage } from '@/lib/schema'
import { industriesOverviewEn as ind } from '@/lib/content/industries-overview'

export const metadata: Metadata = {
  title: ind.metaTitle,
  description: ind.metaDesc,
  alternates: siteAlternates('/industries/'),
}

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Industries', url: 'https://pmax.online/industries/' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://pmax.online/industries/#collection',
    name: ind.metaTitle,
    description: ind.metaDesc,
    url: 'https://pmax.online/industries/',
    publisher: { '@id': 'https://pmax.online/#org' },
    inLanguage: 'en',
  },
  orgRef,
  ...(ind.faqs && ind.faqs.length > 0 ? [faqPage(ind.faqs)] : []),
]

export default function IndustriesPage() {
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
              <span>Industries</span>
            </nav>
            <span className="page-intro-eyebrow">{ind.eyebrow}</span>
            <h1 className="page-intro-title">{ind.title}</h1>
            <p className="page-intro-deck">{ind.deck}</p>
          </div>
        </section>

        <IndustryOverview data={ind} prefix="" faqTitle="Questions, answered." />

      </main>
      <Footer />
    </>
  )
}
