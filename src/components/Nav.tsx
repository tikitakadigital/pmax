'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { canonicalCaseSlug, casePath } from '@/lib/content/case-slugs'
import { canonicalBlogSlug, blogPath } from '@/lib/content/blog-slugs'

const labels = {
  en: { services: 'Services', industries: 'Industries', cases: 'Work', blog: 'Journal', about: 'About', cta: 'Start a project' },
  de: { services: 'Leistungen', industries: 'Branchen', cases: 'Referenzen', blog: 'Journal', about: 'Über uns', cta: 'Projekt starten' },
  es: { services: 'Servicios', industries: 'Sectores', cases: 'Trabajo', blog: 'Blog', about: 'Nosotros', cta: 'Iniciar proyecto' },
} as const

type Locale = keyof typeof labels

function detectLocale(pathname: string): Locale {
  if (pathname.startsWith('/de')) return 'de'
  if (pathname.startsWith('/es')) return 'es'
  return 'en'
}

const localeSlugs: Record<string, Record<Locale, string>> = {
  '/seo-company-mallorca': { en: '/seo-company-mallorca', de: '/de/seo-agentur-mallorca', es: '/es/agencia-seo-mallorca' },
  '/seo-agentur-mallorca': { en: '/seo-company-mallorca', de: '/de/seo-agentur-mallorca', es: '/es/agencia-seo-mallorca' },
  '/agencia-seo-mallorca': { en: '/seo-company-mallorca', de: '/de/seo-agentur-mallorca', es: '/es/agencia-seo-mallorca' },
  '/google-ads-agency-spain': { en: '/google-ads-agency-spain', de: '/de/google-ads-agentur-spanien', es: '/es/agencia-google-ads-espana' },
  '/google-ads-agentur-spanien': { en: '/google-ads-agency-spain', de: '/de/google-ads-agentur-spanien', es: '/es/agencia-google-ads-espana' },
  '/agencia-google-ads-espana': { en: '/google-ads-agency-spain', de: '/de/google-ads-agentur-spanien', es: '/es/agencia-google-ads-espana' },
  '/google-ads-agency-ecommerce-spain': { en: '/google-ads-agency-ecommerce-spain', de: '/de/google-ads-agentur-ecommerce', es: '/es/agencia-google-ads-ecommerce' },
  '/google-ads-agentur-ecommerce': { en: '/google-ads-agency-ecommerce-spain', de: '/de/google-ads-agentur-ecommerce', es: '/es/agencia-google-ads-ecommerce' },
  '/agencia-google-ads-ecommerce': { en: '/google-ads-agency-ecommerce-spain', de: '/de/google-ads-agentur-ecommerce', es: '/es/agencia-google-ads-ecommerce' },
  '/marketing-agency-mallorca': { en: '/marketing-agency-mallorca', de: '/de/marketing-agentur-mallorca', es: '/es/agencia-de-marketing-mallorca' },
  '/marketing-agentur-mallorca': { en: '/marketing-agency-mallorca', de: '/de/marketing-agentur-mallorca', es: '/es/agencia-de-marketing-mallorca' },
  '/agencia-de-marketing-mallorca': { en: '/marketing-agency-mallorca', de: '/de/marketing-agentur-mallorca', es: '/es/agencia-de-marketing-mallorca' },
  '/pricing': { en: '/pricing', de: '/de/preise', es: '/es/precios' },
  '/preise': { en: '/pricing', de: '/de/preise', es: '/es/precios' },
  '/precios': { en: '/pricing', de: '/de/preise', es: '/es/precios' },
  '/reviews': { en: '/reviews', de: '/de/erfahrungen', es: '/es/opiniones' },
  '/erfahrungen': { en: '/reviews', de: '/de/erfahrungen', es: '/es/opiniones' },
  '/opiniones': { en: '/reviews', de: '/de/erfahrungen', es: '/es/opiniones' },
}

function switchedPath(pathname: string, target: Locale): string {
  const stripped = pathname.replace(/^\/(de|es)/, '') || '/'
  const key = stripped.replace(/\/$/, '') || '/'
  // Next's internal routes (/_not-found during export) have no localised twin,
  // so the switcher would point at /de/_not-found/ — a 404 offered from the 404
  // page. Send those to the language home instead.
  if (key.startsWith('/_')) return target === 'en' ? '/' : `/${target}/`
  if (localeSlugs[key]) return localeSlugs[key][target]
  const caseMatch = key.match(/^\/cases\/([^/]+)$/)
  if (caseMatch) {
    const slug = canonicalCaseSlug(caseMatch[1], detectLocale(pathname))
    if (slug) return casePath(slug, target)
  }
  const blogMatch = key.match(/^\/blog\/([^/]+)$/)
  if (blogMatch) {
    const slug = canonicalBlogSlug(blogMatch[1], detectLocale(pathname))
    if (slug) return blogPath(slug, target)
  }
  if (target === 'en') return stripped
  return `/${target}${stripped === '/' ? '/' : stripped}`
}

// A page that knows better than the URL can override the switcher's targets.
// The English blog post does: switchedPath() would offer /de/ and /es/ twins
// that only exist when the post is translated.
export default function Nav({ localePaths }: { localePaths?: Partial<Record<Locale, string>> } = {}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const locale = detectLocale(pathname)
  const prefix = locale === 'en' ? '' : `/${locale}`
  const t = labels[locale]

  const links = [
    { href: `${prefix}/services`, label: t.services },
    { href: `${prefix}/industries`, label: t.industries },
    { href: `${prefix}/cases`, label: t.cases },
    { href: `${prefix}/blog`, label: t.blog },
    { href: `${prefix}/about`, label: t.about },
  ]

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => { setOpen(false) }, [pathname])

  function isActive(href: string) {
    if (href === prefix + '/' || href === '/') return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="nav" role="banner">
        <div className="nav-inner">
          <Link href={prefix || '/'} className="nav-brand" aria-label="pmax — home">
            pmax<span className="dot" aria-hidden="true" />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} className={`nav-link${isActive(href) ? ' active' : ''}`}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <div className="lang-switch" role="group" aria-label="Language">
              {(['en', 'de', 'es'] as Locale[]).map(l => (
                <Link key={l} href={localePaths?.[l] ?? switchedPath(pathname, l)} aria-current={locale === l ? 'page' : undefined}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            <Link href={`${prefix}/contact`} className="nav-cta">
              {t.cta} <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <button
              className="nav-burger"
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="nav-drawer"
              onClick={() => setOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <aside className={`nav-drawer${open ? ' is-open' : ''}`} id="nav-drawer" aria-label="Mobile menu" aria-hidden={!open}>
        <div className="nav-drawer-head">
          <Link href={prefix || '/'} className="nav-brand" onClick={() => setOpen(false)}>
            pmax<span className="dot" aria-hidden="true" />
          </Link>
          <button className="nav-burger" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>
        <div className="nav-drawer-lang">
          {(['en', 'de', 'es'] as Locale[]).map(l => (
            <Link
              key={l}
              href={localePaths?.[l] ?? switchedPath(pathname, l)}
              aria-current={locale === l ? 'page' : undefined}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
                letterSpacing: '1.5px', textTransform: 'uppercase',
                padding: '8px 14px', border: '1px solid',
                borderColor: locale === l ? 'var(--color-jelly-mint)' : '#2d2d2d',
                color: locale === l ? 'var(--color-jelly-mint)' : '#949494',
                borderRadius: 20, display: 'inline-block',
              }}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <ul className="nav-drawer-links">
          {links.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label}</Link></li>
          ))}
          <li><Link href={`${prefix}/contact`}>{t.cta} →</Link></li>
        </ul>
      </aside>
    </>
  )
}
