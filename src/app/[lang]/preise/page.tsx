import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import ProseWithToc from '@/components/ProseWithToc'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef } from '@/lib/schema'

export function generateStaticParams() {
  return [{ lang: 'de' }]
}

const URL = 'https://pmax.online/de/preise/'

export const metadata: Metadata = {
  title: 'Google Ads Agentur: Festpreis statt Stundensatz | pmax',
  description: 'Was Google-Ads-Betreuung kostet: veröffentlichte Agenturpreise mit Quellen und unser Modell, eine feste Monatspauschale statt Prozent vom Werbebudget.',
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/pricing/',
      de: URL,
      es: 'https://pmax.online/es/precios/',
      'x-default': 'https://pmax.online/pricing/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Google Ads zum Festpreis | pmax: Preise und Vergleich',
    description: 'Feste Monatspauschale, meist 1.500–5.000 €, nie ein Prozentsatz vom Werbebudget. Dazu veröffentlichte Marktpreise mit Quellen.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Google Ads zum Festpreis | pmax',
    description: 'Feste Monatspauschale statt Stundenabrechnung oder Prozent vom Budget. Marktpreise mit Quellen und Fragen für den Agenturvergleich.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'Was kostet eine Google Ads Agentur?',
    a: 'Das hängt davon ab, wie viel Arbeit im Preis steckt. Die Preisseiten, die wir geprüft haben, beginnen bei 520 € netto im Monat für vier Stunden Betreuung; ein Marktvergleich nennt Einstiegspakete im DACH-Raum ab rund 190 € und für mittelgroße Konten meist 500 bis 1.500 € im Monat. Stand der Preise: 15. Dezember 2026, Quellen auf dieser Seite. Das Werbebudget zahlen Sie zusätzlich direkt an Google.',
  },
  {
    q: 'Festpreis oder Stundensatz: was ist besser?',
    a: 'Beim Stundensatz zahlen Sie für Zeit und wissen erst am Monatsende, was es kostet. Beim Festpreis steht der Betrag vorher fest. Entscheidend ist in beiden Fällen, wie viele Stunden Arbeit Sie bekommen. Fragen Sie deshalb auch bei einem Festpreis nach dem Stundensatz, der dahinter steht.',
  },
  {
    q: 'Was kostet pmax?',
    a: 'Eine feste Monatspauschale, meist 1.500–5.000 € im Monat, je nach Anzahl der Kanäle und vereinbartem Umfang. Nie ein Prozentsatz Ihres Werbebudgets.',
  },
  {
    q: 'Haben Sie einen Tagessatz?',
    a: 'Ja: 700 € für einen Tag mit acht Stunden, also etwa 87,50 € pro Stunde. Auf diesem Satz beruhen unsere Angebote, damit Sie nachrechnen können, wie viele Stunden eine Monatspauschale enthält: 1.500 € im Monat sind etwa 17 Stunden. Die laufende Betreuung rechnen wir trotzdem als feste Monatspauschale ab.',
  },
  {
    q: 'Ist das Werbebudget in der Pauschale enthalten?',
    a: 'Nein. Das Werbebudget zahlen Sie aus Ihren eigenen Konten direkt an Google, Meta oder andere Plattformen. Unsere Pauschale deckt nur unsere Arbeit, Ihr Mediabudget fassen wir nie an.',
  },
  {
    q: 'Wie lange läuft der Vertrag?',
    a: 'Die Mindestlaufzeit beträgt drei Monate. Danach läuft der Vertrag monatlich weiter.',
  },
  {
    q: 'Deckt die Pauschale mehr als Google Ads ab?',
    a: 'Sie deckt den Umfang ab, den wir schriftlich vereinbaren. Das kann Google Ads allein sein, Google Ads mit Paid Social oder unser Programm Visibility Engineering, das Paid Media in derselben Pauschale enthalten kann und das Tracking der KI-Sichtbarkeit einschließt.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/de/' },
    { name: 'Preise', url: URL },
  ]),
  orgRef,
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function PreisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Brotkrumen">
              <Link href="/de/">Home</Link><span className="sep">/</span>
              <span>Preise</span>
            </nav>
            <span className="page-intro-eyebrow">Preise · Google Ads &amp; Paid Media</span>
            <h1 className="page-intro-title page-intro-title--long">Google Ads zum Festpreis. <br />Statt Stundensatz.</h1>
            <p className="page-intro-deck">
              pmax betreut Google Ads und Paid Media zu einer festen Monatspauschale, meist
              1.500–5.000 € im Monat, je nach Kanälen und Umfang. Keine Stundenabrechnung und nie ein
              Prozentsatz Ihres Werbebudgets. Das Budget zahlen Sie direkt an Google und Meta. Die
              Mindestlaufzeit beträgt drei Monate, danach monatlich. Wir sitzen in Calvià auf
              Mallorca und arbeiten für deutschsprachige Unternehmen auf der Insel und im DACH-Raum.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ProseWithToc lang="de" extra={[{ label: 'Fragen, beantwortet', href: '#faq-h' }]} prose={<>
              <div className="cmp-takeaway">
                <span className="k">Kurz gesagt</span>
                <p>
                  Jede Google-Ads-Pauschale ist ein Stundenkontingent. Ein Paket für 190 € und ein
                  Retainer für 1.500 € können beide fair sein, sie kaufen nur sehr unterschiedlich viel
                  Arbeit. Fragen Sie jede Agentur, wie viele Stunden im Preis stecken und ob der Preis
                  steigt, wenn Ihr Werbebudget steigt.
                </p>
              </div>

              <h2>Drei Abrechnungsmodelle</h2>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Modell</th><th>So funktioniert es</th><th>Dafür</th><th>Dagegen</th></tr></thead>
                  <tbody>
                    <tr><th>Festpreis (Monatspauschale)</th><td>Ein fester Betrag pro Monat, unabhängig vom Werbebudget</td><td>Planbar. Die Agentur verdient nicht mehr, wenn Sie mehr ausgeben</td><td>Eine niedrige Pauschale heißt auch: wenige Stunden</td></tr>
                    <tr><th>Prozent vom Werbebudget</th><td>Ein Anteil an dem, was Sie an Google zahlen, laut Dr. Web marktüblich rund 10 bis 20 %</td><td>Wächst mit dem Konto</td><td>Die Agentur verdient mehr, wenn Ihr Budget steigt, ob es sich lohnt oder nicht</td></tr>
                    <tr><th>Stundensatz</th><td>Abgerechnet wird die geleistete Zeit</td><td>Sie zahlen nur, was anfällt</td><td>Schwer zu budgetieren, die Rechnung kennen Sie erst hinterher</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                Wir rechnen mit Festpreis ab, weil ein Prozentsatz uns an jeder Budgeterhöhung
                mitverdienen ließe. Und wir rechnen nicht nach Stunden ab, weil Sie vor dem Monat wissen
                sollten, was er kostet. Wenn wir Ihnen raten, weniger auszugeben, haben wir davon
                keinen Vorteil.
              </p>

              <h2>Was andere Agenturen veröffentlichen</h2>
              <p>
                Preise geprüft am 15. Dezember 2026 auf der jeweiligen Quellseite. Sie ändern sich,
                prüfen Sie sie also vor Ihrer Entscheidung. Wir geben die Zahlen so wieder, wie sie
                veröffentlicht sind; »netto« steht nur dort, wo die Quelle es sagt.
              </p>
              <div className="cmp-table-wrap">
                <table className="cmp-table">
                  <thead><tr><th>Quelle</th><th>Art</th><th>Veröffentlichter Preis</th></tr></thead>
                  <tbody>
                    <tr>
                      <th><a href="https://www.dreikon.de/leistungen/sea-agentur/google-ads/" {...ext}>DREIKON</a></th>
                      <td>Agentur, Münster, Preisseite</td>
                      <td>Basic: 4 Stunden für 520 € netto; Advanced: 8 Stunden für 1.000 € netto; Professional: ab 16 Stunden ab 2.000 € netto. Monatlich kündbar, keine Provision auf das Werbebudget, Setup individuell kalkuliert</td>
                    </tr>
                    <tr>
                      <th><a href="https://searchlab.nl/de/google-ads-betreuung" {...ext}>Searchlab</a></th>
                      <td>Agentur (Niederlande), deutschsprachige Preisseite</td>
                      <td>Ab 1.500 € pro Monat netto für einen Kanal; 3.000 €, 4.000 € oder 5.000 € netto für zwei, drei oder vier Kanäle. Keine Stunden, kein Prozentsatz des Werbebudgets</td>
                    </tr>
                    <tr>
                      <th><a href="https://www.drweb.de/google-ads-agentur-vergleich/" {...ext}>Dr. Web</a></th>
                      <td>Agenturvergleich DACH</td>
                      <td>Einstiegspakete ab rund 190 € im Monat; laufende Betreuung mittelgroßer Konten meist 500 bis 1.500 € monatlich; in der Schweiz rund CHF 300 bis CHF 1.500, dazu Setup-Pauschalen ab CHF 490 und Stundensätze ab 150 €</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Festpreis oder Stundensatz: was Sie wirklich kaufen</h2>
              <p>
                Teilen Sie eine Monatspauschale durch den Stundensatz der Agentur, und Sie wissen, wie
                viele Stunden Sie kaufen. Unser Tagessatz beträgt 700 € für acht Stunden, also etwa
                87,50 € pro Stunde. Zu diesem Satz kaufen 150 € im Monat weniger als zwei Stunden: Zeit,
                um ein Konto anzusehen, nicht, um daran zu arbeiten. 1.500 € sind etwa 17 Stunden,
                5.000 € etwa 57.
              </p>
              <p>
                Fragen Sie jede Agentur nach ihrem eigenen Stundensatz oder nach den Stunden, die im
                Preis stecken. DREIKON macht es vor und schreibt die Stunden direkt an jedes Paket:
                vier Stunden für 520 € netto. Wer Ihnen diese Zahl nicht nennen kann, weiß selbst nicht
                genau, was er verkauft.
              </p>
              <p>
                Wie viele Stunden ein Konto braucht, hängt vom Konto ab. Eine Suchkampagne für einen
                lokalen Betrieb braucht deutlich weniger als ein Onlineshop mit Shopping und Performance
                Max in mehreren Ländern. Womit die Stunden in einem Google-Ads-Konto gefüllt sind, das
                funktioniert:
              </p>
              <ul>
                <li>Jede Woche die Suchbegriffe prüfen und die ausschließen, die Geld kosten, ohne zu verkaufen.</li>
                <li>Gebotsziele und Budgets anpassen, eine Änderung nach der anderen, und die Wirkung abwarten.</li>
                <li>Marken- und generische Suchen getrennt halten, damit die Marke die Zahlen nicht schönt.</li>
                <li>Prüfen, ob die Conversions, die Google zählt, zu Ihren echten Bestellungen und Anfragen passen.</li>
                <li>Ihnen erklären, was passiert ist und was wir als Nächstes tun.</li>
              </ul>

              <h2>Was unsere Pauschale abdeckt</h2>
              <ul>
                <li>Die komplette Kontoführung: Gebote, Budgets, Keywords, Ausschlüsse, Anzeigen und Shopping-Feed.</li>
                <li>Berichte, wenn Sie sie brauchen, mit dem, was sich geändert hat und warum.</li>
                <li>Das Google-Ads-Konto läuft auf Ihren Namen. Endet die Zusammenarbeit, behalten Sie es vollständig.</li>
                <li>Das Werbebudget zahlen Sie direkt an Google und Meta. Wir fassen es nie an.</li>
                <li>Mindestlaufzeit drei Monate, danach monatlich.</li>
              </ul>
              <p>
                Die Pauschale deckt den Umfang ab, den wir vor dem Start schriftlich vereinbaren: welche
                Kanäle, welche Märkte und Sprachen, wie viel Creative- und Landingpage-Arbeit. Das kann{' '}
                <Link href="/de/services/google-ads/">Google Ads</Link> allein sein, Google Ads mit{' '}
                <Link href="/de/services/paid-social/">Paid Social</Link> oder unser Programm{' '}
                <Link href="/de/services/visibility-engineering/">Visibility Engineering</Link>, das Paid
                Media in derselben Pauschale enthalten kann und das Tracking der KI-Sichtbarkeit
                einschließt. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Alle Leistungen finden
                Sie auf der <Link href="/de/services/">Leistungsseite</Link>, unsere Arbeit vor Ort auf
                der Seite <Link href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</Link>.
              </p>
              <p>
                Wie Kunden die Zusammenarbeit mit uns bewerten, Kritik inklusive, steht auf der Seite{' '}
                <Link href="/de/erfahrungen/">Erfahrungen</Link>.
              </p>

              <h2>Wann wir uns für Sie nicht lohnen</h2>
              <p>
                Wenn Ihr monatliches Google-Ads-Budget kleiner ist als unsere Pauschale, passen wir
                wahrscheinlich nicht: Sie würden mehr für die Betreuung zahlen als für die Anzeigen. Ein
                standardisiertes Paket wie die günstigeren in der Tabelle oben, oder ein einmaliger
                Audit, damit Sie das Konto selbst führen, ist dann die bessere Wahl. Das sagen wir Ihnen
                im ersten Gespräch.
              </p>

              <h2>Was Sie jede Agentur vor der Unterschrift fragen sollten</h2>
              <ol>
                <li>Wie viele Stunden im Monat stecken in der Pauschale?</li>
                <li>Läuft das Google-Ads-Konto auf meinen Namen?</li>
                <li>Gibt es eine Mindestlaufzeit oder eine Einrichtungsgebühr?</li>
                <li>Was passiert mit dem Preis, wenn ich das Werbebudget erhöhe oder senke?</li>
                <li>Wie messen Sie Verkäufe: mit den Zahlen von Google oder mit meinen echten Bestellungen?</li>
              </ol>

              <div className="prose-callout">
                <div className="prose-callout-kicker">Warum wir so abrechnen</div>
                <p>
                  Die ausführliche Begründung steht in unserem Journal:{' '}
                  <Link href="/de/blog/agency-pricing-honest/">Warum wir Festpreise berechnen statt Prozent vom Mediabudget</Link>.
                </p>
              </div>

              <p style={{ marginTop: 8 }}>
                Diese Seite gibt es auch auf{' '}
                <Link href="/pricing/">Englisch (Pricing)</Link> und{' '}
                <Link href="/es/precios/">Spanisch (Precios)</Link>.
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
          eyebrow="Festpreis anfragen"
          headline={<>Nennen Sie uns den Umfang. <br />Wir nennen Ihnen den Preis.</>}
          deck="Ein Gespräch von 30 Minuten über Ihr Konto, Ihre Märkte und Ihr Budget. Danach bekommen Sie eine feste Monatspauschale schriftlich, oder den ehrlichen Hinweis, dass ein günstigeres Paket besser passt."
          ctaHref="/de/contact/"
          ctaLabel="Gespräch vereinbaren"
          secondaryHref="/de/services/google-ads/"
          secondaryLabel="Unsere Google-Ads-Leistung →"
        />

      </main>
      <Footer locale="de" />
    </>
  )
}
