import type { ReactNode } from 'react'

type Lang = 'en' | 'de' | 'es'

const cj = <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer" style={{ color: '#f6f4ef' }}>CrunchJunkie</a>

const authors: Record<'claire' | 'philipp', { initials: string; name: string; linkedin: string; kicker: Record<Lang, string>; bio: Record<Lang, ReactNode> }> = {
  claire: {
    initials: 'CE',
    name: 'Claire Enders',
    linkedin: 'https://www.linkedin.com/in/clairelouenders/',
    kicker: { en: 'About the author', de: 'Über die Autorin', es: 'Sobre la autora' },
    bio: {
      en: <>Claire is a digital marketing strategist at pmax, a performance marketing and AI visibility agency in Calvià, Mallorca. She leads content strategy and AI search optimisation for pmax clients, and contributes research on GEO and AI brand visibility. She also works on {cj}, an AI visibility tracking platform for monitoring brand citation across ChatGPT, Perplexity, Claude, Gemini and six other engines.</>,
      de: <>Claire ist Digital-Marketing-Strategin bei pmax, einer Agentur für Performance-Marketing und KI-Sichtbarkeit in Calvià, Mallorca. Sie leitet die Content-Strategie und die Optimierung für die KI-Suche für Kunden von pmax und forscht zu GEO und zur Sichtbarkeit von Marken in KI-Antworten. Außerdem arbeitet sie an {cj}, einer Plattform, die erfasst, wie oft Marken in ChatGPT, Perplexity, Claude, Gemini und sechs weiteren KI-Suchmaschinen genannt werden.</>,
      es: <>Claire es estratega de marketing digital en pmax, una agencia de performance marketing y visibilidad en IA en Calvià, Mallorca. Dirige la estrategia de contenidos y la optimización para la búsqueda con IA de los clientes de pmax, e investiga sobre GEO y la visibilidad de las marcas en las respuestas de IA. También trabaja en {cj}, una plataforma que mide cuántas veces se cita a una marca en ChatGPT, Perplexity, Claude, Gemini y otros seis motores.</>,
    },
  },
  philipp: {
    initials: 'PE',
    name: 'Philipp Enders',
    linkedin: 'https://www.linkedin.com/in/philippenders/',
    kicker: { en: 'About the author', de: 'Über den Autor', es: 'Sobre el autor' },
    bio: {
      en: <>Philipp is the Founder and Director of pmax, a performance marketing and AI visibility agency in Calvià, Mallorca. He is also the co-founder of {cj}, an AI visibility tracking platform for monitoring brand citation across ChatGPT, Perplexity, Claude and Gemini.</>,
      de: <>Philipp ist Gründer und Geschäftsführer von pmax, einer Agentur für Performance-Marketing und KI-Sichtbarkeit in Calvià, Mallorca. Außerdem ist er Mitgründer von {cj}, einer Plattform, die erfasst, wie oft Marken in ChatGPT, Perplexity, Claude und Gemini genannt werden.</>,
      es: <>Philipp es fundador y director de pmax, una agencia de performance marketing y visibilidad en IA en Calvià, Mallorca. También es cofundador de {cj}, una plataforma que mide cuántas veces se cita a una marca en ChatGPT, Perplexity, Claude y Gemini.</>,
    },
  },
}

const mono = { fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase' } as const

/** The "About the author" box at the foot of every blog post. */
export default function AuthorBio({ author, lang }: { author?: string; lang: Lang }) {
  const a = author === 'Claire Enders' ? authors.claire : authors.philipp
  return (
    <section>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 56 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', maxWidth: 760 }}>
          <div style={{ flexShrink: 0, width: 48, height: 48, borderRadius: '50%', background: '#131313', border: '1px solid #2d2d2d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: '#3cffd0', letterSpacing: 0 }}>{a.initials}</div>
          <div>
            <div style={{ ...mono, color: '#6b6b6b', marginBottom: 6 }}>{a.kicker[lang]}</div>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{a.name}</div>
            <p style={{ fontSize: 13, lineHeight: 1.65, color: '#b4b4b4', margin: '0 0 10px' }}>{a.bio[lang]}</p>
            <a href={a.linkedin} target="_blank" rel="noopener noreferrer" style={{ ...mono, color: '#949494' }}>LinkedIn →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
