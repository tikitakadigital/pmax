import type { ReactNode } from 'react'
import { buildToc, headingTexts } from '@/lib/toc'

const LABEL = { en: 'On this page', de: 'Auf dieser Seite', es: 'En esta página' } as const

/**
 * Long-form prose with an "On this page" menu built from its h2s: a sticky
 * sidebar on desktop, a collapsible list above the text on phones. Short
 * pages (fewer than three entries) get the prose alone.
 */
export default function ProseWithToc({ prose, lang = 'en', extra = [] }: {
  prose: ReactNode
  lang?: keyof typeof LABEL
  extra?: { label: string; href: string }[]
}) {
  const { prose: withIds, toc } = buildToc(prose, headingTexts(prose))
  const links = [...toc, ...extra]
  if (links.length < 3) return <div className="prose">{withIds}</div>
  const label = LABEL[lang]
  const list = links.map(t => <a key={t.href} href={t.href}>{t.label}</a>)
  return (
    <div className="blog-layout">
      <details className="blog-toc-mobile">
        <summary>{label}</summary>
        <nav aria-label={label}>{list}</nav>
      </details>
      <div className="prose">{withIds}</div>
      <aside className="blog-aside">
        <nav className="blog-aside-toc" aria-label={label}>
          <div className="blog-aside-label">{label}</div>
          {list}
        </nav>
      </aside>
    </div>
  )
}
