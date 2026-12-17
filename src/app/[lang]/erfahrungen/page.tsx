import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'
import { testimonials, SORTLIST_PROFILE } from '@/lib/content/testimonials'

export function generateStaticParams() {
  return [{ lang: 'de' }]
}

const URL = 'https://pmax.online/de/erfahrungen/'
const GOOGLE_PROFILE = 'https://maps.google.com/?cid=17191292933684607201'
const CLUTCH_PROFILE = 'https://clutch.co/profile/pmax-online-sl'

// Nur sichtbare Bewertungen. Kein Review- oder AggregateRating-Schema
// (Entscheidung des Inhabers), siehe src/lib/content/testimonials.ts.
export const metadata: Metadata = {
  title: 'Erfahrungen mit pmax: Bewertungen und Kritik | pmax',
  description: 'Alle Bewertungen von pmax mit Quelle und Datum: Sortlist, Google und Clutch, Stand 15. Dezember 2026. Was Kunden kritisiert und was wir geändert haben.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/reviews/',
      de: URL,
      es: 'https://pmax.online/es/opiniones/',
      'x-default': 'https://pmax.online/reviews/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'pmax Erfahrungen: Bewertungen mit Quelle, Kritik inklusive',
    description: 'Bewertungen auf Sortlist, Google und Clutch mit Quelle und Datum, die Kritik unserer Kunden und was wir daraufhin geändert haben.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'pmax Erfahrungen, Kritik inklusive',
    description: 'Alle Bewertungen mit Quelle und Datum, die Kritik unserer Kunden und woran Sie Agentur-Bewertungen prüfen.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'Welche Erfahrungen haben Kunden mit pmax gemacht?',
    a: 'Fünf Kunden haben uns im November 2026 auf Sortlist bewertet, alle mit 5 von 5 Punkten. Gelobt wurden die Zusammenarbeit auf Augenhöhe, verständliche Erklärungen und die Zeit, die wir uns für Produkt und Zielgruppe nehmen. Kritisiert haben alle fünf dasselbe: Die Zwischenberichte hätten ausführlicher sein können.',
  },
  {
    q: 'Wo finde ich unabhängige Bewertungen von pmax?',
    a: 'Auf Sortlist (5 Bewertungen, 5,0), in unserem Google-Unternehmensprofil (2 Bewertungen, 5,0) und auf Clutch (1 verifizierte Bewertung, 5,0), Stand 15. Dezember 2026. Eine der beiden Google-Bewertungen stammt von einem Familienmitglied unseres Gründers.',
  },
  {
    q: 'Warum kamen alle Sortlist-Bewertungen innerhalb von zwei Tagen?',
    a: 'Weil wir unsere Kunden im November 2026 gleichzeitig um eine Bewertung gebeten haben und sie innerhalb von zwei Tagen geantwortet haben. Das sollten Sie wissen, wenn Sie die Daten lesen.',
  },
  {
    q: 'Was hat pmax nach der Kritik geändert?',
    a: 'Seit Dezember 2026 bekommt jede größere Änderung an einem Konto noch am selben Arbeitstag eine kurze schriftliche Notiz: was sich ändert, warum, was wir erwarten und wann und wie wir prüfen, ob es gewirkt hat. Alle Notizen landen in einem gemeinsamen Änderungsprotokoll, das der Kunde jederzeit öffnen kann. Dazu kommt alle zwei Wochen ein kurzer Statusbericht, zusätzlich zum Monatsbericht.',
  },
  {
    q: 'Kann ich mit einem Kunden von pmax sprechen?',
    a: 'Ja. Auf Anfrage stellen wir den Kontakt zu einem Kunden aus einer ähnlichen Branche her.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/de/' },
    { name: 'Erfahrungen', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

const ORDER = ['Klaus G. Roelcke', 'Maximilian Madl', 'Arslan Avakov', 'Christian Dreise', 'Adrian Valea']
const sortlistReviews = ORDER.map(name => testimonials.find(t => t.name === name)!).filter(Boolean)
const fmt = (d: string) => {
  const [y, m, day] = d.split('-')
  return `${day}.${m}.${y}`
}

export default function ErfahrungenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Brotkrumen">
              <Link href="/de/">Home</Link><span className="sep">/</span>
              <span>Erfahrungen</span>
            </nav>
            <span className="page-intro-eyebrow">Erfahrungen · Stand 15. Dezember 2026</span>
            <h1 className="page-intro-title page-intro-title--long">pmax Erfahrungen: <br />was unsere Kunden sagen.</h1>
            <p className="page-intro-deck">
              Auf Sortlist haben uns fünf Kunden bewertet, alle mit 5 von 5 Punkten. Bei Google sind es
              zwei Bewertungen (5,0), auf Clutch eine verifizierte Bewertung (5,0). Hier stehen alle
              Bewertungen mit Quelle und Datum, dazu das, was unsere Kunden kritisiert haben, und was wir
              daraufhin geändert haben.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc lang="de" extra={[{ label: 'Fragen, beantwortet', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">Kurz gesagt</span>
                <p>
                  Acht Bewertungen auf drei Plattformen, alle mit 5,0. Das ist noch eine kleine Zahl. Eine
                  der beiden Google-Bewertungen stammt von einem Familienmitglied unseres Gründers. Alle
                  fünf Sortlist-Bewerter wünschten sich ausführlichere Zwischenberichte; seit Dezember 2026
                  bekommt jede größere Änderung noch am selben Tag eine schriftliche Notiz.
                </p>
              </div>

              <h2>Alle Bewertungen im Überblick</h2>
              <p>So angezeigt auf der jeweiligen Plattform am 15. Dezember 2026.</p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Plattform</th><th>Wertung</th><th>Bewertungen</th><th>Gut zu wissen</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href={SORTLIST_PROFILE} {...ext}>Sortlist</a></th>
                      <td>5,0 von 5</td>
                      <td>5</td>
                      <td>Bewerter mit Namen, Firma und Funktion; alle am 16. und 17. November 2026 veröffentlicht, nachdem wir gefragt hatten</td>
                    </tr>
                    <tr>
                      <th><a href={GOOGLE_PROFILE} {...ext}>Google</a></th>
                      <td>5,0 von 5</td>
                      <td>2</td>
                      <td>Eine Bewertung stammt von einem Familienmitglied unseres Gründers. Google weist die Bewertungen als nicht überprüft aus</td>
                    </tr>
                    <tr>
                      <th><a href={CLUTCH_PROFILE} {...ext}>Clutch</a></th>
                      <td>5,0 von 5</td>
                      <td>1</td>
                      <td>Von Clutch verifiziert; der Bewerter bleibt auf eigenen Wunsch anonym</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Bewertungen auf Sortlist</h2>
              <p>
                Die Bewertungen stehen öffentlich auf <a href={SORTLIST_PROFILE} {...ext}>unserem
                Sortlist-Profil</a>. Sortlist fragt jeden Kunden nach dem Ziel der Zusammenarbeit, nach dem,
                was gut lief, und nach dem, was besser sein könnte. Alle fünf Bewertungen kamen am 16. und
                17. November 2026, weil wir unsere Kunden gleichzeitig darum gebeten haben. Hier stehen
                kurze Auszüge im Wortlaut, den vollständigen Text finden Sie auf Sortlist.
              </p>
              {sortlistReviews.map(r => (
                <figure key={r.name} className="case-quote review-quote">
                  <blockquote>„{r.quote.de}“</blockquote>
                  <figcaption>
                    <cite>{r.name}, {r.role.de}, {r.company} · {r.service.de} · {fmt(r.date)} · Sortlist</cite>
                  </figcaption>
                </figure>
              ))}

              <h2>Was unsere Kunden kritisiert haben</h2>
              <p>
                Alle fünf haben dasselbe angemerkt: Sie hätten sich ausführlichere Zwischenberichte
                gewünscht. Maximilian Madl schrieb: „Regelmäßigere Updates zum Kampagnenfortschritt und zu
                den nächsten geplanten Aktivitäten hätten es uns erleichtert, den Überblick zu behalten.“
                Klaus G. Roelcke hätte sich „bei einigen Anpassungen der Kampagnen etwas ausführlichere
                Erklärungen zu den jeweiligen Beweggründen“ gewünscht.
              </p>

              <h2>Was wir daraufhin geändert haben</h2>
              <p>Seit Dezember 2026 arbeiten wir mit jedem Kunden so:</p>
              <ol>
                <li>
                  <strong>Eine Notiz zu jeder größeren Änderung, am selben Arbeitstag.</strong>
                  Budgetverschiebungen, Änderungen an Geboten oder Kontostruktur, neue Kampagnen, Änderungen
                  am Content-Plan: Zu jeder schreiben wir eine kurze Notiz, was sich ändert, warum, was wir
                  erwarten und wann und wie wir prüfen, ob es gewirkt hat.
                </li>
                <li>
                  <strong>Ein gemeinsames Änderungsprotokoll.</strong> Jede Notiz landet in einem einzigen
                  Protokoll, das der Kunde jederzeit öffnen kann. Niemand muss alte E-Mails durchsuchen, um
                  herauszufinden, warum etwas geändert wurde.
                </li>
                <li>
                  <strong>Alle zwei Wochen ein kurzer Statusbericht.</strong> Fünf bis zehn Zeilen: was wir
                  getan haben, was wir gesehen haben, was als Nächstes kommt. Zusätzlich zum Monatsbericht,
                  nicht an seiner Stelle.
                </li>
              </ol>

              <h2>Bewertungen auf Google</h2>
              <p>
                Unser <a href={GOOGLE_PROFILE} {...ext}>Google-Unternehmensprofil</a> zeigt zwei
                Bewertungen, beide mit fünf Sternen. Eine der beiden stammt von einem Familienmitglied
                unseres Gründers. Wir zitieren sie hier nicht, und Sie sollten sie entsprechend gewichten.
              </p>
              <p>
                Die andere stammt von Geoff Main, Local Guide bei Google; am 15. Dezember 2026 zeigte Google
                sie als etwa sechs Monate alt an. Er schreibt (auf Englisch), dass er seit mehr als zehn
                Jahren mit Philipp und seiner Agentur zusammenarbeitet, bei Google Ads, Meta Ads, SEO und
                zuletzt bei KI-Sichtbarkeit. Diese zehn Jahre schließen Philipps Arbeit vor pmax ein: Die
                Agentur selbst wurde 2023 gegründet.
              </p>

              <h2>Bewertung auf Clutch</h2>
              <p>
                Auf <a href={CLUTCH_PROFILE} {...ext}>Clutch</a> haben wir eine verifizierte Bewertung mit
                5,0. Sie stammt vom 22. Mai 2026, vom Business Head eines E-Commerce-Unternehmens in den
                Niederlanden mit 1 bis 10 Mitarbeitenden, der anonym bleiben wollte. Das Projekt heißt dort
                „Digital Marketing for E-Commerce Company“ und läuft seit Juli 2025.
              </p>
              <p>
                Laut der Zusammenfassung von Clutch sind Monatsumsatz, organische Klicks, Conversion-Rate
                und durchschnittliche Ranking-Position deutlich gestiegen; wir werden als reaktionsschnell,
                transparent und pünktlich beschrieben. Die Teilnoten: 5,0 für Qualität, Kosten und
                Weiterempfehlung, 4,5 für Termintreue, die einzige Note unter fünf.
              </p>

              <h2>Woran Sie Agentur-Bewertungen auf Mallorca prüfen</h2>
              <p>
                Bewertungen sagen viel, wenn man sie genau liest. Das gilt für unsere genauso wie für alle
                anderen:
              </p>
              <ol>
                <li>
                  <strong>Die Zahl hinter den Sternen.</strong> Fünf Sterne aus zwei Bewertungen sagen
                  weniger als 4,6 aus vierzig.
                </li>
                <li>
                  <strong>Das Datum.</strong> Viele Bewertungen an wenigen Tagen heißen meist, dass die
                  Agentur ihre Kunden auf einmal gefragt hat. Das ist normal (unsere kamen aus genau diesem
                  Grund innerhalb von zwei Tagen), sagt aber nichts über die Jahre dazwischen.
                </li>
                <li>
                  <strong>Erkennbare Bewerter.</strong> Ein voller Name, eine Funktion und eine Firma, die
                  Sie nachschlagen können, sind mehr wert als Initialen.
                </li>
                <li>
                  <strong>Was die Plattform prüft.</strong> Manche Plattformen bestätigen, dass der Bewerter
                  wirklich Kunde war; andere, auch Google, veröffentlichen Bewertungen ohne Prüfung.
                </li>
                <li>
                  <strong>Die Kritik.</strong> Wer nur Lob zeigt, hat entweder keine Kritik bekommen oder
                  sie weggelassen.
                </li>
                <li>
                  <strong>Offengelegte Beziehungen.</strong> Bewertungen von Familie, Freunden oder
                  Geschäftspartnern sollten als solche gekennzeichnet sein.
                </li>
                <li>
                  <strong>Eine Referenz zum Anrufen.</strong> Zwanzig Minuten mit einem Kunden aus Ihrer
                  Branche sagen mehr als jede Sternewertung.
                </li>
              </ol>
              <p>
                Unsere Fallstudien mit Zahlen finden Sie unter <Link href="/de/cases/">Referenzen</Link>,
                unsere Preise auf der Seite <Link href="/de/preise/">Preise</Link>. Wenn Sie mit einem
                unserer Kunden sprechen möchten, stellen wir den Kontakt gern her.
              </p>

              <p style={{ marginTop: 8 }}>
                Diese Seite gibt es auch auf{' '}
                <Link href="/reviews/">Englisch (Reviews)</Link> und{' '}
                <Link href="/es/opiniones/">Spanisch (Opiniones)</Link>.
              </p>
            </>} />
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Fragen, beantwortet.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Mit einem Kunden sprechen"
          headline={<>Fragen Sie nach einer Referenz. <br />Wir stellen den Kontakt her.</>}
          deck="Nennen Sie uns Ihre Branche und was Sie wissen möchten. Wir verbinden Sie mit einem Kunden, der Ihnen sagt, wie die Zusammenarbeit mit uns ist, auch was er anders machen würde."
          ctaHref="/de/contact/"
          ctaLabel="Kontakt aufnehmen"
          secondaryHref="/de/cases/"
          secondaryLabel="Unsere Referenzen →"
        />

      </main>
      <Footer locale="de" />
    </>
  )
}
