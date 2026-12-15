import Link from 'next/link'
import FaqList from '@/components/FaqList'
import type { IndustriesOverview } from '@/lib/content/industries-overview'

/**
 * Body of the /industries/ hub (everything below the page intro), shared by
 * the EN page and the /[lang]/ pages. Optional parts render only when present.
 */
export default function IndustryOverview({ data, prefix, faqTitle }: {
  data: IndustriesOverview
  /** '' for EN, '/de' or '/es' for the localised pages. */
  prefix: string
  faqTitle: string
}) {
  return (
    <>
      {data.intro && (
        <section className="section">
          <div className="container">
            <div className="prose">{data.intro}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="svc-grid reveal-stagger">
            {data.items.map((item) => {
              const href = `${prefix}/industries/${item.slug}/`
              const cls = `svc-card ${item.variant}${item.featured ? ' featured' : ''}`
              const num = item.badge ? `${item.num} · ${item.badge}` : item.num
              if (item.links && item.links.length > 0) {
                return (
                  <article key={item.slug} className={`${cls} has-links`}>
                    <span className="svc-num">{num}</span>
                    <h2 className="svc-title"><Link href={href}>{item.title}</Link></h2>
                    <p className="svc-deck">{item.deck}</p>
                    <ul className="svc-links">
                      {item.links.map(l => (
                        <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                      ))}
                    </ul>
                  </article>
                )
              }
              return (
                <Link key={item.slug} href={href} className={cls}>
                  <span className="svc-num">{num}</span>
                  <h2 className="svc-title">{item.title}</h2>
                  <p className="svc-deck">{item.deck}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {data.more && (
        <section className="section">
          <div className="container">
            <div className="prose">{data.more}</div>
          </div>
        </section>
      )}

      {data.faqs && data.faqs.length > 0 && (
        <section className="section faq-section" aria-labelledby="faq-h">
          <div className="container">
            <header className="section-head reveal" style={{ marginBottom: 24 }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">FAQ</div>
                <h2 className="section-head-title" id="faq-h">{faqTitle}</h2>
              </div>
            </header>
            <FaqList items={data.faqs} />
          </div>
        </section>
      )}
    </>
  )
}
