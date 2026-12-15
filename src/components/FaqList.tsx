import { Fragment } from 'react'
import Link from 'next/link'

// `link` / `links` render after the answer on the page only; FAQ schema keeps the plain answer text.
type FaqLink = { href: string; label: string }
interface FaqItem { q: string; a: string; link?: FaqLink; links?: FaqLink[] }

export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const links = [...(item.link ? [item.link] : []), ...(item.links ?? [])]
        return (
          <details key={i} className="faq-item" open={i === 0}>
            <summary>{item.q}</summary>
            <div className="faq-answer"><p>{item.a}{links.map(l => <Fragment key={l.href}> <Link href={l.href}>{l.label}</Link></Fragment>)}</p></div>
          </details>
        )
      })}
    </div>
  )
}
