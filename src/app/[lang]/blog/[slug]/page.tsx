import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import ImageZoom from '@/components/ImageZoom'
import AuthorBio from '@/components/AuthorBio'
import { breadcrumb, article as articleSchema, faqPage } from '@/lib/schema'
import { posts, getPost } from '@/lib/content/blog'
import { getBlogDetail, SourcesList } from '@/lib/content/blog-detail'
import { getT, isPostTranslated, blogAlternates } from '@/lib/i18n'
import { blogSlug, canonicalBlogSlug, blogPath } from '@/lib/content/blog-slugs'
import { isoDate, postImage, postSocial, relatedPosts } from '@/lib/blog-seo'
import { imageSize } from '@/lib/image-size'
import { buildToc } from '@/lib/toc'

export function generateStaticParams() {
  return ['de','es'].flatMap(lang =>
    posts.filter(p => !p.external && isPostTranslated(p.slug, lang)).map(p => ({ lang, slug: blogSlug(p.slug, lang) }))
  )
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug: localSlug } = await params
  const slug = canonicalBlogSlug(localSlug, lang)
  if (!slug) return {}
  const t = getT(lang)
  const post = getPost(slug)
  const loc = t.blogPostDetail[slug]
  const locPost = t.blog.posts.find(bp => bp.slug === slug)
  if (!post) return {}

  // Same predicate the English page and the sitemap use, so all three agree on
  // which locales exist. The cluster itself is built centrally too: reciprocity
  // is matched on exact URLs, so the two sides disagreeing about a trailing
  // slash would break it as surely as a missing tag.
  const isTranslated = isPostTranslated(slug, lang)
  const title = loc?.title ?? locPost?.title ?? post.title
  const description = loc?.deck ?? locPost?.deck ?? post.deck
  return {
    title: loc?.seoTitle ?? (loc?.title ? `${loc.title} | pmax` : locPost?.title ? `${locPost.title} | pmax` : post.seoTitle),
    description: loc?.deck ?? locPost?.deck ?? post.deck,
    ...(isTranslated ? {} : { robots: { index: false } }),
    alternates: isTranslated ? {
      canonical: `https://pmax.online${blogPath(slug, lang)}`,
      languages: blogAlternates(slug),
    } : {
      // Untranslated: this page consolidates into the English one, so it carries
      // NO hreflang. Google discards hreflang on a page whose canonical points
      // elsewhere, so the old en + x-default pair here was never read — it only
      // made the page look like part of a cluster it had deliberately left.
      canonical: `https://pmax.online/blog/${slug}/`,
    },
    ...postSocial(post, lang, `https://pmax.online${blogPath(slug, lang)}`, title, description),
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug: localSlug } = await params
  const slug = canonicalBlogSlug(localSlug, lang)
  const post = slug ? getPost(slug) : undefined
  if (!slug || !post || !isPostTranslated(slug, lang)) notFound()

  const t = getT(lang)
  const b = t.blog
  const detail = getBlogDetail(slug)
  const loc = t.blogPostDetail[slug]
  const p = `/${lang}`

  const locPost = b.posts.find(bp => bp.slug === slug)
  const blogLabel = lang === 'de' ? 'Journal' : 'Blog'
  const isTranslated = !!loc?.prose

  const categoryTranslations: Record<string, Record<string, string>> = {
    de: { 'AI search': 'KI-Suche', 'Privacy': 'Datenschutz', 'Hospitality': 'Hotellerie', 'Real estate': 'Immobilien', 'Renewables': 'Energie', 'Boating': 'Yachting', 'Op-ed': 'Meinung', 'Web design': 'Web-Design' },
    es: { 'AI search': 'IA & búsqueda', 'Privacy': 'Privacidad', 'Hospitality': 'Hostelería', 'Real estate': 'Inmobiliaria', 'Renewables': 'Energía solar', 'Boating': 'Náutica', 'Op-ed': 'Opinión', 'Web design': 'Diseño web' },
  }
  const localCategory = categoryTranslations[lang]?.[post.category] ?? post.category

  const title = loc?.title ?? locPost?.title ?? post.title
  const deck = loc?.deck ?? locPost?.deck ?? post.deck
  const localFaqs = loc?.faqs ?? detail?.faqs
  const tocLabel = lang === 'de' ? 'Auf dieser Seite' : 'En esta página'
  const { prose, toc } = buildToc(loc?.prose ?? detail?.prose ?? <p>{post.deck}</p>, loc?.toc ?? detail?.toc ?? [], detail?.tocIds, !!localFaqs?.length)
  const related = relatedPosts(post, lang)
  const jsonLd = [
    breadcrumb([
      { name: 'Home', url: `https://pmax.online/${lang}/` },
      { name: blogLabel, url: `https://pmax.online/${lang}/blog/` },
      { name: title, url: `https://pmax.online${blogPath(slug, lang)}` },
    ]),
    articleSchema({
      headline: title,
      description: deck,
      url: `https://pmax.online${blogPath(slug, lang)}`,
      datePublished: isoDate(post.date),
      dateModified: post.dateModified ? isoDate(post.dateModified) : undefined,
      image: postImage(post),
      author: post.author,
      inLanguage: lang,
      section: localCategory,
      citations: detail?.sources,
    }),
    ...(localFaqs?.length ? [{ ...faqPage(localFaqs), inLanguage: lang }] : []),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">
        <article>

          <section className="page-intro" style={{ borderBottom: '1px solid #2d2d2d' }}>
            <div className="container">
              <nav className="page-intro-crumbs" aria-label="Breadcrumb">
                <Link href={p}>Home</Link><span className="sep">/</span>
                <Link href={`${p}/blog`}>{blogLabel}</Link><span className="sep">/</span>
                <span>{localCategory}</span>
              </nav>
              <span className="page-intro-eyebrow">{localCategory} · {post.readTime} · {post.date}</span>
              <h1 className="page-intro-title" style={{ fontSize: 'clamp(40px, 7vw, 92px)' }}>
                {title}
              </h1>
              <p className="page-intro-deck">{deck}</p>

              {!isTranslated && (
                <div style={{ marginTop: 32, padding: '14px 20px', background: 'rgba(255,255,255,0.04)', border: '1px solid #2d2d2d', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#949494' }}>
                    {b.langNotice}
                  </span>
                  <Link href={`/blog/${slug}`} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-jelly-mint)' }}>
                    {b.readInEn}
                  </Link>
                </div>
              )}
            </div>
          </section>

          <section className="section">
            <div className="container blog-layout">
              {toc.length > 0 && (
                <details className="blog-toc-mobile">
                  <summary>{tocLabel}</summary>
                  <nav aria-label={tocLabel}>
                    {toc.map(t => <a key={t.href} href={t.href}>{t.label}</a>)}
                  </nav>
                </details>
              )}
              <div className="prose">
                {detail?.image && (
                  <Image
                    src={detail.image}
                    alt={detail.imageAlt ?? post.title}
                    width={imageSize(detail.image)?.width ?? 1200}
                    height={imageSize(detail.image)?.height ?? 630}
                    priority
                    sizes="(max-width: 768px) 100vw, 760px"
                    style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4, marginBottom: 32 }}
                  />
                )}
                {prose}

                {/* Same items as the FAQPage schema above, so the two always match. */}
                {localFaqs?.length ? (
                  <>
                    <h2 id="faq">{lang === 'de' ? 'Häufige Fragen' : 'Preguntas frecuentes'}</h2>
                    <FaqList items={localFaqs} />
                  </>
                ) : null}

                {detail?.sources?.length ? <SourcesList sources={detail.sources} heading={lang === 'de' ? 'Quellen' : 'Fuentes'} lang={lang} /> : null}

                {related.length > 0 && (
                  <div className="prose-callout" style={{ marginTop: 48 }}>
                    <span className="prose-callout-kicker">{lang === 'de' ? `Mehr zum Thema ${localCategory}` : `Más sobre ${localCategory}`}</span>
                    <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                      {related.map(r => (
                        <li key={r.slug}><Link href={blogPath(r.slug, lang)}>{b.posts.find(bp => bp.slug === r.slug)?.title ?? r.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <aside className="blog-aside">
                {toc.length > 0 && (
                  <nav className="blog-aside-toc" aria-label={tocLabel}>
                    <div className="blog-aside-label">{tocLabel}</div>
                    {toc.map(t => <a key={t.href} href={t.href}>{t.label}</a>)}
                  </nav>
                )}
                <div style={{ marginTop: 24, borderTop: '1px solid #2d2d2d', paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="blog-aside-label">{lang === 'de' ? 'Mehr von pmax' : 'Más de pmax'}</div>
                  <Link href={`${p}/services`}>{lang === 'de' ? 'Alle Leistungen →' : 'Todos los servicios →'}</Link>
                  <Link href={`${p}/cases`}>{lang === 'de' ? 'Referenzen →' : 'Resultados →'}</Link>
                  <Link href={`${p}/contact`}>{lang === 'de' ? 'Kontakt →' : 'Contacto →'}</Link>
                </div>
              </aside>
            </div>
          </section>

          <AuthorBio author={post.author} lang={lang === 'de' ? 'de' : 'es'} />

        </article>
        <ImageZoom label={lang === 'de' ? 'Vergrößern' : 'Ampliar'} closeLabel={lang === 'de' ? 'Schließen' : 'Cerrar'} />
      </main>
      <Footer locale={lang} />
    </>
  )
}
