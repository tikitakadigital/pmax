import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import { services } from '@/lib/content/services'
import { cases } from '@/lib/content/cases'
import { casePath } from '@/lib/content/case-slugs'
import { blogPath } from '@/lib/content/blog-slugs'
import { posts } from '@/lib/content/blog'
import { isoDate, postImage } from '@/lib/blog-seo'
import { translatedLocales } from '@/lib/i18n'
import { industryDetails } from '@/lib/content/industries-detail'
import { caseDates } from '@/lib/content/cases-detail'

const base = 'https://pmax.online'
const langs = ['de', 'es'] as const

// lastModified below is only a starting value. scripts/page-dates.mjs rewrites
// <lastmod> after the build: from the page's own schema for posts and cases,
// from a content hash (scripts/page-dates.json) for everything else.
export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: '2026-08-08', changeFrequency: 'monthly', priority: 1.0 },
    { url: `${base}/services/`, lastModified: '2026-08-08', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/industries/`, lastModified: '2026-06-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/cases/`, lastModified: '2026-04-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/blog/`, lastModified: '2026-08-26', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/about/`, lastModified: '2026-08-11', changeFrequency: 'yearly', priority: 0.8 },
    { url: `${base}/contact/`, lastModified: '2026-04-01', changeFrequency: 'yearly', priority: 0.8 },
    { url: `${base}/seo-company-mallorca/`, lastModified: '2026-06-03', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/de/seo-agentur-mallorca/`, lastModified: '2026-06-03', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/es/agencia-seo-mallorca/`, lastModified: '2026-06-03', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/google-ads-agency-spain/`, lastModified: '2026-06-08', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/de/google-ads-agentur-spanien/`, lastModified: '2026-06-08', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/es/agencia-google-ads-espana/`, lastModified: '2026-06-08', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/google-ads-agency-ecommerce-spain/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/de/google-ads-agentur-ecommerce/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/es/agencia-google-ads-ecommerce/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/marketing-agency-mallorca/`, lastModified: '2026-06-13', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/de/marketing-agentur-mallorca/`, lastModified: '2026-06-13', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/es/agencia-de-marketing-mallorca/`, lastModified: '2026-06-13', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/pricing/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/de/preise/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/es/precios/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/reviews/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/de/erfahrungen/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/es/opiniones/`, lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.7 },
    ...langs.map(lang => ({ url: `${base}/${lang}/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/services/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/industries/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/cases/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/blog/`, lastModified: '2026-04-04', changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/about/`, lastModified: '2026-04-01', changeFrequency: 'yearly' as const, priority: 0.7 })),
    ...langs.map(lang => ({ url: `${base}/${lang}/contact/`, lastModified: '2026-04-01', changeFrequency: 'yearly' as const, priority: 0.7 })),
  ]

  const serviceLastMod: Record<string, string> = {
    'visibility-engineering': '2026-08-08',
    'geo-audit': '2026-08-08',
  }
  const servicePages: MetadataRoute.Sitemap = [
    ...services.map(s => ({ url: `${base}/services/${s.slug}/`, lastModified: serviceLastMod[s.slug] ?? '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...langs.flatMap(lang => services.map(s => ({ url: `${base}/${lang}/services/${s.slug}/`, lastModified: serviceLastMod[s.slug] ?? '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.7 }))),
  ]

  const industryPages: MetadataRoute.Sitemap = [
    ...industryDetails.map(i => ({ url: `${base}/industries/${i.slug}/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...langs.flatMap(lang => industryDetails.map(i => ({ url: `${base}/${lang}/industries/${i.slug}/`, lastModified: '2026-04-01', changeFrequency: 'monthly' as const, priority: 0.7 }))),
  ]

  const casePages: MetadataRoute.Sitemap = [
    ...cases.map(c => ({ url: `${base}/cases/${c.slug}/`, lastModified: caseDates[c.slug]?.modified, changeFrequency: 'yearly' as const, priority: 0.7 })),
    ...langs.flatMap(lang => cases.map(c => ({ url: `${base}${casePath(c.slug, lang)}`, lastModified: caseDates[c.slug]?.modified, changeFrequency: 'yearly' as const, priority: 0.6 }))),
  ]

  // Localised post URLs are listed ONLY where a translation actually exists.
  // An untranslated /de or /es post page is noindex and canonicals to English,
  // so submitting it asks Google to crawl a page we have told it to ignore.
  // Same predicate as the two blog routes — see translatedLocales().
  const blogPages: MetadataRoute.Sitemap = [
    ...posts.filter(p => !p.external).map(p => ({ url: `${base}/blog/${p.slug}/`, lastModified: isoDate(p.dateModified ?? p.date), changeFrequency: 'monthly' as const, priority: 0.7, images: [postImage(p).url] })),
    ...posts.filter(p => !p.external).flatMap(p => translatedLocales(p.slug).map(lang => ({ url: `${base}${blogPath(p.slug, lang)}`, lastModified: isoDate(p.dateModified ?? p.date), changeFrequency: 'monthly' as const, priority: 0.6, images: [postImage(p).url] }))),
  ]

  // Of the legal pages only the imprint is indexable; privacy, cookies and terms
  // are noindex and stay out (a sitemap lists only URLs we want indexed, which
  // check-seo enforces). lastmod: last change to the legal pages.
  const legalPages: MetadataRoute.Sitemap = ['', '/de', '/es'].map(prefix => ({
    url: `${base}${prefix}/legal/imprint/`, lastModified: '2026-05-16', changeFrequency: 'yearly' as const, priority: 0.3,
  }))

  return [...core, ...servicePages, ...industryPages, ...casePages, ...blogPages, ...legalPages]
}
