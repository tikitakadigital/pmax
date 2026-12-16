import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { breadcrumb, orgRef } from '@/lib/schema'
import { caseAlternates } from '@/lib/content/case-slugs'
import { caseDetails, getCaseDetail, caseDates, CASE_IMAGE } from '@/lib/content/cases-detail'

export function generateStaticParams() {
  return caseDetails.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const detail = getCaseDetail(slug)
  if (!detail) return {}
  return {
    title: detail.metaTitle,
    description: detail.metaDesc,
    alternates: caseAlternates(slug),
  }
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const detail = getCaseDetail(slug)
  if (!detail) notFound()

  const pageUrl = `https://pmax.online/cases/${slug}/`
  const jsonLd = [
    breadcrumb([
      { name: 'Home', url: 'https://pmax.online/' },
      { name: 'Work', url: 'https://pmax.online/cases/' },
      { name: detail.breadcrumbLabel, url: pageUrl },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: detail.metaTitle.replace(/ \| pmax$/, ''),
      description: detail.metaDesc,
      url: pageUrl,
      author: { '@id': 'https://pmax.online/#org' },
      publisher: { '@id': 'https://pmax.online/#org' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      image: CASE_IMAGE,
      datePublished: caseDates[slug]?.published,
      dateModified: caseDates[slug]?.modified,
      inLanguage: 'en',
    },
    orgRef,
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        {/* CASE HERO */}
        <section className={`case-hero ${detail.heroVariant}`}>
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span>
              <Link href="/cases">Work</Link><span className="sep">/</span>
              <span>{detail.breadcrumbLabel}</span>
            </nav>
            <span className="case-hero-kicker">{detail.heroKicker}</span>
            <h1 className="case-hero-title">{detail.heroTitle}</h1>
            {detail.heroDeck && <p className="case-hero-deck">{detail.heroDeck}</p>}
          </div>
        </section>

        {/* STATS */}
        <section className="container" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            {detail.stats.map(({ num, label }) => (
              <li key={label} className="stat">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* PROSE */}
        <section className="section">
          <div className="container">
            <div className="prose" style={{ maxWidth: 760, margin: '0 auto' }}>
              {detail.prose}
            </div>
          </div>
        </section>

        {/* RELATED CASES */}
        {detail.relatedCases && (
          <section className="container" style={{ paddingTop: 24, paddingBottom: 96 }}>
            <header className="section-head reveal">
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">Related work</div>
                <h2 className="section-head-title">More from the&nbsp;archive.</h2>
              </div>
            </header>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {detail.relatedCases.map(rc => (
                <Link key={rc.slug} href={`/cases/${rc.slug}`} className={`stream-card ${rc.variant}`}>
                  <div>
                    <span className="stream-kicker">Case study</span>
                    <h3 className="stream-head">{rc.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* PROMO */}
        {detail.promo && (
          <section className="container" style={{ paddingTop: detail.relatedCases ? 0 : 24, paddingBottom: 96 }}>
            <div className="promo reveal">
              <div>
                <span className="promo-eyebrow">{detail.promo.eyebrow}</span>
                <h2 className="promo-headline">{detail.promo.headline}</h2>
                <p className="promo-deck">{detail.promo.deck}</p>
              </div>
              <Link href={`/contact/?topic=${detail.promo.topic}`} className="btn-primary" style={{ whiteSpace: 'nowrap', fontSize: 13, padding: '14px 22px' }}>
                {detail.promo.ctaLabel} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  )
}
