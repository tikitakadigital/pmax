import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import IndustryOverview from '@/components/IndustryOverview'
import { breadcrumb, orgRef, faqPage } from '@/lib/schema'
import { getT } from '@/lib/i18n'
import type { IndustriesOverview } from '@/lib/content/industries-overview'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const t = getT(lang)
  return {
    title: t.industries.metaTitle,
    description: t.industries.metaDesc,
    alternates: {
      canonical: `https://pmax.online/${lang}/industries/`,
      languages: { 'en': 'https://pmax.online/industries/', 'de': 'https://pmax.online/de/industries/', 'es': 'https://pmax.online/es/industries/', 'x-default': 'https://pmax.online/industries/' },
    },
  }
}

export default async function IndustriesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = getT(lang)
  // Typed via the shared shape so the optional intro / more / faqs / card links
  // render once de.tsx / es.tsx add them; until then the page renders as before.
  const ind: IndustriesOverview = t.industries
  const p = `/${lang}`

  const crumbLabel = lang === 'de' ? 'Branchen' : lang === 'es' ? 'Sectores' : 'Industries'
  const jsonLd = [
    breadcrumb([{ name: 'Home', url: `https://pmax.online/${lang}/` }, { name: crumbLabel, url: `https://pmax.online/${lang}/industries/` }]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `https://pmax.online/${lang}/industries/#collection`,
      url: `https://pmax.online/${lang}/industries/`,
      publisher: { '@id': 'https://pmax.online/#org' },
      inLanguage: lang,
    },
    orgRef,
    ...(ind.faqs && ind.faqs.length > 0 ? [faqPage(ind.faqs)] : []),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href={p}>Home</Link><span className="sep">/</span>
              <span>{crumbLabel}</span>
            </nav>
            <span className="page-intro-eyebrow">{ind.eyebrow}</span>
            <h1 className="page-intro-title">{ind.title}</h1>
            <p className="page-intro-deck">{ind.deck}</p>
          </div>
        </section>

        <IndustryOverview
          data={ind}
          prefix={p}
          faqTitle={lang === 'de' ? 'Fragen, beantwortet.' : lang === 'es' ? 'Preguntas, respondidas.' : 'Questions, answered.'}
        />

      </main>
      <Footer locale={lang} />
    </>
  )
}
