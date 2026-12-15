import Link from 'next/link'

// `link` renders after the answer on the page only; FAQ schema keeps the plain answer text.
interface FaqItem { q: string; a: string; link?: { href: string; label: string } }

export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={i} className="faq-item" open={i === 0}>
          <summary>{item.q}</summary>
          <div className="faq-answer"><p>{item.a}{item.link && <> <Link href={item.link.href}>{item.link.label}</Link></>}</p></div>
        </details>
      ))}
    </div>
  )
}
