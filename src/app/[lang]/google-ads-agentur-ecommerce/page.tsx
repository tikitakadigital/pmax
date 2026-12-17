import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import SectionHead from '@/components/SectionHead'
import PromoBlock from '@/components/PromoBlock'
import { breadcrumb, faqPage, orgRef, serviceSchema } from '@/lib/schema'

export function generateStaticParams() {
  return [{ lang: 'de' }]
}

const URL = 'https://pmax.online/de/google-ads-agentur-ecommerce/'
const DESC = 'Google Shopping und Performance Max für Online-Shops, die nach Spanien und Europa verkaufen. Ziele nach Marge, Marke getrennt. Festpreis statt Prozent.'

export const metadata: Metadata = {
  title: 'Google Ads Agentur für E-Commerce in Spanien | pmax',
  description: DESC,
  robots: 'index,follow,max-image-preview:large',
  alternates: {
    canonical: URL,
    languages: {
      en: 'https://pmax.online/google-ads-agency-ecommerce-spain/',
      de: URL,
      es: 'https://pmax.online/es/agencia-google-ads-ecommerce/',
      'x-default': 'https://pmax.online/google-ads-agency-ecommerce-spain/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Google Ads Agentur für E-Commerce in Spanien | pmax',
    description: 'Shopping und Performance Max für Online-Shops aus dem DACH-Raum, die nach Spanien und Europa verkaufen. Feste Monatspauschale, nie Prozent vom Budget.',
    url: URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Google Ads Agentur für E-Commerce in Spanien | pmax',
    description: 'Shopping und Performance Max für Online-Shops in Spanien und Europa. Feste Monatspauschale statt Prozent vom Werbebudget.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'Woran erkenne ich eine gute Google Ads Agentur für meinen Online-Shop?',
    a: 'Stellen Sie jeder Agentur drei Fragen: Berichtet sie Marken- und generische Suchen getrennt? Gleicht sie die Conversions, die Google meldet, mit den echten Bestellungen in Ihrem Shop ab? Und rechnet sie eine feste Pauschale ab oder einen Prozentsatz Ihres Werbebudgets? Wir machen die ersten beiden und rechnen mit fester Pauschale ab. Fragen Sie auch nach dem Partner-Status und prüfen Sie ihn im Partnerverzeichnis von Google, statt sich auf ein Logo zu verlassen.',
  },
  {
    q: 'Performance Max oder Standard Shopping: was ist für einen Shop besser?',
    a: 'Oft beides, jeweils mit klarer Aufgabe. Standard Shopping gibt mehr Kontrolle darüber, welche Produkte und Suchen das Budget bekommen. Das passt zu jungen Konten mit wenigen Bestellungen, zu Feeds, an denen noch gearbeitet wird, und zu Sortimenten mit sehr unterschiedlichen Margen. Performance Max erreicht zusätzlich YouTube, Display, Discover und Gmail, braucht aber gute Conversion-Daten und einen sauberen Feed. Ohne Markenausschluss und Ziel rechnet es sich gern Verkäufe zu, die Ihre Markenkampagne ohnehin gemacht hätte.',
  },
  {
    q: 'Was kostet eine Google Ads Agentur für E-Commerce?',
    a: 'Die Preisseiten, die wir am 15. Dezember 2026 geprüft haben, beginnen bei 520 € netto im Monat für vier Stunden Betreuung; ein Marktvergleich nennt Einstiegspakete im DACH-Raum ab rund 190 € und für mittelgroße Konten meist 500 bis 1.500 € im Monat. pmax berechnet eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang. Das Werbebudget zahlen Sie zusätzlich direkt an Google. Quellen und unseren Tagessatz von 700 € finden Sie auf unserer Preisseite.',
    link: { href: '/de/preise/', label: 'Preise →' },
  },
  {
    q: 'Berechnen Sie einen Prozentsatz vom Werbebudget?',
    a: 'Nein. Wir berechnen eine feste Monatspauschale, die vor dem Start schriftlich vereinbart wird. Bei einem Prozentsatz wäre jede Budgeterhöhung auch eine Gehaltserhöhung für uns, ob sie sich lohnt oder nicht. Mit Festpreis haben wir keinen Grund, ein höheres Budget zu empfehlen, und manchmal empfehlen wir ein niedrigeres.',
  },
  {
    q: 'Wem gehören das Google-Ads-Konto und das Merchant Center?',
    a: 'Ihnen. Die Konten laufen auf Ihren Namen, wir arbeiten darin als Verwalter. Jede Änderung steht im Änderungsverlauf, und wenn die Zusammenarbeit endet, behalten Sie alles: Konto, Daten und Struktur.',
  },
  {
    q: 'Mit welchem Shopsystem arbeiten Sie?',
    a: 'Das Shopsystem ist weniger wichtig als die Daten, die es liefert. Wir brauchen ein Kauf-Event, das pro Bestellung genau einmal mit dem echten Bestellwert feuert, einen Produktfeed mit aktuellen Preisen und Beständen und Zugriff auf Ihre Bestelldaten, damit wir sie mit den Zahlen von Google abgleichen können. Fehlt davon etwas, ist das die erste Aufgabe.',
  },
  {
    q: 'Wir verkaufen bisher in Deutschland. Was ändert sich, wenn Spanien dazukommt?',
    a: 'Vor allem die Details, an denen Spanier einen ausländischen Shop erkennen: Anzeigen, Feed-Titel und Produktseiten auf Spanisch, Preise inklusive spanischer Mehrwertsteuer, Versandkosten für Spanien im Merchant Center und eine Entscheidung zu den Kanaren, Ceuta und Melilla, die außerhalb des EU-Mehrwertsteuergebiets liegen. Auch die Saison endet später, weil in Spanien traditionell am 6. Januar beschert wird. Wir führen Spanien als eigenen Markt mit eigenen Zielen, damit er nicht die Zahlen aus Deutschland erbt.',
  },
  {
    q: 'Wie lange läuft der Vertrag?',
    a: 'Die Mindestlaufzeit beträgt drei Monate. Danach läuft der Vertrag monatlich weiter.',
  },
]

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/de/' },
    { name: 'Google Ads für E-Commerce', url: URL },
  ]),
  orgRef,
  serviceSchema({ name: 'Google Ads für E-Commerce in Spanien', description: DESC, url: URL, serviceType: 'Google Ads Management' }),
  faqPage(faqs),
]

const ext = { target: '_blank', rel: 'noopener' } as const

export default function GoogleAdsAgenturEcommercePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Brotkrumen">
              <Link href="/de/">Home</Link><span className="sep">/</span>
              <span>Google Ads für E-Commerce</span>
            </nav>
            <span className="page-intro-eyebrow">Google Ads · E-Commerce · Spanien &amp; Europa</span>
            <h1 className="page-intro-title">Google Ads Agentur <br />für E-Commerce in Spanien.</h1>
            <p className="page-intro-deck">
              pmax betreut Google Shopping und Performance Max für Online-Shops aus dem
              deutschsprachigen Raum, die in Spanien und anderen europäischen Ländern verkaufen. Wir
              sitzen in Calvià auf Mallorca und arbeiten auf Deutsch, Spanisch und Englisch. Feste
              Monatspauschale, nie ein Prozentsatz Ihres Werbebudgets, und das Google-Ads-Konto
              bleibt auf Ihren Namen.
            </p>
          </div>
        </section>

        <section className="container" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            <li className="stat">
              <span className="stat-num">+27 %</span>
              <span className="stat-label">Google-Ads-Umsatz im Vorjahresvergleich bei gleichem Budget: Gabiona, fünf europäische Märkte</span>
            </li>
            <li className="stat">
              <span className="stat-num">+33 %</span>
              <span className="stat-label">durchschnittlicher Bestellwert im selben Konto</span>
            </li>
            <li className="stat">
              <span className="stat-num">+79 %</span>
              <span className="stat-label">Klicks für dasselbe Geld</span>
            </li>
            <li className="stat">
              <span className="stat-num">0 %</span>
              <span className="stat-label">Ihres Werbebudgets als unser Honorar</span>
            </li>
          </ul>
        </section>

        <section className="section">
          <div className="container">
            <div className="prose reveal">
              <div className="cmp-takeaway">
                <span className="k">Kurz gesagt</span>
                <p>
                  Die meisten Shop-Konten, die wir übernehmen, scheitern nicht an der Struktur, sondern
                  an der Steuerung: Performance Max kauft die eigenen Markensuchen ein, geboten wird
                  ohne Ziel, und die Berichte mischen Stammkunden mit neuer Nachfrage. Wir trennen das,
                  setzen Ziele nach Ihrer Marge und gleichen die Zahlen von Google mit Ihren echten
                  Bestellungen ab, bevor irgendetwas skaliert wird.
                </p>
              </div>

              <h2>Für wen diese Seite ist</h2>
              <p>
                Für Online-Shops aus Deutschland, Österreich und der Schweiz mit eigenen Produkten
                oder einem kuratierten Sortiment, für die Google ein wichtiger bezahlter Kanal ist und
                die über den Heimatmarkt hinaus verkaufen, nach Spanien oder in andere europäische
                Länder. Wir führen Spanien nicht als Übersetzung des deutschen Kontos, sondern als
                eigenen Markt: von Spanien aus, mit spanischen Kampagnen, die wir selbst schreiben.
              </p>
              <p>
                pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Philipp Enders, der die Agentur 2023
                gegründet hat, betreut Konten weiterhin selbst. Wie wir Google Ads grundsätzlich
                führen, für jede Art von Unternehmen, steht auf unserer{' '}
                <Link href="/de/services/google-ads/">Google-Ads-Seite</Link>; hier geht es um
                Online-Shops.
              </p>

              <h2>Woran Sie eine gute Google Ads Agentur für E-Commerce in Spanien erkennen</h2>
              <p>
                Egal, mit welcher Agentur Sie sprechen: An diesen Fragen trennt sich eine Agentur,
                die ein Shop-Konto führen kann, von einer, die nur Kampagnen betreut. Stellen Sie
                sie im ersten Gespräch, auch uns. Wie wir sie beantworten, steht in den Abschnitten
                darunter.
              </p>
              <ul>
                <li>
                  <strong>Wer kümmert sich um den Produktfeed?</strong> In Shopping und Performance
                  Max übernimmt der Feed die Arbeit, die in der Suche die Keywords leisten: Titel,
                  Produkttypen, Custom Labels und abgelehnte Artikel im Merchant Center. Eine
                  Agentur, die nur die Kampagnen anfasst, steuert mit der Hälfte der Hebel.
                </li>
                <li>
                  <strong>Wie wird das Ziel festgelegt?</strong> Ein einziges ROAS-Ziel für das
                  ganze Sortiment behandelt ein Produkt mit wenig Marge wie eines mit viel. Die
                  Antwort sollte bei Ihren Margen anfangen, nicht beim Ziel, das Google vorschlägt.
                </li>
                <li>
                  <strong>Was passiert, wenn sich Bestand oder Preise ändern?</strong> Kampagnen
                  sollten aufhören, Produkte zu bewerben, die Sie nicht liefern können, und neue
                  aufnehmen, ohne dass es erst eine Woche später jemandem auffällt.
                </li>
                <li>
                  <strong>Werden Markensuchen getrennt ausgewiesen?</strong> Verkäufe an Menschen,
                  die gezielt nach Ihrem Shop suchen, wären größtenteils ohnehin passiert. Werden sie
                  mit Neukunden vermischt, sieht jeder Bericht besser aus als das Konto.
                </li>
                <li>
                  <strong>Was ist mit anderen Ländern?</strong> Wenn Sie über Spanien hinaus
                  verkaufen oder es planen, fragen Sie, wer in jeder Sprache die Anzeigen schreibt
                  und die Suchbegriffe liest, und ob jedes Land ein eigenes Budget und Ziel bekommt.
                </li>
                <li>
                  <strong>Wem gehören die Konten, und wie wird das Honorar berechnet?</strong>
                  Google Ads und Merchant Center sollten auf Ihren Namen laufen. Ein Honorar als
                  Prozentsatz des Werbebudgets belohnt die Agentur dafür, mehr auszugeben, eine feste
                  Pauschale nicht. Fragen Sie auch nach der Mindestlaufzeit.
                </li>
                <li>
                  <strong>Google Partner oder Premier Partner?</strong> Beides sind Abzeichen von
                  Google selbst. Ein Google Partner erfüllt Googles Anforderungen an Leistung,
                  Werbeausgaben und Zertifizierungen. Premier Partner werden jedes Jahr die besten
                  3 % der Partner-Unternehmen eines Landes, das sagt also viel über die Größe einer
                  Agentur und wenig darüber, ob sie zu einem Shop wie Ihrem passt. pmax ist Google
                  Partner, kein Premier Partner. Google erklärt beides auf seiner{' '}
                  <a href="https://support.google.com/google-ads/answer/9702452" target="_blank" rel="noopener noreferrer">Seite
                  zum Partnerprogramm</a>.
                </li>
              </ul>

              <h2>Drei Probleme, die wir in fast jedem Shop-Konto finden</h2>
              <ul>
                <li>
                  <strong>Performance Max gibt Geld für Ihre Marke aus.</strong> Ohne Markenausschluss
                  bietet Performance Max auch auf Menschen, die Ihren Shop bereits beim Namen suchen.
                  Diese Verkäufe wären größtenteils ohnehin passiert, aber sie lassen den ROAS der
                  Kampagne glänzen und verdecken, wie wenig neue Nachfrage sie findet.
                </li>
                <li>
                  <strong>Gebote ohne Ziel.</strong> &bdquo;Conversion-Wert maximieren&ldquo; ohne
                  Ziel-ROAS versucht, das ganze Budget auszugeben, egal was zurückkommt. Erhöhen Sie das
                  Budget, kaufen Sie vor allem teurere Klicks.
                </li>
                <li>
                  <strong>Ausschlüsse, die Suchen verschieben statt sie zu blockieren.</strong> Ein
                  auszuschließendes Keyword in einer Shopping-Kampagne schiebt die Suche oft nur in eine
                  andere Kampagne mit demselben Feed. Suchen, für die Sie nie zahlen wollen, gehören in
                  eine Ausschlussliste auf Kontoebene.
                </li>
              </ul>
              <p>
                Nichts davon ist schwer zu beheben. Es braucht jemanden, der jede Woche ins Konto
                schaut und die unspektakuläre Arbeit macht. Welche Einstellungen wir in einem neuen
                Konto zuerst ändern, steht in unserem Beitrag zu{' '}
                <Link href="/de/blog/performance-max-2026/">Performance Max 2026</Link>.
              </p>

              <h2>Wie wir Shopping und Performance Max aufsetzen</h2>
              <ol>
                <li>
                  <strong>Marke und Non-Brand getrennt gemessen.</strong> Markensuchen laufen in einer
                  eigenen Suchkampagne mit begrenztem Budget und sind aus Performance Max
                  ausgeschlossen. Jedes Ziel wird ohne Markentraffic gesetzt, weil die Marke sonst
                  verdeckt, wie der Rest des Kontos läuft.
                </li>
                <li>
                  <strong>ROAS-Untergrenze pro Kampagne, Budget als Obergrenze.</strong> Die Untergrenze
                  beginnt beim Break-even: 1 geteilt durch Ihre Bruttomarge. Bei 35 % Marge müssen
                  Anzeigen das 2,86-Fache ihrer Kosten einspielen, bevor sie Geld verdienen. Mehr
                  Budget gibt es nur dort, wo die Untergrenze mindestens zwei Conversion-Zyklen oder zwei Wochen
                  gehalten hat, je nachdem, was länger ist.
                </li>
                <li>
                  <strong>Eine Kampagne, eine Aufgabe.</strong> Standard Shopping, Performance Max und
                  die Markenkampagne haben jeweils eine klare Aufgabe, damit sie nicht für dasselbe
                  Produkt und dieselbe Suche gegeneinander bieten.
                </li>
                <li>
                  <strong>Der Feed ist die Anzeige.</strong> Titel, Produkttypen und Attribute
                  entscheiden, bei welchen Suchen ein Produkt erscheinen kann. Wir verbessern Titel, die
                  das Produkt nennen, aber Farbe, Größe oder Material weglassen, und tragen Marge, Saison
                  und Lagerstatus als Custom Labels ein, damit die Gebote dem Ertrag folgen und nicht
                  nur dem Umsatz.
                </li>
                <li>
                  <strong>Die Zahlen von Google gegen Ihren Shop geprüft.</strong> Bevor ein Ziel steht,
                  vergleichen wir die Käufe, die Google meldet, mit den Bestellungen in Ihrem Shop,
                  einschließlich des Anteils an Neukunden. Haben alle Conversions denselben Wert oder
                  gar keinen, hat das Konto auf die Zahl der Bestellungen optimiert, nicht auf Umsatz.
                </li>
              </ol>
              <p>
                Das Tracking kommt zuerst, weil alles andere darauf aufbaut: Consent Mode v2,
                erweiterte Conversions und, wo es sich lohnt, serverseitiges Tagging. Unser{' '}
                <Link href="/de/blog/tracking-setup-guide/">Tracking-Leitfaden</Link> beschreibt jeden
                Schritt, die Abwägung zwischen den Shopping-Kampagnentypen steht im{' '}
                <Link href="/de/blog/google-shopping-kampagne-leitfaden/">Google-Shopping-Leitfaden</Link>.
              </p>

              <h2>Was sich ändert, wenn Sie nach Spanien verkaufen</h2>
              <p>
                Spanien ist nicht eine weitere Sprache in derselben Kampagne. Die Details, an denen
                spanische Käufer einen ausländischen Shop erkennen, sind oft auch die, an denen
                Produkte abgelehnt werden oder der Kauf an der Kasse scheitert:
              </p>
              <ul>
                <li>
                  <strong>Durchgehend Spanisch.</strong> Anzeigen, Feed-Titel, Produktseiten und Kasse
                  auf Spanisch, geschrieben für spanische Suchanfragen und nicht aus dem deutschen Feed
                  übersetzt.
                </li>
                <li>
                  <strong>Preise inklusive Mehrwertsteuer.</strong> In Spanien müssen Shopping-Preise
                  wie überall in der EU die Mehrwertsteuer (IVA) enthalten, und der Preis im Feed muss
                  zur Landingpage passen. Abweichungen sind ein häufiger Grund für Ablehnungen.
                </li>
                <li>
                  <strong>Wohin Sie wirklich liefern.</strong> Die Kanaren, Ceuta und Melilla liegen
                  außerhalb des EU-Mehrwertsteuergebiets, und auf die Balearen ist der Versand meist
                  teurer als aufs Festland. Die Versandeinstellungen im Merchant Center sollten sagen,
                  was Ihre Kasse tatsächlich berechnet, oder diese Regionen ausschließen.
                </li>
                <li>
                  <strong>Weihnachten endet später.</strong> In Spanien wird traditionell am 6. Januar,
                  dem Dreikönigstag, beschert, und der Winterschlussverkauf beginnt traditionell am Tag
                  danach. Wer Budgets nach dem deutschen Kalender plant, beendet die Saison zu früh.
                </li>
                <li>
                  <strong>Eigene Ziele.</strong> Ein neuer Markt startet mit weniger Conversions und
                  anderen Preisen. Spanien bekommt eigene Kampagnen und Ziele, damit es weder die
                  Zahlen aus Deutschland erbt noch sie nach unten zieht.
                </li>
              </ul>

              <h2>Ergebnisse</h2>
              <p>
                <strong><Link href="/de/cases/gabionas/">Gabiona</Link></strong> ist ein deutscher
                Hersteller und Online-Händler von Gabionen. Wir haben Google Ads für die fünf
                europäischen Märkte außerhalb Deutschlands betreut, mit demselben Budget wie im
                Vorjahr. Google Shopping war der wichtigste Umsatztreiber, konzentriert auf die
                Produktlinien, bei denen Marktforschung echte grenzüberschreitende Nachfrage zeigte,
                und dynamisches Remarketing holte wiederkehrende Besucher zu genau den Produkten
                zurück, die sie angesehen hatten. Im Vorjahresvergleich: Google-Ads-Umsatz +27 %,
                durchschnittlicher Bestellwert +33 %, Klicks +79 %, bei gleichem Budget.
              </p>
              <p>
                <strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" {...ext}>nielsenhouse.co.uk</a>),
                ein Shop für QLOCKTWO-Wortuhren, ist aktueller Kunde. Wir haben den Shop von Grund auf
                gebaut und im Dezember 2026 gestartet, mit dem vollständigen Sortiment im Merchant Center
                sowie GA4- und Google-Ads-Tracking einschließlich Consent Mode v2 und erweiterten
                Conversions, und betreuen seitdem Google Ads und Meta. Für Ergebnisse ist das noch zu neu, deshalb nennen wir keine.
              </p>
              <p>
                Bezahlte Suche ist nicht der einzige Weg. Bei{' '}
                <Link href="/de/cases/ledxpress/">LEDXpress</Link>, einem europäischen Online-Shop für
                LED-Beleuchtung, hat ein SEO-Programm den Monatsumsatz in acht Monaten um 365 %
                gesteigert. Das war SEO, nicht Google Ads; beides beschreibt unsere Seite zum{' '}
                <Link href="/de/industries/ecommerce/">E-Commerce-Marketing</Link>.
              </p>

              <h2>Wie wir mit Shops arbeiten</h2>
              <ul>
                <li>
                  <strong>Das Konto bleibt Ihres.</strong> Google Ads und Merchant Center laufen auf
                  Ihren Namen, wir arbeiten darin als Verwalter. Konto und Daten gehören Ihnen, und Sie
                  können uns den Zugang jederzeit entziehen.
                </li>
                <li>
                  <strong>Sprachen und Märkte.</strong> Wir arbeiten auf Deutsch, Spanisch und
                  Englisch und betreuen Kampagnen für Deutschland, Österreich, die Schweiz, Spanien und
                  weitere europäische Märkte.
                </li>
                <li>
                  <strong>Erst zuhören.</strong> Wir lesen das Konto und sprechen mit der Person, die
                  Ihre Margen und Retouren kennt, bevor wir etwas ändern. Innerhalb von fünf
                  Arbeitstagen bekommen Sie eine einseitige Diagnose mit den größten Lecks.
                </li>
                <li>
                  <strong>Berichte in Euro.</strong> Umsatz und Rohertrag nach Werbekosten, Marke und
                  Non-Brand getrennt, dieselben Monate im Vorjahresvergleich, weil E-Commerce saisonal
                  ist.
                </li>
              </ul>

              <h2>Was es kostet</h2>
              <p>
                Eine feste Monatspauschale, meist 1.500–5.000 € im Monat, je nach Kanälen und Größe des
                Kontos. Nie ein Prozentsatz Ihres Werbebudgets. Das Budget zahlen Sie direkt an Google,
                wir fassen es nie an. Unser Tagessatz beträgt 700 € für acht Stunden, damit Sie
                nachrechnen können, wie viele Stunden eine Pauschale enthält: 1.500 € im Monat sind
                etwa 17 Stunden. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.
                Veröffentlichte Marktpreise und Fragen für den Agenturvergleich finden Sie auf unserer{' '}
                <Link href="/de/preise/">Preisseite</Link>.
              </p>

              <h2>Wann wir nicht die richtige Agentur sind</h2>
              <ul>
                <li>
                  <strong>Ihr monatliches Werbebudget ist kleiner als unsere Pauschale.</strong> Dann
                  zahlen Sie mehr für die Betreuung als für die Anzeigen. Ein standardisiertes Paket
                  oder ein einmaliger Audit ist dann die bessere Wahl, und das sagen wir Ihnen im ersten
                  Gespräch.
                </li>
                <li>
                  <strong>Kauf-Tracking oder Feed lassen sich nicht reparieren.</strong> Mehr Budget
                  macht das Problem nur größer.
                </li>
                <li>
                  <strong>Das Angebot hält nicht mit.</strong> Anzeigen reparieren keine Versandkosten
                  oder Preise, die den Vergleich verlieren. Bei Gabiona war der Versand aus Deutschland
                  in andere Länder langsamer und teurer, und Aktionen liefen nur im Heimatmarkt. Das lag
                  nicht in unserer Hand, also lautete das Briefing, mit Google Ads allein mehr
                  herauszuholen.
                </li>
              </ul>

              <p style={{ marginTop: 8 }}>
                Diese Seite gibt es auch auf{' '}
                <Link href="/google-ads-agency-ecommerce-spain/">Englisch (Google Ads agency for e-commerce)</Link>
                {' '}und{' '}
                <Link href="/es/agencia-google-ads-ecommerce/">Spanisch (Agencia Google Ads ecommerce)</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-h">
          <div className="container">
            <SectionHead kicker="FAQ" title={<span id="faq-h">Was Shops uns fragen.</span>} />
            <FaqList items={faqs} />
          </div>
        </section>

        <PromoBlock
          eyebrow="Kostenloser Konto-Check, 30 Minuten"
          headline={<>Eine zweite Meinung <br />zu Ihrem Shop-Konto?</>}
          deck="Geben Sie uns Lesezugriff auf Google Ads und Merchant Center. Sie bekommen eine einseitige Diagnose mit den drei größten Lecks und ihrer ungefähren Größe. Keine Präsentation, kein Verkaufsgespräch."
          ctaHref="/de/contact/"
          ctaLabel="Check anfragen"
          secondaryHref="/de/industries/ecommerce/"
          secondaryLabel="E-Commerce-Marketing →"
        />

      </main>
      <Footer locale="de" />
    </>
  )
}
