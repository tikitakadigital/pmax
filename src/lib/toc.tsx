import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

/*
 * "On this page" links for blog posts.
 *
 * Most posts give their TOC as short labels ("Creative rules") without ids, and
 * their headings carry no id either, so the links used to point at "#". This
 * matches each label to the heading it names (in order, by shared words), gives
 * every h2/h3 in the prose an id, and drops a label no heading matches — a
 * dead link is worse than a missing one.
 */

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', thinsp: '\u2009', shy: '\u00ad', auml: 'ä', ouml: 'ö', uuml: 'ü',
  Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', euro: '€', mdash: '—', ndash: '–', hellip: '…',
  rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', aacute: 'á', eacute: 'é',
  iacute: 'í', oacute: 'ó', uacute: 'ú', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó',
  Uacute: 'Ú', ntilde: 'ñ', Ntilde: 'Ñ', agrave: 'à', egrave: 'è', ccedil: 'ç', iquest: '¿', iexcl: '¡',
}

/** TOC labels are plain strings, so an entity written in one would show as "f&uuml;r". */
export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#'
      ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))
      : ENTITIES[e] ?? m)
}

function plain(s: string): string {
  return decodeEntities(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function slugify(s: string): string {
  const slug = plain(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return slug.length <= 60 ? slug : slug.slice(0, 60).replace(/-[^-]*$/, '')
}

const STOP = new Set('the a an and or of to in on for with vs is it its s de la el los las y en por para con un una der die das und mit fur von im am zu ein eine was wie es'.split(' '))
const words = (s: string) => (plain(s).match(/[a-z0-9]+/g) ?? []).filter(w => !STOP.has(w))
const sameWord = (a: string, b: string) => {
  if (a === b) return true
  const n = Math.min(a.length, b.length, 5)
  return n >= 4 && a.slice(0, n) === b.slice(0, n)
}
/** Share of the label's words that appear in the heading (a 5-letter stem counts). */
function score(label: string, heading: string): number {
  const l = words(label)
  const h = words(heading)
  return l.length ? l.filter(w => h.some(x => sameWord(w, x))).length / l.length : 0
}

const FAQ = /faq|frequently|common questions|h(ä|&auml;)ufige fragen|preguntas/i

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children)
  return ''
}

type Heading = { level: 2 | 3; text: string; id?: string }
type Props = { children?: ReactNode; id?: string }

function collect(node: ReactNode, out: Heading[]) {
  if (Array.isArray(node)) { node.forEach(n => collect(n, out)); return }
  if (!isValidElement(node)) return
  const props = node.props as Props
  if (node.type === 'h2' || node.type === 'h3') {
    out.push({ level: node.type === 'h2' ? 2 : 3, text: textOf(props.children), id: props.id })
  } else if (props.children !== undefined && typeof props.children !== 'function') {
    collect(props.children, out)
  }
}

function assignIds(node: ReactNode, ids: string[], counter: { i: number }): ReactNode {
  if (Array.isArray(node)) return Children.map(node, n => assignIds(n, ids, counter))
  if (!isValidElement(node)) return node
  const el = node as ReactElement<Props>
  if (el.type === 'h2' || el.type === 'h3') {
    const id = ids[counter.i++]
    return el.props.id ? el : cloneElement(el, { id })
  }
  const children = el.props.children
  if (children === undefined || typeof children === 'function') return el
  return cloneElement(el, undefined, assignIds(children, ids, counter))
}

/** The text of every h2 in the prose, in order: a TOC for pages that don't list one. */
export function headingTexts(prose: ReactNode): string[] {
  const out: Heading[] = []
  collect(prose, out)
  return out.filter(h => h.level === 2).map(h => h.text)
}

export type TocLink = { label: string; href: string }

/**
 * @param labels  the post's TOC labels, in order
 * @param tocIds  optional ids given with them (kept where a heading carries that id)
 * @param hasFaq  whether the page renders its FAQ block (anchor #faq) after the prose
 */
export function buildToc(prose: ReactNode, labels: string[], tocIds?: string[], hasFaq = false): { prose: ReactNode; toc: TocLink[] } {
  const headings: Heading[] = []
  collect(prose, headings)

  const preferred: (string | undefined)[] = headings.map(h => h.id)
  const matched: (number | 'faq' | null)[] = []
  let next = 0
  labels.forEach((label, li) => {
    const given = tocIds?.[li]
    const exact = given ? headings.findIndex(h => h.id === given) : -1
    if (exact >= 0) { matched.push(exact); next = exact + 1; return }
    let best = -1
    for (const from of [next, 0]) {
      let top = -1
      for (let i = from; i < headings.length; i++) {
        // Ties go to the earlier heading; an h2 beats an h3 with the same words.
        const s = score(label, headings[i].text) + (headings[i].level === 2 ? 0.01 : 0)
        if (s >= 0.5 && s > top) { best = i; top = s }
      }
      if (best >= 0) break
    }
    if (best >= 0) {
      if (given && !preferred[best]) preferred[best] = given
      matched.push(best)
      next = best + 1
    } else if (FAQ.test(label) && headings.some(h => FAQ.test(h.text))) {
      const i = headings.findIndex(h => FAQ.test(h.text))
      if (given && !preferred[i]) preferred[i] = given
      matched.push(i)
    } else if (hasFaq && FAQ.test(label)) {
      matched.push('faq')
    } else {
      matched.push(null)
    }
  })

  // Every heading gets an id (deep links), unique on the page.
  const used = new Set<string>(['faq', 'main', ...headings.map(h => h.id).filter((x): x is string => !!x)])
  const ids = headings.map((h, i) => {
    if (h.id) return h.id
    let id = preferred[i] && !used.has(preferred[i]!) ? preferred[i]! : slugify(h.text) || `section-${i + 1}`
    if (used.has(id)) { let n = 2; while (used.has(`${id}-${n}`)) n++; id = `${id}-${n}` }
    used.add(id)
    return id
  })

  const toc: TocLink[] = []
  labels.forEach((label, li) => {
    const m = matched[li]
    if (m === null) return
    const href = m === 'faq' ? '#faq' : `#${ids[m]}`
    if (!toc.some(t => t.href === href)) toc.push({ label: decodeEntities(label), href })
  })

  return { prose: assignIds(prose, ids, { i: 0 }), toc }
}
