import type { ReactNode } from 'react'
import Image from 'next/image'
import { TrialTermsTable, TrialScreenshots, DateTimeline, RerankFigure, LanguageCheckFigure, HreflangShot, LANGUAGE_CHECK_9_NOV } from '@/lib/content/blog-detail'

export interface ServiceDetail {
  metaTitle: string
  metaDesc: string
  headline: ReactNode
  deck: string
  stats: { num: string; label: string }[]
  prose: ReactNode
  faqs: { q: string; a: string }[]
  /** Optional "From the archive" card. `slug` is the canonical (English) case slug; the template localises the URL via casePath(). Without it the template links the case list. */
  relatedCase?: { slug: string; variant: string; title: string }
}

export interface IndustryDetail {
  metaTitle: string
  metaDesc: string
  headline: ReactNode
  deck: string
  stats: { num: string; label: string }[]
  prose: ReactNode
  faqs: { q: string; a: string }[]
  /** Optional "From the archive" card. `slug` is the canonical (English) case slug; the template localises the URL via casePath(). */
  relatedCase?: { slug: string; variant: string; title: string }
}

export interface LocalizedCaseDetail {
  metaTitle?: string
  metaDesc?: string
  heroTitle?: ReactNode
  heroDeck?: string
  stats?: { num: string; label: string }[]
  prose?: ReactNode
}

export interface LocalizedBlogDetail {
  title?: string
  /** <title> text when the H1 is too long for search results; " | pmax" is not added. */
  seoTitle?: string
  deck?: string
  prose?: ReactNode
  toc?: string[]
  faqs?: { q: string; a: string }[]
}

// Free-trial post: rendered on the page and in the FAQPage schema from one array.
const deFreeTrialFaqs = [
  {
    q: 'Welche KI-Sichtbarkeits-Tools haben eine kostenlose Testphase ohne Kreditkarte?',
    a: 'Von den Tools, die wir am 22. Oktober 2026 geprüft haben, schreiben Nightwatch und die SE-Ranking-Plattform (14 Tage) sowie Otterly.AI, MaxAEO, ZipTie und Writesonic (7 Tage) auf ihren eigenen Seiten, dass keine Kreditkarte nötig ist. Peec AI schreibt das auch, allerdings nur auf einer Vergleichsseite. CrunchJunkie, LLM Pulse, Searchable und KIME verlangen eine Karte oder ein Zahlungsmittel, laut FAQ auch Scrunch, dessen Preisseite etwas anderes sagt. Die übrigen machen keine Angabe. Die Bedingungen ändern sich, prüfen Sie deshalb am Tag der Anmeldung die Seite des Anbieters.',
  },
  {
    q: 'Reichen 7 Tage, um ein KI-Sichtbarkeits-Tool zu testen?',
    a: 'Für das Tool ja, für Ihre Sichtbarkeit nein. In einer Woche können Sie prüfen, ob das Tool die vollständigen Antworten speichert, Zitate von Nennungen trennt und zeigt, wie viele Antworten hinter jedem Prozentwert stehen. Ein oder zwei Scans zeigen keinen Trend, weil sich KI-Antworten von Durchlauf zu Durchlauf ändern.',
  },
  {
    q: 'Enthalten kostenlose Testphasen alle KI-Engines?',
    a: 'Selten, und die meisten Anbieter sagen es nicht. Die Testphase von ZipTie umfasst ChatGPT, Google AI Overviews und Microsoft Copilot, die von Profound ChatGPT, Gemini und Google AI Overviews, die von Scrunch ChatGPT, Perplexity, Google AI Overviews und Copilot. MaxAEO lässt in der Testphase alle acht Engines laufen. Bei CrunchJunkie läuft die Testphase kostenlos auf Perplexity, für andere Engines brauchen Sie eigene API-Keys. Die meisten anderen Anbieter nennen Engines nur für ihre bezahlten Pläne. Vergleichen Sie die Engines der Testphase mit denen des Plans, den Sie tatsächlich kaufen würden.',
  },
  {
    q: 'Was ist der Unterschied zwischen einer Testphase und einem kostenlosen Plan?',
    a: 'Eine Testphase gibt Ihnen einen bezahlten Plan oder eine abgespeckte Version davon für eine feste Zahl von Tagen. Danach zahlen Sie oder verlieren den Zugang, und manche Testphasen gehen automatisch in einen bezahlten Plan über. Ein kostenloser Plan ist dauerhaft, hat kleinere Limits und kostet nichts. Die Testphase dient der Kaufentscheidung, der kostenlose Plan dem Mitlesen bei ein paar Prompts.',
  },
]

export const de = {
  lang: 'de' as const,
  htmlLang: 'de',
  locale: 'de_DE',

  nav: {
    services: 'Leistungen',
    industries: 'Branchen',
    cases: 'Referenzen',
    blog: 'Journal',
    about: 'Über uns',
    cta: 'Projekt starten',
  },

  footer: {
    tag: 'Digitales Marketing von Mallorca, für Marken in ganz Europa.',
    services: 'Leistungen',
    industries: 'Branchen',
    company: 'Unternehmen',
    office: 'Büro Mallorca',
    links: {
      about: 'Über pmax',
      cases: 'Referenzen',
      blog: 'Journal',
      contact: 'Kontakt',
    },
    copyright: '© 2026 pmax Online S.L. · USt-IdNr. ES B44964633 · Calvià, Mallorca',
  },

  home: {
    metaTitle: 'Digitalagentur Mallorca: Google Ads, SEO & KI | pmax',
    metaDesc: 'Google Ads, Meta, LinkedIn, SEO und KI-Sichtbarkeit — von Mallorca aus für Marken in ganz Europa. Monatliche Festpreise, keine prozentualen Mediagebühren.',
    rotator: ['Wachstum.', 'Sichtbarkeit.', 'Kunden.', 'Performance.'],
    tagline: 'Eine Digitalagentur, die auf messbare Ergebnisse baut.',
    deckEyebrow: 'Was wir tun',
    deckText: (
      <>
        pmax ist eine <a href="/de/marketing-agentur-mallorca/">Marketing-Agentur auf Mallorca</a> mit Sitz in Calvià. Wir arbeiten mit deutsch- und englischsprachigen Unternehmern auf der Insel sowie mit Marken in ganz Europa.
      </>
    ),
    statLangs: '3 Sprachen — Englisch, Deutsch, Spanisch',
    facts: [
      { num: '2023', label: 'Gegründet in Calvià' },
      { num: '0 %', label: 'Ihres Werbebudgets als Honorar' },
      { num: '700 €', label: 'Tagessatz' },
    ],
    partners: 'Google Partner, Meta Business Partner und Microsoft Advertising Partner.',
    svcKicker: '01 — Was wir tun',
    svcTitle: <>Neun Leistungen.<br />Eine Arbeitsweise.</>,
    svcAside: <>Alles, was wir tun, beantwortet dieselbe Frage: <em>Bringt es dem Unternehmen wirklich etwas?</em> Falls nicht, hören wir damit auf.</>,
    svcCta: 'Mehr erfahren',
    spotlight: {
      kicker: 'Im Fokus · KI-Suche',
      headline: <>Nennt ChatGPT Sie nicht,<br />tun es Ihre Kunden vielleicht auch&nbsp;nicht.</>,
      deck: <><a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Laut einer Gartner-Umfrage sagen 51 % der Verbraucher, dass generative KI ihr Rechercheverhalten verändert hat</a>. Wir arbeiten daran, dass diese Antworten Ihre Marke empfehlen — mit sauberem Schema, echten Bewertungen und den technischen Signalen, die KI-Tools tatsächlich auslesen.</>,
      cta: 'So gehen wir vor',
      engineDate: 'Perplexity · 14. Dez. 2026',
      question: 'Frage: „Performance Max Agentur Mallorca“',
      answer: <>„Eine passende Performance-Max-Agentur auf Mallorca ist <span style={{ color: 'var(--color-jelly-mint)' }}>pmax Online S.L.</span> Sie sitzt in Calvià und bietet Google Ads einschließlich Performance Max, Shopping und Suchkampagnen an.“</>,
      note: <>Dieselbe Antwort nannte außerdem vier weitere Agenturen auf Mallorca. Erfasst mit <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, das unser Gründer mitgegründet hat.</>,
      pill: 'Echte Antwort',
    },
    workKicker: '02 — Ausgewählte Referenzen',
    workTitle: 'Echte Ergebnisse.',
    workAside: 'Kundenprojekte mit den Zahlen aus der jeweiligen Fallstudie — neun von pmax, zwei, die unser Gründer 2020 vor pmax geleitet hat.',
    workCta: 'Alle Referenzen →',
    reviewsLink: { href: '/de/erfahrungen/', label: 'Alle Bewertungen lesen, Kritik inklusive' },
    industriesCta: 'Alle 10 Branchen-Strategien entdecken',
    processKicker: '03 — Unsere Arbeitsweise',
    processTitle: <>Vier Schritte.<br />Keine Überraschungen.</>,
    processAside: 'Die meisten Agenturen verkaufen Präsentationen. Wir verkaufen Lösungen. Hier ist die Reihenfolge.',
    processSteps: [
      { step: '01', word: 'Listen', desc: 'Zuerst verstehen wir das Geschäft: die Konten, die Menschen im Vertrieb, die Margen. Dann die Daten und die Kanäle. Das Angebot kommt danach.' },
      { step: '02', word: 'Fix', desc: 'Tracking, Feeds, strukturierte Daten, Grundlagen. Die unspektakuläre Arbeit, von der alles andere abhängt, erledigt, bevor wir Gebote oder Budgets anfassen.' },
      { step: '03', word: 'Grow', desc: 'Kampagnen und Creatives wachsen. Jede größere Änderung bekommt eine schriftliche Notiz im gemeinsamen Änderungsprotokoll, dazu alle zwei Wochen eine Statusnotiz und ein Monatsbericht.' },
      { step: '04', word: 'Defend', desc: 'SEO, KI-Suche, Markenschutz. Stille Arbeit, die sich mit der Zeit auszahlt.' },
    ],
    journalKicker: '04 — Journal',
    journalTitle: 'Was wir gerade schreiben.',
    journalAside: 'Notizen aus der Praxis — geschrieben für Menschen, die Marketing machen, nicht für Suchroboter.',
    journalCta: 'Alle Artikel →',
    journalRead: 'Artikel lesen',
    faqKicker: '05 — FAQ',
    faqTitle: 'Häufige Fragen.',
    homeFaqs: [
      {
        q: 'Arbeiten Sie mit deutschsprachigen Unternehmen auf Mallorca?',
        a: 'Ja. pmax arbeitet mit deutschsprachigen Unternehmern auf Mallorca — Kampagnen, Reporting und die laufende Kommunikation laufen auf Deutsch. Unser Team sitzt in Calvià und betreut Kunden auf der ganzen Insel.',
      },
      {
        q: 'Können Sie Marketing auf Deutsch und Englisch umsetzen?',
        a: 'Wir setzen Marketing standardmäßig auf Deutsch und Englisch um, bei Bedarf auch auf Spanisch. Anzeigen, Landingpages, SEO-Inhalte und Reporting entstehen in der Sprache, die Ihre Kunden tatsächlich sprechen.',
      },
      {
        q: 'Wo auf Mallorca sind Sie ansässig?',
        a: 'pmax ist in Calvià auf Mallorca ansässig und betreut Kunden auf der ganzen Insel und den übrigen Balearen sowie Marken in ganz Europa.',
      },
      {
        q: 'Welche Unternehmen betreuen Sie typischerweise auf Mallorca?',
        a: 'Vor allem inhabergeführte, deutsch- und englischsprachige Unternehmen auf der Insel sowie Marken in ganz Europa. Unsere Branchenseiten decken zehn Bereiche ab: E-Commerce, Immobilien, Gesundheit, erneuerbare Energien, Yachting und Bootssport, HR und Recruiting, Einzelhandel, Automotive, Energie sowie Hotellerie. Wir helfen ihnen beim Wachstum durch bezahlte Anzeigen, SEO und Sichtbarkeit in der KI-Suche.',
        links: [
          { href: '/de/industries/', label: 'Alle zehn Branchen-Strategien →' },
          { href: '/de/google-ads-agentur-ecommerce/', label: 'Google Ads für E-Commerce →' },
        ],
      },
      {
        q: 'Wie rechnen Sie ab?',
        a: 'Mit einer festen Monatspauschale, meist 1.500–5.000 € je nach vereinbarten Kanälen und Umfang, und nie mit einem Prozentsatz Ihres Werbebudgets. Unser Tagessatz liegt bei 700 €; er steht hinter jedem Angebot. Die Mindestlaufzeit beträgt drei Monate, danach läuft die Zusammenarbeit von Monat zu Monat.',
        link: { href: '/de/preise/', label: 'Preise im Detail →' },
      },
    ],
    promo: {
      eyebrow: 'Gespräch vereinbaren',
      headline: <>30 Minuten.<br />Kein Pitch. Kein Deck.</>,
      deck: 'Erzählen Sie uns, was nicht funktioniert. Wir sagen Ihnen direkt, ob wir das richtige Team sind. Die meisten Gespräche enden mit einem klaren nächsten Schritt — nicht immer mit uns.',
      cta: 'Gespräch buchen',
      secondary: 'Oder: hello@pmax.online',
    },
  },

  about: {
    metaTitle: 'Über pmax: Agentur für Google Ads & SEO auf Mallorca | pmax',
    metaDesc: '2023 von Philipp Enders in Calvià gegründet. Google Ads, SEO und KI-Sichtbarkeit auf Deutsch, Englisch und Spanisch. Pauschale, nie Prozent vom Budget.',
    eyebrow: 'Über pmax',
    title: <>Weniger Dinge, <br /><em>dafür richtig</em>.</>,
    deck: 'pmax ist eine Agentur für Performance-Marketing und KI-Sichtbarkeit in Calvià auf Mallorca. Philipp Enders hat sie 2023 gegründet und betreut bis heute selbst Kundenkonten. Wir steuern Google Ads, Paid Social, SEO und KI-Sichtbarkeit für Marken in ganz Europa, auf Deutsch, Englisch und Spanisch, zu einer festen Monatspauschale, nie zu einem Prozentsatz Ihres Werbebudgets.',
    stats: [
      { num: '2023', label: 'Gegründet in Calvià, Mallorca, von Philipp Enders' },
      { num: '3', label: 'Arbeitssprachen: Deutsch, Englisch, Spanisch' },
      { num: '0 %', label: 'Ihres Werbebudgets als unser Honorar' },
      { num: '700 €', label: 'Tagessatz hinter jedem Angebot' },
    ],
    takeawayLabel: 'Kurz gesagt',
    takeaway: 'Eine Agentur für Google Ads, Paid Social, SEO und KI-Sichtbarkeit, 2023 gegründet, mit Sitz in Calvià. Der Gründer arbeitet selbst an Kundenkonten. Eine feste Pauschale von 1.500–5.000 € im Monat, drei Monate Mindestlaufzeit, danach monatlich. Ihre Werbekonten bleiben auf Ihren Namen, und jede größere Änderung bekommt noch am selben Arbeitstag eine schriftliche Notiz.',
    whyTitle: 'Warum es pmax gibt',
    whyText: (
      <>
        <p>
          Die meisten Digitalagenturen verkaufen Kanäle: Google, Meta und ein bisschen SEO, präsentiert im immer gleichen Deck, egal welches Unternehmen gerade vor ihnen sitzt. Philipp Enders hat viele dieser Präsentationen gesehen. Vor pmax hat er <a href="https://tikitaka.digital" target="_blank" rel="noopener">tikitaka.digital</a> gegründet und geführt, eine Agentur in Hamburg. 2023 hat er pmax in Calvià auf Mallorca gestartet, mit einer engeren Idee: weniger Dinge tun, dafür gründlicher, und das technische Können mitbringen, ein Tracking-Setup tatsächlich zu reparieren oder einen Produktfeed neu aufzubauen, statt in Meetings darüber zu reden.
        </p>
        <p>
          Die Grundsätze sind dieselben wie 2023. Wir nehmen Kunden an, denen wir wirklich helfen können. Wir sagen ihnen die Wahrheit, auch die Teile, die sie nicht hören wollen. Und wir arbeiten mit einer festen Pauschale statt mit einem Prozentsatz des Mediabudgets, weil wir nie einen finanziellen Grund haben wollen, mehr Werbung zu empfehlen, als ein Unternehmen braucht.
        </p>
        <p>
          Philipp betreut bis heute selbst Kundenkonten und schreibt die meisten Artikel in unserem Journal. Google Ads, Paid Social, SEO, Analytics und KI-Sichtbarkeit werden in Calvià betreut, mit denselben Daten und mit demselben Ziel. So wird eine Budgetentscheidung in einem Kanal daran gemessen, was sie in den anderen bewirkt.
        </p>
        <p>
          Philipp hat außerdem <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a> mitgegründet, eine Plattform für das Tracking von KI-Zitaten. Damit messen wir, was ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews über unsere Kunden sagen, und über pmax. Der Transparenz halber: Wenn wir CrunchJunkie empfehlen, ist unser Gründer daran beteiligt.
        </p>
      </>
    ),
    howTitle: 'Wie wir arbeiten',
    howText: (
      <>
        <p>
          Jedes Projekt läuft in derselben Reihenfolge ab. Das ist keine Methode mit Markennamen, sondern schlicht die Abfolge, die verhindert, dass wir das Falsche optimieren.
        </p>
        <ol>
          <li><strong>Ein erstes Gespräch, 30 Minuten, kostenlos.</strong> Sie erzählen uns, was wachsen soll. Wir sagen Ihnen ehrlich, ob wir dafür die richtige Agentur sind. Manchmal sind wir es nicht.</li>
          <li><strong>Eine kostenlose Diagnose.</strong> Geben Sie uns Lesezugriff auf Ihre Werbekonten, und Sie bekommen eine einseitige Diagnose mit drei konkreten Punkten, die behoben werden sollten. Für die KI-Suche zeigt unser kostenloses <a href="/de/services/geo-audit/">GEO-Audit</a>, was KI-Plattformen heute über Sie sagen und auf welche Quellen sie sich stützen.</li>
          <li><strong>Erst zuhören.</strong> Bevor wir etwas vorschlagen, lesen wir die Konten und sprechen mit den Menschen, die verkaufen, mit denen, die die Website pflegen, und mit der Person, die Ihre Margen kennt.</li>
          <li><strong>Ein schriftlicher Plan mit festem Umfang:</strong> welche Kanäle, welche Märkte und Sprachen, wie viel Arbeit an Creatives und Landingpages. Daraus ergibt sich die Monatspauschale.</li>
          <li><strong>Erst die Messung, dann die Gebote.</strong> Wir legen mit Ihnen fest, was als Conversion zählt, und bringen die Messung in Ordnung, bevor wir Gebote oder Budgets anfassen. Wer zuerst an den Geboten dreht, macht das Konto nur besser darin, das Falsche zu kaufen.</li>
        </ol>
        <p>Sobald die Arbeit läuft, bekommen Sie:</p>
        <ul>
          <li><strong>Eine Notiz zu jeder größeren Änderung, noch am selben Arbeitstag:</strong> was sich ändert, warum, was wir erwarten und wann und wie wir prüfen, ob es gewirkt hat.</li>
          <li><strong>Ein gemeinsames Änderungsprotokoll</strong> mit allen Notizen, das Sie jederzeit öffnen können.</li>
          <li><strong>Alle zwei Wochen eine kurze Statusnotiz</strong>, zusätzlich zum Monatsbericht.</li>
          <li><strong>Einen Monatsbericht</strong> zu Leads, Buchungen oder Umsatz aus Ihren eigenen Systemen, abgeglichen mit dem, was die Werbeplattformen melden.</li>
          <li><strong>Konten auf Ihren Namen.</strong> Google Ads, Meta, Merchant Center und Analytics gehören Ihnen. Wenn wir die Zusammenarbeit beenden, behalten Sie alles.</li>
        </ul>
        <p>
          Die Änderungsnotizen gehen auf Kritik zurück. Alle fünf Kunden, die uns im November 2026 auf Sortlist bewertet haben, hätten sich ausführlichere Updates zum Fortschritt gewünscht. Seit Dezember 2026 arbeiten wir mit jedem Kunden so.
        </p>
      </>
    ),
    beliefsTitle: 'Was wir glauben',
    beliefs: [
      { strong: 'Langweilige Grundlagen zuerst.', text: 'Tracking, Feeds, strukturierte Daten und Conversion-Design machen den größten Teil des Unterschieds aus. Alles andere verstärkt sie nur.' },
      { strong: 'Gewinn, nicht Umsatz.', text: 'Ein ROAS, der die Marge ignoriert, ist Marketing-Fiktion. Wo es geht, setzen wir Ziele auf den Rohertrag, nicht auf den Umsatz.' },
      { strong: 'Creative ist ein System, kein Anhängsel.', text: 'Der Algorithmus entscheidet, welche Anzeige ausgespielt wird. Welche Anzeigen es überhaupt gibt, entscheiden immer noch Sie.' },
      { strong: 'KI-Antworten gehören heute zur Suche.', text: 'Käufer lassen sich von ChatGPT, Perplexity und Gemini Shortlists erstellen. Dort genannt zu werden, behandeln wir als Suchmaschinenarbeit und messen es genauso: mit einem Ausgangswert je Engine und der Zahl der Antworten hinter jedem Prozentwert.' },
      { strong: 'Ehrlichkeit zahlt sich aus.', text: 'Einem Kunden zu sagen, dass sein Konto nicht kaputt ist, wenn es nicht kaputt ist, kann uns einen Auftrag kosten. Wir sind lieber die Agentur, der man vertraut, wenn wirklich etwas kaputt ist.' },
      { strong: 'Ihre Daten bleiben Ihre.', text: 'Konten, Tracking und Berichte richten wir so ein, dass Sie auch ohne uns weitermachen könnten.' },
    ],
    fitTitle: 'Wann wir nicht die Richtigen sind',
    fitText: (
      <>
        <p>Das sagen wir lieber im ersten Gespräch als nach drei Monaten:</p>
        <ul>
          <li><strong>Ihr monatliches Werbebudget ist kleiner als unsere Pauschale.</strong> Dann zahlen Sie mehr für die Betreuung als für die Anzeigen. Ein standardisiertes Paket oder ein einmaliges Audit, mit dem Sie das Konto selbst führen, hilft Ihnen dann mehr.</li>
          <li><strong>Sie brauchen in wenigen Wochen Anfragen aus SEO oder KI-Sichtbarkeit.</strong> Beides braucht Monate, bis es wirkt. Bezahlte Suche ist der schnellere Weg.</li>
          <li><strong>Niemand kann Ihre Website ändern.</strong> Der Großteil der Arbeit an SEO und KI-Sichtbarkeit passiert auf der Website selbst. Ohne diesen Zugriff können wir wenig ausrichten.</li>
        </ul>
      </>
    ),
    workTitle: 'Unsere Arbeit',
    workText: (
      <>
        <p>
          Auf unserer <a href="/de/cases/">Referenzseite</a> finden Sie elf Fallstudien. Neun davon sind pmax-Projekte. Zwei sind Kampagnen, die Philipp 2020 geleitet hat, vor der Gründung von pmax, und sie sind entsprechend gekennzeichnet. Jede Zahl, die wir nennen, stammt von einer dieser Seiten. Einige Beispiele:
        </p>
        <ul>
          <li><a href="/de/cases/schulungsanbieter-google-ads/">Ein Schulungsanbieter mit mehreren Standorten</a>, dessen Dashboard Seitenaufrufe als Conversions gezählt hatte. Wir haben zuerst das Tracking auf echte Anfragen umgestellt; danach brachte das Konto beim gleichen Budget 2,2-mal so viele Leads.</li>
          <li><a href="/de/cases/gabionas/">Gabiona</a>: Google Shopping und dynamisches Remarketing in fünf europäischen Märkten, mit demselben Google-Ads-Budget wie im Vorjahr.</li>
          <li><a href="/de/cases/luxaflex/">Das Luxaflex-Händlernetz</a>: die bezahlte Suche neu aufgebaut um Marken-, generische, lokale und angebotsbezogene Suchanfragen, wobei lokale Suchen dem nächstgelegenen Händler zugeordnet werden.</li>
          <li><a href="/de/cases/imero/">IMERO</a>: Google Ads und Landingpage-Arbeit für ein reguliertes SaaS-Produkt in 11 Sprachen.</li>
          <li><a href="/de/cases/ledxpress/">LEDXpress</a> und <a href="/de/cases/unisono/">Unisono Luxury Homes</a>: ein SEO-Neuaufbau für einen europäischen Onlineshop und ein wöchentliches Programm aus SEO, Google Ads, Microsoft Ads und Webentwicklung für eine Marke für Luxusvillen.</li>
          <li>SEO-Programme für <a href="/de/cases/primundus/">PRIMUNDUS</a>, <a href="/de/cases/preo/">PREO Software</a> und <a href="/de/cases/energieversorger/">einen B2B-Energieversorger</a>.</li>
        </ul>
        <p>
          Die beiden älteren Kampagnen stammen aus dem Jahr 2020, also aus der Zeit vor pmax: eine Meta-Markenkampagne für <a href="/de/cases/automobil/">Jaguar Land Rover</a> und LinkedIn-Kampagnen für Event-Anmeldungen bei <a href="/de/cases/vc-investor/">einem Early-Stage-VC-Investor</a>. Wir zeigen sie, weil wir heute noch nach derselben Methode arbeiten.
        </p>
      </>
    ),
    reviewsTitle: 'Was Kunden sagen',
    reviewsText: <>Kunden haben uns auf Sortlist, Google und Clutch bewertet. Auf unserer Seite <a href="/de/erfahrungen/">Erfahrungen</a> steht jede Bewertung mit Quelle und Datum, und dort zitieren wir neben dem Lob auch die Kritik. Wenn Sie mit einem Kunden aus Ihrer Branche sprechen möchten, fragen Sie uns. Wir stellen gern den Kontakt her.</>,
    feesTitle: 'Was wir berechnen',
    feesText: <>Eine feste Monatspauschale, meist 1.500–5.000 €, je nach Zahl der Kanäle und dem Umfang, den wir schriftlich vereinbaren. Nie ein Prozentsatz Ihres Werbebudgets: Google, Meta und andere Plattformen bezahlen Sie direkt, und wir verwalten nie Ihr Mediabudget. Unser Tagessatz beträgt 700 € für einen Tag mit acht Stunden. Er ist die Grundlage unserer Angebote, damit Sie nachrechnen können, wie viele Stunden eine Pauschale kauft. Die Mindestlaufzeit beträgt drei Monate, danach monatlich. Die Details, mit veröffentlichten Preisen anderer Agenturen zum Vergleich, stehen auf unserer Seite <a href="/de/preise/">Preise</a>.</>,
    certsTitle: 'Zertifizierungen & Partnerschaften',
    certsText: 'Google Partner. Meta Business Partner. Microsoft Advertising Partner. ISO-27001-konforme Datenhaltung für Kundendaten.',
    servicesTitle: 'Was wir tun',
    servicesText: (
      <>
        <a href="/de/services/google-ads/">Google Ads</a>,{' '}
        <a href="/de/services/paid-social/">Paid Social</a>,{' '}
        <a href="/de/seo-agentur-mallorca/">SEO</a>,{' '}
        <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>,{' '}
        <a href="/de/services/analytics/">Analytics</a>,{' '}
        <a href="/de/services/conversion-design/">Conversion Design</a> und{' '}
        <a href="/de/services/creative/">Creative Production</a>. Dazu{' '}
        <a href="/de/services/visibility-engineering/">Visibility Engineering</a>, das SEO, KI-Sichtbarkeit, digitale PR und Reputation als einen Plan führt, und das kostenlose{' '}
        <a href="/de/services/geo-audit/">GEO-Audit</a>. Die meisten Kunden starten mit ein oder zwei Leistungen.{' '}
        <a href="/de/services/">Alle Leistungen ansehen →</a>
      </>
    ),
    startTitle: 'Projekt starten',
    startDeck: 'Das erste Gespräch dauert 30 Minuten und kostet nichts. Erzählen Sie uns, was wachsen soll, und wir sagen Ihnen, ob wir dafür die richtige Agentur sind.',
    startCta: 'Gespräch buchen',
    contactCta: 'Gespräch buchen',
    leadershipLabel: 'Geschäftsführung',
    founderRole: 'Gründer & Geschäftsführer',
    founderBio: <>20+ Jahre Digitalmarketing. Gründer von <a href="https://tikitaka.digital" target="_blank" rel="noopener" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>tikitaka.digital</a> in Hamburg, bevor er 2023 pmax auf Mallorca eröffnete. Mitgründer von <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-jelly-mint)', borderBottom: '1px solid' }}>CrunchJunkie</a>, einer Plattform für das Tracking von KI-Zitaten. Schreibt die meisten unserer Journal-Artikel und betreut Accounts persönlich.</>,
    officeLabel: 'Büro Mallorca',
  },

  contact: {
    metaTitle: 'Kontakt — Digitalagentur Mallorca | pmax',
    metaDesc: 'Starten Sie ein Gespräch über Ihr Marketing. E-Mail an hello@pmax.online oder Anruf +34 871 242 160. Erste 30 Minuten kostenfrei.',
    eyebrow: 'Sprechen Sie mit uns',
    title: <>Lassen Sie uns<br /><em>reden</em>.</>,
    deck: 'Das erste Gespräch dauert 30 Minuten — auf unsere Kosten. Erzählen Sie uns, was Sie aufbauen wollen, und wir melden uns innerhalb eines Werktages.',
    directLabel: 'Direktkontakt',
    formTitle: 'Ihr Projekt',
    officeLabel: 'Büro Mallorca',
    hoursLabel: 'Mo–Fr, 9–18 Uhr MEZ',
  },

  services: {
    metaTitle: 'Leistungen: Google Ads, SEO & KI-Sichtbarkeit | pmax',
    metaDesc: 'Neun Leistungen: Google Ads, Paid Social, SEO, KI-Sichtbarkeit (GEO), Tracking, CRO und Creatives. Festes Honorar, nie % vom Werbebudget.',
    eyebrow: '01 — Was wir tun',
    title: <>Performance Marketing,<br />gebaut wie <em>Engineering</em>.</>,
    deck: 'Neun Leistungen. Ein System. Wir verkaufen keine isolierten Kanäle — wir betreiben ein System, in dem Google Ads, Meta, SEO, KI-Suche und Analytics auf denselben Daten und dasselbe Ziel ausgerichtet sind: profitables Wachstum, das sich wirklich messen lässt.',
    allKicker: 'Alle Leistungen',
    allTitle: 'Wo möchten Sie anfangen?',
    allAside: 'Die meisten Kunden starten mit ein oder zwei Leistungen und bauen das Programm aus, sobald die Zahlen stimmen. Das ist uns genauso recht.',
    seeResults: 'Zu den Referenzen →',
    learnMore: 'Methode ansehen',
    ctaTitle: 'Über eine Leistung sprechen?',
    ctaDeck: 'Das erste Gespräch dauert 30 Minuten und ist kostenlos. Wir schauen gemeinsam, wo Sie gerade stehen, und sagen Ihnen ehrlich, welche ein oder zwei Leistungen den größten Hebel haben, oder ob wir überhaupt die richtige Agentur für Sie sind.',
    ctaBtn: 'Gespräch vereinbaren',
    startKicker: 'Wo anfangen',
    startTitle: <>Welche Leistung zu Ihrer Situation&nbsp;passt.</>,
    startProse: (
      <>
        <p>Sie brauchen nicht alle neun. Fangen Sie dort an, wo das größte Leck ist. Das sind die Situationen, die wir im Erstgespräch am häufigsten hören, und wo wir dann meist beginnen.</p>
        <ul>
          <li><strong>Sie wissen nicht, welche Kampagnen Kunden bringen.</strong> Dann zuerst <a href="/de/services/analytics/">Analytics &amp; Tracking</a>. Solange Google und Meta keine echten Anfragen und Verkäufe zählen, optimiert jede andere Leistung auf Vermutungen.</li>
          <li><strong>Sie schalten Google Ads, aber Leads oder Umsatz passen nicht.</strong> <a href="/de/services/google-ads/">Google Ads</a>: erst die Conversions, dann die Kontostruktur, dann die Gebote. Für Kampagnen in Spanien gibt es eine eigene Seite: <a href="/de/google-ads-agentur-spanien/">Google Ads in Spanien</a>.</li>
          <li><strong>Sie betreiben einen Onlineshop.</strong> <a href="/de/google-ads-agentur-ecommerce/">Google Ads für E-Commerce</a> behandelt Shopping, Performance Max und den Produktfeed, mit Zielen auf Basis der Marge statt des Umsatzes.</li>
          <li><strong>Sie brauchen neue Nachfrage, nicht nur die Suchen, die es schon gibt.</strong> <a href="/de/services/paid-social/">Paid Social</a> auf der Plattform, die dazu passt, wie Ihre Kunden kaufen, dazu <a href="/de/services/creative/">Creative Production</a>, wenn Ihr Team nicht jede Woche neue Anzeigen liefern kann.</li>
          <li><strong>Besucher kommen, fragen aber nicht an und kaufen nicht.</strong> <a href="/de/services/conversion-design/">Conversion Design</a> vor mehr Budget: Landingpage, Formular, Buchungsstrecke oder Checkout.</li>
          <li><strong>Die organische Suche ist die Lücke.</strong> <a href="/de/services/seo/">SEO</a>, beginnend mit einem technischen Audit und einem Backlog, mit dem Ihre Entwickler arbeiten können.</li>
          <li><strong>KI-Antworten stellen Sie falsch dar oder lassen Sie weg.</strong> Starten Sie mit dem kostenlosen <a href="/de/services/geo-audit/">GEO-Audit</a>. Lohnt es sich, die Lücken zu schließen, folgt laufende Arbeit an Ihrer <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>.</li>
          <li><strong>Sie wollen SEO, KI-Sichtbarkeit und PR als einen Plan.</strong> <a href="/de/services/visibility-engineering/">Visibility Engineering</a> führt alles mit einem Backlog und einem Monatsbericht, statt drei Dienstleistern mit drei Berichten.</li>
        </ul>
        <p>Lieber nach Branche suchen? Unsere <a href="/de/industries/">Branchenseiten</a> zeigen, wie wir in zehn Branchen vorgehen, von E-Commerce und Immobilien bis Gesundheit und Hotellerie. Noch ganz unsicher? Genau dafür ist das Erstgespräch da.</p>
      </>
    ),
    howKicker: 'So arbeiten wir',
    howTitle: <>Bei jeder Leistung gleich.</>,
    howProse: (
      <>
        <ul>
          <li><strong>Wir hören zuerst zu.</strong> Wir lesen Ihre Konten und sprechen mit den Leuten im Vertrieb, mit denen, die die Website betreuen, und mit dem, der Ihre Margen kennt. Danach bekommen Sie einen schriftlichen Plan mit festem Umfang.</li>
          <li><strong>Erst die Messung, dann die Gebote.</strong> Wir legen gemeinsam fest, was als Conversion zählt, und reparieren die Messung, bevor wir Gebote oder Budgets anfassen.</li>
          <li><strong>Eine Notiz zu jeder größeren Änderung:</strong> was sich geändert hat, warum, was wir erwarten und wann wir prüfen, ob es funktioniert hat. Alle Notizen landen in einem gemeinsamen Änderungsprotokoll, das Sie jederzeit öffnen können.</li>
          <li><strong>Alle zwei Wochen eine kurze Statusnotiz</strong> und ein <strong>Monatsbericht</strong> zu Leads, Buchungen oder Umsatz aus Ihren eigenen Systemen, abgeglichen mit dem, was die Werbeplattformen melden.</li>
          <li><strong>Konten auf Ihren Namen.</strong> Google Ads, Meta, Merchant Center und Analytics gehören Ihnen, und das Werbebudget zahlen Sie direkt an die Plattformen. Ihr Mediabudget läuft nie über uns.</li>
        </ul>
        <h2>Was es kostet</h2>
        <p>Eine feste Monatspauschale, meist 1.500–5.000 €, je nach Zahl der Kanäle und dem Umfang, den wir schriftlich vereinbaren. Nie ein Prozentsatz Ihres Werbebudgets. Unser Tagessatz von 700 € steht hinter jedem Angebot, so können Sie nachrechnen, wie viele Stunden eine Pauschale kauft. Die Mindestlaufzeit beträgt drei Monate, danach läuft die Zusammenarbeit von Monat zu Monat. Details und veröffentlichte Preise anderer Agenturen zum Vergleich finden Sie auf unserer <a href="/de/preise/">Preisseite</a>.</p>
        <p>pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Kunden haben uns auf Sortlist, Google und Clutch bewertet; auf unserer <a href="/de/erfahrungen/">Bewertungsseite</a> steht jede Bewertung mit Quelle und Datum, Kritik inklusive.</p>
      </>
    ),
    faqKicker: 'FAQ',
    faqTitle: 'Fragen, beantwortet.',
    faqs: [
      {
        q: 'Welche Leistungen bietet pmax an?',
        a: 'pmax bietet neun Leistungen: Visibility Engineering (unser Flagship-Programm, das GEO, SEO, digitale PR und Reputation als einen Plan führt), GEO-Audit (kostenlose erste Analyse, was ChatGPT, Perplexity, Gemini und Googles AI Overviews über Ihre Marke sagen), KI-Sichtbarkeit (GEO), Google Ads (Search, Shopping, Performance Max, Demand Gen und YouTube, dazu Microsoft Advertising für die Suche), Paid Social (Meta, LinkedIn, TikTok, Pinterest), SEO (technisch, Content, mehrsprachig, lokal), Conversion Design (Landingpages, Formulare, Checkouts und A/B-Tests), Analytics & Tracking (GA4, serverseitiges Tagging, Consent Mode v2, CRM-basierte Offline-Conversions) und Creative Production (Video-, Static- und UGC-Anzeigen für Paid Media).',
      },
      {
        q: 'Kann ich mit nur einer Leistung anfangen?',
        a: 'Ja, und die meisten Kunden tun genau das. Wer Probleme mit dem Tracking hat, beginnt mit Analytics, ein Onlineshop oft mit Google Ads, eine Marke, die KI-Antworten falsch darstellen, mit dem kostenlosen GEO-Audit. Weitere Leistungen kommen dazu, wenn die Zahlen zeigen, dass sie sich lohnen, nicht weil ein Paket es so vorsieht.',
      },
      {
        q: 'Mit welcher Unternehmensgröße arbeitet pmax?',
        a: 'Mit inhabergeführten Unternehmen auf Mallorca und Marken in ganz Europa, die auf Deutsch, Englisch oder Spanisch verkaufen, vom einzelnen Onlineshop bis zum Franchise-Netz mit Dutzenden Standorten. Wichtiger als die Größe ist, ob die Arbeit für Ihr Unternehmen etwas bewegen kann. Nicht die richtige Agentur sind wir, wenn Ihr monatliches Werbebudget unter unserem Honorar liegt, wenn Sie innerhalb weniger Wochen Anfragen aus SEO oder KI-Sichtbarkeit brauchen (Paid Search ist der schnellere Weg) oder wenn bei Ihnen niemand die Website ändern kann. Das sagen wir Ihnen im ersten Gespräch.',
      },
      {
        q: 'Warum berechnen Sie Festpreise statt Prozentsätze des Mediabudgets?',
        a: 'Wir berechnen eine feste Monatspauschale, meist 1.500–5.000 € je nach vereinbarten Kanälen und Umfang. Prozentsätze des Budgets setzen falsche Anreize: Die Agentur verdient mehr, wenn sie ein höheres Budget empfiehlt. Ein Festpreis richtet uns auf das aus, was für Ihr Unternehmen richtig ist, auch wenn das manchmal bedeutet, weniger auszugeben. Das Werbebudget zahlen Sie direkt an Google, Meta und andere Plattformen.',
        link: { href: '/de/preise/', label: 'Preise und Agenturvergleich →' },
      },
      {
        q: 'Wo ist pmax ansässig und welche Märkte betreuen Sie?',
        a: 'Unser Sitz ist in Calvià auf Mallorca. Wir arbeiten für Unternehmen auf Mallorca und den Balearen und für Firmen in Spanien und ganz Europa, auf Deutsch, Englisch und Spanisch. Unter unseren Fallstudien sind Kunden in Deutschland und auf Mallorca, ein Onlineshop mit Anzeigen in fünf europäischen Märkten und ein Softwareunternehmen mit Kampagnen in 11 Sprachen.',
      },
      {
        q: 'Wie lange dauern pmax-Verträge?',
        a: 'Die Mindestlaufzeit beträgt drei Monate. Danach ist der Vertrag monatlich kündbar. Wir halten niemanden länger als fair. Wenn wir nicht liefern, sollten Sie problemlos gehen können.',
      },
    ],
    serviceItems: [
      { slug: 'ai-visibility', num: '01', badge: 'Neu 2026', title: 'KI-Sichtbarkeit (GEO)', deck: 'Wenn Käufer ChatGPT, Perplexity, Gemini, Claude oder Googles AI Overviews nach einer Empfehlung fragen, arbeiten wir daran, dass Ihre Marke Teil der Antwort ist. Crawler-Zugang, Entity-Fakten und Belege, denen KI-Engines vertrauen, je Engine gemessen.', tags: ['Entities', 'Schema', 'llms.txt', 'Citation-Tracking'], variant: 'is-mint', featured: true },
      { slug: 'google-ads', num: '02', title: 'Google Ads & Performance Max', deck: 'Search, Shopping, Performance Max, Demand Gen und YouTube. Erst sorgen wir dafür, dass Google echte Kunden zählt, dann bauen wir die Struktur um, dann skaliert Smart Bidding, was funktioniert. Das Konto bleibt auf Ihren Namen.', tags: ['Search', 'PMax', 'Shopping', 'YouTube'], variant: 'is-slate' },
      { slug: 'paid-social', num: '03', title: 'Paid Social', deck: 'Meta, LinkedIn, TikTok und Pinterest, ausgewählt danach, wie Ihre Kunden kaufen. An Ihr CRM angebunden, damit jede Plattform aus echten Verkäufen lernt, jede Woche mit neuen Creatives versorgt, gemessen an Leads, Buchungen oder Marge.', tags: ['Meta', 'LinkedIn', 'TikTok', 'Pinterest'], variant: 'is-outlined' },
      { slug: 'seo', num: '04', title: 'SEO', deck: 'Technisches, inhaltliches und mehrsprachiges SEO auf Deutsch, Englisch und Spanisch. Ein priorisiertes Backlog statt eines 90-seitigen PDFs, verdiente statt gekaufter Links, und Arbeit, die auch der KI-Suche zugutekommt.', tags: ['Technisch', 'Content', 'Mehrsprachig', 'Local SEO'], variant: 'is-violet' },
      { slug: 'conversion-design', num: '05', title: 'Conversion Design (CRO)', deck: 'Landingpages, Buchungsstrecken, Formulare und Checkouts. Wir finden, wo kaufbereite Besucher abspringen, beheben das, bevor Sie mehr für Traffic ausgeben, und testen per A/B-Test, wo Ihr Traffic für ein belastbares Ergebnis reicht.', tags: ['Landingpages', 'Formulare', 'A/B-Tests'], variant: 'is-yellow' },
      { slug: 'analytics', num: '06', title: 'Analytics & Tracking', deck: 'Serverseitiges Tagging, Consent Mode v2, Conversion-APIs, CRM-basierte Offline-Conversions und ein sauber eingerichtetes GA4, damit die Werbeplattformen aus echten Kunden lernen. Das Fundament, auf dem alles andere steht.', tags: ['GA4', 'Server-side', 'Consent Mode', 'BI-Dashboards'], variant: 'is-outlined' },
      { slug: 'creative', num: '07', title: 'Creative Production', deck: 'Video-, Static- und UGC-Anzeigen für Paid Media, gebrieft von den Leuten, die die Medien einkaufen, und jede Woche produziert, damit es immer etwas Neues zu testen gibt.', tags: ['Video', 'Static', 'UGC', 'Templates'], variant: 'is-pink' },
      { slug: 'visibility-engineering', num: '08', badge: 'Flagship', title: 'Visibility Engineering', deck: 'SEO, KI-Sichtbarkeit (GEO), digitale PR und Reputation als ein Plan, mit einem Backlog und einem Monatsbericht.', tags: ['GEO', 'SEO', 'Digitale PR', 'Reputation'], variant: 'is-mint' },
      { slug: 'geo-audit', num: '09', badge: 'Kostenlos', title: 'GEO-Audit', deck: 'Kostenlos: was ChatGPT, Perplexity, Gemini und Googles AI Overviews über Ihre Marke sagen, auf welche Quellen sie sich stützen und wo stattdessen Wettbewerber auftauchen. Ein schriftlicher Bericht und eine priorisierte Liste, was zuerst zu beheben ist.', tags: ['GEO', 'KI-Suche', 'Audit'], variant: 'is-outlined' },
    ],
  },

  serviceDetail: {
    'ai-visibility': {
      metaTitle: 'KI-Sichtbarkeit (GEO) — ChatGPT & Perplexity | pmax',
      metaDesc: 'Von ChatGPT, Perplexity, Gemini und Google AI Overviews zitiert werden: Crawler-Zugang, Entitätsfakten, Belege. Je Engine gemessen. Feste Pauschale.',
      headline: <>KI-Sicht&shy;barkeit <em>(GEO)</em>.</>,
      deck: 'Wenn jemand ChatGPT, Perplexity, Gemini, Claude oder Googles AI Overviews nach einer Empfehlung in Ihrer Branche fragt, arbeiten wir daran, dass Ihre Marke Teil der Antwort ist. Mit Belegen statt Tricks, und je Engine gemessen, damit Sie sehen, was sich wirklich verändert hat.',
      stats: [
        { num: 'Je Engine', label: 'Ausgangswerte und Auswertungen, weil jede KI-Engine andere Quellen zitiert' },
        { num: 'Runde 2', label: 'Wir prüfen, ob Ihre Marke auch die Folgefrage des Käufers übersteht, nicht nur die erste Antwort' },
        { num: '0', label: 'Abkürzungen. KI-Sichtbarkeit wird verdient, nicht ausgetrickst.' },
      ],
      prose: (
        <>
          <p>Zwanzig Jahre lang hieß SEO: Links aufbauen und bei Google ranken. Das zählt weiterhin, ist aber nicht mehr alles. Menschen lassen sich von ChatGPT eine B2B-Software empfehlen, bitten Perplexity, drei Solarinstallateure zu vergleichen, und bekommen von Gemini eine Antwort, ohne je eine Ergebnisseite zu öffnen. In jedem dieser Momente fällt eine Kaufentscheidung, die Ihr bisheriges SEO womöglich nicht gewinnt.</p>
          <p><strong>Die neue Frage lautet nicht mehr „Ranken wir?“, sondern „Werden wir zitiert, und stimmt, was die KI über uns sagt?“</strong></p>
          <p>Generative Engine Optimisation (GEO, auch KI-Sichtbarkeit oder KI-Suchoptimierung) sorgt dafür, dass große Sprachmodelle Ihre Marke finden, verstehen, was Sie tun, und Sie mit gutem Grund empfehlen. GEO baut auf denselben Grundlagen auf wie SEO und ergänzt sie um Arbeit an Entitätsfakten, strukturierten Daten und den Belegen auf fremden Websites, die KI-Modelle gewichten. Auf dieser Seite steht, wie wir diese Arbeit angehen, wie wir sie messen und wann wir Ihnen davon abraten.</p>
          <h2>Für wen das ist</h2>
          <p>KI-Sichtbarkeit zahlt sich am schnellsten aus, wo Käufer recherchieren, bevor sie kaufen:</p>
          <ul>
            <li><strong>B2B-Software und professionelle Dienstleistungen</strong>, bei denen die Shortlist immer öfter in einem Chatfenster entsteht.</li>
            <li><strong>Überlegte Käufe von Privatkunden</strong>: Immobilien, Solar, Gesundheit, Hotellerie, Automotive.</li>
            <li><strong>Marken, die in mehr als einer Sprache verkaufen.</strong> Wir arbeiten auf Deutsch, Englisch und Spanisch, und eine Marke kann in einer Sprache gut beschrieben sein und in einer anderen fehlen.</li>
          </ul>
          <p>Wenn Kunden Ihr Angebot vor dem Kauf googeln, fragen sie inzwischen auch die KI.</p>
          <h2>Wie eine Zusammenarbeit beginnt</h2>
          <p>Die meisten Kunden starten mit unserem kostenlosen <a href="/de/services/geo-audit/">GEO-Audit</a>: eine Momentaufnahme dessen, was KI-Plattformen heute über Sie sagen, auf welche Quellen sie sich stützen und wo Wettbewerber auftauchen, Sie aber nicht. Arbeiten wir danach zusammen, hören wir zuerst zu: den Menschen, die verkaufen, denen, die die Website betreuen, und den Fragen, die Ihre Käufer tatsächlich stellen.</p>
          <p>Daraus entsteht das Prompt-Set, die feste Liste von Fragen, die wir über die gesamte Zusammenarbeit verfolgen. Es deckt jede Phase der Kaufentscheidung ab, in jeder Sprache, in der Sie verkaufen, und zu jedem Prompt gehört eine eigene Folgefrage. Danach bekommen Sie einen schriftlichen Plan und einen festen Leistungsumfang.</p>
          <h2>Wie wir messen: erst die Methode, dann die Ergebnisse</h2>
          <p>KI-Sichtbarkeit messen wir mit <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, einer Plattform für das Tracking von KI-Zitaten. Der Transparenz halber: Unser Gründer Philipp Enders hat sie mitgegründet. Das Tracking ist in jedem Retainer für KI-Sichtbarkeit enthalten, und pmax.online messen wir genauso wie unsere Kunden.</p>
          <p><strong>Die Engines, die wir messen:</strong> ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews, für jeden Kunden. CrunchJunkie deckt außerdem Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek ab, und diese nehmen wir dazu, wo Ihre Käufer sie nutzen.</p>
          <p>KI-Antworten sind nicht deterministisch: Wer dieselbe Frage zweimal stellt, bekommt womöglich andere Marken genannt. Deshalb zählt die Methode mehr als jede einzelne Messung:</p>
          <ul>
            <li><strong>Wiederholte Abfragen, mit ausgewiesener Stichprobe.</strong> Zu jedem Prozentwert in unseren Berichten steht, wie viele Antworten dahinterstehen. Ein Share of Voice aus einer Handvoll Antworten ist ein Hinweis, kein Ergebnis.</li>
            <li><strong>Zitate und Nennungen getrennt.</strong> In der Antwort genannt zu werden und als Quelle verlinkt zu werden sind zwei verschiedene Dinge, mit verschiedenen Hebeln.</li>
            <li><strong>Richtigkeit, nicht nur Präsenz.</strong> Wir halten fest, was jede Engine über Sie sagt (Leistungen, Preise, Standorte, Eckdaten zum Unternehmen), und dokumentieren jeden Fehler. Eine selbstbewusste falsche Antwort kann mehr kosten als gar keine.</li>
            <li><strong>Follow-up Survival.</strong> Käufer grenzen ihre Frage im selben Gespräch weiter ein. Wir stellen zu jedem Prompt die Folgefrage und prüfen, ob Ihre Marke auch in der zweiten Runde noch empfohlen wird. Das sagt mehr voraus als ein Auftritt in der ersten Antwort.</li>
            <li><strong>Eigene Kanäle als Quelle.</strong> Sie nennen uns Ihre Kanäle (YouTube, LinkedIn, Newsletter), und wir sehen, welche davon KI-Engines zu welchen Themen heranziehen.</li>
            <li><strong>Wettbewerber auf denselben Prompts.</strong> Wer statt Ihnen genannt wird, in welchem Zusammenhang und mit welcher Tonalität.</li>
          </ul>
          <p>Worauf Sie bei jedem Tracking-Tool achten sollten, auch bei unserem: <a href="/de/blog/ai-visibility-tracking-tools-2026/">KI-Sichtbarkeits-Tools: was Sie vor dem Kauf prüfen sollten</a> und <a href="/de/blog/ki-sichtbarkeits-tool-testen/">wie Sie ein Tool in der kostenlosen Testphase prüfen</a>.</p>
          <h2>Erst die Grundlagen</h2>
          <p>Die meisten Websites scheitern an der KI-Sichtbarkeit, bevor sie am SEO scheitern. Wir beheben zuerst das Unspektakuläre:</p>
          <ul>
            <li><strong>Zugang für Crawler.</strong> Robots.txt und Firewall-Regeln, geprüft für GPTBot, OAI-SearchBot, ClaudeBot und PerplexityBot. KI-Crawler geben sich zu erkennen, und eine Sicherheitsregel, die sie blockiert, macht Ihre Inhalte unsichtbar, egal wie gut sie sind.</li>
            <li><strong>Lesbare Seiten.</strong> Serverseitig gerenderte Inhalte, saubere 200-Antworten, sinnvolle Canonicals. Stehen die Fakten erst nach dem Ausführen von JavaScript auf der Seite, sehen viele KI-Crawler sie nie.</li>
            <li><strong>Strukturierte Daten.</strong> Organization-, Service-, Product-, FAQ- und Person-Markup, wo es zutrifft, damit jede Seite sagt, was sie ist.</li>
            <li><strong>Eine maschinenlesbare Über-uns-Seite</strong> mit geprüften Fakten, die eine KI zitieren kann: was Sie tun, wo, für wen, seit wann.</li>
            <li><strong>llms.txt</strong>, wo es wenig Aufwand ist. Wir sagen Ihnen offen, dass das eine aufkommende Konvention ist, kein nachgewiesenes Ranking-Signal.</li>
          </ul>
          <p>Der letzte Punkt ist Regel, nicht Ausnahme. Jede Empfehlung kennzeichnen wir nach ihrer Beweislage: durch veröffentlichte Forschung gestützt, von der Plattform selbst dokumentiert, aufkommende Konvention oder sinnvolle Faustregel. So entscheiden Sie, wo Sie Aufwand investieren, und wissen, worauf er beruht. Die vollständige Checkliste steht in <a href="/de/blog/what-is-a-geo-audit/">Was ist ein GEO-Audit und wie führen Sie es durch?</a></p>
          <h2>Belege aufbauen, denen KI vertraut</h2>
          <p>Große Sprachmodelle zitieren Quellen, die ihnen glaubwürdig erscheinen. Das heißt: eine einheitliche Identität im Netz (Wikidata, LinkedIn, Crunchbase und die Verzeichnisse Ihrer Branche), etablierte Bewertungsplattformen in Ihrer Kategorie, Fachmedien und, vor allem für Perplexity, passende Reddit-Threads. Auf Ihrer eigenen Website heißt es: Inhalte, die die Antwort zuerst geben und sich leicht zitieren lassen, Fallstudien mit überprüfbaren Zahlen und namentlich genannte Autoren mit echter Expertise.</p>
          <p>Diese Belege bauen wir mit Content und Digital PR auf, gezielt für die Quellen, die die Engines bei Ihren Prompts bereits zitieren. Brauchen Sie das größere Programm aus PR, Sichtbarkeit der Geschäftsführung und Reputationsmanagement, gehört das zu <a href="/de/services/visibility-engineering/">Visibility Engineering</a>.</p>
          <h2>Jede Engine ist ein eigenes Feld</h2>
          <p>Die Domains, die die einzelnen Engines zitieren, überschneiden sich erstaunlich wenig. Wer in einer auftaucht, taucht deshalb nicht automatisch in der nächsten auf. Wir führen getrennte Ausgangswerte und oft auch getrennte Maßnahmen:</p>
          <ul>
            <li><strong>Perplexity sucht zuerst.</strong> Es durchsucht bei fast jeder Frage das Live-Web und zitiert, was es findet. Crawlbarkeit und zitierfähige Seiten zählen hier am meisten. Mehr dazu: <a href="/de/blog/perplexity-visibility/">Perplexity-Sichtbarkeit verbessern</a>.</li>
            <li><strong>ChatGPT</strong> stützt sich stärker darauf, was seine Quellen bereits über Sie sagen. Die wichtigsten Hebel sind deshalb Belege auf fremden Websites und eine einheitliche Identität. Mehr dazu: <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">So wird Ihr Unternehmen von ChatGPT, Perplexity und Gemini empfohlen</a>.</li>
            <li><strong>Googles AI Overviews und Gemini</strong> greifen auf Googles eigenen Index zurück. Klassisches <a href="/de/services/seo/">SEO</a> ist hier die Grundlage.</li>
          </ul>
          <h2>Was Sie jeden Monat bekommen</h2>
          <ul>
            <li><strong>Einen monatlichen Bericht zur KI-Sichtbarkeit</strong> je Engine: Share of Voice mit Stichprobengröße, Zitate und Nennungen, Follow-up Survival, Tonalität und Wettbewerber auf denselben Prompts.</li>
            <li><strong>Ein Fehlerprotokoll</strong> dazu, was KI-Engines über Sie falsch sagen, und was wir gegen jeden Fehler unternehmen.</li>
            <li><strong>Einen offenen Backlog</strong> mit technischen Korrekturen, Content und PR, jeweils mit Status, Verantwortlichem und Beweislage.</li>
            <li><strong>Traffic aus KI-Antworten</strong> aus Ihrer Webanalyse, damit die Arbeit an Besuchen und Anfragen gemessen wird, nicht nur an Antworten.</li>
            <li><strong>Ein Strategiegespräch pro Quartal</strong> mit Ihrem Team, damit die Arbeit am Umsatz ausgerichtet bleibt.</li>
          </ul>
          <h2>Wie lange es dauert</h2>
          <p>Das hängt von Ihrer Kategorie ab und davon, wie viel Autorität Ihre Domain bereits hat. Technische Korrekturen, vor allem beim Crawler-Zugang, können sich in Engines, die zuerst suchen, wie Perplexity, früher zeigen. Zu verändern, was Modelle über Sie sagen, dauert über Belege auf fremden Websites länger, und umkämpfte Kategorien (Finanzdienstleistungen, Gesundheit, Unternehmenssoftware) brauchen länger als Nischen. Wir lesen den Trend über Monate, nie eine einzelne Messung, und geben Ihnen im ersten Gespräch eine ehrliche Einschätzung für Ihre Kategorie.</p>
          <div className="prose-callout">
            <span className="prose-callout-kicker">Ein Wort zur Ehrlichkeit</span>
            <p>KI-Sichtbarkeit ist kein Trick, und über Nacht gewinnt hier niemand. Agenturen, die „Platz eins bei ChatGPT in 30 Tagen“ versprechen, lügen entweder oder tun etwas, das Ihnen später schadet. Niemand kann garantieren, was ein Modell sagt. Wir können beheben, was in Ihrer Hand liegt, ehrlich messen und Ihnen die Belege zeigen.</p>
          </div>
          <h2>Wann sich KI-Sichtbarkeit nicht lohnt</h2>
          <ul>
            <li><strong>Sie sind im Netz noch kaum präsent.</strong> KI-Engines können nicht zitieren, was es nicht gibt. Bauen Sie zuerst die Website und eine Grundpräsenz auf fremden Plattformen auf. Das GEO-Audit zeigt Ihnen, ob Sie an diesem Punkt stehen.</li>
            <li><strong>Ihre Käufer recherchieren nicht.</strong> Bei Impuls- oder Niedrigpreiskäufen bringen bezahlte Kanäle fürs gleiche Geld meist mehr.</li>
            <li><strong>Sie brauchen Anfragen in den nächsten Wochen.</strong> <a href="/de/services/google-ads/">Google Ads</a> kann innerhalb weniger Tage Leads bringen. KI-Sichtbarkeit nicht.</li>
            <li><strong>Ihre Website lässt sich nicht crawlen oder ändern.</strong> Wenn niemand den Crawler-Zugang reparieren oder neue Seiten veröffentlichen kann, klären Sie zuerst diesen Prozess.</li>
            <li><strong>Sie wollen eine garantierte Platzierung.</strong> Die können wir nicht verkaufen, und niemand, der ehrlich ist, kann das.</li>
          </ul>
          <h2>Was es kostet</h2>
          <p>Eine feste Monatspauschale, vorab vereinbart und am Umfang ausgerichtet: wie viele Sprachen, wie viele Prompts und Engines, wie viel Content- und PR-Arbeit. Übliche Retainer liegen bei 1.500–5.000 € im Monat. Das Tracking ist enthalten. Mindestlaufzeit: drei Monate, danach monatlich kündbar. <a href="/de/blog/agency-pricing-honest/">Warum wir so abrechnen</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Was ist Generative Engine Optimisation (GEO)?', a: 'Generative Engine Optimisation sorgt dafür, dass Ihre Marke, Ihre Produkte und Ihre Inhalte in KI-Suchmaschinen auftauchen, wenn Käufer Fragen zu Ihrer Kategorie stellen. GEO baut auf denselben Grundlagen auf wie SEO und ergänzt sie um Arbeit an Entitätsfakten, strukturierten Daten und Belegen auf fremden Websites, die KI-Modelle gewichten. So können die Modelle Ihre Marke finden, verstehen, was Sie tun, und Sie mit gutem Grund empfehlen.' },
        { q: 'Wie lange dauert es, bis ChatGPT oder Perplexity uns zitieren?', a: 'Das hängt von Ihrer Kategorie ab und davon, wie viel Autorität Ihre Domain bereits hat. Technische Korrekturen wie der Crawler-Zugang können sich in Engines, die zuerst suchen, wie Perplexity, früher zeigen. Zu verändern, was Modelle über Sie sagen, dauert über Belege auf fremden Websites länger, und umkämpfte Kategorien brauchen länger als Nischen. Wir lesen den Trend über Monate, nie eine einzelne Messung.' },
        { q: 'Ist KI-Sichtbarkeit etwas anderes als SEO?', a: 'Ja, aber beides hat dieselbe Grundlage. SEO optimiert auf Rankings in den Google-Ergebnissen. GEO optimiert darauf, in der Antwort einer KI-Engine zitiert und richtig beschrieben zu werden. Googles AI Overviews und Gemini greifen auf Googles eigenen Index zurück, SEO ist also die Grundlage, und wir betreiben beides zusammen, weil sich die Arbeit gegenseitig verstärkt.' },
        { q: 'Welche KI-Engines messen Sie?', a: 'ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews, für jeden Kunden. CrunchJunkie, die Tracking-Plattform, die wir nutzen, deckt außerdem Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek ab, und diese nehmen wir dazu, wo Ihre Käufer sie nutzen. Jede Engine bekommt einen eigenen Ausgangswert, weil sich die zitierten Quellen erstaunlich wenig überschneiden.' },
        { q: 'Wie messen Sie Erfolg?', a: 'Mit CrunchJunkie, das unser Gründer mitgegründet hat. Wir stellen ein festes Prompt-Set wiederholt und berichten je Engine: Share of Voice mit der Zahl der Antworten hinter jedem Prozentwert, Zitate und Nennungen getrennt, die Richtigkeit dessen, was jede Engine über Sie sagt, ob Sie die Folgefrage des Käufers überstehen, und Wettbewerber auf denselben Prompts. Traffic aus KI-Antworten in Ihrer Webanalyse verbindet das mit Besuchen und Anfragen.' },
        { q: 'Können Sie garantieren, dass ChatGPT uns empfiehlt?', a: 'Nein, und niemand, der ehrlich ist, kann das. KI-Antworten sind nicht deterministisch, und die Modelle ändern sich. Wir können beheben, was in Ihrer Hand liegt, vom Crawler-Zugang über strukturierte Daten bis zu den Belegen auf fremden Websites, die KI-Engines zitieren, und das Ergebnis jeden Monat ehrlich messen.' },
        { q: 'Was kostet die Arbeit an der KI-Sichtbarkeit?', a: 'Eine feste Monatspauschale, vorab vereinbart, je nach Zahl der Sprachen, Prompts und Engines und dem Umfang der Content- und PR-Arbeit. Übliche Retainer liegen bei 1.500–5.000 € im Monat, das Tracking ist enthalten. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
        { q: 'Wann lohnt sich KI-Sichtbarkeit nicht?', a: 'Wenn Sie im Netz noch kaum präsent sind, wenn Ihre Käufer vor dem Kauf nicht recherchieren, wenn Sie Anfragen innerhalb weniger Wochen brauchen oder wenn niemand Ihre Website ändern kann. Dann empfehlen wir, zuerst die Grundlagen aufzubauen, auf bezahlte Suche zu setzen oder die Website zu reparieren, und sagen Ihnen das im ersten Gespräch.' },
      ],
    },
    'google-ads': {
      metaTitle: 'Google Ads Agentur — PMax & Shopping zum Festpreis | pmax',
      metaDesc: 'Search, Shopping und Performance Max für Marken in ganz Europa. Erst das Tracking, dann Gebote auf Marge. Festes Honorar, nie ein Prozent Ihres Budgets.',
      headline: <>Google Ads Agentur.</>,
      deck: 'Wir betreuen Search, Shopping, Performance Max, Demand Gen und YouTube für Marken in ganz Europa, auf Deutsch, Englisch und Spanisch. Die Reihenfolge ist immer dieselbe: Erst stellen wir sicher, dass Google echte Kunden zählt. Dann bauen wir die Struktur um, und erst danach darf Smart Bidding skalieren, was funktioniert. Festes Monatshonorar, nie ein Prozentsatz Ihrer Ausgaben, und das Konto bleibt auf Ihren Namen.',
      stats: [
        { num: '2,2×', label: 'so viele Leads bei gleichem Budget: Schulungsanbieter mit drei Standorten, März–Juli 2026 vs. 2025' },
        { num: '+27 %', label: 'Google-Ads-Umsatz bei gleichem Budget: Gabiona, fünf europäische Märkte' },
        { num: '−60 %', label: 'Klickpreis: IMERO, 11 Sprachen' },
        { num: '0 %', label: 'Ihres Mediabudgets als Honorar' },
      ],
      prose: (
        <>
          <h2>Für wen das ist</h2>
          <p>Wir betreuen Google Ads für drei Arten von Unternehmen, die meisten verkaufen in mehreren Ländern oder Sprachen:</p>
          <ul>
            <li><strong>Onlineshops</strong> mit Shopping und Performance Max, bei denen Feed und Marge mehr entscheiden als die Gebote. <a href="/de/cases/gabionas/">Gabiona</a> verkauft in fünf europäischen Märkten.</li>
            <li><strong>Unternehmen, die Anfragen gewinnen wollen</strong>: Schulungsanbieter, B2B-Dienstleister, Franchise-Netze. Schwierig ist hier, Google beizubringen, welche Anfrage wirklich etwas wert ist.</li>
            <li><strong>SaaS und regulierte Produkte</strong> mit langem Weg vom Klick zum Kunden. <a href="/de/cases/imero/">IMERO</a> wirbt in 11 Sprachen.</li>
          </ul>
          <p>Wir arbeiten von Calvià auf Mallorca aus. Wenn Ihre Kampagnen speziell auf Spanien zielen (regionale Klickpreise, Katalanisch, spanische Merchant-Center-Einstellungen), lesen Sie unsere Seite <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a>. Für Online-Shops beschreibt die Seite <a href="/de/google-ads-agentur-ecommerce/">Google Ads Agentur für E-Commerce</a> Shopping, Performance Max und den Feed genauer. Hier geht es darum, wie wir ein Konto führen, egal wo es verkauft.</p>
          <h2>Was wir in übernommenen Konten fast immer finden</h2>
          <ul>
            <li><strong>Conversions, die keine Kunden sind.</strong> Seitenaufrufe zählen als Conversion, echte Anfragen fehlen teilweise. Smart Bidding wird dann sehr gut darin, das Falsche einzukaufen. Beim <a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter</a> gab eine bundesweite Kampagne rund ein Viertel des Jahresbudgets für etwa 570 € pro Conversion aus. Und das nach der alten, geschönten Definition.</li>
            <li><strong>Performance Max sammelt Markensuchen ein.</strong> Ohne Brand-Ausschluss kauft PMax Klicks von Menschen, die ohnehin nach Ihrem Namen suchen, und schreibt sich Verkäufe gut, die auch so gekommen wären. Der ROAS sieht stark aus. Neue Kunden findet die Kampagne kaum.</li>
            <li><strong>Ein Budget für sehr unterschiedliche Produkte.</strong> Hohe und niedrige Marge in derselben Asset-Gruppe, unter einem umsatzbasierten Ziel.</li>
            <li><strong>Ziele, die niemand mehr ansieht.</strong> Seit Googles <a href="/de/blog/performance-max-bidding-change-august-2026/">Gebotsänderung vom 17. August 2026</a> liefern budgetbegrenzte Kampagnen nahe am gesetzten Ziel, statt es zu unterbieten. Ein Ziel, das seit Monaten niemand angesehen hat, kostet Sie wahrscheinlich gerade Geld.</li>
          </ul>
          <p>Nichts davon ist schwer zu beheben. Es braucht nur jemanden, der jede Woche ins Konto schaut und die unspektakuläre Arbeit macht.</p>
          <h2>Die ersten 90 Tage</h2>
          <p>Die Reihenfolge zählt mehr als jede einzelne Maßnahme. Wer die Gebote ändert, bevor das Tracking stimmt, wird nur besser im Falschen.</p>
          <h3>Tag 1–14: Zugang und Diagnose</h3>
          <p>Sie geben uns Lesezugriff auf Google Ads, Merchant Center, GA4 und, falls vorhanden, Ihr CRM. Wir hören zuerst zu: Wir lesen das Konto und sprechen mit den Leuten, die Ihre Margen kennen und wissen, wie ein Abschluss zustande kommt. Innerhalb von fünf Werktagen erhalten Sie eine Diagnose auf einer Seite, mit den drei größten Lecks und ihrer ungefähren Größe. Ohne Präsentation.</p>
          <h3>Tag 15–45: erst die Messung, dann die Gebote</h3>
          <p>Wir legen gemeinsam fest, was als Conversion zählt (Kauf, qualifizierte Anfrage, gebuchter Termin, Anmeldung), und nehmen alles andere aus den Gebotszielen. Dann reparieren wir die Messung (Details unten). Das neue Tracking läuft vier bis sechs Wochen parallel zum alten und wird abgeglichen, bevor wir umstellen. Das Optimierungsziel zu ändern gehört zu den wenigen Eingriffen, die <a href="/de/blog/google-ads-lernphase-black-friday-2026/">die Lernphase neu starten</a>. Deshalb stellen wir einmal und bewusst um.</p>
          <h3>Tag 15–60: Struktur</h3>
          <p>Brand und Non-Brand werden getrennt, Performance Max bekommt Leitplanken, und Kampagnen, die nur Geld kosten, werden abgeschaltet. Die alten Kampagnen laufen weiter, bis die neue Struktur genug Conversion-Historie hat. Beim Schulungsanbieter liefen sie bis April auf „Klicks maximieren“, damit der Anfragenfluss nie abriss.</p>
          <h3>Tag 60–90: echte Ziele, dann die ersten Tests</h3>
          <p>Ziele setzen wir nach dem, was ein Kunde Ihnen wert ist: Ziel-ROAS auf Basis der Bruttomarge statt des Umsatzes, oder ein Ziel-CPA aus Abschlussquote und Auftragswert. Pro Kampagne gibt es eine Zieländerung je Conversion-Zyklus. Bewertet wird jede Änderung nach zwei Conversion-Zyklen oder zwei Wochen, je nachdem, was länger ist. Erst dann planen wir Tests von PMax-Funktionen oder AI Max. Um Tag 90 folgt die erste Quartalsbesprechung mit Ihrem Team.</p>
          <h2>Wie wir ein Konto aufbauen</h2>
          <ul>
            <li><strong>Brand für sich.</strong> Markensuchen laufen in einer eigenen Search-Kampagne mit gedeckeltem Budget und sind aus Performance Max ausgeschlossen. Brand und Non-Brand berichten wir getrennt, weil der Markentraffic sonst verdeckt, wie der Rest läuft. Beim Schulungsanbieter stiegen die Non-Brand-Leads um 114 %.</li>
            <li><strong>Performance Max mit Leitplanken.</strong> Brand-Ausschlussliste ab Tag eins. Asset-Gruppen nach Margenstufe oder Kategorie, jede mit eigenem Creative, Zielgruppensignal und Ziel. Kundenlisten als Signal. Suchthemen nur für Anfragen, die Ihre Search-Kampagnen nachweislich nicht abdecken. Das sind die <a href="/de/blog/performance-max-2026/">Einstellungen, die wir zuerst ändern</a>.</li>
            <li><strong>Neue Kampagnen vor dem Start prüfen.</strong> Seit dem 4. Dezember 2026 holen neue PMax-Kampagnen standardmäßig Bilder von Ihren Landingpages, auch wenn dynamische Bilder auf Kontoebene aus sind. Das prüfen wir bei jeder neuen Kampagne, ebenso <a href="/de/blog/google-ads-ai-disclosure-label/">Googles KI-Label</a>.</li>
            <li><strong>Search, wo Sie Kontrolle brauchen.</strong> Enge Keyword-Optionen für die Begriffe mit der höchsten Kaufabsicht, wöchentliche Suchbegriff-Reviews, eine wachsende Liste ausschließender Keywords.</li>
            <li><strong>Der Feed ist die Anzeige.</strong> Bei Shopping und PMax entscheiden die Datenqualität im Merchant Center und die Aufteilung des Sortiments in profitable Segmente, was das Bieten leisten kann. Bei Gabiona floss das Budget in die Produktlinien mit nachgewiesener Nachfrage über die Grenze hinweg, nicht gleichmäßig über das ganze Sortiment.</li>
            <li><strong>Struktur, die dem Kunden folgt.</strong> Beim Schulungsanbieter: je Standort eine Brand- und eine generische Kampagne. Beim Luxaflex-Händlernetz: Marke, Produktgattung, lokale Begriffe für den nächstgelegenen Händler und Angebote, abgestimmt auf den Händlerbestand.</li>
          </ul>
          <h2>Wie wir die Conversion-Daten prüfen</h2>
          <ol>
            <li><strong>Was zählt Google?</strong> Jede Conversion-Aktion, was sie auslöst und ob sie Geld bedeutet. Ein abgeschicktes Formular zählt, ein Besuch der Kontaktseite nicht.</li>
            <li><strong>Übersteht sie Einwilligung und Browser?</strong> Serverseitiges Tagging, Consent Mode v2 und erweiterte Conversions. Die Schritte stehen im <a href="/de/blog/tracking-setup-guide/">Tracking-Leitfaden</a>.</li>
            <li><strong>Hat jede Conversion einen Wert?</strong> Ohne Werte zählt Smart Bidding Leads, statt sie zu gewichten.</li>
            <li><strong>Erfährt Google, was nach dem Formular passiert?</strong> Bei längeren Verkaufszyklen speichern wir die Klick-ID in Ihrem CRM und spielen qualifizierte Leads und Abschlüsse täglich zurück, mit dem echten Auftragswert. Angebunden haben wir das an HubSpot, Salesforce, Pipedrive, Zoho und Dynamics. <a href="/de/blog/crm-conversion-imports/">Warum das ändert, was der Algorithmus einkauft</a>.</li>
            <li><strong>Stimmen Googles Zahlen mit Ihren Büchern überein?</strong> Monatlich vergleichen wir den Plattform-Umsatz mit Ihren tatsächlichen Verkäufen. Unser Ziel ist eine Abweichung unter 15 %. Ist sie größer, ist in der Kette etwas kaputt.</li>
          </ol>
          <p>Ändert sich das Tracking, sagen wir, was das für den Vorjahresvergleich heißt. Beim Schulungsanbieter zählten 2025 noch Seitenaufrufe mit. Deshalb sind die Prozentwerte dort eine Richtung, und die absoluten Zahlen stehen daneben.</p>
          <h2>Wie wir Performance Max und AI Max testen</h2>
          <p>Für AI Max in Suchkampagnen nennt Google typischerweise 14 % mehr Conversions oder Conversion-Wert bei ähnlichem CPA. Das ist ein Durchschnitt über Werbetreibende, die es freiwillig eingeschaltet haben, keine Prognose für Ihr Konto. Also testen wir zuerst:</p>
          <ol>
            <li><strong>Gibt es etwas zu finden?</strong> Brand-Anteil an den Conversions, Keyword-Optionen, neue konvertierende Suchbegriffe der letzten 90 Tage, und ob Ihre Landingpages angrenzende Fragen beantworten. Gibt es nichts zu finden, sagen wir das, und Sie sparen sich sechs Wochen.</li>
            <li><strong>Kriterien schriftlich, dann alles eingefroren.</strong> Kennzahl und Erfolgsschwelle vorab. Budget, Ziel, Gebotsstrategie, Keywords und Landingpages bleiben unverändert.</li>
            <li><strong>Anlaufphase herausgerechnet.</strong> Etwa zwei Wochen, die nicht in die Auswertung eingehen, danach mindestens vier Wochen Messung.</li>
            <li><strong>Eine Funktion, eine Kampagne.</strong> Googles AI-Max-Experiment teilt den Traffic innerhalb einer Kampagne. Das ist sauberer als duplizierte Kampagnen, die gegeneinander bieten. Ohne Experiment bleibt ein eingefrorener Vorher-nachher-Vergleich, und der Bericht nennt ihn schwächere Evidenz.</li>
            <li><strong>Die wertvollste Suchanfrage separat.</strong> In einem Brand-Kampagnen-Test im Frühjahr 2026 fielen die Conversions auf Kampagnenebene um 9 %, die wertvollste einzelne Suchanfrage verlor 29 % und erklärte damit den gesamten Rückgang. Etwa 60 % des AI-Max-Traffics erschienen nur als „Sonstige Suchbegriffe“. Die Analyse ist also eine Stichprobe, und das schreiben wir dazu.</li>
            <li><strong>Behalten, was gefunden wurde.</strong> Neue Suchbegriffe, die konvertieren, werden eigene Keywords, egal wie der Test ausgeht.</li>
          </ol>
          <p>Smart Bidding Exploration in PMax behandeln wir genauso: in ein, zwei Kampagnen, mit gemessenen zusätzlichen Conversions, nie kontoweit wegen eines gemeldeten Uplifts. Die ganze Methode: <a href="/de/blog/ai-max-richtig-testen/">AI Max richtig testen</a>.</p>
          <h2>Was Sie bekommen</h2>
          <ul>
            <li><strong>Wöchentlich:</strong> montags Budget-Pacing, Ziele, ausschließende Keywords und Asset-Leistung. Freitags pausieren wir, was unter der Schwelle liegt, und briefen das Creative der nächsten Woche, an Ihr Team oder unseres.</li>
            <li><strong>Monatlich:</strong> ein schriftlicher Bericht. Was sich geändert hat und warum, was wir gelernt haben, was als Nächstes kommt. Gemessen am Rohertrag, nicht am Plattform-ROAS, mit Brand und Non-Brand getrennt.</li>
            <li><strong>Quartalsweise:</strong> eine Strategiebesprechung mit Ihrem kaufmännischen Team.</li>
            <li><strong>Eine erfahrene Person im Konto.</strong> Gründer Philipp Enders betreut Konten weiterhin selbst. pmax ist Google Partner und Microsoft Advertising Partner.</li>
            <li><strong>Volle Transparenz.</strong> Das Konto gehört Ihnen, wir werden als Verwalter hinzugefügt. Jede Änderung steht im Änderungsverlauf, und wenn Sie gehen, bleibt alles bei Ihnen.</li>
          </ul>
          <h2>Wann wir von Google Ads abraten</h2>
          <ul>
            <li><strong>Noch sucht niemand nach Ihrem Angebot.</strong> Google findet günstig Menschen, die Ihr Produkt schon wollen. Nachfrage erzeugt es schlecht. Bei IMERO kamen deshalb Display und YouTube dazu, für Käufer, die ihr Problem noch nicht kannten. Für manche Marken ist Meta der bessere Weg: <a href="/de/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs. Meta vs. TikTok</a>.</li>
            <li><strong>Ihr Tracking unterscheidet keinen Lead von einem Seitenaufruf.</strong> Dann zuerst das Tracking, auf Wunsch auch allein über unseren <a href="/de/services/analytics/">Analytics-Service</a>.</li>
            <li><strong>Das Budget ist zu klein für den Algorithmus.</strong> In einem kleinen lokalen Markt liegt unsere Untergrenze bei etwa 800 € Werbebudget im Monat. Bei 500 € liefern budgetbegrenzte Kampagnen selten genug Daten für Smart Bidding. Was welches Budget bringt, steht in unserem <a href="/de/blog/was-kostet-google-ads/">Kostenleitfaden</a>.</li>
            <li><strong>Die Landingpage setzt den Klick nicht um.</strong> Manchmal muss <a href="/de/services/conversion-design/">Conversion Design</a> vor mehr Media kommen.</li>
            <li><strong>Performance Max passt nicht zum Sortiment.</strong> Bei stark schwankenden Margen, nötiger Keyword-Kontrolle oder reinen Formular-Conversions fahren wir Search und Shopping mit engerer Steuerung.</li>
            <li><strong>Weniger auszugeben ist richtig.</strong> Verschwendetes PMax-Budget streichen, margenschwache Kampagnen pausieren, Budget zu SEO verschieben: Das kostet eine Agentur mit Prozenthonorar Geld. Uns nicht, also sagen wir es.</li>
          </ul>
          <h2>Ergebnisse aus Konten, die wir führen</h2>
          <ul>
            <li><strong><a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter mit drei Standorten, Deutschland</a>:</strong> 250 Leads von März bis Juli 2026 statt 115 im Vorjahreszeitraum, bei fast gleichen Ausgaben (10.272 € gegenüber 10.552 €). Kosten pro Lead von 92 € auf 41 € (−55 %).</li>
            <li><strong><a href="/de/cases/gabionas/">Gabiona, Garten und Outdoor, E-Commerce</a>:</strong> +27 % Google-Ads-Umsatz, +33 % durchschnittlicher Bestellwert, +79 % Klicks im Vorjahresvergleich, bei gleichem Budget, in fünf europäischen Märkten.</li>
            <li><strong><a href="/de/cases/imero/">IMERO e-label, SaaS</a>:</strong> −60 % CPC und +307 % Anmeldungen im Vorjahresvergleich, in 11 Sprachen.</li>
            <li><strong><a href="/de/cases/luxaflex/">Luxaflex-Händlernetz</a>:</strong> über drei Jahre Kosten pro Lead −93 % und monatliche Kontaktanfragen +3.191 %, dazu +184 % Showroom-Besuche in einem Netz mit mehr als 60 Franchisenehmern.</li>
          </ul>
          <p>Mehr unter <a href="/de/cases/">Referenzen</a>.</p>
          <h2>Was es kostet</h2>
          <p>Ein festes Monatshonorar, vor dem Start vereinbart, nie ein Prozentsatz Ihres Mediabudgets. Übliche Retainer liegen je nach Umfang und Anzahl der Kanäle bei 1.500–5.000 € im Monat. Das Werbebudget zahlen Sie direkt an Google, wir fassen es nicht an. Weil unser Honorar mit Ihren Ausgaben nicht steigt, haben wir keinen Grund, ein größeres Budget zu empfehlen, und manchmal empfehlen wir ein kleineres. <a href="/de/blog/agency-pricing-honest/">Warum wir so abrechnen</a>. Tagessatz, veröffentlichte Marktpreise und Fragen für den Agenturvergleich: <a href="/de/preise/">Preise</a>.</p>
          <p>Mindestlaufzeit: drei Monate, danach monatlich kündbar.</p>
        </>
      ),
      faqs: [
        { q: 'Was kostet die Google-Ads-Betreuung bei pmax?', a: 'Ein festes Monatshonorar, vor dem Start vereinbart. Übliche Retainer liegen je nach Umfang und Anzahl der Kanäle bei 1.500–5.000 € im Monat. Wir berechnen nie einen Prozentsatz Ihres Mediabudgets, und das Werbebudget zahlen Sie direkt an Google. Weil unser Honorar nicht mit Ihrem Budget steigt, haben wir keinen Grund, mehr Ausgaben zu empfehlen.' },
        { q: 'Bleibt das Google-Ads-Konto unser Eigentum?', a: 'Immer. Das Konto gehört vom ersten Tag an Ihnen, wir werden als Verwalter hinzugefügt. Jede Änderung steht im Änderungsverlauf. Wenn Sie gehen, behalten Sie alles: Struktur, Daten und Erkenntnisse.' },
        { q: 'Wann sehen wir Ergebnisse?', a: 'Die Diagnose auf einer Seite erhalten Sie innerhalb von fünf Werktagen. Zuerst kommen die strukturellen Korrekturen (Tracking, Brand-Ausschlüsse, Budget nach Marge), und sie bringen meist den größten Effekt. Jede Änderung bewerten wir nach zwei Conversion-Zyklen oder zwei Wochen, je nachdem, was länger ist. Nachhaltiges Wachstum braucht länger. Was für Ihr Konto realistisch ist, sagen wir Ihnen im ersten Gespräch.' },
        { q: 'Setzen Sie Performance Max ein, und wie verhindern Sie, dass es sich Markensuchen gutschreibt?', a: 'Ja, mit Leitplanken. Jede PMax-Kampagne bekommt ab dem ersten Tag eine Brand-Ausschlussliste, Markensuchen laufen in einer eigenen Search-Kampagne. Asset-Gruppen werden nach Margenstufe oder Kategorie getrennt, jede mit eigenem Ziel, und Ziele rechnen wir auf Basis der Bruttomarge, nicht des Umsatzes. Brand und Non-Brand berichten wir getrennt, damit der Markentraffic die Zahlen nicht schönt.' },
        { q: 'Sollten wir AI Max für unsere Suchkampagnen einschalten?', a: 'Erst nach einem Test. Zuerst prüfen wir, ob es außerhalb Ihrer Keyword-Liste unentdeckte Nachfrage gibt. Kommen die meisten Conversions über Markenbegriffe, gibt es meist keine. Wenn doch, legen wir Erfolgskriterien schriftlich fest, frieren Budget und Ziele ein, rechnen etwa zwei Wochen Anlaufphase heraus, messen mindestens vier Wochen und berichten Ihre wertvollste Suchanfrage separat. Gefundene Suchbegriffe, die konvertieren, werden in jedem Fall zu Keywords.' },
        { q: 'Gibt es ein Mindestbudget oder eine Mindestlaufzeit?', a: 'Die Mindestlaufzeit beträgt drei Monate, danach ist der Vertrag monatlich kündbar. Beim Budget liegt unsere Untergrenze in einem kleinen lokalen Markt bei etwa 800 € Werbebudget im Monat, weil Smart Bidding darunter zu wenige Conversion-Daten bekommt. Wenn Ihr Budget für Ihr Ziel zu knapp ist, sagen wir Ihnen das im ersten Gespräch.' },
        { q: 'Wann raten Sie von Google Ads ab?', a: 'Wenn noch niemand nach Ihrem Angebot sucht, denn Google bedient Nachfrage besser, als es sie erzeugt. Wenn Ihr Tracking keinen echten Lead von einem Seitenaufruf unterscheidet. Wenn das Budget für Smart Bidding zu klein ist oder die Landingpage den Klick nicht umsetzen kann. Dann sagen wir das und sagen Ihnen, was zuerst zu reparieren ist oder welcher Kanal sich eher lohnt.' },
      ],
      relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Schulungsanbieter — 2,2× so viele Leads bei gleichem Budget' },
    },
    'paid-social': {
      metaTitle: 'Paid Social Agentur — Meta, LinkedIn & TikTok | pmax',
      metaDesc: 'Paid Social Agentur für Meta, LinkedIn, TikTok und Pinterest: Kanalwahl nach Geschäftsmodell, CRM-Tracking, wöchentliche Creative-Tests, feste Pauschale.',
      headline: <>Paid Social Agentur.</>,
      deck: 'Meta, LinkedIn, TikTok und Pinterest, ausgewählt danach, wie Ihre Kunden kaufen. Wir binden jede Plattform an Ihr CRM an, damit sie aus echten Verkäufen lernt, und versorgen sie jede Woche mit neuen Creatives. Gemessen an Leads, Buchungen oder Marge, nicht an Reichweite.',
      stats: [
        { num: 'Pauschale', label: 'nie ein Prozentsatz Ihres Mediabudgets' },
        { num: '+9,4 %', label: 'geschätzter Werbeerinnerungslift, Meta-Markenkampagne für Jaguar Land Rover (2020, von unserem Gründer vor pmax geleitet)' },
        { num: '−48 %', label: 'CPM unter LinkedIns globalem Benchmark, Event-Kampagne für einen VC-Investor (2020, von unserem Gründer vor pmax geleitet)' },
        { num: '3', label: 'Conversion-APIs, die wir auf den Plattformen anbinden, die wir betreuen: Meta, LinkedIn, TikTok' },
      ],
      prose: (
        <>
          <p>Die meisten Paid-Social-Accounts, die wir prüfen sollen, scheitern nicht am Budget, sondern an der Struktur. Die Plattform passt nicht dazu, wie der Kunde kauft. Das Tracking meldet dem Algorithmus ein ausgefülltes Formular als Verkauf. Und es gibt zu wenig neue Creatives, mit denen die Plattform neue Käufer finden könnte. Hier steht, wie wir mit allen drei Punkten umgehen und wann wir Ihnen von Paid Social ganz abraten.</p>
          <p>Wir sitzen in Calvià auf Mallorca. Unser Gründer Philipp Enders betreut Accounts weiterhin selbst und schreibt den Großteil unseres Journals. Die verlinkten Beiträge gehen tiefer, als eine Leistungsseite es kann.</p>
          <h2>Welche Plattform für welches Geschäft</h2>
          <p>Wir gehen davon aus, wie Ihre Kunden kaufen, nicht davon, wohin das Budget im letzten Jahr geflossen ist. Google fängt Nachfrage ab, die schon existiert. Meta, TikTok und Pinterest erzeugen sie. LinkedIn ist die einzige Plattform, auf der Sie nach Jobtitel ausspielen und sicher sein können, diese Person auch zu erreichen.</p>
          <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Ihr Geschäft</th><th>Wo wir meist anfangen</th><th>Meist nicht</th></tr></thead>
            <tbody>
              <tr><th>Onlineshop, Impuls- oder Niedrigpreisprodukte</th><td>Meta und TikTok, neben Google</td><td>Pinterest</td></tr>
              <tr><th>Onlineshop, Warenkorb über ca. 200 €</th><td>Erst Google, Meta fürs Remarketing</td><td>TikTok</td></tr>
              <tr><th>Hotel, Charter oder Erlebnisanbieter auf Mallorca</th><td>Meta vor der Saison; TikTok, wenn Sie filmen können</td><td>—</td></tr>
              <tr><th>B2B-Dienstleistung, ein Kunde ist 5.000 €+ wert</th><td>LinkedIn, neben Google Search</td><td>TikTok</td></tr>
              <tr><th>Interior, Sonnenschutz, Hochzeiten</th><td>Pinterest als eine Ebene im Retargeting</td><td>—</td></tr>
              <tr><th>Lokaler Dienstleister für Residenten (Zahnarzt, Fitnessstudio, Kanzlei)</th><td>Meta mit Umkreis-Targeting, ganzjährig</td><td>—</td></tr>
            </tbody>
          </table>
          </div>
          <h3>Meta (Facebook und Instagram)</h3>
          <p>Auf Meta erzeugen Konsumentenmarken Nachfrage in großem Maßstab, vorausgesetzt, es kommen laufend neue Creatives nach. Meta ist außerdem nach wie vor der stärkste Remarketing-Kanal im E-Commerce: Dynamic Product Ads, gespeist mit First-Party-Daten über die Conversions API.</p>
          <p>Im Mallorca-Tourismus zählt das Timing mehr als das Targeting. Deutschsprachige Urlauber sind vier bis acht Wochen vor der Abreise auf Instagram aktiv. Kampagnen für Touristen starten deshalb im Februar und März, haben ihren Höhepunkt im Mai und Juni und laufen bis Oktober. Wer Residenten bedient, braucht stattdessen Umkreis-Targeting und ein gleichmäßiges Budget über das ganze Jahr.</p>
          <h3>LinkedIn</h3>
          <p>LinkedIn spielt nach dem aus, was Mitglieder selbst angeben: Jobtitel, Hierarchieebene, Unternehmensgröße, Branche. Wer Managing Partner in spanischen Kanzleien anspricht, erreicht genau diese. Diese Präzision kostet. Die CPMs liegen in Spanien bei etwa 25–65 €, gegenüber 8–15 € für eine vergleichbare B2B-Zielgruppe auf Meta. Entscheidend sind also die Kosten pro <em>qualifiziertem</em> Lead. Unsere Faustregel: Ist ein Neukunde 5.000 € oder mehr wert, rechnet sich LinkedIn meist. Unter etwa 2.000 € pro Abschluss selten, dann ist Google Search der bessere Einstieg. Mehr dazu in <a href="/de/blog/linkedin-ads-b2b-spain/">LinkedIn Ads für B2B in Spanien</a>.</p>
          <h3>TikTok</h3>
          <p>TikTok verteilt Videos danach, was jemand bisher angesehen hat, nicht danach, wem er folgt. Das macht TikTok stark für Entdeckung: 20 Sekunden Katamaran vor Anker bringen jemanden auf eine Reiseidee, der gar nicht gesucht hat. TikTok hat den günstigsten CPM der großen Plattformen und ist zugleich der Ort, an dem man am schnellsten Geld verliert, wenn man Videos nicht im Takt produzieren kann. Für Onlineshops mit einem Warenkorb über etwa 200 € rechnet es sich selten; die Zahlen dazu stehen in unserem <a href="/de/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Vergleich Google vs. Meta vs. TikTok</a>. Siehe auch <a href="/de/blog/tiktok-ads-mallorca-tourism/">TikTok Ads für den Mallorca-Tourismus</a> und <a href="/de/blog/tiktok-organic-paid/">warum Spark Ads besser sind als beworbene Posts</a>.</p>
          <h3>Pinterest</h3>
          <p>Pinterest funktioniert für Käufe, die Menschen über Wochen visuell planen: Interior und Sonnenschutz, Möbel, Hochzeiten, Mode, Food und DIY. Die Klicks sind günstig, mit CPCs von etwa 0,10–1,50 €, und genau das ist die Falle: Man kauft leicht Reichweite, die nie konvertiert. Wir bewerten Pinterest ausschließlich nach Kosten pro Abschluss oder pro qualifiziertem Showroom-Besuch. Mehr dazu: <a href="/de/blog/pinterest-ads-home-interiors-local-2026/">für wen Pinterest Ads wirklich funktionieren</a>.</p>
          <h2>Wann Paid Social der falsche Kanal ist</h2>
          <p>Wir verlieren lieber einen Auftrag, als einen Kanal zu betreiben, der sich nicht rechnet. Wir raten ab, wenn:</p>
          <ul>
            <li><strong>Ihre Kunden bereits nach Ihrem Angebot suchen.</strong> Dann fängt <a href="/de/services/google-ads/">Google Ads</a> diese Absicht günstiger ab. Eine Suche nach „Immobilienanwalt Palma“ ist ein stärkeres Kaufsignal als jede LinkedIn-Impression.</li>
            <li><strong>Niemand Creatives liefern kann.</strong> Meta-Anzeigen nutzen sich in Wochen ab, TikTok-Anzeigen in Tagen. Wenn weder Sie noch wir noch Ihre Agentur jede Woche neue Assets produzieren können, fangen Sie nicht an.</li>
            <li><strong>Das Budget zu klein ist, als dass die Plattform lernen könnte.</strong> Gerade LinkedIn braucht genug Mediabudget, um verwertbare Daten zu liefern. Darunter ist es ein Lernprojekt, kein Performance-Kanal, und das sagen wir Ihnen im ersten Gespräch.</li>
            <li><strong>Sie auf TikTok nur im Sommer werben wollen.</strong> Der Algorithmus vergisst zwischen den Saisons alles. Ein kleines Dauerbudget ab Februar funktioniert, acht Wochen im Juli nicht.</li>
            <li><strong>Sie B2B verkaufen und jemand TikTok vorschlägt.</strong> Entscheider sind dort, aber nicht im Kaufmodus.</li>
            <li><strong>Ihr Tracking einen Lead nicht von einem Verkauf unterscheiden kann.</strong> Das kommt zuerst. Bis dahin ist jedes Urteil über einen Kanal geraten.</li>
          </ul>
          <p>Dieselbe Ehrlichkeit gilt für die Frage, ob Sie uns brauchen. Bei kleinem Werbebudget lohnt sich ein Agentur-Retainer für keine Seite, dann steuern Sie besser selbst. Bei einem sehr großen Meta-Budget arbeitet ein eigenes Team meist schneller. Dazwischen ist eine Agentur meist die wirtschaftlichere Wahl, denn ein Meta-Account braucht 8–12 Stunden Arbeit pro Woche. Was davon auf Sie zutrifft, sagen wir Ihnen im ersten Gespräch.</p>
          <h2>Wie wir die Accounts aufbauen</h2>
          <h3>Meta</h3>
          <p>Wir trennen Neukundengewinnung und Retargeting, jeweils mit eigenen Zielgruppen, Creatives und Frequenzgrenzen. Bei Onlineshops heißt das meist Advantage+ Shopping für die Neukundengewinnung und Dynamic Product Ads fürs Retargeting. Zielgruppen trennen wir nach Lead-Quelle, Region und Sprache. Deutschsprachige Zielgruppen bekommen Creatives, die auf Deutsch geschrieben sind, nicht übersetzt. Retargeting läuft als Sequenz, damit die Botschaft zur jeweiligen Phase der Buchung oder des Kaufs passt.</p>
          <p>Als ein Boutique-Hotel in Calvià seinen Meta-Account vom eigenen Team zu uns gab, fanden wir Zielgruppen, die nie aktualisiert worden waren, aus Instagram-Posts recycelte Creatives, ein Pixel, das OTA-gestützte Buchungen doppelt zählte, und keine Frequenzgrenzen. Teil der Lösung war die Conversions API, angebunden an das Property-Management-System des Hotels. <a href="/de/blog/meta-ads-agency-vs-in-house/">Der ganze Bericht</a>.</p>
          <h3>LinkedIn</h3>
          <ul>
            <li><strong>Kampagnenziel Lead-Generierung</strong>, mit LinkedIns vorausgefüllten Lead-Gen-Formularen. Nicht „Website-Besuche“, die Einstellung, die wir in übernommenen Accounts am häufigsten finden.</li>
            <li><strong>Zielgruppen von etwa 80.000–400.000 Mitgliedern für Spanien.</strong> Über einer Million wird der Lead fast immer zu teuer. Unter 50.000 wird die Frequenz schnell zum Problem.</li>
            <li><strong>Zum Start drei bis fünf präzise Jobtitel.</strong> Director-Ebene und höher läuft getrennt von Managern, weil Creative und Handlungsaufforderung sich unterscheiden.</li>
            <li><strong>Ausschlüsse:</strong> Ihre Kundenliste als Ausschlusszielgruppe, dazu Studierende und Einstiegspositionen.</li>
            <li><strong>Jobtitel-Targeting und eine Matched Audience</strong> (Website-Besucher oder CRM-Liste) laufen parallel. Die bessere Variante bestimmt, wie wir skalieren.</li>
            <li><strong>Getrennte Kampagnen für Awareness, Consideration und Conversion</strong>, jeweils mit eigener Zielgruppe und eigenem Format.</li>
          </ul>
          <p>Mallorca allein ist eine kleine Zielgruppe auf Führungsebene. Deshalb kombinieren wir die Insel mit ganz Spanien und sprechen deutsch- und englischsprachige Entscheider über die Profilsprache getrennt an.</p>
          <h3>TikTok</h3>
          <p>Bevor wir auf TikTok Geld einsetzen, muss organischer Content zeigen, was funktioniert: vier Wochen, drei Videos pro Woche. Dann wählen wir die drei besten nach durchschnittlicher Wiedergabezeit und Abschlussrate aus, nicht nach Likes, und schalten sie als Spark Ads mit etwa 50 € pro Tag für alle drei zusammen. Ein vierwöchiger Test kostet so rund 1.400 €. In den ersten drei Wochen ändern wir nichts, während die Kampagne lernt. Creator-Videos mit geklärten Nutzungsrechten laufen genauso. Sobald das Pixel Buchungen oder Käufe erfasst, optimieren wir darauf, nicht auf Traffic.</p>
          <h3>Pinterest</h3>
          <p>Das Pinterest-Tag (oder die Conversions API) ist installiert, bevor der erste Euro fließt. Ohne Tag gibt es keine Website-Besucher-Zielgruppen und keine Möglichkeit festzustellen, ob etwas funktioniert hat. Bei einem Showroom spielen wir nur im Einzugsgebiet aus und setzen die Adresse ins Creative. Pins sind hochformatig (2:3), mit wenig Text, und führen auf eine Seite, die zum Pin passt.</p>
          <h2>Tracking: der Plattform beibringen, was ein Verkauf ist</h2>
          <p>Wer einer Plattform ein ausgefülltes Formular als Ziel vorgibt, bekommt die billigsten Formulare: die geringste Kaufabsicht, die kleinsten Firmen, die falschen Jobtitel. Deshalb kommt das Tracking vor dem Skalieren:</p>
          <ul>
            <li><strong>Server-side Tagging</strong> auf einer Subdomain Ihrer Website (typischerweise track.ihredomain.de). So kommen die Daten von Ihrem Server bei den Plattformen an und nicht von einem Browser, der sie blockiert.</li>
            <li><strong>Conversion-APIs</strong> (Metas Conversions API, LinkedIns Conversions API, TikToks Events API), die gehashte First-Party-Daten senden, mit Einwilligung.</li>
            <li><strong>Conversions aus Ihrem CRM.</strong> Die Klick-ID (fbclid bei Meta, li_fat_id bei LinkedIn) wird mit dem Lead gespeichert. Wird der Lead qualifiziert oder abgeschlossen, geht dieses Ereignis mit seinem echten Wert an die Plattform zurück. Dann sucht der Algorithmus Käufer statt Formularausfüller.</li>
            <li><strong>Ein monatlicher Abgleich</strong> des gemeldeten Umsatzes mit Ihrer Buchhaltung. Wir peilen weniger als 15 % Abweichung an. Mehr heißt, dass irgendwo in der Kette etwas kaputt ist.</li>
          </ul>
          <p>Jede Plattform rechnet sich Erfolge zu, die nicht ihre sind. In unseren eigenen Quartalsvergleichen überschätzt sich Meta um etwa 25–40 % und TikTok um 35–55 %. Wir berichten deshalb auf Basis Ihrer CRM-Zahlen und nutzen die Plattformwerte zum Steuern, nicht zum Bewerten. Die technische Umsetzung gehört zu unserem <a href="/de/services/analytics/">Analytics- und Tracking-Service</a>. Die Methode beschreibt der Beitrag zu <a href="/de/blog/crm-conversion-imports/">CRM-Offline-Conversions</a>.</p>
          <h2>Creatives: was wir testen und wie oft</h2>
          <ul>
            <li><strong>Das Media-Team brieft die Creatives, nicht umgekehrt.</strong> Das Briefing nennt die Anzeigengruppe, den Hook, der getestet wird, den Beleg, mit dem die Anzeige einsteigt, und was die Handlungsaufforderung erreichen muss. Markenvorgaben kommen danach.</li>
            <li><strong>Eine Variable pro Test.</strong> Wer Hook, Bild und Angebot gleichzeitig ändert, lernt nichts. Hooks kommen zuerst, weil die ersten Sekunden über den größten Teil des Ergebnisses entscheiden. Oft testen wir denselben Hauptteil mit verschiedenen Einstiegen.</li>
            <li><strong>Jeden Freitag</strong> schalten wir ab, was unter dem Schwellenwert liegt. <strong>Einmal im Monat</strong> wählen wir die drei stärksten Muster aus und briefen die Creatives für den nächsten Monat darauf. Die Bibliothek dessen, was für Ihre Marke funktioniert, wird mit jeder Runde wertvoller.</li>
            <li><strong>Die Abnutzung gibt das Tempo vor.</strong> Meta-Anzeigen lassen meist nach zwei bis vier Wochen nach, TikTok-Anzeigen nach fünf bis vierzehn Tagen. Deshalb müssen jede Woche neue Creatives kommen.</li>
            <li><strong>Wir testen dort, wo es am günstigsten ist.</strong> Ein Hook, der auf TikTok gewinnt, funktioniert meist auch auf Meta.</li>
          </ul>
          <p>Die Creatives können wir über unsere <a href="/de/services/creative/">Creative Production</a> selbst herstellen (Marken-Templates, Creator mit geklärten Nutzungsrechten, Schnitt) oder Ihr Team beziehungsweise Ihre Agentur briefen. Bei der Kampagne für Jaguar Land Rover, die unser Gründer 2020 vor der Gründung von pmax geleitet hat, drehte die Agentur der Marke das Material, und er machte daraus eine Anzeigenbibliothek für Facebook- und Instagram-Feed sowie Stories. Mehr zur Methode: <a href="/de/blog/creative-testing-framework/">Creative-Tests, die aufeinander aufbauen</a> und <a href="/de/blog/meta-creative-volume/">eine Creative-Pipeline für Meta aufbauen</a>.</p>
          <h2>Zwei Kampagnen, die unser Gründer vor pmax geleitet hat</h2>
          <p>Beide Kampagnen hat unser Gründer Philipp Enders 2020 betreut, bevor er pmax 2023 gegründet hat. Wir zeigen sie, weil wir nach derselben Methode noch heute arbeiten.</p>
          <p><strong><a href="/de/cases/automobil/">Jaguar Land Rover: Meta-Markenkampagne</a>.</strong> Acht Monate Awareness-Kampagnen auf Facebook und Instagram, April bis November 2020. Die Messgröße stand vor dem Start fest: Werbeerinnerung, wobei jede Zielgruppe und jedes Format gegen eine Kontrollgruppe lief. Metas automatische Platzierungen liefen, und das Budget folgte dann dorthin, wo Erinnerung am günstigsten war. Am Ende waren das etwa 60/40 zugunsten von Facebook. Ergebnis: <strong>+9,4 %</strong> geschätzter Werbeerinnerungslift, <strong>−8,5 %</strong> Kosten pro Werbeerinnerungslift pro Person und <strong>−68 %</strong> Kosten pro Landingpage-Aufruf.</p>
          <p><strong><a href="/de/cases/vc-investor/">Frühphasen-VC-Investor: Event-Anmeldungen über LinkedIn</a>.</strong> Sechs Wochen in drei Phasen: Bekanntheit bei CTOs, CEOs und Gründern plus den eigenen Kontaktlisten des Fonds, dann erneute Ansprache aller, die 50 % oder 75 % des ersten Videos gesehen hatten, dann die engste Gruppe. Die View-through-Rate lag <strong>50 % über</strong> LinkedIns globalem Benchmark, der CPM <strong>48 % darunter</strong>. Die Klickrate der Conversion-Phase lag <strong>250 % über</strong> der Awareness-Phase. Ein Ergebnis ist bis heute nicht erklärt: Wer 75 % des Videos gesehen hatte, reagierte besser als die Gruppe mit 97 %. Die Fallstudie berichtet es trotzdem.</p>
          <h2>Was Sie jeden Monat bekommen</h2>
          <ul>
            <li><strong>Ein wöchentlicher Arbeitstermin</strong>, in dem Sie sehen, was sich im Account geändert hat und warum.</li>
            <li><strong>Der Creative-Review am Freitag:</strong> was abgeschaltet wurde, was gewinnt, was als Nächstes gebrieft wird.</li>
            <li><strong>Ein monatlicher schriftlicher Bericht</strong> zu Leads, Buchungen oder Umsatz aus Ihrem CRM, abgeglichen mit den Plattformzahlen: was sich geändert hat, was wir gelernt haben, was wir als Nächstes testen.</li>
            <li><strong>Ein Quartalsgespräch</strong> mit Ihrem Vertriebs- oder Geschäftsführungsteam.</li>
            <li><strong>Eine feste monatliche Pauschale</strong>, vor dem Start vereinbart, typischerweise 1.500–5.000 € je nach Anzahl der Kanäle und Umfang. Nie ein Prozentsatz des Mediabudgets, also haben wir nichts davon, Ihnen mehr Budget zu empfehlen. Das Mediabudget zahlen Sie direkt an die Plattformen; wir verwalten es nie.</li>
            <li><strong>Ihr Meta Business Manager gehört weiter Ihnen.</strong> Wir arbeiten darin als Verwalter, nicht als Inhaber des Kontos.</li>
            <li><strong>Mindestlaufzeit:</strong> drei Monate, danach monatlich kündbar.</li>
            <li><strong>Meta Business Partner.</strong> pmax ist Meta Business Partner.</li>
          </ul>
          <h2>So fangen wir an</h2>
          <p>Geben Sie uns Lesezugriff auf Ihre Werbekonten, und Sie bekommen eine einseitige Diagnose mit drei konkreten Punkten, die Sie beheben sollten. Kostenlos, ohne Präsentation. Arbeiten wir danach zusammen, hören wir zuerst zu: erst das Geschäft, dann die Daten, dann die Plattformen. Danach schreiben wir einen Plan mit festem Umfang. Meist wird zuerst das Tracking repariert. Die meisten Accounts liefern zwei bis vier Wochen nach dem Start aussagekräftige Daten. Ein vollständiges Bild von Kosten pro Abschluss und Zielgruppensättigung braucht sechs bis zwölf Wochen, bei langen Verkaufszyklen länger.</p>
        </>
      ),
      faqs: [
        { q: 'Mit welcher Plattform sollten wir anfangen?', a: 'Das hängt davon ab, wie Ihre Kunden kaufen. Konsumentenmarken und Gastgeber auf Mallorca beginnen meist mit Meta. B2B-Dienstleister, bei denen ein Kunde 5.000 € oder mehr wert ist, beginnen mit LinkedIn. TikTok lohnt sich nur, wenn Sie Videos im Takt produzieren können. Pinterest eignet sich für visuell geplante Käufe wie Interior, Sonnenschutz und Hochzeiten. Suchen Ihre Kunden bereits nach Ihrem Angebot, kommt oft zuerst Google Ads.' },
        { q: 'Welches Werbebudget brauchen wir?', a: 'Das hängt von Plattform und Ziel ab. Ein sinnvoller TikTok-Test kostet etwa 50 € pro Tag über vier Wochen, also rund 1.400 €. Für Meta und LinkedIn richten wir das Budget nach Ihrem Ziel aus und sagen Ihnen im ersten Gespräch, wenn es zu knapp ist, um verwertbare Daten zu liefern. Das Mediabudget zahlen Sie direkt an die Plattformen, getrennt von unserem Honorar.' },
        { q: 'Was kostet die Betreuung durch Ihre Paid Social Agentur?', a: 'Eine feste monatliche Pauschale, vorab vereinbart, typischerweise 1.500–5.000 € je nach Anzahl der Kanäle und Umfang. Wir berechnen nie einen Prozentsatz Ihres Mediabudgets und haben deshalb keinen Grund, Ihnen ein höheres Budget zu empfehlen. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
        { q: 'Produzieren Sie auch die Creatives oder schalten Sie nur?', a: 'Beides ist möglich. Wir können sie über unsere Creative Production herstellen (Marken-Templates, Creator mit geklärten Nutzungsrechten, Schnitt) oder Ihr Team beziehungsweise Ihre Agentur briefen. In jedem Fall kommt das Briefing aus den Mediadaten: welcher Hook getestet wird, mit welchem Beleg die Anzeige einsteigt, was die Handlungsaufforderung erreichen soll.' },
        { q: 'Woher wissen Sie, dass die Ergebnisse stimmen, wenn jede Plattform zu viel meldet?', a: 'Wir senden Conversions server-seitig über Metas Conversions API, LinkedIns Conversions API und TikToks Events API und spielen qualifizierte Leads und Verkäufe mit ihrem echten Wert aus Ihrem CRM zurück. Einmal im Monat gleichen wir den gemeldeten Umsatz mit Ihrer Buchhaltung ab und peilen unter 15 % Abweichung an. In unseren Messungen überschätzt sich Meta um etwa 25–40 % und TikTok um 35–55 %. Deshalb berichten wir auf Basis Ihrer CRM-Zahlen.' },
        { q: 'Wie lange dauert es bis zu ersten Ergebnissen?', a: 'Die meisten Accounts liefern nach zwei bis vier Wochen aussagekräftige Daten. Ein vollständiges Bild von Kosten pro Abschluss und Zielgruppensättigung braucht sechs bis zwölf Wochen, bei langen Verkaufszyklen länger. Auf TikTok posten wir zuerst vier Wochen organisch und lassen die ersten Spark Ads dann drei Wochen unverändert laufen.' },
        { q: 'Sollten wir lieber intern jemanden einstellen?', a: 'Manchmal. Bei kleinem Werbebudget steuern Sie besser selbst, statt einen Retainer zu zahlen. Bei einem sehr großen Meta-Budget arbeitet ein eigenes Team meist schneller. Dazwischen ist eine Agentur meist die wirtschaftlichere Wahl, denn ein Meta-Account braucht für Creative-Tests, Frequenz, Zielgruppen und Attribution 8–12 Stunden pro Woche.' },
      ],
      relatedCase: { slug: 'automotive', variant: 'is-mint', title: 'Jaguar Land Rover — +9,4 % Werbeerinnerung über Meta (2020, von unserem Gründer vor pmax geleitet)' },
    },
    'seo': {
      metaTitle: 'SEO-Agentur — technisch, mehrsprachig & Content-SEO | pmax',
      metaDesc: 'SEO für Marken in ganz Europa: technische Audits, Content mit Ihren Fachleuten, sauberes hreflang in DE, EN und ES. Feste Monatspauschale, keine Tricks.',
      headline: <>SEO-Agentur.</>,
      deck: 'Technisches SEO, Content und mehrsprachiges SEO für Marken in ganz Europa, betreut aus Calvià auf Mallorca. Hier lesen Sie, was wir prüfen, was Sie jeden Monat bekommen, wie lange es dauert und wann SEO der falsche Kanal für Sie ist.',
      stats: [
        { num: '+365 %', label: 'Monatsumsatz in acht Monaten für LEDXpress (E-Commerce, DACH)' },
        { num: '193', label: 'Keywords auf Seite 1 für PRIMUNDUS nach dem Umbau auf regionales SEO' },
        { num: '0,8 % → 1,9 %', label: 'organische Klickrate für Unisono Luxury Homes im Jahresvergleich' },
        { num: 'DE · EN · ES', label: 'Sprachen, in denen wir SEO schreiben, umsetzen und messen (auf Mallorca auch Katalanisch)' },
      ],
      prose: (
        <>
          <p>Fast jede SEO-Agentur nennt dieselben vier Bereiche: Technik, Content, Links, Local. Wir auch. Der Unterschied liegt darin, was unter jeder Überschrift steht, und in den Fällen, in denen wir Ihnen raten würden, das Geld anders einzusetzen.</p>
          <p>Wir sitzen in Calvià auf Mallorca und arbeiten für Marken in ganz Europa. Die meisten unserer SEO-Kunden verkaufen in deutsch-, englisch- oder spanischsprachige Märkte, oft in alle drei. Jedes Ergebnis auf dieser Seite stammt aus einer Fallstudie, die Sie vollständig nachlesen können.</p>
          <h2>Wie eine Zusammenarbeit beginnt</h2>
          <p>Jedes Projekt beginnt mit Zuhören. Wir bekommen Lesezugriff auf die Google Search Console und Analytics (und auf Google Ads, falls Sie dort werben). Wir sprechen mit den Menschen, die verkaufen, und mit denen, die die Website pflegen. Danach bekommen Sie einen schriftlichen Plan und einen festen Leistungsumfang.</p>
          <h2>Das technische Audit: was wir prüfen und wie</h2>
          <p>Wir crawlen die Website so, wie eine Suchmaschine es tut. Dann vergleichen wir das Ergebnis mit dem, was laut Search Console tatsächlich im Google-Index ist. In der Lücke zwischen beidem stecken meist die Probleme. Auf einer typischen Website gehen wir diese Punkte durch:</p>
          <ul>
            <li><strong>Crawling und Indexierung.</strong> Parameter-URLs, Filternavigationen, die Tausende fast identischer Seiten erzeugen, Canonical-Ketten und Seiten, die Crawl-Budget verbrauchen, ohne je zu konvertieren.</li>
            <li><strong>Ladezeit pro Template.</strong> Core Web Vitals je Seitentyp (Kategorie, Produkt, Artikel), denn ein langsames Template bremst Hunderte Seiten. Die üblichen Ursachen sind die Bildverarbeitung und Tags von Drittanbietern.</li>
            <li><strong>Interne Verlinkung.</strong> Ob Autorität von den Seiten, die Links bekommen, zu den Seiten fließt, die Umsatz bringen. Im E-Commerce ist das meist der Weg von der Kategorie zum Produkt.</li>
            <li><strong>Strukturierte Daten.</strong> Product-, Offer-, BreadcrumbList-, Organization- und Review-Markup, wo es zutrifft und nützt, geprüft mit Googles Test für Rich-Suchergebnisse.</li>
            <li><strong>Sprachversionen.</strong> Hreflang-Tags, eine eigene URL pro Sprache und die Frage, ob eine automatische Weiterleitung nach Standort Google einzelne Versionen vorenthält.</li>
            <li><strong>Formulare und Tracking.</strong> Wenn ein Anfrageformular unbemerkt ausfällt, wird kein Ranking-Gewinn je zu Umsatz. Wir prüfen, ob die Ereignisse, über die wir berichten werden, tatsächlich ausgelöst werden.</li>
          </ul>
          <p>Das Ergebnis ist ein priorisierter Backlog, kein 90-seitiges PDF. Jeder Punkt hat einen Verantwortlichen, eine erwartete Wirkung und einen Status, und Ihre Entwickler arbeiten mit derselben Liste.</p>
          <p>Manchmal lautet der ehrliche Befund: Die Plattform selbst ist die Bremse. Bei <a href="/de/cases/unisono/">Unisono Luxury Homes</a>, einer Luxusvilla-Marke auf Mallorca, hatte das alte System schwache Core Web Vitals und Formulare, die unter Last versagten. Dazu kam ein hreflang, das gegen die eigene Spracherkennung der Website arbeitete. Wir haben das Design pixelgenau beibehalten, die Website auf ein schnelleres System umgezogen und erst danach optimiert.</p>
          <h2>Keyword-Recherche: erst Umsatz, dann Suchvolumen</h2>
          <p>Ein Keyword-Tool sagt Ihnen, wie viele Menschen suchen, aber nicht, ob sie kaufen. Deshalb bewerten wir jedes Ziel nach drei Kriterien: Kaufabsicht, Traffic-Potenzial und die Marge dessen, was die Seite verkaufen würde. Dann bündeln wir Suchanfragen nach Absicht. So deckt eine starke Seite ein ganzes Themencluster ab, statt dass fünf dünne Seiten sich gegenseitig Konkurrenz machen.</p>
          <p>Wenn Sie Google Ads nutzen, dient uns das Konto als dauerhaftes Testfeld für SEO. Die Suchbegriffe, die dort bereits konvertieren, zeigen uns innerhalb weniger Wochen, welche organischen Ziele Monate an Arbeit wert sind. So haben wir die Roadmap für <a href="/de/cases/ledxpress/">LEDXpress</a> priorisiert.</p>
          <p>Zwei weitere Lehren aus der Kundenarbeit:</p>
          <ul>
            <li><strong>Wer sucht, ist nicht immer der Kunde.</strong> Bei <a href="/de/cases/primundus/">PRIMUNDUS</a>, einem Anbieter von 24-Stunden-Pflege, sucht fast nie die pflegebedürftige Person selbst. Es sucht die Tochter, der Sohn oder der Ehepartner, mit anderen Worten und anderen Sorgen. Die alte Website war für den Patienten geschrieben, also haben wir sie für die Familie neu geschrieben.</li>
            <li><strong>Manche Kategorien haben noch keine Suchnachfrage.</strong> <a href="/de/cases/preo/">PREO Software AG</a> handelt mit gebrauchten Softwarelizenzen, einer Kategorie, die viele Einkaufsabteilungen gar nicht kennen. Nach dem Produkt sucht kaum jemand. Also beginnt der Content bei den Problemen, die es löst, und führt Schritt für Schritt zu den kaufnahen Suchanfragen.</li>
          </ul>
          <h2>Content mit den Menschen, die das Fach kennen</h2>
          <p>Wir ermitteln die Fragen, die Käufer in jeder Phase stellen, legen fest, welche Seite welche Frage beantwortet, und briefen die Fachleute in Ihrem Unternehmen, die die Antworten wirklich kennen. SEO, Briefing, Redaktion und Veröffentlichung übernehmen wir. Ihr Team bringt das Wissen ein. Jeder Beitrag trägt einen echten Autor und ein Datum.</p>
          <p>Content heißt nicht nur neue Artikel:</p>
          <ul>
            <li>Bei LEDXpress hieß es, Kategorieseiten um das herum neu zu schreiben, was ein Käufer dieses Produkts sehen muss. Wo ganze kaufrelevante Themencluster fehlten, kamen neue Kategorien hinzu.</li>
            <li>Bei PRIMUNDUS hieß es, ein Netz regionaler Seiten aufzubauen. Diese entstanden nur für Orte mit echter Suchnachfrage, denn eine Seite für jeden Ort hätte sich selbst Konkurrenz gemacht.</li>
            <li>Bei Unisono hieß es, dünne Seiten ohne passende Suchabsicht zu entfernen. Die Impressionen sanken bewusst, und die verbliebenen Seiten rankten besser.</li>
          </ul>
          <p>Wir ändern kein Datum auf einer Seite, die sich nicht geändert hat. Googles Leitfaden zu hilfreichen Inhalten nennt das ausdrücklich als Warnsignal. Ändert sich etwas Echtes (Preise, Regeln, die Saison), aktualisieren wir die Seite und zeigen ein sichtbares „Zuletzt aktualisiert“.</p>
          <h2>Internationales und mehrsprachiges SEO</h2>
          <p>Hier haben wir die meiste praktische Erfahrung. Unsere eigene Website läuft auf Deutsch, Englisch und Spanisch, die von Unisono ebenfalls.</p>
          <p>Die Grundlagen:</p>
          <ul>
            <li>eine eigene URL pro Sprache</li>
            <li>hreflang-Tags, die Google sagen, welche Seiten Versionen voneinander sind</li>
            <li>ein sichtbarer Sprachumschalter auf jeder Seite</li>
            <li>keine automatische Weiterleitung nach IP-Adresse (Google nennt die Standortbestimmung per IP „schwierig und im Allgemeinen nicht zuverlässig“)</li>
            <li>jede Sprachversion von Muttersprachlern geschrieben oder redigiert, nie automatisch übersetzt</li>
          </ul>
          <p>Was die meisten Agenturen auslassen: zu prüfen, was Google daraus macht, denn hreflang ist ein Hinweis, keine Anweisung. Am 9. November 2026 lief unser eigener wöchentlicher Ranking-Check aus Spanien mit englischer Google-Oberfläche. pmax.online erschien achtmal für englische Keywords, und sechs dieser Treffer waren unsere spanischen Seiten. Unsere hreflang-Tags waren korrekt. Ein normaler Ranking-Report hätte acht ordentliche Positionen gezeigt und verschwiegen, dass die meisten in der falschen Sprache waren.</p>
          <p>Deshalb messen wir jeden Sprachmarkt getrennt und prüfen, welche Seite rankt, nicht nur wo. Die ganze Auswertung steht in <a href="/de/blog/google-ranking-was-kunden-sehen/">Ihr Google-Ranking ist nicht das, was Ihre Kunden sehen</a>. Bei Shopify kann Markets das hreflang übernehmen, aber die Standardeinstellungen stimmen meist nicht (mehr in <a href="/de/blog/shopify-seo-2026/">unserer Shopify-SEO-Checkliste</a>).</p>
          <h2>Lokales SEO</h2>
          <p>Für Unternehmen mit Standorten oder Einzugsgebieten leistet das Google-Unternehmensprofil einen großen Teil der Arbeit. Wir halten Kategorien, Öffnungszeiten und Einzugsgebiete aktuell. Wir sorgen dafür, dass Name, Adresse und Telefonnummer in allen Verzeichnissen gleich sind, und beantworten Bewertungen in der Sprache, in der sie geschrieben wurden. Bei mehreren Standorten bauen wir Standortseiten nur dort, wo echte Nachfrage besteht, so wie bei PRIMUNDUS. Wenn Ihr Unternehmen auf der Insel sitzt, beschreibt unsere Seite <a href="/de/seo-agentur-mallorca/">SEO-Agentur Mallorca</a> den viersprachigen Markt Mallorcas.</p>
          <h2>Links und Autorität: verdient, nicht gekauft</h2>
          <p>Links verdienen wir über Digital PR, Partnerschaften und Inhalte, die man gern zitiert, und zwar aus Quellen, die in Ihrer Branche zählen. Bei PRIMUNDUS waren das Quellen aus dem deutschen Gesundheits- und Seniorenbereich, bei PREO die deutsche B2B-Softwarelandschaft. Keine privaten Blognetzwerke, keine gekauften Links: Damit verliert man am schnellsten Monate an Arbeit beim nächsten Core Update.</p>
          <p>Autorität entsteht auch auf Ihrer eigenen Website: namentlich genannte Autoren mit echter Expertise, echte Bewertungen, verlässliche Datumsangaben. Laut Google ist E-E-A-T selbst kein Ranking-Faktor. Deshalb verstehen wir es als Beschreibung einer vertrauenswürdigen Seite, nicht als Checkliste zum Austricksen.</p>
          <h2>Was Sie jeden Monat bekommen</h2>
          <ul>
            <li><strong>Eine erfahrene SEO-Leitung</strong>, die Ihr Programm führt, mit wöchentlichen Arbeitsterminen, in denen Sie sehen, was entsteht.</li>
            <li><strong>Einen offenen Backlog</strong>, den Ihr Team einsehen kann: jede Korrektur und jeder Inhalt, mit Status und Verantwortlichem.</li>
            <li><strong>Content-Produktion</strong>, durch uns oder gemeinsam mit Ihrem Team, ganz wie Sie möchten.</li>
            <li><strong>Einen schriftlichen Monatsbericht</strong>: was umgesetzt wurde, was sich bewegt hat, was als Nächstes kommt.</li>
            <li><strong>Ein Quartalsgespräch</strong>, das organisches Wachstum mit Umsatz verbindet, nicht nur mit Rankings.</li>
          </ul>
          <h2>Wie wir über Ergebnisse berichten</h2>
          <p>Wir berichten jeden Monat über drei Ebenen und sagen klar, welche zählt:</p>
          <ol>
            <li><strong>Rankings: ein Frühindikator.</strong> Getrennt nach Sprachmarkt gemessen und als Wochentrend gelesen, mit der rankenden URL neben der Position.</li>
            <li><strong>Traffic und seine Qualität:</strong> Klicks, Klickrate und was diese Besucher tun, aus Search Console und Analytics, gefiltert nach Land und Suchanfrage. Wenn Search Console und Ranking-Tool sich widersprechen, liegt Search Console näher an dem, was Ihre Kunden gesehen haben.</li>
            <li><strong>Anfragen, Pipeline und Umsatz aus der organischen Suche: das eigentliche Ziel.</strong> Das funktioniert nur mit sauberem Tracking, deshalb prüft das Audit es mit. Die tiefere Einrichtung übernimmt unser Bereich <a href="/de/services/analytics/">Analytics &amp; Tracking</a>.</li>
          </ol>
          <p>Wir vergleichen Gleiches mit Gleichem: denselben Zeitraum im Vorjahr oder die letzten sechs Monate gegen die sechs davor. Und wir sagen es, wenn eine Zahl klein ist. Die organischen Klicks von Unisono stiegen nur von 354 auf 381. Die eigentliche Veränderung lag bei Klickrate und Position (siehe unten), und das in einer Luxuskategorie, in der jeder Klick vierstellig wert ist.</p>
          <h2>Ergebnisse aus unseren SEO-Programmen</h2>
          <ul>
            <li><strong><a href="/de/cases/ledxpress/">LEDXpress</a></strong>, E-Commerce für LED-Beleuchtung: +365 % Monatsumsatz in acht Monaten. Die organischen Klicks stiegen von 1.030 auf 3.430 pro Monat, die Conversion-Rate von 1,45 % auf 2,30 % und die durchschnittliche Position von 41,6 auf 22,3.</li>
            <li><strong><a href="/de/cases/primundus/">PRIMUNDUS</a></strong>, 24-Stunden-Pflege in Deutschland: +535 % Impressionen und +182 % Klicks in den letzten sechs Monaten gegenüber den sechs davor. 193 Keywords auf Seite 1, 79 in den Top 3, 22 auf Position 1.</li>
            <li><strong><a href="/de/cases/preo/">PREO Software AG</a></strong>, B2B-Software: +72,2 % organische Klicks im Jahresvergleich und +143 % Keywords auf Seite 1. 132 Keywords auf Seite 1, 41 in den Top 5, 25 in den Top 3.</li>
            <li><strong><a href="/de/cases/energieversorger/">B2B-Energieversorger</a></strong>, Deutschland: +31 % organische Impressionen im Jahresvergleich und 24,4 % bessere durchschnittliche Ranking-Position.</li>
            <li><strong><a href="/de/cases/unisono/">Unisono Luxury Homes</a></strong>, Mallorca: organische Klickrate von 0,8 % auf 1,9 % und durchschnittliche Position von 34,9 auf 20,2 im Jahresvergleich, mit hreflang für Englisch, Deutsch und Spanisch.</li>
          </ul>
          <h2>Wie lange es dauert</h2>
          <p>Technische Korrekturen können innerhalb weniger Wochen etwas bewegen. Content-Programme brauchen Monate, bis sie wirken, und stabiles, belastbares organisches Wachstum braucht noch länger.</p>
          <p>Die Fälle oben passen dazu: Die Zahlen von LEDXpress gelten nach acht Monaten, die von PRIMUNDUS für sechs Monate, die von PREO und dem Energieversorger im Jahresvergleich.</p>
          <p>Am stärksten bremsen Änderungen, die nicht live gehen können. Beim Energieversorger waren die technischen Korrekturen der einfache Teil. Die eigentliche Hürde war die Freigabe in einem börsennotierten, regulierten Konzern, und das Tempo bestimmte die langsamste Freigabe. Wer Ihnen Seite 1 in wenigen Wochen verspricht, flunkert entweder oder geht ein Risiko ein.</p>
          <h2>Wann SEO der falsche Kanal ist</h2>
          <p>Das sagen wir Ihnen lieber vor Vertragsbeginn als nach sechs Monaten. SEO ist wahrscheinlich nicht die richtige erste Investition, wenn:</p>
          <ul>
            <li><strong>Sie in den nächsten Wochen Anfragen brauchen.</strong> Bezahlte Suche kann wenige Tage nach dem Start Leads bringen, wenn das Konto sauber aufgesetzt ist. SEO kann das nicht. Starten Sie mit <a href="/de/services/google-ads/">Google Ads</a> und bauen Sie die organische Suche parallel auf.</li>
            <li><strong>Ihre Saison beginnt, bevor Inhalte ranken können.</strong> Rankings müssen stehen, bevor die Nachfrage ihren Höhepunkt erreicht. Ist die Hauptsaison zwei Monate entfernt, arbeitet SEO für die Saison im nächsten Jahr.</li>
            <li><strong>Noch niemand nach Ihrem Angebot sucht und Sie sich nicht auf ein Jahr Content festlegen können.</strong> Dann muss der Content den Markt erst aufklären. So wurde die Kategorie von PREO erschlossen, und die Ergebnisse dort messen wir im Jahresvergleich.</li>
            <li><strong>Niemand die Website ändern kann.</strong> Wenn jede Änderung ein Quartal bis zur Freigabe braucht, planen Sie mit diesem Tempo oder klären Sie zuerst den Prozess.</li>
            <li><strong>Die Website selbst kaputt ist.</strong> Wenn Formulare versagen oder Seiten unter Last einbrechen, reparieren Sie zuerst die Plattform, bevor Sie SEO obendrauf bezahlen.</li>
          </ul>
          <p>Oft lautet die Antwort: beides. Paid für die Nachfrage, die es heute gibt, organisch für die Marge der nächsten zwei Jahre. Welcher Fall auf Sie zutrifft, sagen wir Ihnen im ersten Gespräch.</p>
          <h2>SEO und KI-Suche</h2>
          <p>ChatGPT, Perplexity, Gemini und Googles AI Overviews stützen sich auf weitgehend dieselben Grundlagen: crawlbare Seiten, klare Fakten, strukturierte Daten und ein im Netz einheitliches Bild Ihrer Marke. Das technische Audit oben hilft auch dort. Was SEO nicht abdeckt: zu prüfen, was diese KI-Systeme tatsächlich über Ihre Marke sagen, und es zu korrigieren. Das ist ein eigenes Programm, siehe <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a> und <a href="/de/blog/what-is-generative-engine-optimisation/">Was ist Generative Engine Optimisation (GEO)?</a>.</p>
          <h2>Was es kostet</h2>
          <p>Eine feste Monatspauschale, vorab vereinbart und am Umfang ausgerichtet: wie viele Sprachen, wie groß die Website ist und wie viel Content wir produzieren. Übliche Retainer liegen bei 1.500–5.000 € im Monat. Nie ein Prozentsatz Ihres Mediabudgets. Mindestlaufzeit: drei Monate, danach monatlich kündbar. Warum wir so abrechnen: <a href="/de/blog/agency-pricing-honest/">Warum wir Festpreise berechnen</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Wie lange dauert es, bis SEO Ergebnisse zeigt?', a: 'Technische Korrekturen können innerhalb weniger Wochen etwas bewegen. Content-Programme brauchen Monate, bis sie wirken, und stabiles organisches Wachstum braucht noch länger. Unsere Fallstudien messen nach acht Monaten (LEDXpress), über sechs Monate (PRIMUNDUS) und im Jahresvergleich (PREO). Wer Seite 1 in wenigen Wochen verspricht, flunkert entweder oder geht ein Risiko ein.' },
        { q: 'Was macht eine SEO-Agentur eigentlich jeden Monat?', a: 'Bei uns führt eine erfahrene SEO-Leitung das Programm und arbeitet jede Woche mit Ihrem Team. Technische Korrekturen und Inhalte laufen über einen Backlog, den Sie einsehen können. Jeden Monat bekommen Sie einen schriftlichen Bericht: was umgesetzt wurde, was sich bewegt hat, was als Nächstes kommt. Jedes Quartal folgt ein Gespräch, das die organischen Ergebnisse mit dem Umsatz verbindet.' },
        { q: 'Was kostet SEO bei pmax?', a: 'Eine feste Monatspauschale, vorab vereinbart und am Umfang ausgerichtet: Zahl der Sprachen, Größe der Website und Menge an Content. Übliche Retainer liegen bei 1.500–5.000 € im Monat, einen Prozentsatz des Mediabudgets berechnen wir nie. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar.' },
        { q: 'Machen Sie SEO auf Deutsch, Englisch und Spanisch?', a: 'Ja. Unsere eigene Website läuft in allen drei Sprachen. Wir bauen pro Sprache eine eigene Seite mit korrektem hreflang, und jede Version wird von Muttersprachlern geschrieben oder redigiert. Rankings messen wir getrennt nach Sprachmarkt, weil Google nicht immer die erwartete Sprachversion zeigt. In unserem eigenen Check aus Spanien lieferten englische Suchen überwiegend unsere spanischen Seiten.' },
        { q: 'Kaufen Sie Links?', a: 'Nein. Links verdienen wir über Digital PR, Partnerschaften und zitierwürdige Inhalte. Gekaufte Links und private Blognetzwerke sind der schnellste Weg, Monate an Arbeit beim nächsten Core Update zu verlieren.' },
        { q: 'Wie messen Sie SEO-Erfolg?', a: 'Auf drei Ebenen, jeden Monat. Rankings sind ein Frühindikator und werden getrennt nach Sprachmarkt gemessen. Traffic und seine Qualität kommen aus Search Console und Analytics. Anfragen, Pipeline und Umsatz aus der organischen Suche sind das eigentliche Ziel.' },
        { q: 'Wann ist SEO die falsche Investition?', a: 'Wenn Sie in wenigen Wochen Anfragen brauchen, wenn Ihre Saison beginnt, bevor Inhalte ranken können, oder wenn niemand die Website ändern kann. Dann empfehlen wir zuerst bezahlte Suche oder die Reparatur der Website, und das sagen wir im ersten Gespräch.' },
      ],
      relatedCase: { slug: 'ledxpress', variant: 'is-mint', title: 'LEDXpress — +365 % Umsatz durch SEO in acht Monaten' },
    },
    'conversion-design': {
      metaTitle: 'CRO-Agentur: Landingpages, Formulare, Checkouts | pmax',
      metaDesc: 'Landingpages, Buchungsstrecken, Formulare, Checkouts: Wir finden, wo Käufer abspringen, beheben es vor mehr Traffic und testen, wo der Traffic reicht.',
      headline: <>Conversion Design <em>(CRO)</em>.</>,
      deck: 'Landingpages, Buchungsstrecken, Formulare und Checkouts. Wir finden, wo kaufbereite Besucher abspringen, beheben das, bevor Sie mehr für Traffic ausgeben, und testen per A/B-Test nur dort, wo Ihr Traffic für ein belastbares Ergebnis reicht. Gebaut in WordPress, Shopify oder als individueller HTML-Build, dokumentiert und so übergeben, dass Ihr Team selbst weiterarbeiten kann.',
      stats: [
        { num: '+183 %', label: 'Klicks auf die Telefonnummer im Vorjahresvergleich bei Unisono Luxury Homes, nach einem Website-Neuaufbau parallel zu SEO und bezahlter Suche' },
        { num: '+59 %', label: 'Conversion Rate (1,45 % → 2,30 %) bei LEDXpress, in einem SEO-Programm, das alle Kategorie- und wichtigen Landingpages neu geschrieben hat' },
        { num: 'Getestet', label: 'wird nur, wo Ihr Traffic ein Ergebnis erreichen kann. Sonst beheben wir, was eindeutig kaputt ist, und sagen Ihnen das' },
        { num: 'Ihres', label: 'Seiten in Ihrem CMS, auf Ihren Namen, mit übergebener Dokumentation' },
      ],
      prose: (
        <>
          <p>Den meisten Werbekonten, die wir prüfen sollen, fehlt es nicht an Traffic. Sie verlieren den Besucher nach dem Klick: eine Landingpage, die nicht zur Anzeige passt, ein Formular, das zu früh zu viel verlangt, eine Buchungsstrecke, die auf dem Smartphone hakt, ein Checkout, der im letzten Schritt noch Kosten aufschlägt. Jeder Euro, den Sie in Medien stecken, läuft durch diese Seiten. Sie zu reparieren bringt deshalb oft mehr, als das Budget zu erhöhen.</p>
          <p>Conversion Design nennen wir diese Arbeit: herausfinden, wo kaufbereite Besucher abspringen, das beheben und Änderungen dort testen, wo genug Traffic vorhanden ist, um einen echten Unterschied von Zufall zu trennen. Hier steht, wie wir dabei vorgehen, womit wir bauen, was Sie bekommen und wann wir Ihnen raten würden, das Geld anders auszugeben.</p>

          <h2>Für wen das ist</h2>
          <ul>
            <li><strong>Unternehmen, die bereits für Traffic bezahlen</strong>, über <a href="/de/services/google-ads/">Google Ads</a>, Microsoft Ads oder <a href="/de/services/paid-social/">Paid Social</a>, und bei denen die Landingpage entscheidet, was ein Klick wert ist.</li>
            <li><strong>Unternehmen, die Anfragen gewinnen wollen</strong>, mit Anfrage-, Angebots- oder Bewertungsformularen. Die Aufgabe: Die Richtigen sollen das Formular abschließen, die Falschen früh aussteigen.</li>
            <li><strong>Hotels, Ferienvermietungen, Charter und Erlebnisanbieter</strong> mit Buchungsstrecke. Wer auf Ihrer Seite aufgibt, bucht denselben Aufenthalt oft über ein Portal. Mehr dazu in <a href="/de/blog/hotel-direct-bookings/">mehr Direktbuchungen für Hotels</a>.</li>
            <li><strong>Onlineshops</strong> mit Produktseiten und Checkout, vor allem, wenn sie in mehreren Ländern oder Sprachen verkaufen.</li>
            <li><strong>Unternehmen, bei denen der Anruf zählt</strong>, nicht das Formular.</li>
          </ul>
          <p>Wir arbeiten auf Deutsch, Englisch und Spanisch, von Calvià auf Mallorca aus, für Kunden in ganz Europa und darüber hinaus.</p>

          <h2>Was wir meistens finden</h2>
          <ul>
            <li><strong>Die Anzeige verspricht etwas anderes als die Seite.</strong> Eine Suche nach einer bestimmten Leistung landet auf der Startseite, oder das Angebot aus der Anzeige taucht auf der Seite gar nicht auf.</li>
            <li><strong>Formulare, die alles auf einmal wollen.</strong> Felder, die der Vertrieb nie nutzt, eine Pflicht-Telefonnummer, ein CAPTCHA, das auf dem Smartphone scheitert, eine Fehlermeldung, die alle Eingaben löscht.</li>
            <li><strong>Telefonnummern, die man nicht antippen kann.</strong> Bei Dienstleistern ist der Anruf oft die eigentliche Conversion. Trotzdem steht die Nummer im Footer, manchmal als Bild, und niemand misst den Klick darauf.</li>
            <li><strong>Mobil als Nachgedanke.</strong> Am Desktop entworfene Seiten schieben die Handlungsaufforderung auf dem Smartphone mehrere Bildschirme nach unten. Genau dort kommt aber der Großteil des Paid-Social-Traffics an.</li>
            <li><strong>Langsame Seiten.</strong> Große Bilder, Slider, Chat-Widgets und ein Stapel Tracking-Skripte, die vor dem Inhalt laden. Die Core Web Vitals echter Besucher zeigen meist direkt auf die Ursache.</li>
            <li><strong>Checkouts mit Überraschungen.</strong> Versandkosten erst im letzten Schritt, Zwang zum Kundenkonto oder eine Zahlungsart, die Käufer in einem Ihrer Märkte erwarten und nicht finden.</li>
            <li><strong>Formulare, die still scheitern.</strong> Auf der alten Website von <a href="/de/cases/unisono/">Unisono</a> brach die Formularverarbeitung unter Last zusammen, und Anfragen gingen verloren, ohne dass es jemand merkte. Das behebt kein Redesign und kein Test. Man muss es finden.</li>
            <li><strong>Keine Messung der Zwischenschritte.</strong> Das Konto weiß, wie viele Menschen konvertiert haben, aber nicht, wo die anderen ausgestiegen sind.</li>
          </ul>
          <p>Das meiste davon ist günstig zu beheben, sobald jemand hinsieht. Schwierig ist, die Seiten so zu betrachten wie ein Käufer: auf dem Smartphone, in seiner Sprache, mit der Anzeige im Kopf, die er gerade angeklickt hat.</p>

          <h2>Wie wir arbeiten</h2>
          <h3>1. Zuhören und die Messung prüfen</h3>
          <p>Wir beginnen bei den Menschen, die verkaufen: Welche Anfragen werden zu Kunden, welche Fragen kommen in jedem Gespräch, welche Einwände hören Sie immer wieder? Danach prüfen wir, ob jeder Schritt im Funnel gemessen wird. Sieht das Tracking nicht, wo Besucher aussteigen, reparieren wir das zuerst, im Rahmen dieser Arbeit oder über unseren Bereich <a href="/de/services/analytics/">Analytics &amp; Tracking</a>. Ohne saubere Messung ist jede spätere Entscheidung geraten.</p>
          <h3>2. Diagnose</h3>
          <p>Wir werten Funnel-Schritte in GA4 aus, Formularanalysen (an welchem Feld Besucher aufgeben), Session-Aufzeichnungen und Heatmaps in Microsoft Clarity oder Hotjar, Core Web Vitals aus echten Nutzerdaten sowie die Suchbegriffe und Anzeigen, die Traffic auf die jeweilige Seite schicken. Wir sehen uns Aufzeichnungen echter Besuche an, auf dem Smartphone und in jeder Sprache, in der Sie verkaufen. Wo es hilft, fragen wir Ihre Kunden direkt: eine kurze Umfrage nach Kauf oder Anfrage oder ein paar Gespräche mit Käufern darüber, was sie fast abgehalten hätte.</p>
          <p>Sie bekommen eine schriftliche Diagnose: wo Käufer abspringen, welche Belege es für die Ursache gibt, und eine Liste von Korrekturen, sortiert danach, wie viel Traffic und Umsatz über die jeweilige Seite läuft. Jede Korrektur ist gekennzeichnet als eindeutiger Fehler, bewährte Praxis oder Hypothese, die einen Test braucht. So wissen Sie, worauf jede Empfehlung beruht.</p>
          <h3>3. Beheben, was eindeutig kaputt ist</h3>
          <p>Defekte Formulare, fehlendes Tap-to-Call, nicht gemessene Schritte, langsame Templates, Fehlermeldungen, die Eingaben löschen. Dafür braucht es keinen A/B-Test, sondern eine Reparatur, und die kommt zuerst.</p>
          <h3>4. Gestalten und bauen</h3>
          <p>Landingpages, mehrstufige Formulare, Anfrage- und Buchungsstrecken, Produktseiten und Verbesserungen im Checkout. Wir bauen in Ihrem CMS, damit Ihr Team die Seiten nach dem Start selbst bearbeiten kann. Die meisten unserer Builds laufen auf WordPress, einige auf Shopify, und manche sind individuelle HTML-Builds, wenn Geschwindigkeit und Kontrolle wichtiger sind als ein Page Builder. Läuft Ihre Website auf einem anderen System, arbeiten wir mit Ihren Entwicklern und übergeben Entwürfe, Texte und eine schriftliche Spezifikation.</p>
          <h3>5. Testen, wo der Traffic reicht</h3>
          <p>Ein A/B-Test braucht genug Conversions pro Variante, um einen echten Unterschied vom Zufall zu trennen. Bevor ein Test startet, rechnen wir aus, ob Ihr Traffic in vertretbarer Zeit ein Ergebnis erreichen kann. Wenn ja, halten wir Hypothese, primäre Kennzahl, den kleinsten Effekt, der sich lohnt, und die nötige Stichprobe schriftlich fest. Einen Test brechen wir nicht ab, nur weil eine Variante nach ein paar Tagen vorne liegt. Das Testing-Tool wählen wir je Website, zum Beispiel VWO, AB Tasty oder eine serverseitige Lösung.</p>
          <p>Reicht Ihr Traffic für einen validen Test nicht, sagen wir das. Dann arbeiten wir mit qualitativen Belegen und Vorher-nachher-Vergleichen, und der Bericht sagt klar, dass das schwächere Evidenz ist als ein kontrollierter Test.</p>
          <h3>6. Dokumentieren und übergeben</h3>
          <p>Jeder Test kommt in ein Test-Log, auch die verlorenen, mit dem, was wir erwartet haben, und dem, was passiert ist. Templates und Bausteine werden dokumentiert, damit Ihr Team die nächste Seite ohne uns bauen kann.</p>

          <h2>Landingpages für bezahlten Traffic</h2>
          <ul>
            <li><strong>Eine Seite pro Suchabsicht.</strong> Wer eine Notfallreparatur sucht, braucht eine andere Seite als jemand, der Wartungsverträge vergleicht, auch wenn beide beim selben Unternehmen kaufen.</li>
            <li><strong>Botschaft aus einem Guss.</strong> Die Überschrift greift das Versprechen der Anzeige oder den Suchbegriff auf. Nennt die Anzeige ein Angebot, steht es auf der Seite ganz oben.</li>
            <li><strong>Eine Hauptaktion.</strong> Anrufen, anfragen, buchen oder kaufen. Alles andere tritt zurück.</li>
            <li><strong>Belege direkt an der Entscheidung.</strong> Bewertungen, Garantien, Lieferung und Rückgabe, Preise, wenn Sie sie veröffentlichen, und Antworten auf die Einwände, die Ihr Vertrieb am häufigsten hört.</li>
            <li><strong>In jeder Sprache eigens geschrieben.</strong> Deutsche und spanische Besucher bekommen Seiten in ihrer Sprache, keine maschinelle Übersetzung der englischen Seite.</li>
            <li><strong>Indexierung je Seite entschieden.</strong> Manche Kampagnenseiten sollen ranken, andere doppeln Ihre SEO-Seiten und bleiben besser aus dem Index. Das entscheiden wir mit Blick auf Ihr <a href="/de/services/seo/">SEO</a>.</li>
          </ul>
          <p>Bei Google Ads ist die Nutzererfahrung mit der Landingpage einer der Bestandteile des Qualitätsfaktors. Eine bessere Seite kann also auch Ihren Klickpreis senken. Bei Paid Social muss die Seite die Geschichte weitererzählen, die die Anzeige begonnen hat, im selben Ton und mit demselben Angebot.</p>

          <h2>Formulare und Buchungsstrecken</h2>
          <ul>
            <li><strong>Nur die Felder, die der Vertrieb wirklich nutzt.</strong> Jedes zusätzliche Feld kostet Abschlüsse. Qualifizierungsfragen bleiben nur, wo sie Ihrem Team Zeit sparen.</li>
            <li><strong>Mehrstufig, wo es hilft.</strong> Bei längeren Formularen kommen einfache Fragen zuerst und die Kontaktdaten zuletzt. Das funktioniert oft besser als ein langes Formular, aber nicht immer. Deshalb testen wir es, wo der Traffic reicht.</li>
            <li><strong>Mobile Details.</strong> Die passende Tastatur für Telefon- und E-Mail-Felder, Autofill, große Schaltflächen, Prüfung direkt bei der Eingabe und Fehlermeldungen, die das Eingegebene stehen lassen.</li>
            <li><strong>Spamschutz, der keine Menschen aussperrt.</strong> Unsichtbare Prüfungen und serverseitige Filter zuerst, eine sichtbare Abfrage nur, wenn nötig.</li>
            <li><strong>Jeder Schritt gemessen.</strong> Jeder Schritt und der Abschluss werden mit Wert erfasst, und der Lead geht mit seiner Klick-ID in Ihr CRM. So lernen Google, Meta und Microsoft, welche Anfragen zu Kunden wurden. Mehr dazu in <a href="/de/blog/crm-conversion-imports/">Offline-Conversions aus dem CRM</a>.</li>
            <li><strong>Eine Bestätigung, die „Wie geht es weiter?“ beantwortet.</strong> Wer sich meldet und wie, oder worauf sich der Gast als Nächstes einstellen kann.</li>
          </ul>

          <h2>Checkouts und Produktseiten</h2>
          <p>Bei Onlineshops sind die Fragen einfacher und das Geld ist näher. Sieht der Käufer die Gesamtkosten vor dem letzten Schritt? Kann er als Gast bestellen? Gibt es in jedem Markt die Zahlungsarten, die dort erwartet werden? Stehen Lieferung und Rückgabe neben dem Kaufen-Button? Stimmen Preis und Verfügbarkeit auf der Seite mit dem überein, was Google Shopping gezeigt hat, sodass Anzeige, Produktseite und Checkout dasselbe sagen?</p>
          <p>Die Produktdaten zählen so viel wie das Design. Sind Titel, Bilder und Attribute im Merchant-Center-Feed dünn, sind die Anzeigen schwach, bevor überhaupt jemand die Seite erreicht. Diese Arbeit überschneidet sich mit <a href="/de/google-ads-agentur-ecommerce/">Google Ads für E-Commerce</a>, und wir behandeln Seite und Feed als eine Aufgabe.</p>

          <h2>Ladezeit und Barrierefreiheit</h2>
          <p>Core Web Vitals prüfen wir mit Daten echter Besucher, nicht nur mit einem Labortest auf einem schnellen Laptop. Dann entfernen wir, was die Seite bremst: überdimensionierte Bilder, ungenutzte Skripte, überflüssige Widgets von Drittanbietern, Tracking-Tags, die vor dem Inhalt laden. Der Umzug der Tags auf <a href="/de/blog/tracking-setup-guide/">serverseitiges Tagging</a> hilft oft, weil im Browser weniger Skripte laufen.</p>
          <p>Wir bauen mit WCAG 2.1 AA als Zielmarke: ausreichender Kontrast, Bedienung per Tastatur, beschriftete Formularfelder, Fehlermeldungen, die Screenreader vorlesen können, und Alternativtexte, die das Wesentliche beschreiben. Seit Juni 2025 gilt der European Accessibility Act für viele Onlineshops und Dienstleistungen für Verbraucher in der EU. Wir bauen mit Blick darauf und zeigen Ihnen, wo Ihre jetzigen Seiten Lücken haben. Ob und wie das Gesetz für Ihr Unternehmen gilt, klären Sie bitte mit Ihrer Rechtsberatung; Rechtsberatung leisten wir nicht.</p>

          <h2>Aktuelle Builds</h2>
          <p>Zwei Websites, die wir gebaut haben, sind im Dezember 2026 live gegangen. Beide Kunden haben der Nennung zugestimmt, und beide sind zu neu für Ergebnisse. Deshalb nennen wir keine. Ansehen können Sie sie trotzdem.</p>
          <ul>
            <li><strong>Mobile Tyre World</strong> (<a href="https://mobiletyreworld.com/" target="_blank" rel="noopener noreferrer">mobiletyreworld.com</a>), ein mobiler Reifenservice in Sydney, rund um die Uhr erreichbar. Wir haben die Website von Duda auf einen individuellen HTML-Build umgezogen. Sie ist auf Anrufe ausgelegt: Die Telefonnummer ist auf jeder Seite die Hauptaktion, und Traffic aus Google Ads landet auf Seiten, die für die jeweiligen Suchanfragen geschrieben sind.</li>
            <li><strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">nielsenhouse.co.uk/shop</a>), Certified QLOCKTWO Expert in Windermere. Wir haben den Shop neben der bestehenden WordPress-Website individuell gebaut, mit Stripe-Checkout und 38 Produkten, einem Google-Merchant-Center-Feed und Tracking ab dem ersten Tag. Das Tracking-Setup beschreiben wir auf unserer Seite <a href="/de/services/analytics/">Analytics &amp; Tracking</a>.</li>
          </ul>

          <h2>Ergebnisse, bei denen Conversion-Arbeit Teil des Programms war</h2>
          <p>In diesen Fällen waren die Seiten ein Teil umfassenderer Arbeit. Wir schreiben die Zahlen deshalb nicht allein dem Conversion Design zu.</p>
          <ul>
            <li><strong><a href="/de/cases/unisono/">Unisono Luxury Homes</a></strong>, eine Villenmarke auf Mallorca: Wir haben die Website auf einer schnelleren technischen Basis neu aufgebaut und das Design beibehalten, die Telefonnummer auf jeder Seite sichtbar ganz oben platziert, die Anfrageformulare als mehrstufige Formulare neu gebaut, die zuverlässig absenden, und die Sprachumschaltung repariert. Zusammen mit SEO, Google Ads und Microsoft Ads stiegen die Klicks auf die Telefonnummer im Vorjahresvergleich um 183 %.</li>
            <li><strong><a href="/de/cases/ledxpress/">LEDXpress</a></strong>, ein Onlineshop für LED-Beleuchtung: Im Rahmen eines SEO-Programms wurden alle Kategorie- und wichtigen Landingpages auf Kaufabsicht hin neu geschrieben und die Templates schneller gemacht. Die Conversion Rate stieg innerhalb von acht Monaten von 1,45 % auf 2,30 % (+59 %).</li>
            <li><strong><a href="/de/cases/imero/">IMERO e-label</a></strong>, ein SaaS-Produkt: Die Landingpages wurden mobil zuerst und mit klaren Handlungsaufforderungen neu gebaut, als Teil eines Google-Ads-Neuaufbaus, der die Anmeldungen im Vorjahresvergleich um 307 % steigerte.</li>
          </ul>

          <h2>Wann wir abraten</h2>
          <ul>
            <li><strong>Das Angebot ist das Problem.</strong> Passen Preis, Produkt oder Verfügbarkeit nicht zu den Käufern, ändert eine bessere Seite daran nichts. Das sagen wir Ihnen.</li>
            <li><strong>Der Traffic ist der falsche.</strong> Bringen die Kampagnen Menschen, die nie kaufen wollten, kommt zuerst das Targeting. Eine Seite kann keinen Fehlgriff konvertieren.</li>
            <li><strong>Das Tracking sieht keine Conversions.</strong> Dann kann niemand sagen, ob eine Änderung geholfen hat. Das kommt zuerst.</li>
            <li><strong>Für ein Testprogramm fehlt der Traffic.</strong> Fehler zu beheben lohnt sich trotzdem. Monatelang für A/B-Tests zu zahlen, die kein Ergebnis erreichen können, nicht.</li>
            <li><strong>Niemand kann Änderungen live bringen.</strong> Braucht jede Änderung ein Quartal Freigaben, planen Sie mit diesem Tempo oder reparieren Sie zuerst den Prozess.</li>
            <li><strong>Sie wollen einen neuen Look um seiner selbst willen.</strong> Ein Redesign ist keine Conversion-Strategie. Bei Unisono haben wir das Design behalten und ersetzt, was darunter lag.</li>
          </ul>

          <h2>Was Sie bekommen</h2>
          <ul>
            <li><strong>Eine schriftliche Diagnose</strong> mit Korrekturen, sortiert nach dem Umsatz, um den es geht, und gekennzeichnet nach der Evidenz dahinter.</li>
            <li><strong>Gestaltete und gebaute Seiten, Formulare und Checkouts</strong> in Ihrem CMS, geprüft auf echten Smartphones und in jeder Sprache, in der Sie verkaufen.</li>
            <li><strong>Einen Testplan und ein Test-Log</strong>, wo Ihr Traffic Tests zulässt. Verlorene Tests werden so sorgfältig festgehalten wie gewonnene.</li>
            <li><strong>Eine schriftliche Notiz noch am selben Arbeitstag</strong> zu jeder wesentlichen Änderung (eine Seite geht live, ein Test startet oder endet), alle in einem gemeinsamen Änderungsprotokoll, das Sie jederzeit einsehen können, dazu alle zwei Wochen eine kurze Statusnotiz zusätzlich zum Monatsbericht. <a href="/de/erfahrungen/">Warum wir so arbeiten</a>.</li>
            <li><strong>Alles auf Ihren Namen.</strong> Ihr CMS, Ihr Konto im Testing-Tool, Ihr Analytics. Templates und Dokumentation werden übergeben, nichts hängt an uns.</li>
            <li><strong>Ein Team für Seite und Traffic.</strong> pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Wer die Seite baut, sieht also auch, was die Anzeigen versprechen und was die Klicks kosten.</li>
          </ul>

          <h2>Was es kostet</h2>
          <p>Ein festes Monatshonorar, vor dem Start vereinbart, je nach Umfang zwischen 1.500 und 5.000 € im Monat. Nie ein Prozentsatz Ihres Werbebudgets. Viele Kunden verbinden Conversion Design mit Google Ads oder Paid Social in einem Retainer, weil Seite und Traffic am besten funktionieren, wenn ein Team für beides verantwortlich ist. Unsere Angebote rechnen wir auf Basis eines Tagessatzes von 700 €, damit Sie sehen, wie viel Zeit ein Honorar kauft. Mindestlaufzeit: drei Monate, danach monatlich kündbar. Details und Fragen für den Agenturvergleich: <a href="/de/preise/">Preise</a>.</p>

          <h2>So fangen wir an</h2>
          <p>Schicken Sie uns die Seite, die den meisten bezahlten Traffic bekommt, und Lesezugriff auf Ihr Analytics. Sie bekommen eine einseitige Diagnose mit den drei größten Lecks, die wir sehen. Kostenlos, ohne Präsentation. Arbeiten wir danach zusammen, hören wir zuerst Ihrem Vertrieb zu, bevor wir eine einzige Seite anfassen. Wer vorher selbst prüfen möchte: unsere <a href="/de/blog/conversion-rate-optimisation-checklist/">Checkliste zur Conversion-Optimierung</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Was umfasst Conversion Design?', a: 'Wir finden heraus, wo Käufer zwischen Klick und Kauf abspringen, und beheben das: Landingpages, Anfrage- und Buchungsformulare, Produktseiten und Checkouts. Am Anfang steht eine schriftliche Diagnose, danach folgen Korrekturen und neue Seiten in Ihrem CMS, und A/B-Tests dort, wo Ihr Traffic für ein Ergebnis reicht.' },
        { q: 'Wie viel Traffic brauchen wir für A/B-Tests?', a: 'Genug Conversions pro Variante, um einen echten Unterschied vom Zufall zu trennen. Vor jedem Test berechnen wir die nötige Stichprobe und ob Ihr Traffic sie in vertretbarer Zeit erreicht. Wenn nicht, sagen wir das, beheben die eindeutigen Fehler ohne Test und kennzeichnen jeden Vorher-nachher-Vergleich als schwächere Evidenz.' },
        { q: 'Welche Tools setzen Sie ein?', a: 'GA4 für die Funnel-Schritte, Microsoft Clarity oder Hotjar für Session-Aufzeichnungen und Heatmaps, Core Web Vitals aus echten Nutzerdaten für die Ladezeit. Für A/B-Tests wählen wir je Website, zum Beispiel VWO, AB Tasty oder eine serverseitige Lösung. Wir bauen meist in WordPress, teils in Shopify und individuell in HTML, wenn Geschwindigkeit und Kontrolle zählen. Bei anderen Systemen arbeiten wir mit Ihren Entwicklern.' },
        { q: 'Brauchen wir eine neue Website?', a: 'Meistens nicht. Der größte Teil des Gewinns kommt aus Korrekturen an einzelnen Seiten, Formularen und Schritten Ihrer bestehenden Website. Einen Neuaufbau empfehlen wir nur, wenn die Plattform selbst bremst, wie bei Unisono. Dort haben wir das Design behalten und die Technik darunter ersetzt.' },
        { q: 'Kümmern Sie sich um Barrierefreiheit?', a: 'Ja. Wir bauen mit WCAG 2.1 AA als Zielmarke: Kontrast, Tastaturbedienung, beschriftete Formularfelder und verständliche Fehlermeldungen. Seit Juni 2025 gilt der European Accessibility Act für viele Onlineshops und Verbraucherdienste in der EU, und wir bauen mit Blick darauf. Ob er für Ihr Unternehmen gilt, klären Sie bitte mit Ihrer Rechtsberatung; Rechtsberatung leisten wir nicht.' },
        { q: 'Wie entscheiden Sie, ob ein Test gewonnen hat?', a: 'Hypothese, primäre Kennzahl und Stichprobengröße stehen schriftlich fest, bevor der Test startet, und wir brechen ihn nicht ab, nur weil eine Variante vorne liegt. Das Ergebnis berichten wir mit seiner Unsicherheit. Verlorene Tests kommen ebenfalls ins Test-Log, denn zu wissen, was bei Ihren Käufern nicht funktioniert, ist fast genauso viel wert.' },
        { q: 'Was kostet Conversion Design?', a: 'Ein festes Monatshonorar, vor dem Start vereinbart, je nach Umfang zwischen 1.500 und 5.000 € im Monat, nie ein Prozentsatz des Werbebudgets. Oft ist es mit Google Ads oder Paid Social in einem Retainer verbunden. Unsere Angebote rechnen wir auf Basis unseres Tagessatzes von 700 €. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar.' },
        { q: 'Betreuen Sie auch die Anzeigen, die Traffic auf die Seiten bringen?', a: 'Ja, wenn Sie möchten. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, und Seite und Traffic gemeinsam zu steuern bringt meist am meisten. Wird Ihr Mediabudget von einer anderen Agentur betreut, arbeiten wir mit ihr zusammen und teilen, was wir finden.' },
        { q: 'Wem gehören die Seiten und die Daten?', a: 'Ihnen. Die Seiten liegen in Ihrem CMS, Testing-Tools und Analytics laufen in Ihren Konten, Templates und Dokumentation werden übergeben. Wenn wir die Zusammenarbeit beenden, bleibt alles bei Ihnen.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes — Website-Neuaufbau mit SEO und bezahlter Suche, +183 % Klicks auf die Telefonnummer' },
    },
    'analytics': {
      metaTitle: 'Analytics & Tracking: GA4, Server-side, Consent Mode | pmax',
      metaDesc: 'GA4, serverseitiges Tagging, Consent Mode v2, Conversion-APIs und CRM-Importe, damit Werbeplattformen aus echten Kunden lernen. Auf Ihren Namen.',
      headline: <>Analytics &amp;<br />Tracking.</>,
      deck: 'Serverseitiges Tagging, Consent Mode v2, Conversion-APIs, Offline-Conversions aus dem CRM und ein sauber eingerichtetes GA4, damit Google, Meta und Microsoft aus echten Kunden lernen statt aus Seitenaufrufen. Alles bleibt auf Ihren Namen und ist dokumentiert, damit nichts an uns hängt.',
      stats: [
        { num: '2,2×', label: 'so viele Leads bei gleichem Budget, nachdem zuerst das Tracking auf echte Anfragen umgestellt und dann das Konto neu aufgebaut wurde — Schulungsanbieter, März–Juli 2026 vs. 2025' },
        { num: 'Server-side', label: 'Tagging auf Ihrer eigenen Subdomain, mit Consent Mode v2 und erweiterten Conversions' },
        { num: 'Ihr Name', label: 'jeder Container, jede Property und jedes Werbekonto bleibt Ihres, die Dokumentation wird übergeben' },
        { num: 'Partner', label: 'Google Partner, Meta Business Partner und Microsoft Advertising Partner' },
      ],
      prose: (
        <>
          <p>Google, Meta und Microsoft optimieren auf das, was Sie ihnen als Conversion melden. Melden Sie einen Seitenaufruf, finden die Plattformen mehr Seitenaufrufe. In einem <a href="/de/cases/schulungsanbieter-google-ads/">Konto eines Schulungsanbieters</a>, das wir übernommen haben, zählten Seitenaufrufe als Conversion, während manche echte Anfragen gar nicht erfasst wurden. Eine bundesweite Kampagne gab rund ein Viertel des Jahresbudgets für etwa 570 € pro Conversion aus, und das nach der geschönten Definition. Die Messung zu reparieren kam vor jeder Gebotsänderung.</p>
          <p>Genau das leistet dieser Bereich: Die Zahlen, aus denen Ihre Werbeplattformen lernen und mit denen Sie entscheiden, sollen echte Kunden beschreiben. Hier steht, was wir prüfen, was wir bauen, wie Einwilligung hineinpasst, was Sie bekommen und wo Tracking an Grenzen stößt.</p>

          <h2>Für wen das ist</h2>
          <ul>
            <li><strong>Werbetreibende auf Google Ads, Meta, Microsoft Ads, LinkedIn oder TikTok</strong>, deren Gebotsstrategie von Conversion-Daten abhängt, denen sie nicht ganz trauen.</li>
            <li><strong>Unternehmen, die Anfragen gewinnen wollen</strong> und bei denen das ausgefüllte Formular erst der Anfang ist. Die Plattformen sollen lernen, welche Leads zu Kunden wurden.</li>
            <li><strong>Onlineshops</strong>, bei denen GA4-E-Commerce-Events, Kauf-Conversions und Remarketing mit Produktfeed und tatsächlichen Bestellungen zusammenpassen müssen.</li>
            <li><strong>Unternehmen, die in der EU verkaufen</strong> und Einwilligungen sauber abbilden müssen, ohne jedes Signal von Menschen zu verlieren, die ablehnen.</li>
            <li><strong>Teams, die ein Tag-Setup geerbt haben</strong>, von einer früheren Agentur oder einem Entwickler, und nicht wissen, was wo feuert und wem es gehört.</li>
          </ul>

          <h2>Was wir meistens finden</h2>
          <ul>
            <li><strong>Conversions, die keine Kunden sind.</strong> Seitenaufrufe, Button-Klicks oder Besuche der Kontaktseite zählen als Conversion, und Smart Bidding wird sehr gut darin, das Falsche einzukaufen.</li>
            <li><strong>Doppelzählungen.</strong> Derselbe Kauf wird vom Google-Ads-Tag gezählt und noch einmal über einen GA4-Import, oder die Danke-Seite feuert bei jedem Neuladen erneut.</li>
            <li><strong>Einwilligung, die nicht wie gedacht funktioniert.</strong> Tags feuern, bevor der Besucher gewählt hat, oder ein Banner blockiert alles, auch die Einwilligungssignale, die Google zum Modellieren von Conversions braucht.</li>
            <li><strong>Conversions ohne Wert.</strong> Jeder Lead zählt gleich, und der Algorithmus kann eine wertvolle Anfrage nicht von einer billigen unterscheiden.</li>
            <li><strong>Zahlungs- und Buchungsschritte, die die Zuordnung zerreißen.</strong> Der Besucher wechselt zu einem Zahlungsanbieter oder einer externen Buchungsmaschine, kommt zurück, und der Verkauf wird dem Zahlungsanbieter zugeschrieben statt der Kampagne.</li>
            <li><strong>Aus dem CRM fließt nichts zurück.</strong> Die Klick-ID wird nie mit dem Lead gespeichert, also erfahren die Plattformen nie, welche Anfragen Umsatz gebracht haben.</li>
            <li><strong>Niemandem gehört der Container.</strong> Google Tag Manager, GA4 oder das Meta-Pixel liegen im Konto einer früheren Agentur, ohne Dokumentation.</li>
          </ul>

          <h2>Wie wir arbeiten</h2>
          <h3>1. Audit</h3>
          <p>Wir erfassen jeden Tag, jeden Trigger und jede Conversion-Aktion in Google Tag Manager, GA4, Google Ads, Meta, Microsoft Advertising und jeder weiteren Plattform, die Sie nutzen, und vergleichen das Gemeldete mit dem, was Ihr Shopsystem, Ihre Buchungsmaschine oder Ihr CRM erfasst hat. Sie bekommen eine schriftliche Liste: was kaputt ist, was doppelt zählt, was fehlt und was jedes Problem für Ihre Gebote bedeutet, sortiert nach dem Geld, um das es geht.</p>
          <h3>2. Festlegen, was zählt</h3>
          <p>Bevor wir etwas bauen, legen wir mit Ihnen fest, was eine Conversion ist (ein Kauf, eine qualifizierte Anfrage, ein gebuchter Termin, eine Anmeldung) und was jede wert ist. Daraus wird ein schriftlicher Messplan: jedes Event, sein Name, sein Wert, welche Plattform es bekommt und ob es zum Bieten oder nur für Berichte dient.</p>
          <h3>3. Aufbauen</h3>
          <p>Ein sauberer Web-Container in Google Tag Manager, ein serverseitiger Container auf einer Subdomain von Ihnen (meist <code>track.ihredomain.de</code>), Einwilligung über Ihre Consent-Management-Plattform, GA4 nach dem Messplan eingerichtet und in jeder Werbeplattform Conversion-Aktionen, die dazu passen. Schritt für Schritt in unserem <a href="/de/blog/tracking-setup-guide/">Leitfaden zum Tracking-Setup</a>.</p>
          <h3>4. Parallel laufen lassen, dann umstellen</h3>
          <p>Das neue Setup läuft neben dem alten, bis beide mit Ihren tatsächlichen Bestellungen oder Leads abgeglichen sind. Erst dann stellen wir die Gebotsziele um. Ändert sich, worauf eine Kampagne optimiert, beginnt Googles Lernphase von vorn. Deshalb machen wir diesen Schritt einmal und bewusst, und sagen Ihnen vorher, was er für Vorjahresvergleiche bedeutet.</p>
          <h3>5. Das CRM anbinden</h3>
          <p>Bei längeren Verkaufszyklen wird die Klick-ID mit jedem Lead gespeichert, und qualifizierte Leads und Abschlüsse gehen mit ihrem echten Wert an die Plattformen zurück (Details unten).</p>
          <h3>6. Dokumentieren und übergeben</h3>
          <p>Ein Datenverzeichnis aller Events und Parameter, ein Schaubild, welche Daten wohin fließen, und Zugriff auf alles auf Ihren Namen. Ihr Team oder die nächste Agentur kann es ohne uns pflegen.</p>

          <h2>Einwilligung und DSGVO</h2>
          <p>Die Einwilligung kommt zuerst, und serverseitiges Tagging ändert daran nichts. Wir richten Ihre Consent-Management-Plattform ein (zum Beispiel Cookiebot, Usercentrics oder OneTrust, oder die, die Sie bereits nutzen), sodass Tags auf die Entscheidung des Besuchers warten. Diese Entscheidung geben wir über Consent Mode v2 an Google weiter und über den Einwilligungsmodus des UET-Tags an Microsoft.</p>
          <ul>
            <li><strong>Consent Mode einfach oder erweitert.</strong> Im einfachen Modus laden Google-Tags erst, wenn eine Einwilligung vorliegt. Im erweiterten Modus laden sie und senden bei Ablehnung cookielose Pings ohne Kennungen, sodass Google einen Teil der fehlenden Conversions modellieren kann. Wir erklären die Abwägung, und Sie entscheiden mit Ihrer Datenschutzberatung.</li>
            <li><strong>Server-side umgeht keine Einwilligung.</strong> Der Server-Container beachtet denselben Einwilligungsstatus wie der Browser. Sein Vorteil ist Kontrolle: Sie bestimmen genau, welche Felder an welche Plattform gehen, und können entfernen, was diese nicht braucht.</li>
            <li><strong>Jeder Datenfluss dokumentiert.</strong> Welche Plattform was bekommt, gehasht oder nicht, unter welcher Einwilligung. Damit hat Ihr Datenschutzbeauftragter oder Ihre Rechtsberatung etwas Konkretes zu prüfen.</li>
          </ul>
          <p>Wir sind keine Juristen und leisten keine Rechtsberatung. Datenschutzerklärung, Rechtsgrundlage und Auftragsverarbeitungsverträge sind Sache Ihrer Rechtsberatung. Wir sorgen dafür, dass das technische Setup umsetzt, was dort entschieden wurde.</p>

          <h2>Serverseitiges Tagging</h2>
          <p>Statt dass das Skript jeder Plattform im Browser des Besuchers läuft, schickt der Browser Events an einen Server-Container auf Ihrer eigenen Subdomain, und dieser Server leitet sie an Google, Meta, Microsoft und die anderen weiter. Weniger Skripte im Browser helfen der Ladezeit. Daten, die im First-Party-Kontext gesendet werden, überstehen Browser-Einschränkungen besser. Und weil alles durch eine Stelle läuft, die Sie kontrollieren, können Sie personenbezogene Daten entfernen, die eine Plattform nicht braucht, bevor sie Ihr System verlassen.</p>
          <p>Der Server-Container läuft bei einem Cloud-Anbieter auf Ihren Namen, meist Google Cloud oder ein spezialisierter Hoster für serverseitiges Tagging. Die Kosten rechnet der Anbieter direkt mit Ihnen ab, und sie hängen von Ihrem Traffic ab. Wir schätzen sie mit Ihnen, bevor wir etwas einrichten. Nicht jede Website braucht das. Für eine kleine Website mit wenigen Conversions und einer Werbeplattform kann ein sauberes browserseitiges Setup mit Consent Mode und erweiterten Conversions genügen, und das sagen wir Ihnen dann auch.</p>

          <h2>Conversion-APIs und erweiterte Conversions</h2>
          <ul>
            <li><strong>Google:</strong> erweiterte Conversions, die mit Einwilligung gehashte E-Mail-Adressen oder Telefonnummern senden, sodass Google Conversions zuordnen kann, die sonst verloren gingen.</li>
            <li><strong>Meta:</strong> die Conversions API neben dem Pixel, mit Event-IDs, damit jedes Event einmal zählt und nicht doppelt.</li>
            <li><strong>Microsoft Advertising:</strong> das UET-Tag mit Einwilligungsmodus, erweiterte Conversions und Offline-Conversion-Importe.</li>
            <li><strong>LinkedIn und TikTok:</strong> die Conversions API von LinkedIn und die Events API von TikTok, wenn Sie diese Plattformen nutzen.</li>
          </ul>
          <p>pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, und wir richten all das in den Konten ein, die wir täglich betreuen. Das Tracking bauen also Leute, die damit bieten. Wie das bei <a href="/de/services/paid-social/">Paid Social</a> aussieht, steht auf der Seite dazu.</p>

          <h2>Conversions aus Ihrem CRM</h2>
          <p>Melden Sie einer Plattform das ausgefüllte Formular als Ziel, findet sie Ihnen die billigsten ausgefüllten Formulare. Bei längeren Verkaufszyklen schließen wir den Kreis:</p>
          <ol>
            <li>Die Klick-ID (gclid, gbraid oder wbraid bei Google, fbclid bei Meta, msclkid bei Microsoft, li_fat_id bei LinkedIn) wird mit der Anfrage erfasst und am Lead in Ihrem CRM gespeichert.</li>
            <li>Wird der Lead qualifiziert oder der Auftrag abgeschlossen, geht dieses Ereignis mit seinem echten Wert an die Plattform zurück, per geplantem Upload oder direkter Integration.</li>
            <li>Die Gebotsziele wechseln von „Formular abgeschickt“ zu „qualifizierter Lead“ oder „Kunde“, sobald genug dieser Ereignisse angekommen sind.</li>
          </ol>
          <p>Angebunden haben wir das bereits an HubSpot, Salesforce, Pipedrive, Zoho und Microsoft Dynamics, und an eigene Systeme über Webhooks oder eine API. Bei <a href="/de/cases/unisono/">Unisono</a> hat Google dadurch auf gebuchte Aufenthalte optimiert statt auf ausgefüllte Formulare. Die Methode im Detail: <a href="/de/blog/crm-conversion-imports/">Offline-Conversions aus dem CRM</a>.</p>

          <h2>Ein E-Commerce-Beispiel: Nielsen House</h2>
          <p><a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">Nielsen House</a>, Certified QLOCKTWO Expert in Windermere, hat seinen neuen Shop im Dezember 2026 gestartet. Wir haben den Shop neben der WordPress-Website gebaut, mit Stripe-Checkout, und die Messung vom ersten Tag an eingerichtet:</p>
          <ul>
            <li>Google Tag Manager mit Consent Mode v2.</li>
            <li>GA4-E-Commerce-Events durch den ganzen Funnel, von der Produktansicht bis zum Kauf.</li>
            <li>Kauf-Conversions in Google Ads mit erweiterten Conversions.</li>
            <li>Ein Google-Merchant-Center-Feed für alle 38 Produkte, mit Produkt-IDs, die zum Tracking passen, damit dynamisches Remarketing die Produkte zeigt, die sich jemand tatsächlich angesehen hat.</li>
          </ul>
          <p>Der Shop ist zu neu für Ergebnisse, und wir nennen keine. Wir zeigen ihn, weil es ein vollständiges Setup ist, das Sie sich ansehen können, gebaut vor dem ersten Euro Werbebudget.</p>

          <h2>Berichte, mit denen Sie arbeiten können</h2>
          <p>GA4 wird auf Ihr Geschäft zugeschnitten: Events nach dem Messplan benannt, Schlüsselereignisse, die zu dem passen, worauf geboten wird, interner Traffic und Zahlungsanbieter ausgeschlossen, domainübergreifendes Tracking, wo Buchungsmaschine oder Shop auf einer anderen Domain liegen. Typische Fehler beschreiben wir in <a href="/de/blog/ga4-mistakes/">GA4-Fehler, die wir am häufigsten beheben</a>.</p>
          <p>Darauf setzt ein Dashboard auf (oft in Looker Studio), gebaut auf den vereinbarten Definitionen, mit Brand und Non-Brand getrennt und den Plattformzahlen neben Ihren eigenen. Einmal im Monat vergleichen wir, was die Plattformen melden, mit dem, was Ihr Shopsystem oder CRM erfasst hat. Wächst die Lücke, ist irgendwo in der Kette etwas kaputt, und wir finden es.</p>

          <h2>Was Tracking nicht kann</h2>
          <ul>
            <li><strong>Es holt keine Menschen zurück, die abgelehnt haben.</strong> Modellierte Conversions sind Schätzungen, keine Zählungen, und wir kennzeichnen sie so.</li>
            <li><strong>Jede Plattform meldet zu viel.</strong> Jede schreibt sich Verkäufe gut, an denen auch andere beteiligt waren. Deshalb berichten wir auf Basis Ihrer eigenen Systeme und nutzen Plattformzahlen zum Steuern, nicht zum Bewerten.</li>
            <li><strong>Ein Dashboard trifft keine Entscheidung.</strong> Lieber drei Zahlen, mit denen Ihr Team arbeitet, als dreißig, die niemand liest.</li>
            <li><strong>Cookieloses Messen hat Grenzen.</strong> Was noch funktioniert und was nicht, steht in unserem Beitrag zu <a href="/de/blog/cookieless-tracking/">Tracking ohne Cookies</a>.</li>
          </ul>

          <h2>Was Sie bekommen</h2>
          <ul>
            <li><strong>Ein Audit</strong> Ihres jetzigen Setups, sortiert nach dem Geld, um das es geht.</li>
            <li><strong>Einen schriftlichen Messplan</strong>, mit Ihnen abgestimmt, bevor etwas gebaut wird.</li>
            <li><strong>Ein funktionierendes Setup:</strong> Einwilligung, GTM-Web- und Server-Container, GA4, Conversion-APIs und erweiterte Conversions auf jeder Plattform, die Sie nutzen, CRM-Importe, wo Ihr Verkaufszyklus sie braucht.</li>
            <li><strong>Eine schriftliche Notiz noch am selben Arbeitstag</strong> zu jeder wesentlichen Änderung, in einem gemeinsamen Änderungsprotokoll, das Sie jederzeit einsehen können, und alle zwei Wochen eine kurze Statusnotiz zusätzlich zum Monatsbericht. <a href="/de/erfahrungen/">Warum wir so arbeiten</a>.</li>
            <li><strong>Alles auf Ihren Namen.</strong> Container, GA4-Property, Cloud-Projekt und Werbekonten gehören Ihnen. Dokumentation und Datenverzeichnis werden übergeben, damit das Setup nicht von uns abhängt.</li>
          </ul>

          <h2>Was es kostet</h2>
          <p>Ein festes Monatshonorar, vor dem Start vereinbart, je nach Umfang zwischen 1.500 und 5.000 € im Monat: wie viele Plattformen, wie viele Domains und ob ein CRM dazugehört. Nie ein Prozentsatz Ihres Werbebudgets. Tracking ist oft Teil eines Google-Ads- oder Paid-Social-Retainers, lässt sich aber auch einzeln beauftragen. Unsere Angebote rechnen wir auf Basis eines Tagessatzes von 700 €. Mindestlaufzeit: drei Monate, danach monatlich kündbar. Mehr unter <a href="/de/preise/">Preise</a>.</p>

          <h2>So fangen wir an</h2>
          <p>Geben Sie uns Lesezugriff auf Google Tag Manager, GA4 und Ihre Werbekonten. Sie bekommen eine einseitige Diagnose: was gezählt wird, was fehlt und die drei Korrekturen, die am meisten bringen. Kostenlos, ohne Präsentation.</p>
        </>
      ),
      faqs: [
        { q: 'Ist das DSGVO-konform?', a: 'Wir richten Ihre Consent-Management-Plattform so ein, dass Tags auf die Entscheidung des Besuchers warten, geben diese Entscheidung über Consent Mode v2 an Google und über den Einwilligungsmodus an Microsoft weiter und dokumentieren jeden Datenfluss. Serverseitiges Tagging beachtet dieselbe Einwilligung. Ob Ihr Setup insgesamt rechtmäßig ist, bestätigt Ihre Datenschutzberatung; Rechtsberatung leisten wir nicht, aber wir liefern ihr alles, was sie zur Prüfung braucht.' },
        { q: 'Werden dadurch unsere bisherigen Berichte unbrauchbar?', a: 'Nicht ohne Vorwarnung. Das neue Setup läuft neben dem alten, bis beide mit Ihren echten Bestellungen oder Leads abgeglichen sind, und erst dann stellen wir um. Weil die neuen Zahlen anders zählen, ändern sich Vorjahresvergleiche. Wie, sagen wir Ihnen vor der Umstellung, und wir zeigen absolute Zahlen neben den Prozenten.' },
        { q: 'Brauchen wir serverseitiges Tagging?', a: 'Nicht immer. Am meisten hilft es, wenn Sie mehrere Werbeplattformen nutzen, auf automatische Gebote setzen oder Ladezeit und Kontrolle über abfließende Daten wichtig sind. Für eine kleine Website mit einer Plattform kann ein sauberes browserseitiges Setup mit Consent Mode und erweiterten Conversions reichen, und das sagen wir Ihnen.' },
        { q: 'Was kostet das Server-Hosting?', a: 'Der Container läuft bei einem Cloud-Anbieter auf Ihren Namen, meist Google Cloud oder ein spezialisierter Hoster für serverseitiges Tagging, der direkt mit Ihnen abrechnet. Die Kosten hängen von Ihrem Traffic ab. Wir schätzen sie mit Ihnen, bevor wir etwas einrichten.' },
        { q: 'Welche CRMs binden Sie an?', a: 'Angebunden haben wir bereits HubSpot, Salesforce, Pipedrive, Zoho und Microsoft Dynamics, dazu eigene Systeme über Webhooks oder eine API. Wir brauchen ein Feld, in dem die Klick-ID am Lead gespeichert wird, und einen Status, der einen Lead als qualifiziert oder gewonnen markiert.' },
        { q: 'Umgeht serverseitiges Tracking Adblocker oder die Einwilligung?', a: 'Die Einwilligung umgeht es nicht, und so bauen wir es auch nicht. Es macht die Daten von Menschen, die eingewilligt haben, aber verlässlicher, weil Events im First-Party-Kontext von Ihrer eigenen Subdomain gesendet werden statt über Skripte von Drittanbietern im Browser.' },
        { q: 'Wem gehört das Setup?', a: 'Ihnen. Tag-Manager-Container, GA4-Property, Cloud-Projekt und Werbekonten laufen auf Ihren Namen, wir arbeiten darin mit eigenem Zugang. Dokumentation und Datenverzeichnis werden übergeben. Wenn wir die Zusammenarbeit beenden, bleibt alles bei Ihnen und läuft weiter.' },
        { q: 'Was kostet das?', a: 'Ein festes Monatshonorar, vor dem Start vereinbart, je nach Anzahl der Plattformen und Domains und je nachdem, ob ein CRM dazugehört, zwischen 1.500 und 5.000 € im Monat, nie ein Prozentsatz des Werbebudgets. Unsere Angebote rechnen wir auf Basis unseres Tagessatzes von 700 €. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar.' },
      ],
      relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Schulungsanbieter — erst das Tracking neu aufgebaut, dann 2,2× so viele Leads bei gleichem Budget' },
    },
    'creative': {
      metaTitle: 'Creative Production: Video-, UGC- und Static-Ads | pmax',
      metaDesc: 'Video-, Static- und UGC-Anzeigen, gebrieft vom Media-Team, je Plattform geschnitten, mit einer Variable pro Test, eigens in DE, EN und ES geschrieben.',
      headline: <>Creative<br />Production.</>,
      deck: 'Video-, Static- und UGC-Anzeigen für Paid Media. Gebrieft von den Leuten, die die Medien einkaufen, für jede Plattform geschnitten, mit einer Variable pro Test und auf Deutsch, Englisch und Spanisch jeweils eigens geschrieben. Jede Woche produziert, damit Ihre Konten immer etwas Neues zu testen haben.',
      stats: [
        { num: 'Media-geführt', label: 'die Briefings kommen aus den Kontodaten: welcher Hook getestet wird, mit welchem Beleg die Anzeige einsteigt' },
        { num: 'DE · EN · ES', label: 'Texte und Voice-over in jeder Sprache eigens geschrieben, nicht übersetzt' },
        { num: '+50 %', label: 'View-through-Rate über LinkedIns globalem Benchmark, mit einem neuen Videoschnitt je Kampagnenphase — VC-Investor (2020, von unserem Gründer vor pmax geleitet)' },
        { num: 'Rechte', label: 'Nutzungsrechte schriftlich geklärt, bevor etwas live geht' },
      ],
      prose: (
        <>
          <p>Auf Meta und TikTok, und zunehmend auch in Googles Performance-Max-, Demand-Gen- und YouTube-Kampagnen, ist das Targeting weitgehend automatisiert. Einen großen Teil des Targetings übernimmt heute die Anzeige selbst: Wer stehen bleibt, wer zusieht und wer klickt, sagt dem Algorithmus, wem er sie als Nächstes zeigen soll. Das Creative ist damit der Hebel, den Sie noch in der Hand haben. Die meisten Werbetreibenden produzieren davon zu wenig, oder aus den falschen Gründen.</p>
          <p>Die meisten Agentur-Creatives sind dafür gemacht, in einem Meeting freigegeben zu werden. Performance-Creatives haben eine andere Aufgabe: den Scroll stoppen, eine Botschaft setzen und der Plattform jede Woche etwas Neues zum Testen geben. Wir produzieren sie von der Media-Seite aus. Deshalb gehört dieser Bereich eng zu unserer Arbeit in <a href="/de/services/paid-social/">Paid Social</a> und <a href="/de/services/google-ads/">Google Ads</a>.</p>

          <h2>Für wen das ist</h2>
          <ul>
            <li><strong>Marken auf Meta, TikTok, LinkedIn, Pinterest, Performance Max oder Demand Gen</strong>, denen die neuen Anzeigen fehlen, um die Konten lernen zu lassen.</li>
            <li><strong>Teams mit einer Markenagentur</strong>, deren Film- und Fotomaterial gut ist, aber nicht für Feeds, Reels oder Shorts geschnitten.</li>
            <li><strong>Marken, die in mehreren Sprachen verkaufen</strong> und deutsche, spanische und englische Versionen brauchen, die klingen, als wären sie dort geschrieben worden, weil sie es sind.</li>
            <li><strong>Werbetreibende, deren Mediabudget woanders betreut wird</strong> und die Creatives auf Basis von Performance-Daten gebrieft haben wollen. Wir arbeiten auch mit Ihrer Media-Agentur zusammen.</li>
          </ul>

          <h2>Das Briefing kommt aus der Media-Arbeit</h2>
          <p>Jedes Asset beginnt mit einem Briefing der Leute, die das Konto steuern, nicht umgekehrt. Das Briefing nennt:</p>
          <ul>
            <li>die Kampagne und Zielgruppe, für die es gedacht ist, und wo diese Zielgruppe in ihrer Kaufentscheidung steht;</li>
            <li>den Hook, der getestet wird, und die eine Aussage, die die Anzeige treffen muss;</li>
            <li>den Beleg, mit dem sie einsteigt: eine Bewertung, eine Vorführung, eine Zahl aus Ihren eigenen Daten, eine Garantie;</li>
            <li>den Einwand, den sie beantworten soll, so wie ihn Ihr Vertrieb hört;</li>
            <li>was die Handlungsaufforderung erreichen soll, und die Landingpage, auf die sie führt;</li>
            <li>die Formate und Platzierungen, in denen sie läuft;</li>
            <li>was wir aus der letzten Runde gelernt haben.</li>
          </ul>
          <p>Markenvorgaben kommen danach, über die Templates. So sehen die Anzeigen nach Ihnen aus, ohne dass jede Idee eine eigene Freigaberunde braucht.</p>

          <h2>Zuerst der Hook</h2>
          <p>Im Feed entscheiden die ersten Sekunden, ob jemand den Rest überhaupt sieht. Deshalb testen wir Hooks vor allem anderen: denselben Hauptteil mit verschiedenen Einstiegen, eine Frage gegen eine Behauptung, ein Gesicht gegen das Produkt, ein Problem gegen ein Ergebnis. Gewinnt ein Hook, bauen wir neue Hauptteile und Angebote darum herum. Wer Hook, Bild und Angebot gleichzeitig ändert, lernt nichts. Wir ändern eine Sache nach der anderen.</p>

          <h2>Formate, für jede Plattform geschnitten</h2>
          <ul>
            <li><strong>Meta (Facebook und Instagram).</strong> Hochformat-Video für Reels und Stories mit Text innerhalb der sicheren Zonen, eine Feed-Version, Untertitel, weil viele ohne Ton schauen, und Static-Anzeigen für Angebote und Retargeting. Dynamische Produktanzeigen für Shops brauchen saubere Produktbilder im Feed.</li>
            <li><strong>TikTok.</strong> Videos, die nach TikTok aussehen, meist von einer Person mit dem Smartphone gedreht statt im Studio, oft als Spark Ads vom Konto eines Creators oder Ihrem eigenen ausgespielt. Mehr dazu: <a href="/de/blog/tiktok-organic-paid/">warum Spark Ads besser sind als beworbene Posts</a>.</li>
            <li><strong>YouTube und Google.</strong> Überspringbare In-Stream-Anzeigen, die die Marke früh nennen, Shorts im Hochformat und vollständige Asset-Sets für Performance Max und Demand Gen: Bilder in jedem Seitenverhältnis, Überschriften, Beschreibungen und Video. Ohne eigenes Video erzeugt Google unter Umständen selbst eines aus Ihren Bildern, und das zeigt Ihre Marke selten von ihrer besten Seite.</li>
            <li><strong>LinkedIn.</strong> Einzelbilder, kurze Videos und Dokument-Anzeigen, die eine B2B-Aussage mit einem Beleg treffen, den ein Einkäufer einem Kollegen weiterleiten kann.</li>
            <li><strong>Pinterest.</strong> Pins im Hochformat, wenig Text, mit einer Landingpage, die dazu passt.</li>
            <li><strong>Statics, Karussells und Animationen.</strong> Produkt-, Vergleichs-, Testimonial- und Angebotsformate, die sich aus Templates schnell produzieren lassen.</li>
          </ul>
          <p>Jede Anzeige führt auf eine Landingpage, die dieselbe Geschichte weitererzählt. Ist die Seite das schwache Glied, behebt das unser <a href="/de/services/conversion-design/">Conversion Design</a>.</p>

          <h2>UGC und Creator</h2>
          <p>Braucht eine Marke Inhalte von echten Menschen, buchen wir Creator projektweise. Wir suchen Leute, denen Ihre Käufer glauben würden, briefen sie mit den Punkten, die vorkommen sollen, statt mit einem Skript zum Ablesen, und sichten das Rohmaterial vor dem Schnitt. Die Nutzungsrechte werden vor dem Dreh schriftlich geklärt: welche Kanäle, welche Märkte, wie lange und ob der Inhalt als Spark Ad oder Partnerschaftsanzeige vom Konto des Creators laufen darf. Bezahlte Partnerschaften werden so gekennzeichnet, wie die Plattformen es verlangen.</p>
          <p>Honorare für Creator, Drehs, Voice-over und lizenzierte Musik bekommen Sie vorab als Angebot, und Sie geben sie frei, bevor etwas gebucht wird. Haben Sie Kunden, die gern selbst filmen, ist das oft das überzeugendste Material überhaupt.</p>

          <h2>Templates, die die Marke zusammenhalten</h2>
          <p>Wir bauen ein Template-System für Ihre Marke: Typografie, Farben, Logo-Platzierung, Endkarten, Untertitel-Stil und Layouts für die wichtigsten Formate, in bearbeitbaren Dateien. Varianten lassen sich so schnell produzieren und bleiben markenkonform, und Ihr eigenes Team kann die Templates ebenfalls nutzen. Sie werden mit Dokumentation übergeben.</p>

          <h2>Wie wir testen und was wir behalten</h2>
          <ul>
            <li><strong>Eine Variable pro Test.</strong> Hook, Bild, Angebot oder Format, eins nach dem anderen, damit jedes Ergebnis etwas lehrt.</li>
            <li><strong>Eine Namenskonvention</strong>, die Konzept, Hook und Format im Namen jeder Anzeige festhält, damit sich Ergebnisse über Kampagnen und Plattformen hinweg lesen lassen.</li>
            <li><strong>Ein wöchentlicher Review.</strong> Was unter dem Schwellenwert liegt, wird abgeschaltet, und die nächste Runde wird um das gebrieft, was gewinnt.</li>
            <li><strong>Echte Vielfalt.</strong> Metas Auslieferung behandelt nahezu identische Anzeigen weitgehend wie eine einzige. Zehn Farbvarianten eines Bildes bringen wenig. Neue Konzepte und neue Blickwinkel bringen mehr.</li>
            <li><strong>Eine Bibliothek der Erkenntnisse.</strong> Welche Hooks, Belege und Formate bei Ihren Käufern funktionieren, schriftlich festgehalten und jeden Monat aktualisiert, damit jede Runde weiter vorne beginnt.</li>
          </ul>
          <h2>So läuft eine Runde</h2>
          <ol>
            <li><strong>Daten lesen.</strong> Welche Anzeigen nachlassen, welche Hooks die Aufmerksamkeit halten, wo die Kosten pro Ergebnis steigen.</li>
            <li><strong>Briefen.</strong> Ein Briefing pro Idee, aus diesen Daten geschrieben, mit Hook, Beleg und Format.</li>
            <li><strong>Produzieren.</strong> Aus Templates, Ihrem vorhandenen Material, einem neuen Dreh oder Creator-Inhalten, je nachdem, was das Briefing braucht.</li>
            <li><strong>Freigeben.</strong> Sie sehen jedes Asset, bevor es live geht. Aussagen, Preise und Pflichtangaben werden geprüft.</li>
            <li><strong>Starten.</strong> Nach der Konvention benannt und in der richtigen Kampagne live geschaltet, mit einer schriftlichen Änderungsnotiz noch am selben Arbeitstag.</li>
            <li><strong>Lernen.</strong> Die Ergebnisse gehen in die Bibliothek, und das nächste Briefing setzt dort an.</li>
          </ol>
          <p>Mehr zur Methode: <a href="/de/blog/creative-testing-framework/">Creative-Tests, die aufeinander aufbauen</a> und <a href="/de/blog/meta-creative-volume/">eine Creative-Pipeline für Meta aufbauen</a>.</p>

          <h2>Lokalisierung auf Deutsch, Englisch und Spanisch</h2>
          <p>Wir schreiben auf Deutsch, Englisch und Spanisch, und jede Version schreibt oder redigiert ein Muttersprachler. Das geht über Wörter hinaus: Deutsche Käufer wollen oft mehr Details und Belege, spanische Anzeigen dürfen wärmer und direkter sein, und Beispiele, Preise, Daten und Feiertage ändern sich je Markt. Bildschirmtext, Untertitel und Voice-over entstehen je Sprache. Wo ein Konzept nicht in einen Markt passt, sagen wir das und briefen ein anderes, statt es zu übersetzen.</p>

          <h2>KI-Werkzeuge, mit Sorgfalt eingesetzt</h2>
          <p>KI-Werkzeuge nutzen wir dort, wo sie Zeit sparen, ohne jemanden in die Irre zu führen: Formate anpassen, Hintergründe erweitern, Transkripte und Untertitel, erste Entwürfe für Textvarianten. KI-generierte Personen geben wir nicht als echte Kunden aus, und KI-generierte Inhalte kennzeichnen wir, wo eine Plattform es verlangt. Googles Regeln stehen in <a href="/de/blog/google-ads-ai-disclosure-label/">Googles KI-Kennzeichnung</a>.</p>

          <h2>Regulierte Branchen</h2>
          <p>Gesundheit, Finanzen, Alkohol und ähnliche Branchen haben Regeln dafür, was eine Anzeige behaupten darf. Diese Vorgaben kommen ins Briefing, bevor ein Wort geschrieben wird. Jedes Asset wird gegen die Werberichtlinien der Plattform geprüft, und Sie geben Aussagen frei, bevor etwas läuft. Die Verantwortung für regulatorische Aussagen bleibt bei Ihnen und Ihrer Compliance.</p>

          <h2>Arbeit, die unser Gründer vor pmax geleitet hat</h2>
          <p>Beide Kampagnen hat unser Gründer Philipp Enders 2020 betreut, bevor er pmax 2023 gegründet hat. Wir zeigen sie, weil wir nach derselben Creative-Methode noch heute arbeiten.</p>
          <ul>
            <li><strong><a href="/de/cases/vc-investor/">Frühphasen-VC-Investor, LinkedIn</a>.</strong> Eine sechswöchige Event-Kampagne in drei Phasen, mit einem neuen Videoschnitt je Phase und kürzeren Schnitten nach dem ersten. Die View-through-Rate lag 50 % über LinkedIns globalem Benchmark, und die Abschlussrate der Videos stieg von 7,92 % in der Awareness-Phase auf 25,2 % in der Conversion-Phase. Ein Ergebnis ist bis heute nicht erklärt: Wer 75 % eines Videos gesehen hatte, reagierte besser als die Gruppe mit 97 %. Die Fallstudie berichtet es trotzdem.</li>
            <li><strong><a href="/de/cases/automobil/">Jaguar Land Rover, Meta</a>.</strong> Die Agentur der Marke drehte das Material, daraus entstand eine Anzeigenbibliothek für Facebook- und Instagram-Feed sowie Stories, deren Formate gegen eine Kontrollgruppe getestet wurden. Über acht Monate lag der geschätzte Werbeerinnerungslift bei +9,4 %.</li>
          </ul>

          <h2>Wann wir abraten</h2>
          <ul>
            <li><strong>Das Mediabudget reicht nicht zum Testen.</strong> Kann eine Plattform nur ein paar Anzeigen oft genug ausspielen, um zu lernen, ist wöchentliche Produktion verschwendet. Dann produzieren wir ein kleineres Set und testen es sauber.</li>
            <li><strong>Niemand kann schnell freigeben.</strong> Braucht jede Anzeige wochenlange Abstimmung, funktioniert wöchentliche Produktion nicht. Wir helfen Ihnen, Regeln zu vereinbaren, nach denen Template-Anzeigen ohne vollständige Prüfung rausgehen können.</li>
            <li><strong>Sie brauchen einen Markenfilm oder einen TV-Spot.</strong> Das ist ein anderes Handwerk, und eine Markenagentur ist die bessere Wahl. Das Material schneiden wir danach gern für Paid Media.</li>
            <li><strong>Niemand sieht die Ergebnisse.</strong> Wird Ihr Mediabudget woanders betreut und wir bekommen keine Daten zurück, werden die Briefings mit jeder Runde schwächer. Wir bitten deshalb vor dem Start um Lesezugriff.</li>
          </ul>

          <h2>Was Sie bekommen</h2>
          <ul>
            <li><strong>Regelmäßig neue Anzeigen</strong>, für jede Plattform geschnitten, die Sie nutzen, in jeder Sprache, in der Sie verkaufen.</li>
            <li><strong>Die Briefings und das Test-Log</strong>, damit Sie sehen, warum es jede Anzeige gibt und was sie uns gezeigt hat.</li>
            <li><strong>Ein Template-System</strong> für Ihre Marke, dokumentiert und übergeben.</li>
            <li><strong>Alle Dateien in Ihrem Speicher</strong>: fertige Anzeigen, Projektdateien, Rohmaterial, soweit lizenziert, und die schriftlichen Vereinbarungen zu Nutzungsrechten.</li>
            <li><strong>Eine schriftliche Notiz noch am selben Arbeitstag</strong> zu jeder wesentlichen Änderung in den Konten, die wir betreuen, in einem gemeinsamen Änderungsprotokoll, und alle zwei Wochen eine kurze Statusnotiz zusätzlich zum Monatsbericht. <a href="/de/erfahrungen/">Warum wir so arbeiten</a>.</li>
          </ul>

          <h2>Was es kostet</h2>
          <p>Ein festes Monatshonorar, vor dem Start vereinbart, je nach Umfang zwischen 1.500 und 5.000 € im Monat: wie viele Plattformen, Formate und Sprachen. Nie ein Prozentsatz Ihres Werbebudgets. Creative Production läuft oft zusammen mit Paid Social oder Google Ads in einem Retainer, funktioniert aber auch allein. Unsere Angebote rechnen wir auf Basis eines Tagessatzes von 700 €. Kosten Dritter wie Creator-Honorare, Drehs, Voice-over und Musiklizenzen bekommen Sie separat als Angebot und geben sie vor der Buchung frei. Mindestlaufzeit: drei Monate, danach monatlich kündbar. Mehr unter <a href="/de/preise/">Preise</a>.</p>

          <h2>So fangen wir an</h2>
          <p>Geben Sie uns Lesezugriff auf Ihre Werbekonten. Wir sehen uns an, was läuft, was nachgelassen hat und welche Hooks funktionieren, und schicken Ihnen eine einseitige Diagnose mit drei Creative-Ideen, die sich zuerst zu testen lohnen. Kostenlos, ohne Präsentation.</p>
        </>
      ),
      faqs: [
        { q: 'Produzieren Sie nur Creatives oder betreuen Sie auch die Kampagnen?', a: 'Beides. Die meisten Kunden verbinden Creative Production mit unserer Arbeit in Paid Social oder Google Ads, weil das Briefing aus den Kontodaten kommt. Wir produzieren auch für Marken, deren Mediabudget woanders betreut wird, solange wir Lesezugriff bekommen, um zu sehen, wie die Anzeigen laufen.' },
        { q: 'Wie viele Creatives brauchen wir?', a: 'Das hängt von Ihrem Budget, den Plattformen und davon ab, wie schnell Ihre Anzeigen nachlassen. Ziel ist, dass jede Kampagne immer neue Kandidaten zum Testen hat, während die aktuellen Gewinner laufen. Im ersten Gespräch bemessen wir das an dem, was Ihr Budget tatsächlich testen kann. Lieber weniger Anzeigen, die fair getestet werden, als viele, die nie ausgespielt werden.' },
        { q: 'Arbeiten Sie mit Creatorn für UGC?', a: 'Ja, projektweise gebucht, wenn eine Marke Inhalte von echten Menschen braucht. Wir briefen sie mit den Punkten, die vorkommen sollen, statt mit einem Skript, und klären die Nutzungsrechte vor dem Dreh schriftlich: Kanäle, Märkte, Dauer und ob der Inhalt vom Konto des Creators laufen darf. Ihre Honorare bekommen Sie vorab als Angebot und geben sie vor der Buchung frei.' },
        { q: 'Dürfen wir die Creatives auch außerhalb von Paid Media nutzen?', a: 'Was wir selbst gestalten, ja. Bei Creator-Inhalten und lizenzierter Musik hängt es von den vereinbarten Rechten ab. Deshalb fragen wir vorab, wo Sie die Inhalte einsetzen wollen, etwa auf Ihrer Website, im Newsletter oder organisch in Social Media, und klären die Rechte entsprechend.' },
        { q: 'Wie entstehen deutsche, spanische und englische Versionen?', a: 'Jede Version schreibt oder redigiert ein Muttersprachler, angepasst an den Markt, mit passenden Beispielen, Preisen und passendem Ton. Bildschirmtext, Untertitel und Voice-over entstehen je Sprache. Passt ein Konzept in einen Markt nicht, briefen wir ein anderes, statt es zu übersetzen.' },
        { q: 'Arbeiten Sie mit unseren Designern oder unserer Markenagentur zusammen?', a: 'Ja. Wir können die Briefings schreiben und das Material Ihrer Agentur für jede Plattform schneiden, Templates bauen, mit denen Ihre Designer arbeiten, oder alles selbst produzieren. Viele Marken mischen: Markenmaterial von ihrer Agentur, Performance-Schnitte und Varianten von uns.' },
        { q: 'Setzen Sie KI ein, um Anzeigen zu erstellen?', a: 'Für manche Aufgaben: Formate anpassen, Hintergründe erweitern, Untertitel und erste Entwürfe für Textvarianten. KI-generierte Personen geben wir nicht als echte Kunden aus, und KI-generierte Inhalte kennzeichnen wir, wo eine Plattform es verlangt. Jedes Asset prüft ein Mensch, bevor es läuft.' },
        { q: 'Was kostet Creative Production?', a: 'Ein festes Monatshonorar, vor dem Start vereinbart, je nach Plattformen, Formaten und Sprachen zwischen 1.500 und 5.000 € im Monat, nie ein Prozentsatz des Werbebudgets. Unsere Angebote rechnen wir auf Basis unseres Tagessatzes von 700 €. Creator-Honorare, Drehs, Voice-over und Musiklizenzen bekommen Sie separat als Angebot und geben sie frei. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar.' },
      ],
      relatedCase: { slug: 'vc-investor', variant: 'is-mint', title: 'VC-Investor — neuer Videoschnitt je Phase, View-through-Rate 50 % über LinkedIns Benchmark (2020, von unserem Gründer vor pmax geleitet)' },
    },
    'visibility-engineering': {
      metaTitle: 'Visibility Engineering: SEO, GEO & digitale PR | pmax',
      metaDesc: 'SEO, KI-Sichtbarkeit (GEO), digitale PR und Reputation als ein Plan: ein Backlog, ein Monatsbericht. Feste Pauschale, 1.500–5.000 € im Monat.',
      headline: <>Visibility<br />Engineering.</>,
      deck: 'SEO, KI-Sichtbarkeit, digitale PR und Reputationsarbeit, als ein Plan aus einer Hand. Damit die Marke, die Google rankt, die KI-Engines beschreiben und Käufer überprüfen, auch wirklich dieselbe ist. Paid Media und Tracking kommen dazu, wo sie demselben Ziel dienen.',
      stats: [
        { num: '51 %', label: 'der Verbraucher sagen, generative KI hat ihr Rechercheverhalten verändert — Gartner' },
        { num: '+52 %', label: 'Paid-Search-Conversions bei +31 % organischen Impressionen — B2B-Energieversorger, ein gemeinsames Suchprogramm' },
        { num: '+184 %', label: 'Showroom-Besuche im Luxaflex-Netz mit mehr als 60 Franchisenehmern, weil Anzeige, Seite und Showroom dasselbe erzählen' },
        { num: '1', label: 'Plan, ein Backlog und ein Monatsbericht für Google, KI-Suche, PR und Paid Media' },
      ],
      prose: (
        <>
          <h2>Was Visibility Engineering ist</h2>
          <p>Visibility Engineering bündelt die Arbeit, die entscheidet, ob eine Marke gefunden, für vertrauenswürdig gehalten und am Ende gewählt wird, in einem Programm statt in vier: SEO, KI-Sichtbarkeit (GEO), digitale PR und Reputationsmanagement. Wo Paid Media oder Tracking demselben Ziel dienen, laufen sie im selben Plan mit.</p>
          <p>Der Grund ist, wie Käufer heute recherchieren. Sie suchen bei Google, lassen ChatGPT drei Anbieter vergleichen, lesen Bewertungen, schauen sich die Gründerin oder den Gründer auf LinkedIn an und melden sich erst dann. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Laut einer Gartner-Umfrage sagen 51 % der Verbraucher, dass generative KI ihr Rechercheverhalten verändert hat</a>.</p>
          <p>Jeder dieser Berührungspunkte speist sich aus denselben Belegen: Ihrer Website, dem, was andere über Sie veröffentlichen, Ihren Bewertungen und den Profilen, die Ihr Unternehmen beschreiben. Google rankt Seiten, KI-Engines bauen Antworten aus Quellen, die sie für glaubwürdig halten, und Käufer machen sich aus allem zusammen ein Bild. Sind diese Belege dünn oder widersprechen sie sich, kann das kein einzelner Kanal ausgleichen.</p>
          <h2>Was dazugehört</h2>
          <p>Jede Disziplin hat ihre eigene Seite mit der vollständigen Methode. Hier steht, was sie jeweils beiträgt:</p>
          <ul>
            <li><strong><a href="/de/services/seo/">SEO</a>:</strong> die technische Basis, Inhalte, die die Fragen von Käufern beantworten, sauber eingerichtete Sprachversionen. Googles AI Overviews und Gemini greifen auf Googles Index zurück, deshalb ist das die Untergrenze.</li>
            <li><strong><a href="/de/services/ai-visibility/">KI-Sichtbarkeit (GEO)</a>:</strong> Zugang für KI-Crawler, Entitätsfakten und strukturierte Daten sowie ein fester Satz von Käuferfragen, je Engine gemessen. Am Anfang steht unser kostenloses <a href="/de/services/geo-audit/">GEO-Audit</a>.</li>
            <li><strong>Digitale PR und Sichtbarkeit Ihrer Köpfe:</strong> weiter unten beschrieben, weil es dafür keine eigene Seite gibt.</li>
            <li><strong>Reputationsmanagement:</strong> ebenfalls weiter unten.</li>
            <li><strong><a href="/de/services/google-ads/">Google Ads</a> und <a href="/de/services/paid-social/">Paid Social</a>, wo sie helfen:</strong> Anfragen, während die Autorität wächst, Tests, welche Botschaften konvertieren, und Belege wie Fallstudien vor den richtigen Käufern.</li>
            <li><strong><a href="/de/services/analytics/">Analytics und Tracking</a>:</strong> damit sich Anfragen und Umsatz auf die Arbeit zurückführen lassen.</li>
          </ul>
          <p>Nicht jeder Kunde braucht alle Bausteine. Den Umfang legen wir nach dem Audit fest.</p>
          <h2>Digitale PR und Sichtbarkeit Ihrer Köpfe</h2>
          <p>Google und KI-Engines stützen sich beide darauf, was andere über Sie sagen. PR zielt hier deshalb auf bestimmte Quellen, nicht auf Reichweite um ihrer selbst willen.</p>
          <ul>
            <li><strong>Ausgangspunkt ist die Quellenkarte.</strong> Das Tracking zeigt, welche Publikationen, Verzeichnisse, Bewertungsportale und Foren die Engines bei den Fragen Ihrer Käufer zitieren, auch die, in denen Wettbewerber vorkommen und Sie nicht. Das sind die Ziele.</li>
            <li><strong>Korrigieren, was schon im Netz steht.</strong> Alte Adressen, falsche Gründungsjahre und veraltete Beschreibungen in Verzeichnissen, auf Wikidata, Crunchbase, LinkedIn und Bewertungsplattformen. Widersprüche zwischen Quellen sind der Punkt, an dem falsche KI-Antworten entstehen.</li>
            <li><strong>Redaktionen etwas bieten, das sie verwenden können.</strong> Eigene Daten, Einschätzungen von Fachleuten und Fallstudien mit überprüfbaren Zahlen, angeboten den Fachmedien Ihrer Branche, in den Sprachen, in denen Sie verkaufen.</li>
            <li><strong>Ihre Fachleute sichtbar machen.</strong> Namentlich genannte Autorinnen und Autoren mit Autorenseiten und Person-Markup, LinkedIn-Profile, die zur Website passen, Fachbeiträge oder Vorträge, wo es passt. Käufer prüfen Menschen, und KI-Engines gewichten, wer hinter einer Aussage steht.</li>
          </ul>
          <p>Wir kaufen keine Links und keine Platzierungen, und wir versprechen keine Berichterstattung. Das kann keine ehrliche Agentur.</p>
          <h2>Reputationsmanagement</h2>
          <p>Bewertungen und Sterne sind ebenfalls Belege, für Käufer und für die Engines, die sie zusammenfassen.</p>
          <ul>
            <li><strong>Die Plattformen, die zählen:</strong> Google Unternehmensprofil für alles Lokale, dazu die Bewertungsportale, die Ihre Käufer lesen und KI-Engines zitieren.</li>
            <li><strong>Ein fester Ablauf, um Bewertungen einzuholen</strong>, eingebaut in Ihre Prozesse statt als einmalige Aktion.</li>
            <li><strong>Eine Antwort auf jede Bewertung,</strong> ob gut oder schlecht, in der Sprache, in der sie geschrieben wurde.</li>
            <li><strong>Ein Auge auf die Antworten.</strong> Das Fehlerprotokoll hält fest, was jede KI-Engine über Sie sagt: falsche Preise, Leistungen, die Sie nicht anbieten, eine Verwechslung mit einem Unternehmen ähnlichen Namens. Jeder Fehler wird zu seiner wahrscheinlichen Quelle zurückverfolgt und dort korrigiert.</li>
          </ul>
          <h2>Was anders ist, als die Leistungen einzeln einzukaufen</h2>
          <p>SEO, GEO, PR und Anzeigen bei vier Dienstleistern einzukaufen funktioniert, wenn bei Ihnen jemand die Zeit hat, alles zu koordinieren. Das ändert sich, wenn alles als ein Programm läuft:</p>
          <ul>
            <li><strong>Ein Satz Markenfakten.</strong> Was Sie tun, wo, für wen und seit wann, einmal formuliert und überall verwendet: auf der Website, in strukturierten Daten, Verzeichnisprofilen, Pressematerial und Anzeigen. Unserer lautet „eine Performance-Marketing-Agentur in Calvià, Mallorca, gegründet 2023“: kurz, überprüfbar und leicht für eine KI-Engine zu zitieren.</li>
            <li><strong>PR dort, wo es für die Suche zählt.</strong> Berichterstattung wird nach den Quellen ausgewählt, die die Engines in Ihrer Branche zitieren und denen Google vertraut.</li>
            <li><strong>Paid-Daten steuern Organic.</strong> Bei <a href="/de/cases/ledxpress/">LEDXpress</a> war das Google-Ads-Konto unser Testfeld für SEO: Paid zeigte, welche Keywords konvertieren, Organic baute auf den Gewinnern auf. Der Monatsumsatz stieg in acht Monaten um 365 %.</li>
            <li><strong>Ein Backlog.</strong> Technische Korrekturen, Inhalte, PR und Anzeigen werden gegeneinander priorisiert, jeder Punkt mit einer verantwortlichen Person und einer Kennzeichnung, wie gut er belegt ist.</li>
            <li><strong>Ein Bericht.</strong> Alle Kanäle nebeneinander mit den Anfragen, sodass Überschneidungen sichtbar werden statt doppelt gezählt. Bei einem <a href="/de/cases/energieversorger/">B2B-Energieversorger</a> zeigte sich, als organische und bezahlte Suche als ein Programm liefen, eine Überschneidung von mindestens 5 % auf Conversion-Ebene. Die organischen Impressionen stiegen um 31 %, die Paid-Search-Conversions um 52 %.</li>
          </ul>
          <p>Liegt Ihre Lücke nur an einer Stelle, etwa bei einem Werbekonto oder einem Tracking, das keine Anfragen zählt, kaufen Sie diese eine Leistung einzeln. Das sagen wir Ihnen im ersten Gespräch.</p>
          <h2>Für wen es passt</h2>
          <ul>
            <li><strong>Marken, deren Käufer vor dem Kauf recherchieren</strong> und ihre Shortlist danach bilden, was andere sagen: B2B-Software und professionelle Dienstleistungen, Immobilien, Hotellerie, Gesundheit, Solar und andere überlegte Anschaffungen.</li>
            <li><strong>Marken, die in mehr als einer Sprache verkaufen.</strong> Wir arbeiten auf Deutsch, Englisch und Spanisch, und eine Marke kann in einer Sprache gut beschrieben sein und in einer anderen fehlen oder falsch dargestellt werden.</li>
            <li><strong>Unternehmen, bei denen die Menschen Teil des Produkts sind:</strong> Gründer, Partnerinnen und Fachleute, deren Ruf Käufer prüfen, bevor sie sich melden.</li>
            <li><strong>Filial- und Franchisesysteme</strong>, in denen jeder Standort dieselbe Geschichte erzählen muss. Lokale Paid Search im <a href="/de/cases/luxaflex/">Luxaflex-Netz</a> mit mehr als 60 Franchisenehmern funktionierte, weil Anzeige, Landingpage, Ausstellung im Showroom und Telefonteam dasselbe sagten. Die Showroom-Besuche stiegen um 184 %.</li>
            <li><strong>Marken nach einem Rebranding, einer Fusion oder dem Eintritt in einen neuen Markt</strong>, bei denen sich alte Fakten in Suchergebnissen und KI-Antworten halten.</li>
          </ul>
          <h2>Für wen es nicht passt</h2>
          <ul>
            <li><strong>Sie brauchen Anfragen in den nächsten Wochen.</strong> <a href="/de/services/google-ads/">Google Ads</a> kann innerhalb von Tagen Leads bringen. Autorität und KI-Antworten können das nicht.</li>
            <li><strong>Sie sind im Netz bisher kaum präsent.</strong> KI-Engines können nicht zitieren, was es nicht gibt. Bauen Sie zuerst die Website und eine Grundpräsenz auf. Ob Sie an diesem Punkt stehen, zeigt Ihnen das GEO-Audit.</li>
            <li><strong>Bei Ihnen hat niemand Zeit.</strong> PR braucht Input von Ihren Fachleuten und jemanden, der Zitate und Änderungen an der Website freigeben kann. In großen Organisationen ist die Freigabe oft der eigentliche Engpass, so wie beim Energieversorger oben.</li>
            <li><strong>Sie wollen garantierte Berichterstattung oder eine garantierte KI-Empfehlung.</strong> Beides kann niemand ehrlich verkaufen.</li>
          </ul>
          <h2>Wie eine Zusammenarbeit abläuft</h2>
          <ol>
            <li><strong>Kostenloses Audit als Ausgangswert.</strong> Die meisten Kunden starten mit unserem <a href="/de/services/geo-audit/">GEO-Audit</a>: was KI-Plattformen über Sie sagen, auf welche Quellen sie sich stützen und wo Wettbewerber statt Ihnen auftauchen.</li>
            <li><strong>Zuhören.</strong> Wir sprechen mit den Menschen, die verkaufen, die Website betreuen und als Fachleute für Sie sprechen könnten, und sammeln die Fragen, die Käufer stellen. Daraus entstehen der Fragensatz, den wir messen, und Ihr Markenfaktenblatt.</li>
            <li><strong>Schriftlicher Plan, fester Umfang.</strong> Welche Disziplinen, Sprachen und Märkte, welche Quellen und Publikationen wir ansteuern und was zuerst passiert.</li>
            <li><strong>Zuerst das Fundament.</strong> Tracking, das echte Anfragen zählt, Crawler-Zugang, strukturierte Daten, korrigierte Markenfakten im ganzen Netz. Unspektakulär, und alles andere hängt davon ab.</li>
            <li><strong>Belege, Monat für Monat.</strong> Inhalte, PR, Bewertungen und die Sichtbarkeit Ihrer Fachleute, dazu Paid Media, wenn vereinbart. Jeden Monat neu priorisiert nach dem, was das Tracking zeigt.</li>
            <li><strong>Quartalsweise Strategiebesprechung</strong> mit Ihrem Team, gemessen an Anfragen und Umsatz.</li>
          </ol>
          <h2>Was wir berichten</h2>
          <p>Ein Bericht im Monat. Er enthält:</p>
          <ul>
            <li><strong>KI-Sichtbarkeit je Engine:</strong> Share of Voice mit der Zahl der Antworten hinter jedem Prozentwert, Zitate und Erwähnungen getrennt, Follow-up Survival (werden Sie nach der Folgefrage des Käufers noch empfohlen?), Wettbewerber bei denselben Fragen und das Fehlerprotokoll mit dem, was jede Engine falsch darstellt. Wir messen ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews für jeden Kunden und nehmen Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek dazu, wo Ihre Käufer sie nutzen.</li>
            <li><strong>Organische Suche:</strong> Klicks, Impressionen und Positionen aus der Search Console, Marken- und Nicht-Marken-Suchen getrennt ausgewiesen.</li>
            <li><strong>Autorität:</strong> erreichte Berichterstattung, Erwähnungen und Links, korrigierte Profile sowie Bewertungen und Sterne auf den vereinbarten Plattformen.</li>
            <li><strong>Paid Media</strong>, wenn vereinbart: Ausgaben, Anfragen und Kosten pro Anfrage.</li>
            <li><strong>Anfragen und Umsatz nach Quelle</strong>, einschließlich des Traffics, der aus KI-Antworten kommt, aus Ihrem Analytics.</li>
            <li><strong>Das laufende Backlog</strong>, mit Status und verantwortlicher Person für jeden Punkt.</li>
          </ul>
          <p>KI-Antworten messen wir mit <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, einer Plattform für das Tracking von KI-Zitaten. Der Transparenz halber: Unser Gründer Philipp Enders hat sie mitgegründet. Das Tracking ist inklusive, und pmax.online messen wir genauso.</p>
          <p>Rankings bekommen weniger Gewicht, als Sie vielleicht erwarten: Google passt die Ergebnisse für jede Person nach Sprache, Standort und Verlauf an, eine berichtete Position ist also nicht das, was jeder Käufer sieht. Mehr dazu in <a href="/de/blog/google-ranking-was-kunden-sehen/">Ihr Google-Ranking ist nicht das, was Ihre Kunden sehen</a>.</p>
          <h2>Wie lange es dauert</h2>
          <p>Das hängt von Ihrer Branche ab und davon, mit wie viel Autorität Sie starten. Deshalb versprechen wir keinen Zeitrahmen. Technische Korrekturen und berichtigte Fakten können sich früher zeigen, vor allem in Engines wie Perplexity, die live im Netz suchen. Berichterstattung zu verdienen und zu verändern, was KI-Modelle sagen, dauert länger. Wir lesen den Trend über Monate und geben Ihnen im ersten Gespräch eine ehrliche Einschätzung für Ihre Branche.</p>
          <h2>Was es kostet</h2>
          <p>Eine feste monatliche Pauschale, vorab vereinbart und abhängig vom Umfang: welche Disziplinen, wie viele Sprachen und Märkte und wie viel Content- und PR-Arbeit. Übliche Retainer liegen bei 1.500–5.000 € im Monat. Das Tracking der KI-Sichtbarkeit ist enthalten. Ist Paid Media Teil des Umfangs, zahlen Sie das Werbebudget aus Ihren eigenen Konten direkt an Google oder Meta, und wir berechnen nie einen Prozentsatz davon. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Die Mindestlaufzeit beträgt drei Monate, danach ist der Vertrag monatlich kündbar. <a href="/de/blog/agency-pricing-honest/">Warum wir so abrechnen</a>.</p>
          <h2>Weiterlesen</h2>
          <ul>
            <li><a href="/de/blog/what-is-generative-engine-optimisation/">Was ist Generative Engine Optimisation?</a></li>
            <li><a href="/de/blog/how-to-get-mentioned-by-chatgpt/">So wird Ihr Unternehmen von ChatGPT, Perplexity und Gemini empfohlen</a></li>
            <li><a href="/de/blog/perplexity-visibility/">Perplexity-Sichtbarkeit verbessern</a></li>
            <li><a href="/de/blog/what-is-a-geo-audit/">Was ist ein GEO-Audit und wie führen Sie es selbst durch?</a></li>
            <li><a href="/de/blog/ai-visibility-tracking-tools-2026/">KI-Sichtbarkeits-Tracking: was Sie prüfen sollten, bevor Sie für ein Tool zahlen</a></li>
            <li><a href="/de/blog/performance-marketing-agency-vs-in-house/">Agentur oder Inhouse-Team: unsere ehrliche Einschätzung</a></li>
          </ul>
          <h2>Wo steht Ihre Marke heute?</h2>
          <p>Schicken Sie uns Ihre Domain und die Fragen, die Ihre Käufer stellen. Sie bekommen das kostenlose GEO-Audit als Ausgangswert: was KI über Sie sagt, auf welche Quellen sie sich stützt und wo stattdessen Wettbewerber auftauchen. Wir sagen Ihnen außerdem offen, welche Teile von Visibility Engineering Sie tatsächlich brauchen. Unverbindlich. <a href="/de/contact/?topic=visibility-engineering">Audit anfragen</a></p>
        </>
      ),
      relatedCase: { slug: 'energy-utility', variant: 'is-blue', title: 'B2B-Energieversorger: +52 % Paid-Search-Conversions, +31 % organische Impressionen, organische und bezahlte Suche als ein Programm' },
      faqs: [
        { q: 'Was ist Visibility Engineering?', a: 'Das Programm von pmax, das SEO, KI-Sichtbarkeit (GEO), digitale PR und Reputationsmanagement als einen Plan steuert, mit einem Backlog und einem Monatsbericht. Paid Search, Paid Social und Tracking kommen dazu, wo sie demselben Ziel dienen. So ist die Marke, die Google rankt, die KI-Engines beschreiben und Käufer überprüfen, dieselbe, gut belegte Marke.' },
        { q: 'Was ist anders, als SEO, GEO und PR einzeln einzukaufen?', a: 'Ein einziger Satz Markenfakten wird überall verwendet, PR zielt auf die Quellen, auf die sich KI-Engines und Google in Ihrer Branche stützen, Paid-Daten fließen in organische Entscheidungen ein, und ein Bericht zeigt alle Kanäle neben Ihren Anfragen. Liegt Ihre Lücke nur an einer Stelle, kaufen Sie diese eine Leistung. Das sagen wir Ihnen dann auch.' },
        { q: 'Ist pmax eine Agentur für Generative Engine Optimisation?', a: 'Ja. GEO gibt es einzeln als unsere Leistung KI-Sichtbarkeit, und es ist Teil jedes Visibility-Engineering-Programms. Visibility Engineering ergänzt digitale PR, die Sichtbarkeit Ihrer Fachleute und Reputationsarbeit und stimmt SEO und Paid Media auf denselben Plan ab.' },
        { q: 'Brauche ich noch SEO, wenn ich in GEO investiere?', a: 'Ja. Googles AI Overviews und Gemini greifen auf Googles eigenen Index zurück, und KI-Engines zitieren viele derselben glaubwürdigen, gut strukturierten Quellen, die auch in der Suche ranken. Wer SEO zugunsten von GEO aufgibt, schwächt meist beides.' },
        { q: 'Wie messen Sie Ergebnisse?', a: 'KI-Antworten messen wir mit CrunchJunkie, einer Plattform für das Tracking von KI-Zitaten, die unser Gründer Philipp Enders mitgegründet hat: ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews für jeden Kunden, dazu Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek, wo Ihre Käufer sie nutzen, jeweils mit der Zahl der Antworten hinter jedem Prozentwert. Search Console und Ihr Analytics decken den Rest ab, alles in einem Monatsbericht.' },
        { q: 'Gehören Google Ads und Paid Social zu Visibility Engineering?', a: 'Wo sie demselben Ziel dienen, ja, im selben Plan, und die Pauschale spiegelt diesen Umfang. Das Werbebudget zahlen Sie aus Ihren eigenen Konten an Google oder Meta. Wir berechnen nie einen Prozentsatz davon. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner.' },
        { q: 'Was kostet Visibility Engineering?', a: 'Eine feste monatliche Pauschale, vorab vereinbart, üblicherweise 1.500–5.000 € im Monat, abhängig von den vereinbarten Disziplinen, der Zahl der Sprachen und Märkte und dem Umfang der Content- und PR-Arbeit. Das Tracking der KI-Sichtbarkeit ist enthalten. Die Mindestlaufzeit beträgt drei Monate, danach ist der Vertrag monatlich kündbar.' },
        { q: 'Wie lange dauert es, und können Sie Ergebnisse garantieren?', a: 'Wir versprechen weder einen Zeitrahmen noch eine Platzierung. Technische Korrekturen und berichtigte Fakten können sich früher zeigen. Berichterstattung zu verdienen und zu verändern, was KI-Modelle über Sie sagen, dauert länger, in umkämpften Branchen noch länger. Presseberichte oder eine KI-Empfehlung kann niemand garantieren. Wir beheben, was in Ihrer Hand liegt, und berichten jeden Monat ehrlich über den Trend.' },
      ],
    },
    'geo-audit': {
      metaTitle: 'GEO-Audit — kostenloser KI-Sichtbarkeits-Check | pmax',
      metaDesc: 'Kostenloses GEO-Audit: was ChatGPT, Perplexity, Gemini und Google AI Overviews über Ihre Marke sagen. Fünf Ebenen, schriftlicher Bericht, Ergebnisgespräch.',
      headline: <>GEO&#8209;Audit.</>,
      deck: 'Finden Sie heraus, was ChatGPT, Perplexity, Gemini und Googles AI Overviews über Ihre Marke sagen, ob davon irgendetwas stimmt und was Sie zuerst beheben sollten.',
      stats: [
        { num: '51 %', label: 'der Verbraucher sagen, generative KI hat ihr Rechercheverhalten verändert — Gartner' },
        { num: '5', label: 'Ebenen, die wir prüfen, vom Crawler-Zugang bis zur Position gegenüber Wettbewerbern' },
        { num: '5–7', label: 'Werktage von Ihrer Fragenliste bis zum schriftlichen Bericht' },
        { num: '0 €', label: 'für das Erstaudit, inklusive 30 Minuten Ergebnisgespräch' },
      ],
      prose: (
        <>
          <h2>Was ein GEO-Audit ist</h2>
          <p>Ein GEO-Audit ist eine strukturierte Prüfung, wie KI-Plattformen Ihre Marke darstellen. Nicht, was Ihre Website über Sie sagt, sondern was <em>ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews</em> antworten, wenn ein Käufer nach Ihnen oder Ihrer Kategorie fragt. Beides liegt oft weiter auseinander, als Marken erwarten. Und die häufigste Überraschung ist nicht, dass die KI etwas falsch sagt, sondern dass sie gar nichts sagt.</p>
          <p>Ein SEO-Audit fragt, ob Suchmaschinen Ihre Seiten finden und ranken können. Ein GEO-Audit fragt, was KI-Plattformen über Ihre Marke glauben, woher sie das haben und ob es stimmt. KI-Modelle ranken keine Seiten, sie bauen Antworten aus Quellen, die sie für glaubwürdig halten. Beschreiben zu wenige davon Ihr Unternehmen, fehlt auch eine technisch saubere Website in der Antwort.</p>
          <p>Das ist wichtig, weil Käufer inzwischen fragen. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Laut einer Gartner-Umfrage sagen 51 % der Verbraucher, dass generative KI ihr Rechercheverhalten verändert hat</a>. Das Audit zeigt, was sie hören, wenn sie nach Ihnen fragen.</p>
          <h2>Für wen es ist</h2>
          <p>Am meisten bringt das Audit dort, wo Käufer vor dem Kauf recherchieren: B2B-Software und professionelle Dienstleistungen, Immobilien, Hotellerie, Gesundheit, Solar und andere überlegte Anschaffungen. Gute Zeitpunkte dafür:</p>
          <ul>
            <li><strong>Bevor Sie Geld in KI-Sichtbarkeit investieren</strong>, damit der Plan von einem Ausgangswert ausgeht und nicht von einer Vermutung.</li>
            <li><strong>Nach einem Rebranding, dem Eintritt in einen neuen Markt oder einer wichtigen neuen Leistung.</strong> KI-Antworten spiegeln das Netz, wie es war, und alte Fakten halten sich.</li>
            <li><strong>Wenn Sie in mehr als einer Sprache verkaufen.</strong> Wir arbeiten auf Deutsch, Englisch und Spanisch, und eine Marke kann in einer Sprache gut beschrieben sein und in einer anderen fehlen.</li>
          </ul>
          <h2>Wie es beginnt</h2>
          <p>Wir brauchen zwei Dinge von Ihnen: Ihre Domain und die fünf bis zehn Fragen, die Ihre Kunden Ihrer Meinung nach stellen, bevor sie kaufen. Alles andere recherchieren wir selbst. Wenn Sie wissen, an welche Wettbewerber Sie Aufträge verlieren, sagen Sie es uns. Wenn nicht, zeigt das Audit, wen die KI stattdessen nennt.</p>
          <p>Ab dem Moment, in dem wir beides haben, dauert das Audit fünf bis sieben Werktage. Schriftlicher Bericht und Ergebnisgespräch folgen in derselben Woche.</p>
          <h2>Was wir prüfen: fünf Ebenen</h2>
          <h3>1. Erreichbarkeit für KI-Crawler</h3>
          <p>Kommen KI-Bots überhaupt an Ihre Inhalte? Wir prüfen die <code>robots.txt</code> auf die Bots, die Seiten für Live-Antworten abrufen (<code>OAI-SearchBot</code>, <code>PerplexityBot</code>, <code>Claude-SearchBot</code>), auf die Abrufe, die ausgelöst werden, wenn ein Nutzer nach einer Seite fragt (<code>ChatGPT-User</code>, <code>Claude-User</code>), und auf die Trainings-Crawler (<code>GPTBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>). Dann prüfen wir, was die <code>robots.txt</code> nicht zeigt: Firewall- und Bot-Management-Regeln, die KI-Crawler blockieren können, ohne dass das Marketing davon weiß. Deshalb rufen wir Ihre wichtigsten Seiten mit dem User-Agent jedes Bots auf, statt nur die Datei zu lesen.</p>
          <h3>2. Zitierfähigkeit der Inhalte</h3>
          <p>KI-Modelle zitieren, was sich zitieren lässt. „Eine führende Agentur für innovative Lösungen“ schafft es nie in eine Antwort, „eine Performance-Marketing-Agentur in Calvià auf Mallorca, gegründet 2023“ schon. Wir suchen auf jeder zentralen Leistungsseite nach einem klaren Absatz, der sagt, was Sie sind, nach überprüfbaren Aussagen, nach FAQ-Inhalten, die echte Fragen beantworten, und nach Markenfakten, die auf jeder Seite gleich lauten. Außerdem prüfen wir, ob wichtige Inhalte erst nach dem Ausführen von JavaScript erscheinen. Viele KI-Crawler führen es nicht aus, für sie gibt es diese Inhalte dann nicht.</p>
          <h3>3. Abdeckung als Entität</h3>
          <p>Eine Entität ist etwas, das KI-Modelle erkennen und einordnen können: Ihr Unternehmen, Ihre Gründer, Ihre Produkte. Wir prüfen Ihr schema.org-Markup (Organization oder LocalBusiness, Service, FAQPage, Person), ob Name, Adresse und Telefonnummer im Google-Unternehmensprofil und in Verzeichnissen übereinstimmen und wie Sie in den fremden Quellen auftauchen, die KI-Engines in Ihrer Kategorie zitieren: LinkedIn, Wikidata, Crunchbase, Bewertungsplattformen und Fachmedien. Widersprüche zwischen diesen Quellen, etwa zwei verschiedene Gründungsjahre, sind der Ursprung falscher Antworten. Wir listen jeden auf, mit der Stelle, an der er steht.</p>
          <h3>4. Darstellung in KI-Antworten</h3>
          <p>Die Ebene, die die meisten Marken auslassen. Aus Ihren Fragen bauen wir ein strukturiertes Prompt-Set und stellen es ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews: Ihr Markenname allein, Kategorie-Anfragen („beste [Leistung] in [Ort]“), Vergleiche mit namentlich genannten Wettbewerbern und die Fragen, die Käufer zum Problem stellen, bevor sie überhaupt Marken kennen. Zu jeder Antwort halten wir fest, ob Sie vorkommen, wie Sie beschrieben werden, welche Fakten genannt und welche Quellen zitiert werden und was falsch ist.</p>
          <p>Die üblichen Befunde: ein falsches Gründungsjahr oder ein falscher Standort, eine Beschreibung, die Sie mit einer ähnlich heißenden Firma verwechselt, Fähigkeiten, die Ihnen zugeschrieben werden, aber jemand anderem gehören, oder gar keine Erwähnung.</p>
          <h3>5. Position gegenüber Wettbewerbern</h3>
          <p>Wer wird genannt, wo Sie fehlen, in welchem Zusammenhang und in welchem Ton? Welche fremden Quellen haben in Ihrer Kategorie das meiste Gewicht? Das zeigt, wie KI-Engines Ihren Markt sehen und wo sich der Aufbau von Belegen zuerst auszahlt. Meist ist das der Befund, der am meisten bewegt.</p>
          <h2>Wie wir messen</h2>
          <p>Für die Website-Prüfung und die KI-Antworten nutzen wir <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, eine Plattform für das Tracking von KI-Zitaten. Der Transparenz halber: Unser Gründer Philipp Enders hat sie mitgegründet.</p>
          <p>Die Website-Prüfung läuft über das GEO-Audit von CrunchJunkie. Es bewertet eine Website von 0 bis 100 in fünf Kategorien, gewichtet danach, wie gut belegt ist, dass sie Zitate beeinflussen: Zugang für KI-Crawler (30), Zugänglichkeit der Inhalte (30), strukturierte Daten (20), technische SEO-Grundlagen (15) und <code>llms.txt</code> (5). Dasselbe Audit lassen wir auch für pmax.online laufen. Ein Score ist ein Ausgangspunkt, kein Urteil. Deshalb prüfen wir jeden Befund von Hand, bevor er in Ihren Bericht kommt.</p>
          <p>Die KI-Antworten verlangen mehr Sorgfalt, weil sie nicht deterministisch sind: Wer dieselbe Frage zweimal stellt, bekommt womöglich andere Marken genannt. Deshalb gilt:</p>
          <ul>
            <li><strong>Wiederholte Abfragen, mit ausgewiesener Stichprobe.</strong> Zu jedem Prozentwert steht, wie viele Antworten dahinterstehen. Ein Wert aus einer Handvoll Antworten ist ein Hinweis, kein Ergebnis.</li>
            <li><strong>Nennungen und Zitate getrennt.</strong> In der Antwort genannt und als Quelle verlinkt zu werden hat verschiedene Ursachen und verlangt verschiedene Maßnahmen.</li>
            <li><strong>Datiert und wiederholbar.</strong> Jeder Prompt, jede Engine und jedes Datum wird festgehalten, damit sich das Audit später gegen denselben Ausgangswert wiederholen lässt.</li>
          </ul>
          <h2>Was Sie bekommen</h2>
          <ul>
            <li><strong>Einen schriftlichen Bericht</strong> mit Befunden zu jeder der fünf Ebenen, so geschrieben, dass Entwickler und Marketing gleichermaßen damit arbeiten können.</li>
            <li><strong>Ein Fehlerprotokoll:</strong> was jede Engine über Sie sagt, welche Fakten falsch sind und woher die falsche Version wahrscheinlich stammt.</li>
            <li><strong>Eine Quellenkarte:</strong> die Seiten und Plattformen, auf die KI-Engines für Ihre Marke und Ihre Kategorie zurückgreifen, auch die, die Wettbewerber zitieren und Sie nicht.</li>
            <li><strong>Eine priorisierte Liste der Maßnahmen.</strong> Jeder Punkt hat einen Verantwortlichen (Entwicklung, Content-Team oder PR) und eine Angabe zur Beweislage: durch veröffentlichte Forschung gestützt, von der Plattform selbst dokumentiert, aufkommende Konvention oder sinnvolle Faustregel. So entscheiden Sie, wo Sie Aufwand investieren, und wissen, worauf er beruht.</li>
            <li><strong>Eine ehrliche Einschätzung zum Zeitrahmen.</strong> Ein blockierter Crawler oder fehlendes Markup ist schnell behoben. Zu verändern, was Modelle über Sie sagen, dauert über Belege auf fremden Websites deutlich länger, und wie lange, hängt von Ihrer heutigen Autorität ab.</li>
            <li><strong>Ein 30-minütiges Ergebnisgespräch</strong>, in dem wir die Befunde durchgehen und Ihre Fragen beantworten.</li>
          </ul>
          <h2>Was nach dem Audit passiert</h2>
          <p>Der Ausgangswert gehört Ihnen, egal wie Sie sich entscheiden. Drei Wege sind sinnvoll:</p>
          <ul>
            <li><strong>Sie setzen es intern um.</strong> Der Bericht ist so geschrieben, dass Ihr Team ihn ohne uns abarbeiten kann.</li>
            <li><strong>Sie setzen die Maßnahmen mit uns um.</strong> Das ist unser Programm für <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>: Grundlagen, Belege, denen KI-Engines vertrauen, und monatliches Tracking gegen den Ausgangswert aus dem Audit. Eine feste Monatspauschale, vorab vereinbart, meist 1.500–5.000 € im Monat, je nach Sprachen, Prompts, Engines und Umfang der Content- und PR-Arbeit. Das Tracking ist enthalten. Mindestlaufzeit drei Monate, danach monatlich kündbar.</li>
            <li><strong>Sie gehen breiter vor.</strong> Liegt die Lücke eher bei Reputation und Autorität als bei der Technik, gehören PR, Sichtbarkeit der Geschäftsführung und Reputationsarbeit zu <a href="/de/services/visibility-engineering/">Visibility Engineering</a>.</li>
          </ul>
          <p>Modelle werden aktualisiert und das Zitierverhalten verschiebt sich, ein Audit ist also eine Momentaufnahme. Als Faustregel: einmal im Quartal ein gründliches Audit, einmal im Monat ein leichterer Blick auf die KI-Antworten.</p>
          <h2>Wann ein GEO-Audit nicht der richtige Schritt ist</h2>
          <ul>
            <li><strong>Sie sind im Netz noch kaum präsent.</strong> Das Audit würde nur bestätigen, dass die KI nichts über Sie sagt. Bauen Sie zuerst die Website und eine Grundpräsenz auf fremden Plattformen auf. Steht es so bei Ihnen, sagen wir es Ihnen vorab.</li>
            <li><strong>Ihre Käufer recherchieren nicht.</strong> Bei Impuls- oder Niedrigpreiskäufen bringen bezahlte Kanäle fürs gleiche Geld meist mehr.</li>
            <li><strong>Sie brauchen Anfragen in den nächsten Wochen.</strong> <a href="/de/services/google-ads/">Google Ads</a> kann innerhalb weniger Tage Leads bringen. Weder das Audit noch die Maßnahmen danach können das.</li>
            <li><strong>Sie wollen eine garantierte Platzierung.</strong> Kein Audit und keine Agentur kann dafür sorgen, dass ChatGPT Sie empfiehlt. Das Audit zeigt, was in Ihrer Hand liegt.</li>
          </ul>
          <h2>Sie wollen erst selbst nachsehen?</h2>
          <p>Unser Leitfaden <a href="/de/blog/what-is-a-geo-audit/">Was ist ein GEO-Audit und wie führen Sie es durch?</a> enthält die vollständige Checkliste. Für Maßnahmen je Engine lesen Sie <a href="/de/blog/perplexity-visibility/">Perplexity-Sichtbarkeit verbessern</a> und <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">So wird Ihr Unternehmen von ChatGPT, Perplexity und Gemini empfohlen</a>. Für die Disziplin als Ganzes: <a href="/de/blog/what-is-generative-engine-optimisation/">Was ist Generative Engine Optimisation?</a> Und bevor Sie für ein Tracking-Tool zahlen, auch für unseres: <a href="/de/blog/ai-visibility-tracking-tools-2026/">was Sie vor dem Kauf prüfen sollten</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Was umfasst ein GEO-Audit von pmax?', a: 'Fünf Ebenen: Erreichbarkeit für KI-Crawler (kommen KI-Bots an Ihre Seiten), Zitierfähigkeit der Inhalte (lassen sich Ihre wichtigsten Fakten zitieren), Abdeckung als Entität (werden Sie im Netz einheitlich beschrieben), Darstellung in KI-Antworten (was ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews über Sie sagen) und Position gegenüber Wettbewerbern (wer genannt wird, wo Sie fehlen). Sie bekommen einen schriftlichen Bericht mit Fehlerprotokoll, Quellenkarte und priorisierter Maßnahmenliste sowie ein 30-minütiges Ergebnisgespräch.' },
        { q: 'Was unterscheidet ein GEO-Audit von einem SEO-Audit?', a: 'Ein SEO-Audit prüft, ob Suchmaschinen Ihre Seiten finden, verstehen und ranken können. Ein GEO-Audit prüft, was KI-Plattformen über Ihre Marke glauben, woher sie das haben und ob es stimmt. Die Grundlagen überschneiden sich, aber auch eine technisch saubere Website kann falsch oder gar nicht beschrieben werden, weil KI-Modelle Antworten aus Quellen bauen, die sie für glaubwürdig halten, nicht aus Rankings.' },
        { q: 'Wie lange dauert ein GEO-Audit?', a: 'Fünf bis sieben Werktage ab dem Moment, in dem wir Ihre Domain und Ihre Liste mit Kundenfragen haben. Schriftlicher Bericht und 30-minütiges Ergebnisgespräch folgen in derselben Woche.' },
        { q: 'Ist das erste GEO-Audit wirklich kostenlos?', a: 'Ja. Das Erstaudit kostet einschließlich schriftlichem Bericht und Ergebnisgespräch nichts, ohne Verpflichtung und ohne Verkaufsgespräch. Wir führen es mit CrunchJunkie durch, der Plattform für das Tracking von KI-Zitaten, die wir für unsere gesamte Arbeit an der KI-Sichtbarkeit nutzen. Unser Gründer Philipp Enders hat sie mitgegründet.' },
        { q: 'Was brauchen Sie von uns für das Audit?', a: 'Ihre Domain und die fünf bis zehn Fragen, die Ihre Kunden Ihrer Meinung nach stellen, bevor sie kaufen. Alles andere recherchieren wir selbst. Hilfreich sind außerdem die Wettbewerber, an die Sie Aufträge verlieren, und die Sprachen, in denen Sie verkaufen.' },
        { q: 'Welche KI-Engines deckt das Audit ab?', a: 'ChatGPT, Perplexity, Gemini, Claude und Googles AI Overviews, dieselben Engines, die wir für jeden Kunden in der KI-Sichtbarkeit messen. CrunchJunkie deckt außerdem Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek ab, und diese nehmen wir dazu, wo Ihre Käufer sie nutzen.' },
        { q: 'Was passiert nach dem Audit? Brauche ich einen Retainer?', a: 'Nein. Sie können den Bericht intern umsetzen, er ist so geschrieben, dass Ihr Team ihn ohne uns abarbeiten kann. Wenn wir die Arbeit übernehmen sollen, ist das unser Programm für KI-Sichtbarkeit: eine feste Monatspauschale, vorab vereinbart, meist 1.500–5.000 € im Monat, mit Tracking und dem Audit als Ausgangswert. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
        { q: 'Ist ein GEO-Audit für eine junge Marke sinnvoll?', a: 'Das kommt darauf an. Mit sehr wenig Präsenz im Netz bestätigt das Audit nur, dass die KI nichts über Sie sagt. Bauen Sie dann zuerst die Website und eine Grundpräsenz auf fremden Plattformen auf. Haben Sie eine etablierte Präsenz, die Sie noch nie geprüft haben, ist das Audit meist aufschlussreich. Wir sagen Ihnen das vorab ehrlich.' },
      ],
    },
  } as Record<string, ServiceDetail>,

  industries: {
    metaTitle: 'Branchen: wie sich unsere Methode anpasst | pmax',
    metaDesc: 'Was sich bei Tracking, Kanälen und Messung ändert: für E-Commerce, Immobilien, Gesundheit, Energie, Erneuerbare, Hotellerie und vier weitere Branchen.',
    eyebrow: 'Branchen, mit denen wir arbeiten',
    title: <>Eine Methode.<br />Zehn <em>Branchen</em>.</>,
    deck: 'Die Methode bleibt gleich: herausfinden, was ein echter Kunde wert ist, sicherstellen, dass die Werbeplattformen das Richtige zählen, und dann dort investieren, wo die Kaufabsicht liegt. Von Branche zu Branche ändert sich, was als echter Kunde gilt, wie lange die Entscheidung dauert, welchen Kanal Käufer nutzen und was die Regeln erlauben.',
    intro: (
      <>
        <h2>Wie sich die Methode je Branche ändert</h2>
        <p>Bevor eine Kampagne startet, beantworten wir vier Fragen. Die Antworten sind in jeder Branche andere, und sie bestimmen das meiste, was danach kommt.</p>
        <ol>
          <li><strong>Was zählt als Conversion?</strong> Für einen Shop ein Verkauf mit seiner Marge. Für einen Makler ein Eigentümer, der eine Bewertung anfragt. Für ein Hotel eine Direktbuchung. Für einen Energieversorger mit Geschäftskunden ein vertriebsqualifizierter Lead. Liegt man hier falsch, kauft Smart Bidding mehr vom Falschen: In unserer <a href="/de/cases/schulungsanbieter-google-ads/">Fallstudie zum Schulungsanbieter</a> zählte das Konto Seitenaufrufe als Leads.</li>
          <li><strong>Wie lange dauert die Entscheidung?</strong> Im E-Commerce meist Tage, bei Immobilien, Erneuerbaren und B2B-Energie Monate. Lange Entscheidungen brauchen CRM-Phasen, die als Offline-Conversions an die Plattformen zurückgehen, sonst lernen diese aus Formulareinträgen statt aus Kunden. Die Methode steht in <a href="/de/blog/crm-conversion-imports/">Hören Sie auf, auf Formulare zu optimieren</a>.</li>
          <li><strong>Wo liegt die Kaufabsicht?</strong> In der Suche, wenn Menschen bereits nach einem Anbieter suchen. Auf LinkedIn, wenn der Käufer über seine Funktion definiert ist. Auf Meta, wenn das Produkt gesehen werden muss, und mit Filter, wenn es um Leads geht.</li>
          <li><strong>Was erlauben die Regeln?</strong> Werberichtlinien im Gesundheitsbereich, regulierte Sprache in der Energiebranche und Einwilligungsregeln fürs Tracking in der EU.</li>
        </ol>
        <p>Philipp Enders, unser Gründer, betreut Konten weiterhin selbst. Wir arbeiten auf Deutsch, Englisch und Spanisch von Calvià auf Mallorca aus, zu einer festen Monatspauschale, die sich weder nach Ihrer Branche noch nach Ihrem Werbebudget richtet.</p>
      </>
    ),
    items: [
      {
        slug: 'ecommerce', num: '01', title: 'E-Commerce', variant: 'is-mint',
        deck: 'Das Ziel ist nicht Umsatz, sondern Marge. Wir spielen Produktmargen als Conversion-Werte zurück, behandeln den Produktfeed als Schaufenster und verhindern, dass Performance Max Geld für Markensuchen ausgibt, die Sie ohnehin gewinnen.',
        links: [
          { href: '/de/industries/ecommerce/', label: 'E-Commerce-Marketing' },
          { href: '/de/cases/ledxpress/', label: 'LEDXpress: +365 % Monatsumsatz in acht Monaten durch SEO' },
          { href: '/de/cases/gabionas/', label: 'Gabiona: +27 % Google-Ads-Umsatz bei gleichem Budget' },
          { href: '/de/google-ads-agentur-ecommerce/', label: 'Google Ads für Onlineshops' },
        ],
      },
      {
        slug: 'real-estate', num: '02', title: 'Immobilien', variant: 'is-slate',
        deck: 'Die wichtigen Leads sind der Eigentümer, der eine Bewertung anfragt, und der Käufer, der anruft. Mandat oder Buchung folgen Monate später. Formulargestaltung, Anruf-Tracking und CRM-Rückmeldung zählen mehr als Gebote, und auf Mallorca suchen Käufer in mehreren Sprachen.',
        links: [
          { href: '/de/industries/real-estate/', label: 'Immobilienmarketing' },
          { href: '/de/cases/unisono/', label: 'Unisono Luxury Homes: +183 % Klicks auf die Telefonnummer im Jahresvergleich' },
          { href: '/de/blog/real-estate-lead-gen/', label: 'Warum Ihr Formular das Problem ist' },
        ],
      },
      {
        slug: 'healthcare', num: '03', title: 'Gesundheit', variant: 'is-outlined',
        deck: 'Werberichtlinien unterscheiden sich nach Land und Behandlung, Vertrauen ist das Produkt, und Gesundheitsdaten dürfen nie bei einer Werbeplattform landen. Wir schreiben regelkonform, bauen Inhalte, die zeigen, wer dahintersteht, und setzen einwilligungsbasiertes, serverseitiges Tracking auf.',
        links: [
          { href: '/de/industries/healthcare/', label: 'Gesundheitsmarketing' },
          { href: '/de/cases/primundus/', label: 'PRIMUNDUS: regionales SEO für einen deutschen Pflegeanbieter, +182 % Klicks in sechs Monaten' },
        ],
      },
      {
        slug: 'renewables', num: '04', title: 'Erneuerbare Energien', variant: 'is-violet',
        deck: 'Photovoltaik, Wärmepumpen und Wallboxen für Eigenheimbesitzer und kleine Betriebe. Käufer überlegen monatelang, vergleichen Angebote und fragen zuerst nach der Förderung. Suche schlägt meist Meta, regionale Seiten schlagen eine bundesweite, und das Konto sollte aus vereinbarten Vor-Ort-Terminen lernen, nicht aus Formulareinträgen.',
        links: [
          { href: '/de/industries/renewables/', label: 'Marketing für Erneuerbare' },
          { href: '/de/blog/solar-marketing-spain/', label: 'Solar-Marketing in Spanien' },
        ],
      },
      {
        slug: 'boating', num: '05', title: 'Yachting & Bootssport', variant: 'is-yellow',
        deck: 'Eine Charter-Saison hat klar getrennte Phasen mit eigenen Zielgruppen und Preisen, Gäste buchen lange im Voraus und suchen in ihrer eigenen Sprache. Getrennte Konten pro Sprache, Remarketing-Fenster passend zum Buchungszyklus und Daten aus dem Buchungssystem zurück an die Plattformen.',
        links: [
          { href: '/de/industries/boating/', label: 'Yachting-Marketing' },
          { href: '/de/blog/yachting-marketing/', label: 'Marketing für ein Yachtcharter-Unternehmen' },
        ],
      },
      {
        slug: 'hr', num: '06', title: 'HR & Recruiting', variant: 'is-pink',
        deck: 'Zwei Zielgruppen: Unternehmen, die HR-Software oder Recruiting-Leistungen kaufen, und Kandidaten. Für die erste ist LinkedIn meist der Leitkanal, mit CRM-Phasen als Rückmeldung. Für die zweite Employer-Branding-Inhalte je Rolle.',
        links: [
          { href: '/de/industries/hr/', label: 'HR- & Recruiting-Marketing' },
          { href: '/de/blog/b2b-linkedin-playbook/', label: 'Das B2B-LinkedIn-Playbook' },
          { href: '/de/cases/vc-investor/', label: 'LinkedIn in einer anderen Branche: VC-Investor, +50 % View-Through-Rate über LinkedIns Benchmark (2020 von unserem Gründer geleitet, vor pmax)' },
        ],
      },
      {
        slug: 'retail', num: '07', title: 'Einzelhandel', variant: 'is-blue',
        deck: 'Der Verkauf passiert im Geschäft, also muss die Messung dorthin reichen: Anrufe und Kontaktanfragen je Standort. Lokale Suche, sauber umgesetzt, und Angebote, die zu dem passen, was jedes Geschäft tatsächlich liefern kann.',
        links: [
          { href: '/de/industries/retail/', label: 'Marketing für den Einzelhandel' },
          { href: '/de/cases/luxaflex/', label: 'Luxaflex-Händlernetz: −93 % Kosten pro Lead über drei Jahre' },
        ],
      },
      {
        slug: 'automotive', num: '08', title: 'Automotive', variant: 'is-orange',
        deck: 'Zwei Aufgaben zugleich: Markenkampagnen für den Hersteller und lokale Leads für die Händler. Markenbudget braucht einen Nachweis über die Reichweite hinaus, und genau den liefert eine Brand-Lift-Studie. Händler-Leads gehören in den Terminkalender des Autohauses, nicht in eine Tabelle.',
        links: [
          { href: '/de/industries/automotive/', label: 'Automotive-Marketing' },
          { href: '/de/cases/automobil/', label: 'Jaguar Land Rover: +9,4 % geschätzter Ad-Recall-Lift auf Meta (2020 von unserem Gründer geleitet, vor pmax)' },
        ],
      },
      {
        slug: 'energy', num: '09', title: 'Energie', variant: 'is-slate',
        deck: 'Versorger und Anbieter, die an Unternehmen verkaufen: Der Einkauf sitzt mit am Tisch, es gibt Vertragsfenster, regulierte Sprache und langsame Freigaben. Suche, LinkedIn und SEO laufen als ein Programm und werden an vertriebsqualifizierten Leads gemessen.',
        links: [
          { href: '/de/industries/energy/', label: 'B2B-Energiemarketing' },
          { href: '/de/cases/energieversorger/', label: 'B2B-Energieversorger: +52 % Paid-Search-Conversions, +31 % organische Impressionen' },
        ],
      },
      {
        slug: 'hospitality', num: '10', title: 'Hotellerie', variant: 'is-outlined',
        deck: 'Jede OTA-Buchung kostet Provision, also zählt die Direktbuchung: ein kurzer Buchungsablauf, Anzeigen mit einem Grund, direkt zu buchen, und Tracking aus der Buchungsmaschine, das den tatsächlich verkauften Aufenthalt meldet.',
        links: [
          { href: '/de/industries/hospitality/', label: 'Hotelmarketing' },
          { href: '/de/blog/hotel-direct-bookings/', label: 'Wie ein Hotel auf Mallorca seine Direktbuchungen gesteigert hat' },
        ],
      },
    ],
    more: (
      <>
        <h2>Nicht dabei?</h2>
        <p>Dieselbe Methode funktioniert auch außerhalb dieser zehn Branchen. Eine regulierte SaaS-Lösung: <a href="/de/cases/imero/">IMERO</a>, −60 % Kosten pro Klick und +307 % Anmeldungen in 11 Sprachen. Ein B2B-Software-Nischenmarkt: <a href="/de/cases/preo/">PREO</a>, +72 % organische Klicks durch Content-SEO. Ein Kursanbieter mit drei Standorten: <a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter</a>, 2,2-mal so viele Leads bei gleichem Budget. Alle Ergebnisse, mit Messgröße und Zeitraum, finden Sie in unseren <a href="/de/cases/">Referenzen</a>.</p>
      </>
    ),
    faqs: [
      { q: 'Arbeiten Sie nur mit diesen zehn Branchen?', a: 'Nein. Das sind die Branchen, die wir ausführlich beschrieben haben. Dieselbe Methode läuft auch für SaaS, B2B-Software und Bildung: siehe IMERO, PREO und den Schulungsanbieter in unseren Referenzen.' },
      { q: 'Mein Unternehmen passt auf zwei Seiten. Welche gilt?', a: 'Entscheidend ist, wer kauft. Wer Solaranlagen oder Wärmepumpen an Eigenheimbesitzer verkauft, gehört zu den Erneuerbaren; wer Energieverträge an Unternehmen verkauft, auf die Energie-Seite. Einzelhandel heißt Verkauf über Ladengeschäfte, E-Commerce Verkauf online.' },
      { q: 'Berechnen Sie je nach Branche unterschiedlich?', a: 'Nein. Eine feste monatliche Pauschale, typischerweise 1.500–5.000 €, je nach Zahl der Kanäle, nie ein Prozentsatz Ihres Werbebudgets. Mindestlaufzeit drei Monate, danach monatlich kündbar. Unser Tagessatz liegt bei 700 €.', link: { href: '/de/preise/', label: 'Preise im Detail →' } },
      { q: 'Sind Sie Google Partner?', a: 'Ja. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner. Was Kunden über die Zusammenarbeit sagen, Kritik eingeschlossen, steht auf unserer Seite mit Erfahrungen.', link: { href: '/de/erfahrungen/', label: 'Erfahrungen lesen →' } },
      { q: 'Heißt eine Branchenseite, dass Sie ein festes Playbook abarbeiten?', a: 'Nein. Die ersten Wochen sind Prüfungen, keine Kampagnen: was die Konten als Conversion zählen, ob CRM-Phasen zurückgespielt werden können, wo die Kaufabsicht liegt und was die Regeln erlauben. Die Branchenseiten zeigen, was diese Prüfungen meist ergeben.' },
    ],
  },

  industryDetail: {
    ecommerce: {
      metaTitle: 'E-Commerce-Marketing: Shopping, PMax & SEO, Festpreis | pmax',
      metaDesc: 'Google Shopping, Performance Max, Meta und SEO für Online-Shops. Erst Tracking und Feed, dann Gebote nach Marge. Pauschale statt % vom Werbebudget.',
      headline: <>E-Commerce-Marketing,<br />das mit <em>Marge</em> rechnet.</>,
      deck: 'Wir betreuen Google Shopping, Performance Max, Paid Social und SEO für Online-Shops, die in einem oder mehreren europäischen Märkten verkaufen. Die Reihenfolge ist fast immer dieselbe: Zuerst sorgen wir dafür, dass die Werbeplattformen echte Bestellungen mit echten Werten sehen. Dann bringen wir den Produktfeed in Ordnung, trennen Markensuchen von neuer Nachfrage und skalieren erst danach. Monatliche Pauschale, nie ein Prozentsatz Ihres Werbebudgets.',
      stats: [
        { num: '+27 %', label: 'Google-Ads-Umsatz bei gleichem Budget: Gabiona, fünf europäische Märkte' },
        { num: '+33 %', label: 'Durchschnittlicher Bestellwert im selben Konto, im Vorjahresvergleich' },
        { num: '+365 %', label: 'Monatsumsatz nach acht Monaten SEO: LEDXpress' },
        { num: '0 %', label: 'Ihres Werbebudgets als unser Honorar' },
      ],
      prose: (
        <>
          <h2>Für wen diese Seite ist</h2>
          <p>Für Online-Shops mit eigenen Produkten oder einem kuratierten Sortiment, meist mit Google als wichtigstem bezahlten Kanal und oft in mehr als einem Land. Zwei unserer veröffentlichten Referenzen sind Online-Shops. <a href="/de/cases/gabionas/">Gabiona</a>, ein deutscher Hersteller von Gabionen, verkauft europaweit; wir haben Google Shopping und dynamisches Remarketing für die fünf Märkte außerhalb Deutschlands betreut. <a href="/de/cases/ledxpress/">LEDXpress</a>, ein europäischer Shop für LED-Beleuchtung, hat seinen Monatsumsatz mit einem SEO-Programm in acht Monaten um 365 % gesteigert. Wenn Sie vor allem über Filialen oder ein Händlernetz verkaufen, passt unsere Seite zum <a href="/de/industries/retail/">Einzelhandel</a> besser. Wie wir Shopping und Performance Max für Shops führen, die nach Spanien und in ganz Europa verkaufen, steht auf der Seite <a href="/de/google-ads-agentur-ecommerce/">Google Ads Agentur für E-Commerce</a>.</p>
          <p>Das Shopsystem ist weniger wichtig als die Daten, die es liefert. Wir brauchen ein Kauf-Event mit Bestellwert, einen Produktfeed mit aktuellen Preisen und Beständen und Kategorie- und Produkt-Templates, die wir für SEO anpassen dürfen. Philipp Enders, der pmax gegründet hat, betreut Konten weiterhin selbst. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner.</p>
          <h2>Was wir zuerst prüfen</h2>
          <p>Jede Zusammenarbeit beginnt mit einer Zuhörphase: Wir sehen uns die Daten an und sprechen mit Ihrem Team, bevor wir etwas vorschlagen. In einem Online-Shop entscheiden vier Fragen über fast alles Weitere.</p>
          <ol>
            <li><strong>Sieht Google echte Bestellungen mit echten Werten?</strong> Wir prüfen, ob das Kauf-Event pro Bestellung genau einmal feuert, den Warenkorbwert mitgibt und ob in Google Ads der tatsächliche Wert ankommt. Haben alle Conversions denselben Wert oder gar keinen, hat das Bidding auf die Zahl der Bestellungen optimiert, nicht auf Umsatz. Bei Meta und TikTok prüfen wir, ob Conversions API und Events API angebunden sind, denn reines Browser-Tracking verliert Bestellungen. Wie das Setup aussieht, steht in unserem <a href="/de/blog/tracking-setup-guide/">Tracking-Leitfaden</a>.</li>
            <li><strong>Was ist eine Bestellung nach Kosten wert?</strong> Wir fragen nach der Bruttomarge je Produktgruppe und, wo Retouren eine Rolle spielen, nach der Retourenquote. Der Break-even-ROAS ist 1 geteilt durch die Bruttomarge: Bei 35 % Marge müssen Anzeigen das 2,86-Fache ihrer Kosten einspielen, bevor sie Geld verdienen. Ziele liegen über dieser Linie und werden nicht aus einem Benchmark übernommen.</li>
            <li><strong>Stimmt der Feed?</strong> Im Merchant Center sehen wir uns Ablehnungen an, Preise oder Bestände, die nicht zur Landingpage passen (ein häufiger Grund für Kontosperrungen), fehlende GTINs und Titel, die das Produkt nennen, aber Farbe, Größe oder Material weglassen.</li>
            <li><strong>Wie viel vom Ergebnis ist Ihre eigene Marke?</strong> Wir trennen Markensuchen von allem anderen. Eine Performance-Max-Kampagne ohne Markenausschlüsse rechnet sich Käufer zu, die Ihren Shopnamen eingetippt haben und ohnehin gekauft hätten.</li>
          </ol>
          <h2>Wie wir das Konto aufbauen</h2>
          <p>Die Struktur folgt Marge und Bestand, nicht dem Shopmenü.</p>
          <ul>
            <li><strong>Standard Shopping oder Performance Max.</strong> Standard Shopping gibt Kontrolle auf Produktebene und zeigt die Suchbegriffe. Performance Max erreicht mehr Platzierungen, braucht aber gute Conversion-Daten und einen sauberen Feed. Ein junges Konto mit wenigen Bestellungen, ein Feed, an dem noch gearbeitet wird, oder ein Sortiment mit sehr unterschiedlichen Margen startet meist mit Standard Shopping. Die Abwägung steht in unserem <a href="/de/blog/google-shopping-kampagne-leitfaden/">Google-Shopping-Leitfaden</a>.</li>
            <li><strong>Gruppen nach Margenstufe oder Kategorie,</strong> jede mit eigenem Ziel, damit eine margenstarke Linie nicht in einem Durchschnitt einen Verlustbringer mitfinanziert. Custom Labels im Feed tragen Marge, Saison und Lagerstatus.</li>
            <li><strong>Die Marke in einer eigenen Suchkampagne</strong> und aus Performance Max ausgeschlossen, damit Sie sehen, was der Non-Brand-Traffic leistet.</li>
            <li><strong>Remarketing entlang des Entscheidungszyklus.</strong> Bei überlegten Käufen entscheiden der zweite und dritte Besuch. Für Gabiona hat dynamisches Remarketing wiederkehrenden Besuchern genau die Produkte gezeigt, die sie angesehen hatten, mit Zielgruppen, die wir in Google Analytics danach gebildet haben, wo jemand in seiner Entscheidung stand. Der durchschnittliche Bestellwert stieg im Vorjahresvergleich um 33 %, der Google-Ads-Umsatz um 27 % und die Klicks um 79 %, bei gleichem Budget wie im Vorjahr.</li>
            <li><strong>Paid Social, wenn genug Creative da ist.</strong> Meta kann Nachfrage erzeugen, die es in der Suche noch nicht gibt, aber die Anzeigen nutzen sich schnell ab. Wir betreuen <a href="/de/services/paid-social/">Meta und TikTok</a> für Shops, die jede Woche neue Anzeigen liefern können, über uns oder intern, und sagen es offen, wenn das nicht geht. Wie sich die drei Plattformen für Online-Shops unterscheiden, steht in <a href="/de/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs. Meta vs. TikTok im E-Commerce</a>.</li>
            <li><strong>SEO auf Kategorie- und Produkt-Templates.</strong> Crawling und Indexierung bereinigen (Filter-URLs, Canonicals), Kategorien sauber mit Produkten verlinken, vollständiges Product-Schema und Kategorietexte für Käufer. Bei LEDXpress haben wir anhand der Suchbegriffe, die in Google Ads bereits konvertierten, entschieden, welche organischen Keywords zuerst drankommen. Die organischen Klicks stiegen von 1.030 auf 3.430 im Monat, die Conversion Rate von 1,45 % auf 2,30 %. Dieselben Produktdaten nutzen auch KI-Shopping-Antworten: mehr dazu in <a href="/de/blog/gpt-shopping/">Was ChatGPT Shopping für Online-Shops bedeutet</a> und auf unserer <a href="/de/services/seo/">SEO-Seite</a>.</li>
          </ul>
          <h2>Was typischerweise schiefläuft</h2>
          <p>Die gleichen Probleme finden wir in den meisten E-Commerce-Audits:</p>
          <ul>
            <li><strong>Ziele ohne Break-even.</strong> Das Konto erreicht seinen Ziel-ROAS und verliert trotzdem Geld.</li>
            <li><strong>Der ganze Katalog in einer Performance-Max-Gruppe.</strong> Die Bestseller ziehen das Budget, der Rest des Sortiments bekommt nie eine faire Chance.</li>
            <li><strong>Markennachfrage als Neukunden gezählt,</strong> wodurch Performance Max besser aussieht, als es ist.</li>
            <li><strong>Feed und Shop laufen im Sale auseinander.</strong> Preise ändern sich im Shop, aber nicht im Feed, und Produkte werden genau an den wichtigsten Tagen abgelehnt.</li>
            <li><strong>Zu viele Änderungen vor der Saison.</strong> Ein neues Ziel oder Budget für eine laufende Kampagne startet die Lernphase nicht neu, eine neue Kampagne oder ein neues Conversion-Ziel schon. Und jede Änderung braucht ein bis zwei Conversion-Zyklen, bevor man sie bewerten kann. Details in unserem <a href="/de/blog/google-ads-lernphase-black-friday-2026/">Beitrag zur Lernphase vor Black Friday</a>.</li>
            <li><strong>Einstellungen, die Google selbst ändert.</strong> Seit dem 17. August 2026 werden budgetbegrenzte Kampagnen, die ihr Ziel übertreffen, zurück zum Ziel gesteuert (<a href="/de/blog/performance-max-bidding-change-august-2026/">was sich geändert hat</a>). Seit dem 4. Dezember 2026 verwenden neue Performance-Max-Kampagnen standardmäßig Bilder von Ihren Landingpages. Beides verlangt eine Entscheidung pro Kampagne.</li>
          </ul>
          <h2>Woran wir Erfolg messen</h2>
          <ul>
            <li><strong>Umsatz und Rohertrag nach Werbekosten,</strong> gemessen am Break-even, nicht am ROAS der Plattform allein. Jede Plattform rechnet sich Verkäufe zu, deshalb gleichen wir einmal im Monat ab, was die Plattformen melden und was in Ihrem Shop tatsächlich bestellt wurde.</li>
            <li><strong>Brand und Non-Brand getrennt berichtet.</strong></li>
            <li><strong>Durchschnittlicher Bestellwert sowie Neu- und Bestandskunden,</strong> soweit die Shopdaten das hergeben.</li>
            <li><strong>Dieselben Monate im Vorjahresvergleich,</strong> weil E-Commerce saisonal ist.</li>
            <li><strong>Jede Änderung nach zwei Conversion-Zyklen oder zwei Wochen bewertet,</strong> je nachdem, was länger ist. Neue Google-Funktionen wie AI Max testen wir sauber und schreiben das Erfolgskriterium vorher auf (<a href="/de/blog/ai-max-richtig-testen/">wie wir AI Max testen</a>).</li>
          </ul>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Wenn sich Kauf-Tracking oder Feed nicht reparieren lassen,</strong> macht mehr Budget das Problem nur größer. Wir bringen das zuerst in Ordnung, oder wir fangen nicht an.</li>
            <li><strong>Performance Max auf einem Konto mit sehr wenigen Bestellungen</strong> hat zu wenig, woraus es lernen kann. Erst Standard Shopping.</li>
            <li><strong>Meta oder TikTok ohne stetigen Nachschub an neuen Anzeigen.</strong> Dann gehört das Geld zu Google, bis das Creative da ist.</li>
            <li><strong>SEO, wenn Sie nächsten Monat Umsatz brauchen.</strong> Bei LEDXpress hat es acht Monate gedauert, und das mit einem Google-Ads-Konto, das schon zeigte, welche Keywords konvertieren.</li>
            <li><strong>Anzeigen reparieren kein Angebot, das nicht mithalten kann.</strong> Bei Gabiona lagen Versandkosten, Trusted Shops und Aktionen außerhalb Deutschlands nicht in unserer Hand. Das Briefing war deshalb, mit Google Ads allein und gleichem Budget mehr herauszuholen. Klären Sie, welche dieser Grenzen bei Ihnen gelten, bevor Sie das Budget erhöhen.</li>
          </ul>
          <h2>Was es kostet</h2>
          <p>Eine monatliche Pauschale, typischerweise 1.500 bis 5.000 €, je nachdem, wie viele Kanäle wir betreuen, nie ein Prozentsatz Ihres Werbebudgets (<a href="/de/blog/agency-pricing-honest/">warum wir so abrechnen</a>). Das Werbebudget zahlen Sie direkt an Google und Meta. Die Mindestlaufzeit beträgt drei Monate, danach läuft die Zusammenarbeit von Monat zu Monat. Die einzelnen Kanäle beschreiben wir auf eigenen Seiten: <a href="/de/services/google-ads/">Google Ads</a>, <a href="/de/services/seo/">SEO</a> und <a href="/de/services/paid-social/">Paid Social</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Was prüft pmax in den Werbekonten eines Online-Shops zuerst?', a: 'Vier Dinge. Ob Google jede Bestellung genau einmal und mit dem echten Bestellwert erhält. Was eine Bestellung nach Bruttomarge und Retouren wert ist, denn daraus ergibt sich der Break-even-ROAS. Ob der Merchant-Center-Feed bei Preis, Bestand und Attributen zum Shop passt. Und wie viel des gemeldeten Ergebnisses von Menschen kommt, die nach Ihrer Marke suchen. Fast alles, was wir in den ersten Monaten ändern, folgt aus diesen Antworten.' },
        { q: 'Welcher ROAS ist für einen Online-Shop gut?', a: 'Eine allgemeingültige Zahl gibt es nicht. Der Break-even-ROAS ist 1 geteilt durch die Bruttomarge: Bei 35 % Marge müssen Anzeigen das 2,86-Fache ihrer Kosten einspielen, bevor sie Geld verdienen. Wir setzen Ziele über Ihrem Break-even, berücksichtigen Retouren und berichten Brand und Non-Brand getrennt, damit Käufer, die ohnehin gekauft hätten, die Zahl nicht schönen.' },
        { q: 'Performance Max oder Standard Shopping: Was passt zu einem Online-Shop?', a: 'Das hängt vom Konto ab. Standard Shopping gibt Kontrolle auf Produktebene und zeigt die Suchbegriffe. Das passt zu jungen Konten mit wenigen Bestellungen, zu Feeds, an denen noch gearbeitet wird, und zu Sortimenten mit sehr unterschiedlichen Margen. Performance Max erreicht mehr Platzierungen, braucht aber gute Conversion-Daten und einen sauberen Feed. Wo wir es einsetzen, schließen wir die Marke aus, führen sie in einer eigenen Suchkampagne und gruppieren Produkte nach Marge oder Kategorie.' },
        { q: 'Braucht ein Online-Shop neben Google auch Meta und TikTok?', a: 'Nicht immer. Google erreicht Menschen, die schon nach Ihren Produkten suchen. Meta und TikTok können Nachfrage erzeugen, aber die Anzeigen nutzen sich schnell ab. Das rechnet sich nur, wenn jede Woche neues Creative kommt, von uns oder aus Ihrem Team. Wenn nicht, raten wir, das Budget bei Google zu lassen, bis das möglich ist.' },
        { q: 'Mit welchen Shopsystemen arbeiten Sie?', a: 'Der größte Teil der Arbeit passiert im Merchant Center, in den Werbeplattformen und in Ihrer Analyse, deshalb ist das Shopsystem weniger wichtig als die Daten, die es liefert. Wir brauchen ein Kauf-Event mit Bestellwert, einen Produktfeed mit aktuellen Preisen und Beständen und Kategorie- und Produkt-Templates, die wir für SEO anpassen können.' },
        { q: 'Was kostet pmax für einen Online-Shop, und wie lange binde ich mich?', a: 'Eine monatliche Pauschale, typischerweise 1.500 bis 5.000 €, je nachdem, wie viele Kanäle wir betreuen, nie ein Prozentsatz Ihres Werbebudgets. Das Mediabudget zahlen Sie direkt an Google und Meta. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
      ],
      relatedCase: { slug: 'gabionas', variant: 'is-mint', title: 'Ähnliche Arbeit — Gabiona: +27 % Google-Ads-Umsatz und +33 % durchschnittlicher Bestellwert bei gleichem Budget' },
    },
    'real-estate': {
      metaTitle: 'Immobilienmarketing für Makler und Villenmarken | pmax',
      metaDesc: 'Wie wir Google Ads, SEO und Meta für Makler und Villenmarken steuern: Anrufe und Anfragen bis ins CRM gemessen, Suche in der Sprache der Käufer.',
      headline: <>Immobilien&shy;marketing,<br />gemessen an <em>echten</em> Anfragen.</>,
      deck: 'Für Makler, Bauträger und Villenmarken, deren Käufer oft im Ausland leben und in einer anderen Sprache suchen. Wir messen Anrufe und Anfragen bis in Ihr CRM, schalten Suchkampagnen in der Sprache jedes Käufers und bauen auf Ihrer eigenen Website die Seiten, die Portale nicht haben. Feste Monatspauschale, nie ein Prozentsatz Ihres Werbebudgets.',
      stats: [
        { num: '+183 %', label: 'Klicks auf die Telefonnummer im Jahresvergleich, Unisono Luxury Homes' },
        { num: '0,8 % → 1,9 %', label: 'Organische Klickrate, gleiches Programm' },
        { num: '34,9 → 20,2', label: 'Durchschnittliche Google-Position, gleiches Programm' },
      ],
      prose: (
        <>
          <h2>Zwei Zielgruppen, zwei Setups</h2>
          <p>Immobilienmarketing muss meist zwei Menschen gleichzeitig bedienen. Der Käufer lebt oft im Ausland, recherchiert lange und sucht in seiner eigenen Sprache. Der Eigentümer, der über einen Verkauf nachdenkt, lebt vor Ort und will wissen, was sein Haus wert ist. Beide nutzen andere Suchbegriffe, brauchen andere Standorteinstellungen, andere Formulare und eine andere Nachbetreuung. Ein deutsches Paar auf der Suche nach einem Ferienhaus und ein Anleger, der eine Rendite sucht, führen verschiedene Gespräche. In einer gemeinsamen Kampagne mitteln sich die Unterschiede heraus, und beide werden schlecht bedient. Deshalb bauen und berichten wir sie getrennt.</p>
          <h2>Was wir zuerst prüfen</h2>
          <ul>
            <li><strong>Was als Lead zählt.</strong> Anrufe, Klicks auf die Telefonnummer, Formulare und E-Mails, je Sprache. Bei Immobilien ist oft das Telefon die Conversion. Bei <a href="/de/cases/unisono/">Unisono Luxury Homes</a>, einer Villenmarke auf Mallorca mit Verkauf und hochwertiger Saisonvermietung, war der Klick auf die Telefonnummer das Ereignis, das eine Buchung am besten vorhersagte. Also wurden die Kampagnen darum herum gebaut.</li>
            <li><strong>Ob der Lead mit seiner Klick-ID im CRM landet.</strong> Wird die Klick-ID von Google oder Meta beim Kontakt gespeichert, lassen sich spätere Ergebnisse (Besichtigung, Angebot, Maklerauftrag, Verkauf) als Offline-Conversions mit echtem Wert an die Plattformen zurückspielen. Ohne das optimieren die Plattformen auf die billigsten Formulareinträge. Wie das funktioniert, steht in unserem Beitrag <a href="/de/blog/crm-conversion-imports/">Auf Umsatz optimieren statt auf Formulare</a>.</li>
            <li><strong>Standorteinstellungen.</strong> Google Ads steht standardmäßig auf „Präsenz oder Interesse“. Für eine lokale Bewertungskampagne heißt das: Geld für Menschen irgendwo in Spanien, die sich einmal für Ihre Gegend interessiert haben. Wir stellen am ersten Tag auf „Präsenz“ um.</li>
            <li><strong>Die Website unter Last.</strong> Bei Unisono war die alte Plattform die größte Bremse: langsame Objektseiten, Formulare, die unter Last unbemerkt Anfragen verloren, und eine Sprachumschaltung, die gegen den Nutzer arbeitete. Wir haben das Design behalten, die Technik ersetzt, die Telefonnummer auf jeder Seite sichtbar oben platziert und das Anfrageformular neu gebaut.</li>
            <li><strong>Ihr eigener Name in der Suche.</strong> Wenn Sie nicht selbst auf Ihre Marke werben, kann es ein anderer tun.</li>
          </ul>
          <h2>Käufer im Ausland: in ihrer Sprache, dort, wo sie wohnen</h2>
          <p>Internationale Käufer suchen von zu Hause aus, in ihrer Sprache, lange bevor sie anreisen. Wir zielen per „Präsenz“ auf die Länder, in denen sie leben, und das Ziel steckt im Suchbegriff. Deutsche Suchen wie „Immobilien Mallorca kaufen“ oder „Finca kaufen Mallorca“ haben weniger Konkurrenz als die englischen, und kaum eine Agentur bespielt sie richtig. Jede Sprache bekommt eigene Kampagnen, Anzeigen und Landingpages, mit hreflang, damit Google die richtige Version zeigt. Bei Unisono waren das Englisch, Deutsch und Spanisch.</p>
          <p>Zwei Kanäle sind hier mehr wert, als die meisten Agenturen annehmen:</p>
          <ul>
            <li><strong>Microsoft Ads.</strong> Das Bing-Publikum ist tendenziell älter und einkommensstärker, also genau die Käufer von Luxusimmobilien. Im Konto von Unisono war die Conversion-Rechnung auf Microsoft Ads für mehrere Vermietungssegmente 30–40 % besser als auf Google.</li>
            <li><strong>LinkedIn</strong>, um Führungskräfte in Deutschland, Österreich und der Schweiz zu erreichen, die im Luxussegment am Mittelmeer kaufen. Das ist teuer und lohnt sich nur, wenn das Budget reicht, um dieselbe kleine Zielgruppe wiederholt zu erreichen. Wann, steht in unserem <a href="/de/blog/how-to-advertise-business-mallorca/">Leitfaden zur Werbung auf Mallorca</a>.</li>
          </ul>
          <p>Meta hält Objekte bei Menschen präsent, die die Website schon besucht haben. Von TikTok raten wir bei hochpreisigen Immobilien meist ab: falsches Format, falsches Publikum.</p>
          <h2>Eigentümer vor Ort: die Bewertungsseite</h2>
          <p>Bei Verkäufern macht die Bewertungs- oder Anfrageseite die meiste Arbeit, und die meisten verlieren die Leute im Formular. Die Regeln, nach denen wir arbeiten, stehen in unserem Beitrag <a href="/de/blog/real-estate-lead-gen/">Warum Ihr Formular das Problem ist</a>:</p>
          <ul>
            <li>Das Formular in kurze Schritte teilen statt einer langen Seite.</li>
            <li>Erst die leichten Fragen (Objektart, Lage), die Kontaktdaten zuletzt.</li>
            <li>Den Fortschritt anzeigen, damit Begonnenes zu Ende geführt wird.</li>
            <li>Das Formular zur Qualifizierung nutzen: Zeitrahmen, Objektart, Preisspanne. Sie bekommen weniger Leads, und Ihre Makler danken es Ihnen.</li>
            <li>Auf dem Handy die passende Tastatur für E-Mail- und Zahlenfelder öffnen.</li>
          </ul>
          <p>Diese Kampagnen sind lokal und laufen das ganze Jahr auf Spanisch, dazu auf Deutsch oder Englisch, wenn Ihre Eigentümer ausländische Residenten sind.</p>
          <h2>Gegen die Portale antreten</h2>
          <p>Allgemeine Immobiliensuchen gehören großen Portalen mit Budgets, mit denen kein Makler mithalten kann. Ihre Portal-Inserate betreuen wir nicht. Wir bauen den Kanal, der Ihnen gehört, daneben auf, so wie bei Unisono: Seiten zu konkreten Suchabsichten („Villa in Pollença mit Koch mieten“, nicht „Villa Mallorca“), Objektseiten mit sauberem Schema, echten Fotos und Texten, die die Fragen der Käufer beantworten, dünne Seiten entfernt. Das ist ein Zwölf-Monats-Spiel, und so sehen auch die Ergebnisse aus. Im Jahresvergleich stieg die organische Klickrate von Unisono von 0,8 % auf 1,9 %, die durchschnittliche Position verbesserte sich von 34,9 auf 20,2. Die Gesamtklicks stiegen nur leicht, von 354 auf 381; der Gewinn liegt darin, was jeder Auftritt in Google jetzt bringt. Dieselbe Arbeit macht Sie auch für KI-Suchen zitierfähig, siehe unsere <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>.</p>
          <h2>Budget und Timing</h2>
          <p>Immobilienverkauf wird das ganze Jahr beworben, mit viel flacherer Saison als der Tourismus. Vermietung folgt dem Urlaubskalender und startet früh im Jahr. Suchanzeigen bringen nach einem sauberen Setup innerhalb von Wochen Anfragen; SEO baut sich über ein Jahr auf. Weil Verkäufe lange dauern, bewerten wir die ersten Monate nach qualifizierten Anfragen und Besichtigungen, die Verkäufe später.</p>
          <h2>Was meistens schiefläuft</h2>
          <ul>
            <li><strong>Optimierung auf Formulareinträge.</strong> Die Plattform findet die billigsten Ausfüller. Die Lösung sind Offline-Conversions mit echten Werten, nicht mit einem festen Platzhalter.</li>
            <li><strong>Langsame Rückmeldung oder Rückmeldung in der falschen Sprache.</strong> Eine gute Anfrage kühlt schnell ab. Das kann keine Anzeige lösen, und wir sagen Ihnen, wenn es der Engpass ist.</li>
            <li><strong>Ganz Spanien als Zielgebiet</strong>, mit Klicks von Menschen, die in Ihrer Gegend nie kaufen werden.</li>
            <li><strong>Berichte, die nach einer Änderung in die Irre führen.</strong> Als bei Unisono die Anfrageformulare zusammengelegt wurden, zeigte das alte englische Kontaktformular −100 %. Das war ein Tracking-Effekt der Zusammenlegung, kein Verlust an Anfragen, und der Bericht sagte das auch. Wir vermerken jede solche Änderung, damit niemand falsche Schlüsse zieht.</li>
          </ul>
          <h2>Wie wir messen</h2>
          <p>Jede Woche: Anrufe, Klicks auf die Telefonnummer und Anfragen nach Sprache und Quelle. Jeden Monat: qualifizierte Leads und Besichtigungen aus Ihrem CRM, an die Plattformen zurückgespielte Aufträge und Verkäufe, Kosten pro qualifiziertem Lead sowie organische Klickrate und Position aus der Search Console. Wir stellen die Plattformzahlen neben Ihr CRM. Laufen sie auseinander, wird zuerst das Tracking repariert. Bei Unisono liefen SEO, Google Ads, Microsoft Ads und die Website über einen gemeinsamen Kalender mit wöchentlicher Prüfung, nicht als vier getrennte Projekte.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li>Niemand geht in der Sprache des Käufers ans Telefon, oder Anfragen warten tagelang auf Antwort.</li>
            <li>Ihre Objekte stehen nur auf Portalen, und die Website lässt sich nicht ändern. Dann kommt zuerst die Website: Bei Unisono hätte keine Werbung eine Seite gerettet, die Anfragen verlor.</li>
            <li>Was aus den Leads wird, wird nirgends festgehalten. Wir können Anzeigen schalten, aber nicht auf Verkäufe optimieren; dieses Minimum einzurichten wäre der erste Schritt.</li>
            <li>Das Budget ist zu klein, um genug Anfragen zum Lernen zu erzeugen. Unser <a href="/de/blog/google-ads-agency-mallorca/">Leitfaden zur Wahl einer Google-Ads-Agentur auf Mallorca</a> nennt das Mindestbudget, mit dem wir arbeiten.</li>
          </ul>
          <h2>Kosten und Zusammenarbeit</h2>
          <p>Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz Ihres Werbebudgets. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar. Wir sind Google Partner, Meta Business Partner und Microsoft Advertising Partner. Für Makler auf dem spanischen Festland behandelt unsere Seite <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a> die regionale Suche; für Immobilienbetriebe auf der Insel, die alles aus einer Hand wollen, gibt es die Seite <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Wie gewinnen Sie Leads für ein Maklerbüro?', a: 'Wir trennen die beiden Zielgruppen. Für Verkäufer eine lokale Bewertungsseite mit einem kurzen mehrstufigen Formular, das Zeitrahmen, Objektart und Preis abfragt, und Standort-Targeting auf „Präsenz“. Für Käufer Suchkampagnen in der Sprache jedes Käufers, ausgerichtet auf die Länder, in denen sie leben. Anrufe und Klicks auf die Telefonnummer zählen als Leads, und Leads landen mit ihrer Klick-ID im CRM, damit die Plattformen lernen, welche zu Besichtigungen und Verkäufen werden.' },
        { q: 'Wie erreichen Sie deutsche und andere ausländische Käufer?', a: 'Dort, wo sie wohnen, in ihrer Sprache. Wir zielen auf ihre Heimatländer, das Ziel steckt im Suchbegriff („Immobilien Mallorca kaufen“, „Finca kaufen Mallorca“), und deutsche Anzeigen führen auf deutsche Seiten. Außerdem testen wir Microsoft Ads, das ältere, einkommensstarke Suchende erreicht, und LinkedIn für Führungskräfte in Deutschland, Österreich und der Schweiz, wenn das Budget es zulässt.' },
        { q: 'Kann ein kleiner Makler oder eine Villenmarke bei Google gegen die großen Portale bestehen?', a: 'Nicht bei den allgemeinen Begriffen, und das muss er auch nicht. Gewonnen wird bei konkreten Suchen, die Portale schlecht beantworten, mit Objektseiten mit sauberem Schema, echten Fotos und Texten, die Käuferfragen beantworten, auf einer schnellen Website. Bei Unisono stieg die organische Klickrate in einem Jahr von 0,8 % auf 1,9 %, die durchschnittliche Position verbesserte sich von 34,9 auf 20,2. Es ist ein Zwölf-Monats-Spiel.' },
        { q: 'Woher wissen Sie, welche Leads zu Verkäufen werden?', a: 'Wir speichern die Klick-ID von Google oder Meta mit jeder Anfrage in Ihrem CRM. Wird aus einem Lead eine Besichtigung, ein Auftrag oder ein Verkauf, geht dieses Ereignis mit seinem echten Wert als Offline-Conversion an die Plattformen zurück. Jeden Monat gleichen wir die Plattformzahlen mit Ihrem CRM ab.' },
        { q: 'Haben Sie Erfahrung mit Immobilien auf Mallorca?', a: 'Ja. Unisono Luxury Homes, eine Villenmarke auf Mallorca mit Verkauf und hochwertiger Saisonvermietung, ist unser Kunde. Wir betreuen SEO, Google Ads und Microsoft Ads und haben die Website neu gebaut. Die Klicks auf die Telefonnummer stiegen im Jahresvergleich um 183 %, die organische Klickrate um 138 %. Die vollständige Fallstudie steht auf unserer Website.' },
        { q: 'Was kostet das, und wie lange läuft der Vertrag?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz des Werbebudgets. Das Werbebudget zahlen Sie separat direkt an die Plattformen. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: +183 % Klicks auf die Telefonnummer, +138 % organische Klickrate — SEO, Paid Search und eine neue Website' },
    },
    healthcare: {
      metaTitle: 'Marketing für Kliniken, Praxen & Pflegedienste | pmax',
      metaDesc: 'SEO, Google Ads und einwilligungsbasiertes Tracking für Kliniken und Pflegeanbieter. Geschrieben für den, der sucht, gemessen an echten Anfragen.',
      headline: <>Marketing für Kliniken<br />und <em>Pflege</em>.</>,
      deck: 'SEO, Google Ads und Tracking für Privatkliniken, Praxen und Pflegeanbieter in Deutschland und Spanien. Ausgerichtet auf die Person, die tatsächlich sucht, auf die Regeln, was Sie versprechen dürfen, und auf Anfragen, die sich zählen lassen.',
      stats: [
        { num: '+535 %', label: 'Organische Impressionen für PRIMUNDUS, letzte sechs Monate vs. die sechs davor' },
        { num: '+182 %', label: 'Organische Klicks für PRIMUNDUS, gleicher Zeitraum' },
        { num: '193', label: 'Keywords von PRIMUNDUS auf Seite 1 bei Google' },
        { num: 'Einwilligung zuerst', label: 'Serverseitiges Tagging und Consent Mode v2, bevor eine Kampagne Geld ausgibt' },
      ],
      prose: (
        <>
          <p>Gesundheitsmarketing scheitert meist an denselben Stellen. Die Seite ist für den Patienten geschrieben, obwohl jemand anderes sucht. Die Anzeige verspricht mehr, als erlaubt ist. Das Tracking schickt mehr an Google und Meta, als es sollte, oder zählt Seitenaufrufe als Anfragen. Hier beschreiben wir, wie wir das vermeiden. Unser veröffentlichter Gesundheitsfall ist ein deutscher Anbieter von 24-Stunden-Pflege, <a href="/de/cases/primundus/">PRIMUNDUS</a>. Der Rest dieser Seite ist die Methode, mit der wir für Kliniken, Praxen und Pflegedienste arbeiten.</p>
          <h2>Wer sucht, ist oft nicht der Patient</h2>
          <p>Die wichtigste Erkenntnis aus dem PRIMUNDUS-Projekt hat die ganze Strategie verändert. In der 24-Stunden-Pflege sucht fast nie die Person, die Pflege braucht. Es sucht die Tochter, der Ehepartner oder die Nichte, die sich um die Organisation kümmert. Diese Menschen suchen mit anderen Worten, in anderen Momenten und mit anderen Sorgen. Die alte Website war für den Patienten geschrieben, die neue für die Angehörigen.</p>
          <p>Deshalb steht bei jedem Gesundheitskunden dieselbe Frage am Anfang: Wer tippt die Suche ein, und wovor hat diese Person Angst? Bei einer Privatklinik kann das der Patient selbst sein. Bei Seniorenpflege, Kindergesundheit oder einer Zweitmeinung ist es oft jemand anderes. Die Antwort bestimmt Seitenstruktur, Anzeigentext und Anfrageformular.</p>
          <h2>Was wir prüfen, bevor etwas läuft</h2>
          <ul>
            <li><strong>Was als Anfrage zählt.</strong> Anrufe, Kontaktformular, Online-Terminbuchung, WhatsApp. Wir listen alles auf und sorgen dafür, dass jede dieser Aktionen gemessen wird. Bei einem <a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter mit drei Standorten</a> zählte das Konto Seitenaufrufe als Conversions und übersah echte Anfragen. Das kommt in Gesundheitskonten genauso vor, und ein Algorithmus, der darauf bietet, kauft nur mehr Seitenaufrufe.</li>
            <li><strong>Was Sie sagen dürfen.</strong> Gesundheitswerbung ist reguliert, in Deutschland wie in Spanien. Heikel sind vor allem Erfolgsversprechen, Vorher-nachher-Bilder, Preise und namentlich genannte Behandlungen. Die Regeln unterscheiden sich nach Land, Region und Behandlung. Wir arbeiten innerhalb dieser Regeln und klären, wer bei Ihnen Texte freigibt: Ohne die Freigabe Ihrer Rechts- oder Compliance-Abteilung läuft nichts.</li>
            <li><strong>Was die Plattformen erlauben.</strong> Google und Meta haben eigene Richtlinien für Gesundheitswerbung. Sie schränken Werbung für manche Gesundheitsleistungen und Arzneimittel ein und begrenzen Targeting und Remarketing auf Basis von Gesundheitsthemen. Das prüfen wir vor der Kanalplanung, nicht nach der ersten Ablehnung.</li>
            <li><strong>Was Ihr Tracking heute sendet.</strong> Welche Tags auf welchen Seiten feuern und ob eine Diagnose oder Behandlung in einer URL oder einem Event landet, das an eine Werbeplattform geht.</li>
            <li><strong>Wer antwortet.</strong> Eine Anfrage, die übers Wochenende liegen bleibt, ist verschwendetes Budget. Wir fragen, wie schnell Sie reagieren und wer abnimmt.</li>
          </ul>
          <h2>Welche Kanäle, und warum</h2>
          <p><strong>Meist fangen wir mit SEO an.</strong> Gesundheitsentscheidungen werden recherchiert, und organischen Ergebnissen und Bewertungen wird mehr vertraut als Anzeigen. Für PRIMUNDUS bedeutete das eine Seite pro Ort oder Einzugsgebiet mit echter Nachfrage statt einer nationalen Seite für „24-Stunden-Pflege“. Vorher haben wir die Nachfrage auf Ortsebene recherchiert, damit sich die Regionalseiten nicht gegenseitig Konkurrenz machen. Darunter lagen die technische Arbeit (Crawling, Indexierung, interne Verlinkung, strukturierte Daten, Ladezeit) und ein langsamer, sorgfältiger Linkaufbau aus Quellen der deutschen Gesundheits- und Seniorenpflege. Den Rest erledigten Vertrauenssignale: echte Autoren, echte Bewertungen, datierte Inhalte. Google legt an Gesundheitsseiten strengere Maßstäbe an. Mehr dazu auf unserer <a href="/de/services/seo/">SEO-Seite</a>.</p>
          <p><strong>Google Ads für Leistungen mit klarer Suchabsicht,</strong> soweit die Plattform sie zulässt. Wer eine bestimmte Behandlung in einer bestimmten Stadt sucht, ist bereit anzufragen. Wir trennen Marken- und generische Kampagnen, damit sichtbar wird, was neue Patienten bringt. Bei mehreren Standorten bekommt jeder Standort eigene Kampagnen. Siehe <a href="/de/services/google-ads/">Google Ads</a>.</p>
          <p><strong>Social Media ist im Gesundheitsbereich selten unser erster Kanal.</strong> Targeting nach Gesundheitsmerkmalen ist eingeschränkt, und eine Zielgruppe, die eine sensible Erkrankung errät, wollen wir nicht aufbauen. Für die Bekanntheit einer Klinik, für Personalgewinnung oder für Leistungen ohne Krankheitsbezug kann Social funktionieren. Das sagen wir dann auch.</p>
          <p><strong>KI-Antworten.</strong> Patienten und Angehörige fragen inzwischen ChatGPT, Perplexity und Gemini nach Pflegeoptionen und Anbietern. Die Grundlagen sind dieselben wie bei SEO: eine sachliche Über-uns-Seite, strukturierte Daten und Erwähnungen in Quellen, denen die Modelle vertrauen. Siehe <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">So wird Ihr Unternehmen von ChatGPT erwähnt</a> und unsere <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>.</p>
          <p><strong>Internationale Patienten.</strong> Bei Kliniken auf Mallorca zeigt Google jedem Suchenden je nach Sprache und Standort ein anderes Ergebnis. Eine deutschsprachige Patientin auf der Insel sieht eine andere Liste als ein spanischer Patient. Wir planen Seiten und Kampagnen deshalb pro Sprache. Hintergrund: <a href="/de/blog/google-ranking-was-kunden-sehen/">Ihr Google-Ranking ist nicht, was Ihr Kunde sieht</a>.</p>
          <h2>Tracking und Einwilligung</h2>
          <p>Wir bauen das Tracking so auf, wie es auf unserer <a href="/de/services/analytics/">Analytics-Seite</a> beschrieben ist: serverseitiger Google Tag Manager auf Ihrer eigenen Subdomain, Consent Mode v2 mit einem sauberen Consent-Banner und Conversion-APIs nur auf den Plattformen, die Sie wirklich nutzen. In Gesundheitskonten kommen einige Regeln dazu:</p>
          <ul>
            <li>Conversions bekommen neutrale Namen. Die Plattform lernt „Anfrage“, nicht die Behandlung.</li>
            <li>Keine Diagnose- oder Behandlungsnamen in URLs, Event-Namen oder Parametern, die eine Werbeplattform erreichen.</li>
            <li>Ob gehashte Kontaktdaten übertragen werden (Enhanced Conversions), entscheiden wir mit Ihrem Datenschutzbeauftragten. Standardmäßig ist das nie aktiv.</li>
            <li>Das neue Setup läuft parallel zum alten, bevor wir umstellen, und wir dokumentieren jeden Datenfluss.</li>
          </ul>
          <p>Einmal im Monat gleichen wir die Plattformzahlen mit Ihrem Terminbuch oder CRM ab. Warum, steht in unserem <a href="/de/blog/tracking-setup-guide/">Leitfaden zum Tracking-Setup</a> und im Beitrag über <a href="/de/blog/cookieless-tracking/">Cookieless Tracking</a>.</p>
          <h2>Was typischerweise schiefgeht</h2>
          <ul>
            <li><strong>Anzeigen werden abgelehnt oder eingeschränkt,</strong> weil sie eine regulierte Behandlung nennen oder ein Ergebnis versprechen.</li>
            <li><strong>Die Website spricht den falschen Leser an:</strong> den Patienten statt der Angehörigen, die suchen.</li>
            <li><strong>Eine nationale Seite</strong> statt lokaler Seiten für lokale Nachfrage.</li>
            <li><strong>Seitenaufrufe zählen als Anfragen,</strong> und das Bidding lernt das Falsche.</li>
            <li><strong>Remarketing standardmäßig aktiv</strong> auf Seiten zu bestimmten Erkrankungen.</li>
            <li><strong>Anfragen werden spät beantwortet,</strong> und das Marketing bekommt die Schuld für Leads, die nie zurückgerufen wurden.</li>
          </ul>
          <h2>Woran wir Erfolg messen</h2>
          <p>An qualifizierten Anfragen nach Quelle: Anrufe, Formulare und Buchungen, die Ihr Team als echt bestätigt. Bei SEO kommen zuerst die Frühindikatoren. Bei PRIMUNDUS stiegen die organischen Impressionen in sechs Monaten gegenüber den sechs davor um 535 % und die Klicks um 182 %. Die durchschnittliche Position verbesserte sich um 9,95 Plätze, und 193 Keywords erreichten Seite 1, 22 davon Platz 1. Diese Zahlen zählen, weil sie den Anfragen vorausgehen, nicht weil sie sie ersetzen. In Google Ads berichten wir Marken- und generische Suchen getrennt. Ein wachsender Gesamtwert, der auf Markensuchen beruht, sind meist Menschen, die Sie ohnehin gefunden hätten.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Ihr Kalender ist durch Empfehlungen voll</strong> und Sie können keine weiteren Patienten aufnehmen.</li>
            <li><strong>Die Behandlung darf auf der geplanten Plattform nicht beworben werden.</strong> Dann prüfen wir SEO oder sagen Ihnen, dass es keinen guten Kanal gibt.</li>
            <li><strong>Niemand kann medizinische Inhalte prüfen.</strong> Ohne fachliche Freigabe veröffentlichen wir keine Gesundheitsaussagen.</li>
            <li><strong>Das Budget reicht für bezahlte Suche in Ihrem Umfeld nicht.</strong> Dann kommen ein starkes Google-Unternehmensprofil und einige gute lokale Seiten zuerst.</li>
          </ul>
          <h2>Zusammenarbeit</h2>
          <p>Wir arbeiten mit einer festen Monatspauschale, meist zwischen 1.500 und 5.000 € je nach Kanälen und Umfang, nie mit einem Prozentsatz Ihres Werbebudgets (<a href="/de/blog/agency-pricing-honest/">warum</a>). Die Mindestlaufzeit beträgt drei Monate, danach monatlich. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, und Gründer Philipp Enders betreut Konten weiterhin selbst. Für den Einstieg geben Sie uns Lesezugriff auf Search Console, Analytics oder Google Ads, und Sie bekommen eine einseitige Diagnose mit drei Punkten, die Sie in diesem Quartal angehen sollten.</p>
        </>
      ),
      faqs: [
        { q: 'Können Sie garantieren, dass unsere Gesundheitsanzeigen freigegeben werden?', a: 'Nein. Google und Meta schränken Gesundheitswerbung ein, und manche Behandlungen dürfen gar nicht oder nur nach einer Zertifizierung beworben werden. Wir prüfen die Plattformregeln vor der Kanalplanung und schreiben Texte ohne Erfolgsversprechen. Ihr Ansprechpartner für Compliance gibt sie frei, bevor etwas läuft. Wenn ein Kanal für Ihre Leistung nicht erlaubt ist, sagen wir es Ihnen, bevor Geld fließt.' },
        { q: 'Wie gehen Sie mit DSGVO und Patientendaten im Tracking um?', a: 'Mit serverseitigem Tagging auf Ihrer eigenen Subdomain und Consent Mode v2 mit sauberem Consent-Banner. Conversions heißen neutral, und keine Diagnose- oder Behandlungsnamen gehen an Werbeplattformen. Ob überhaupt gehashte Kontaktdaten übertragen werden, entscheiden wir mit Ihrem Datenschutzbeauftragten. Jeder Datenfluss wird dokumentiert. Die rechtliche Freigabe bleibt bei Ihnen, denn wir sind keine Anwälte.' },
        { q: 'Mit welchem Kanal sollte eine Privatklinik anfangen?', a: 'Meist mit SEO und einem starken Google-Unternehmensprofil, weil Gesundheitsentscheidungen recherchiert werden und organischen Ergebnissen und Bewertungen mehr vertraut wird. Danach folgt Google Ads für Leistungen mit klarer Suchabsicht, soweit erlaubt. Social Media steht selten am Anfang, weil Targeting nach Gesundheitsmerkmalen eingeschränkt ist.' },
        { q: 'Wer schreibt und prüft medizinische Inhalte?', a: 'Wir planen und schreiben die Seiten entlang dessen, wonach Patienten oder Angehörige tatsächlich suchen. Ein Arzt oder eine Fachkraft auf Ihrer Seite prüft jede medizinische Aussage vor der Veröffentlichung, und die Seiten tragen einen echten Autor und ein Datum. Ohne diese Prüfung veröffentlichen wir keine Gesundheitsaussagen.' },
        { q: 'Woran messen Sie Erfolg im Gesundheitsmarketing?', a: 'An qualifizierten Anfragen nach Quelle, also Anrufen, Formularen und Buchungen, die Ihr Team bestätigt. Marken- und generische Suchen weisen wir getrennt aus. Bei SEO verfolgen wir zusätzlich Impressionen, Klicks und Rankings als Frühindikatoren, wie im PRIMUNDUS-Fall. Monatlich gleichen wir mit Terminbuch oder CRM ab.' },
        { q: 'Was kostet das?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz vom Werbebudget. Die Mindestlaufzeit beträgt drei Monate, danach monatlich. Das Mediabudget zahlen Sie zusätzlich und direkt an Google oder Meta.' },
      ],
      relatedCase: { slug: 'primundus', variant: 'is-pink', title: 'PRIMUNDUS: regionales SEO, +535 % Impressionen und +182 % Klicks für einen Anbieter von 24-Stunden-Pflege' },
    },
    renewables: {
      metaTitle: 'Marketing für Solar, Wärmepumpen & Wallboxen | pmax',
      metaDesc: 'Leads für PV-, Wärmepumpen- und Wallbox-Installateure: Suche zuerst, vorqualifizierte Formulare, regionale Seiten, CRM-Tracking. Feste Monatspauschale.',
      headline: <>Erneuerbare-Leads,<br />die Ihr Team <em>abschließen</em> kann.</>,
      deck: 'Für Installateure und Marken, die Photovoltaik, Batteriespeicher, Wärmepumpen und Wallboxen an Eigenheimbesitzer und kleine Betriebe verkaufen. Die Entscheidung dauert Monate, es werden mehrere Angebote eingeholt, und die erste Frage gilt der Förderung. Wir setzen Suche, Social und Tracking so auf, dass Sie für Vor-Ort-Termine und unterschriebene Verträge zahlen, nicht für billige Formulareinträge.',
      stats: [],
      prose: (
        <>
          <h2>Für wen diese Seite ist</h2>
          <p>Diese Seite richtet sich an Installateure, Großhändler und regionale Marken, die Photovoltaik, Batteriespeicher, Wärmepumpen und Wallboxen an Eigenheimbesitzer und kleine Betriebe verkaufen. Jeder Verkauf braucht einen Vor-Ort-Termin, ein Angebot und meist eine Förderung. Wenn Sie Energie oder Energiedienstleistungen über den Einkauf an Industrie- und Gewerbekunden verkaufen, sieht die Arbeit anders aus. Das beschreiben wir auf unserer <a href="/de/industries/energy/">Energie-Seite</a>.</p>
          <p>Damit es klar ist: Eine veröffentlichte Fallstudie aus dem Bereich erneuerbare Energien haben wir noch nicht. Diese Seite beschreibt, wie wir Leadgenerierung für solche Betriebe aufsetzen. Sie stützt sich auf unseren Beitrag <a href="/de/blog/solar-marketing-spain/">Solar-Marketing in Spanien</a> und auf zwei Fallstudien mit derselben Mechanik: ein Händlernetz, das Rollos, Markisen und Rollläden über lokale Suche an Hausbesitzer verkauft (<a href="/de/cases/luxaflex/">Luxaflex</a>), und eine Bildungseinrichtung mit mehreren Standorten, deren Tracking Seitenaufrufe als Leads zählte (<a href="/de/cases/schulungsanbieter-google-ads/">Bildungseinrichtung</a>).</p>
          <h2>Was Erneuerbare anders macht</h2>
          <ul>
            <li><strong>Eine große, überlegte Anschaffung.</strong> Eigentümer holen mehrere Angebote ein, rechnen die Amortisation nach und fragen die Nachbarn.</li>
            <li><strong>Die Förderung bestimmt den Zeitpunkt.</strong> Programme von Bund, Ländern und Kommunen ändern sich. Wird eine Förderung angekündigt, gekürzt oder gestoppt, springt die Nachfrage oder bricht ein, und Ihre Seiten müssen in derselben Woche das Richtige sagen.</li>
            <li><strong>Nicht jeder, der klickt, kann kaufen.</strong> Wer zur Miete wohnt, baut keine Anlage aufs Dach. In der Eigentümergemeinschaft braucht die Wallbox erst einen Beschluss. Die Qualifizierung nach Eigentum, Dach und Stromrechnung ist die halbe Arbeit.</li>
            <li><strong>Ihre Kapazität ist die Grenze.</strong> Termine und Montageteams sind begrenzt. Wer wochenlang auf einen Vor-Ort-Termin wartet, unterschreibt oft woanders.</li>
            <li><strong>Jedes Produkt hat seine Saison.</strong> Wärmepumpen-Anfragen folgen der Heizperiode und dem kaputten Kessel, Solar-Anfragen der Stromrechnung und den sonnigen Wochen. Das Budget sollte mitgehen.</li>
            <li><strong>Sie bieten gegen Lead-Händler.</strong> Vergleichs- und Lead-Portale kaufen dieselben Keywords und verkaufen denselben Eigentümer an mehrere Installateure.</li>
          </ul>
          <h2>Was wir zuerst prüfen und aufsetzen</h2>
          <ol>
            <li><strong>Was nach dem Formular passiert.</strong> Wie schnell ein Lead angerufen wird, wer qualifiziert und welche Phasen Ihr CRM kennt: qualifiziert, Termin vereinbart, Angebot verschickt, unterschrieben, installiert. Ohne CRM ist eine gemeinsame Pipeline mit diesen Phasen das Minimum.</li>
            <li><strong>Was die Konten als Conversion zählen.</strong> Bei der Bildungseinrichtung zählten Seitenaufrufe als Leads, also kaufte Smart Bidding Seitenaufrufe. Bei Erneuerbaren ist die übliche Variante, dass jeder Formulareintrag gleich zählt, Mieter und Neugierige eingeschlossen.</li>
            <li><strong>Woher die Leads kommen und wo Sie installieren.</strong> Wir prüfen, ob die Standortausrichtung Personen <em>in</em> Ihrem Einzugsgebiet erreicht und nicht nur Personen, die sich dafür interessieren, und ob das Gebiet zu den Touren Ihrer Teams passt.</li>
            <li><strong>Was die Landingpage fragt.</strong> Eine bundesweite „Kostenloses Angebot“-Seite oder regionale Seiten, die mit der passenden Förderung beginnen? Gibt es vor dem Formular eine Vorqualifizierung?</li>
            <li><strong>Anrufe.</strong> Viele Eigentümer rufen lieber an, als ein Formular auszufüllen. Anrufe zählen als Leads, mit Ergebnis, statt in den Zahlen zu fehlen.</li>
          </ol>
          <h2>Kanäle, und warum jeder dabei ist</h2>
          <p><strong>Zuerst Google-Suche.</strong> Wer „Solaranlage“ plus Ort oder „Wärmepumpe Kosten“ eintippt, ist weiter als jemand, der durch einen Feed scrollt. Unser Solar-Beitrag vertritt die Ansicht, dass die meisten Installateure ihr Budget zu stark auf Meta legen und das Gegenteil testen sollten. Wir trennen Kampagnen nach Region und Produkt und nennen die passende Förderung in der Anzeige, wo die Richtlinien das erlauben. Mehr auf unserer <a href="/de/services/google-ads/">Google-Ads-Seite</a>, für Spanien auf <a href="/de/google-ads-agentur-spanien/">Google Ads in Spanien</a>.</p>
          <p><strong>Lokale Suche und Google-Unternehmensprofil.</strong> Installateure werden „in der Nähe“ gefunden. Bei Luxaflex war der Wendepunkt eine hyperlokale Keyword-Ebene, die jeder Suche den nächstgelegenen Händler zuordnete, mit Anzeigen, Landingpages und Lagerbestand im Gleichschritt. Dieselbe Logik passt zu Installateuren mit mehreren Standorten oder Partnerbetrieben.</p>
          <p><strong>Meta, mit Filter.</strong> Meta liefert günstige Solar-Leads und viele unqualifizierte. Sinnvoll ist es für Reichweite, für Remarketing während einer langen Entscheidung und für Videos, die erklären, wie die Anlage funktioniert, aber nur mit einem kurzen Quiz vor dem Formular: Dachart, monatliche Stromrechnung, Eigentum. Wer es abschließt, ist einen Anruf wert. Wer abbricht, erspart Ihrem Vertrieb einen. Siehe <a href="/de/services/paid-social/">Paid Social</a>.</p>
          <p><strong>Performance Max, später.</strong> In einem Leadgenerierungs-Konto findet PMax, was das Conversion-Signal belohnt. Mit rohen Formulareinträgen gefüttert, findet es die billigsten Formulareinträge. Wir nehmen es erst dazu, wenn das Signal ein qualifizierter Lead oder ein vereinbarter Termin ist.</p>
          <p><strong>KI-Antworten und Bewertungen.</strong> „Welcher Solarinstallateur in meiner Nähe ist zuverlässig?“ fragen Menschen heute auch ChatGPT und Gemini. Bewertungen, einheitliche Einträge und klare Seiten dazu, was Sie wo installieren, entscheiden, ob Sie genannt werden. Was die Systeme sagen, prüfen wir mit crunchjunkie, dem KI-Zitations-Tracker, den Philipp mitgegründet hat. Siehe <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>.</p>
          <h2>Tracking für Entscheidungen, die Monate dauern</h2>
          <ul>
            <li>Wir erfassen die Klick-ID beim Absenden des Formulars oder beim Anruf und speichern sie mit dem Lead.</li>
            <li>Wir spielen Phasen als Offline-Conversions an Google und Meta zurück: qualifiziert, Termin vereinbart, unterschrieben. Ein unterschriebener Vertrag trägt den erwarteten Deckungsbeitrag des Auftrags, keinen Platzhalterwert.</li>
            <li>Google nimmt importierte Conversions nur innerhalb eines begrenzten Zeitfensters nach dem Klick an. Weil die Entscheidung Monate dauert, bieten wir auf „Termin vereinbart“ oder „qualifiziert“, was innerhalb von Wochen passiert, und importieren Verträge fürs Reporting.</li>
            <li>Serverseitiges Tagging und Consent Mode sorgen dafür, dass die Daten, die Sie erheben dürfen, auch ankommen.</li>
          </ul>
          <p>Die Methode im Detail: <a href="/de/blog/crm-conversion-imports/">Hören Sie auf, auf Formulare zu optimieren</a> und unsere <a href="/de/services/analytics/">Analytics-Leistung</a>.</p>
          <h2>Was schiefgeht, und wie wir damit umgehen</h2>
          <ul>
            <li><strong>Billige Leads überrollen den Vertrieb.</strong> Der übliche „Kostenloses Solarangebot“-Funnel schickt Ihren Vertrieb zu Menschen, die nie kaufen wollten. Quiz, Gebote auf qualifizierte Leads und ein offenes Gespräch darüber, dass die Lead-Zahl sinkt, bevor die Qualität steigt, lösen das meiste.</li>
            <li><strong>Eine Förderung ändert sich über Nacht.</strong> Seiten versprechen weiter eine Förderung, die es nicht mehr gibt. Wir halten den Fördertext pro Region an einer Stelle und prüfen ihn, sobald sich ein Programm ändert.</li>
            <li><strong>Leads außerhalb Ihres Gebiets.</strong> Gelöst über die Standorteinstellungen und eine frühe Frage nach der Postleitzahl.</li>
            <li><strong>Der Kalender ist voll.</strong> Wir richten das Budget an Ihrer Terminkapazität aus und pausieren Regionen, wenn die Teams ausgebucht sind, statt Leads zu kaufen, die kalt werden. Bei Luxaflex hat genau dieser Abgleich von Angeboten mit dem, was jeder Händler liefern konnte, mehr Verkäufe gebracht als jede Gebotsänderung.</li>
            <li><strong>Bewertungen hinken hinterher.</strong> Wenige Bewertungen schaden in der lokalen Kartensuche und in KI-Antworten. Jeden Kunden nach der Installation zu fragen, ist die günstigste Lösung überhaupt.</li>
          </ul>
          <h2>Wie wir Erfolg messen</h2>
          <p>Kosten pro qualifiziertem Lead, pro Vor-Ort-Termin und pro unterschriebenem Vertrag, je Region und Kanal. Der Anteil der Leads, die die Qualifizierung bestehen. Die Zeit vom Lead bis zum ersten Anruf. Die Abschlussquote nach Quelle, damit Sie unsere Leads fair mit gekauften Leads und Empfehlungen vergleichen können. Wir berichten monatlich und gehen die Zahlen mit Ihrer Vertriebsleitung durch.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Sie sind auf Monate ausgebucht.</strong> Kaufen Sie keine weiteren Leads. Sparen Sie das Budget oder erhöhen Sie die Preise.</li>
            <li><strong>Niemand kann neue Leads innerhalb von ein, zwei Tagen zurückrufen.</strong> Das zuerst lösen. Es kostet nichts und bringt mehr als jede Kampagnenänderung.</li>
            <li><strong>Ihr Werbebudget ist klein im Verhältnis zu unserem Honorar.</strong> Dann ist ein sauber aufgesetztes Konto, das Sie selbst führen, oft die bessere Wahl, und das sagen wir Ihnen.</li>
            <li><strong>Gekaufte Leads liefern bereits Kosten pro Vertrag, mit denen Sie zufrieden sind.</strong> Behalten Sie sie. Wir würden nur Kanäle ergänzen, die diesen Wert schlagen.</li>
          </ul>
          <h2>So arbeiten wir</h2>
          <p>Eine feste monatliche Pauschale, typischerweise 1.500–5.000 €, je nach Zahl der Kanäle, nie ein Prozentsatz Ihres Werbebudgets. Mindestlaufzeit drei Monate, danach monatlich kündbar. Philipp Enders, unser Gründer, betreut Konten weiterhin selbst: Wer mit Ihnen spricht, ändert auch die Kampagnen. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, arbeitet auf Deutsch, Englisch und Spanisch und sitzt in Calvià auf Mallorca.</p>
        </>
      ),
      faqs: [
        { q: 'Google Ads oder Meta: Was funktioniert besser für Solar-Leads?', a: 'Meist die Google-Suche, weil jemand, der einen Installateur in seinem Ort sucht, weiter ist als jemand im Feed. Meta hat trotzdem eine Rolle für Reichweite, Remarketing und Erklärvideos während einer langen Entscheidung, aber nur mit einem kurzen Quiz vor dem Formular (Dachart, Stromrechnung, Eigentum). Unser Solar-Beitrag empfiehlt den meisten Installateuren, Budget von Meta zu Google zu verschieben und das zu testen.' },
        { q: 'Wie verhindern Sie schlechte Solar- und Wärmepumpen-Leads?', a: 'Mit drei Dingen: einem kurzen Qualifizierungs-Quiz vor dem Formular, einer Standortausrichtung nur auf Menschen in Ihrem Einzugsgebiet und Geboten auf qualifizierte Leads oder vereinbarte Termine statt auf rohe Formulareinträge. Die Lead-Zahl sinkt meist, bevor die Qualität steigt, und das sagen wir vorher.' },
        { q: 'Wie messen Sie Marketing, wenn Eigentümer monatelang überlegen?', a: 'Wir speichern die Klick-ID mit jedem Lead und spielen CRM-Phasen als Offline-Conversions an Google und Meta zurück: qualifiziert, Termin vereinbart, unterschrieben, mit dem erwarteten Deckungsbeitrag als Wert. Weil Google Importe nur innerhalb eines begrenzten Zeitfensters nach dem Klick annimmt, bieten wir auf die früheren Phasen und importieren Verträge fürs Reporting.' },
        { q: 'Haben Sie schon mit Unternehmen aus dem Bereich Erneuerbare gearbeitet?', a: 'Unsere veröffentlichte Energie-Fallstudie betrifft einen B2B-Versorger und steht auf unserer Energie-Seite. Für Installateure, die an Eigentümer verkaufen, haben wir noch keine veröffentlichte Fallstudie. Die Methode auf dieser Seite stammt aus unserem Solar-Beitrag und aus Fallstudien mit derselben Mechanik: Luxaflex, lokale Suche für ein Händlernetz im Bereich Sonnenschutz, und eine Bildungseinrichtung mit mehreren Standorten, deren Tracking wir auf echte Anfragen umgebaut haben.' },
        { q: 'Arbeiten Sie auch mit Energieversorgern, die an Unternehmen verkaufen?', a: 'Ja. Das ist eine andere Aufgabe, rund um Einkauf, Vertragsfenster und regulierte Sprache, und wir beschreiben sie auf unserer Energie-Seite.' },
        { q: 'Was kostet das?', a: 'Eine feste monatliche Pauschale, typischerweise 1.500–5.000 €, je nach Zahl der Kanäle, nie ein Prozentsatz Ihres Werbebudgets. Mindestlaufzeit drei Monate, danach monatlich kündbar.' },
      ],
      relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'Gleiche Mechanik — Luxaflex-Händlernetz: lokale Suche rund ums Wohnen, −93 % Kosten pro Lead' },
    },
    boating: {
      metaTitle: 'Marketing für Yachtcharter & Bootsvermietung | pmax',
      metaDesc: 'Wie wir Google, Meta und TikTok für Charter, Bootsvermietung und Yachtmakler steuern: Budget nach Saison, eine Kampagne pro Sprache, Anfragen gemessen.',
      headline: <>Chartermarketing,<br />geplant nach der <em>Saison</em>.</>,
      deck: 'Für Yachtcharter, Tagestouren, Bootsvermietung und Yachtmakler im Mittelmeer. Wochencharter werden Monate vor dem Ablegen entschieden, die Gäste kommen aus vielen Ländern, und viele Buchungen laufen per Telefon oder E-Mail. Wir planen das Budget nach Ihrer Saison, schalten eine Kampagne pro Sprache und verfolgen Anfragen bis zur bestätigten Buchung.',
      stats: [
        { num: '4', label: 'Phasen im Charterjahr, die wir planen: Frühbucher, Hauptbuchungszeit, Last Minute, Randwochen' },
        { num: 'DE · ES · EN · CA', label: 'Sprachen, in denen wir schreiben, steuern und berichten' },
        { num: '0 %', label: 'Ihres Werbebudgets berechnen wir als Honorar' },
      ],
      prose: (
        <>
          <h2>Drei verschiedene Geschäfte</h2>
          <p>Unter „Bootsbranche“ fallen Betriebe, die sich online sehr unterschiedlich verhalten, und so behandeln wir sie auch.</p>
          <ul>
            <li><strong>Tagestouren und Bootsvermietung.</strong> Kurze Entscheidungen. Manche Gäste buchen vor der Reise, viele erst auf der Insel. Visuell, spontan, stark mit kurzen Videos und mit Suchen kurz vor dem Termin und nahe am Hafen.</li>
            <li><strong>Wochencharter, mit Crew oder bareboat.</strong> Lange Vorlaufzeiten, hoher Wert pro Buchung, Gäste im Ausland. Der Weg führt meist über Anfrage und Angebot zur Buchung per E-Mail oder Telefon. Die Werbeplattformen sehen nur den ersten Schritt, wenn wir ihnen den Rest nicht zurückmelden.</li>
            <li><strong>Yachtmakler.</strong> Sehr wenige Leads, jeder viel wert, über einen langen Zeitraum. Das ist näher an Immobilien als am Tourismus und läuft wie unsere <a href="/de/industries/real-estate/">Immobilienkonten</a>: zuerst das CRM, dann Offline-Conversions, Suche in der Sprache des Käufers.</li>
          </ul>
          <p>Marinas und Bootsservice sind eher lokale Dienstleister; das passende Setup beschreibt unser <a href="/de/blog/google-ads-mallorca/">Google-Ads-Leitfaden für Mallorca</a>.</p>
          <h2>Was wir zuerst prüfen</h2>
          <ul>
            <li><strong>Was als Conversion zählt.</strong> Anfrageformular, Anruf, Klick auf die E-Mail-Adresse, bestätigte Buchung mit Wert. Ein halber Tag auf dem Boot und eine Woche auf einer Crewyacht sind nicht dieselbe Conversion, und das Konto muss den Unterschied kennen.</li>
            <li><strong>Ob bestätigte Buchungen zurückkommen.</strong> Nutzen Sie ein Charter-Buchungssystem oder ein CRM, prüfen wir, was es an Google und Meta zurückgeben kann und ob die Klick-ID mit jeder Anfrage gespeichert wird, damit die Buchung später zugeordnet werden kann. Die Methode steht in unserem Beitrag <a href="/de/blog/crm-conversion-imports/">Auf Umsatz optimieren statt auf Formulare</a>.</li>
            <li><strong>Wie schnell eine Anfrage bei einem Menschen ankommt.</strong> Hochwertige Anfragen kühlen schnell ab. Liegt eine neue Anfrage einen Tag im Postfach, wird das zuerst behoben, bevor ein Euro mehr Budget fließt.</li>
            <li><strong>Standorteinstellungen.</strong> Googles Standard „Präsenz oder Interesse“ zeigt Anzeigen allen, die sich irgendwann für Ihre Gegend interessiert haben. Tagestour-Kampagnen für Menschen auf der Insel stellen wir auf „Präsenz“; Kampagnen vor der Reise zielen auf die Heimatländer der Gäste.</li>
            <li><strong>Ihr eigener Name.</strong> Wer Sie auf einem Portal findet, sucht danach oft Ihren Namen. Werben Sie nicht selbst darauf, kann ein anderer den Klick bekommen.</li>
          </ul>
          <h2>Das Charterjahr hat vier Phasen</h2>
          <p>Eine Chartersaison ist keine einzelne Kampagne. Sie hat vier Phasen, jede mit eigener Zielgruppe, eigenen Creatives und eigener Gebotslogik, wie in unserem Beitrag <a href="/de/blog/yachting-marketing/">Marketing für ein Yachtcharter-Unternehmen</a> beschrieben:</p>
          <ul>
            <li><strong>Frühbucher</strong> im Herbst: Gäste, die das nächste Jahr festmachen, oft Wiederkehrer.</li>
            <li><strong>Hauptbuchungszeit</strong> vom Winter bis ins Frühjahr: Dann entscheiden die meisten.</li>
            <li><strong>Last Minute</strong> im Frühsommer: Restwochen, verkauft über Termin und Preis.</li>
            <li><strong>Randwochen</strong> am Anfang und Ende der Saison: die Lücken, die gefüllt werden müssen.</li>
          </ul>
          <p>Tagestouren und Vermietung laufen in einer kürzeren Version. Die Bekanntheitskampagnen starten im Februar und richten sich an Menschen, die eine Reise planen; die Creatives werden im Januar geplant. In der Saison folgen die Anzeigen der Verfügbarkeit: Volle Termine bekommen kein Budget mehr, und die Creatives sagen, wann die letzten freien Tage sind. In der Hochsaison steigen die Anzeigenpreise auf allen Plattformen, ein weiterer Grund, Zielgruppen früh aufzubauen.</p>
          <h2>Sprachen und Märkte</h2>
          <p>Chartergäste kommen aus ganz Europa und darüber hinaus. Eine einzige englische Kampagne verpasst die meisten. Wir bauen eine Kampagne pro Sprache, mit Suchbegriffen, Anzeigen und Landingpages in dieser Sprache, und berichten die Kosten pro Anfrage nach Sprache und Monat.</p>
          <p>Wir arbeiten auf Deutsch, Spanisch, Englisch und Katalanisch. Die Kontostruktur ist nicht die Grenze: Für <a href="/de/cases/imero/">IMERO</a>, einen SaaS-Kunden, steuern wir 11 Sprachen parallel. Die Grenze ist der Text. Sind viele Ihrer Gäste Franzosen, Italiener oder Niederländer, klären wir mit Ihnen, wer für diesen Markt muttersprachlich schreibt, bevor wir dort Geld ausgeben. Maschinell übersetzte Anzeigen sind die Stelle, an der mehrsprachige Budgets versickern.</p>
          <h2>Remarketing für eine lange Entscheidung</h2>
          <p>Ein Chartergast schaut sich Ihre Boote an, geht, vergleicht und kommt Wochen später zurück. Die Standard-Remarketing-Fenster der Plattformen sind kürzer als diese Entscheidung, also stellen wir längere ein, mit Frequenzgrenzen, damit niemand jeden Tag dieselbe Anzeige sieht. Die Zielgruppen sind danach getrennt, wie weit ein Gast gekommen ist: Boot angesehen, Anfrage begonnen, Angebot erhalten, schon einmal mitgesegelt. Frühere Gäste bekommen E-Mails und eine eigene Meta-Zielgruppe, damit die Wiederbuchung direkt kommt.</p>
          <h2>Erst die Marke, dann die Suche</h2>
          <p>Die meisten Charterunternehmen geben zu viel für die Google-Suche aus und zu wenig für den Markenaufbau. Charter ist eine überlegte Kaufentscheidung: Gäste müssen Sie kennen, bevor sie suchen. Deshalb geht ein Teil des Budgets früh im Jahr in Meta und Video.</p>
          <p>Bei Tagestouren ist kurzes Video oft der stärkste Kanal. Mit <a href="/de/blog/tiktok-ads-mallorca-tourism/">Boat Escape Mallorca</a>, einem Charteranbieter in Palma mit Tagestouren, Sonnenuntergangsfahrten und Privatcharter, haben wir mit organischem TikTok angefangen: echte Abfahrten, echte Gäste, echte Küste. Erst als einige Videos echte Wiedergabezeit erreicht hatten, kamen Spark Ads auf genau diese Videos, von Februar bis Oktober. TikTok braucht stetigen Video-Nachschub und eine Präsenz, die im Winter nicht abreißt. Fehlt beides, investieren wir das Geld woanders.</p>
          <h2>Portale und Agenten</h2>
          <p>Ihre Inserate auf Charterportalen betreuen wir nicht. Portale und Agenten bringen Volumen; auf der eigenen Website und bei der Suche nach Ihrem Namen behalten Sie die Marge. Unsere Aufgabe ist, den direkten Weg so bequem zu machen wie das Portal: Verfügbarkeit und Preise (oder „ab“-Preise) auf der Seite, ein kurzes Anfrageformular und eine sichtbare Telefonnummer auf jeder Seite, in der Sprache des Gastes.</p>
          <h2>Was meistens schiefläuft</h2>
          <ul>
            <li><strong>Eine Kampagne für das ganze Jahr.</strong> Das Budget landet in der falschen Phase.</li>
            <li><strong>Nur Englisch.</strong> Der Großteil der europäischen Nachfrage spricht andere Sprachen.</li>
            <li><strong>Jede Anfrage zählt gleich.</strong> Die Plattform findet billige Halbtagsanfragen und übersieht die Wochencharter. Werte je Anfrageart und zurückgemeldete Buchungen lösen das.</li>
            <li><strong>Budget für ausgebuchte Wochen.</strong></li>
            <li><strong>Langsame Antworten.</strong> Keine Kampagne übersteht eine Anfrage, die einen Tag wartet.</li>
            <li><strong>TikTok nur im Sommer.</strong> Der Algorithmus hat kein Gedächtnis; jede Saison beginnt bei null.</li>
          </ul>
          <h2>Wie wir messen</h2>
          <p>Bestätigte Buchungen und Buchungsumsatz laut Ihrem Buchungssystem oder CRM, nicht laut Werbeplattform. Dazu Anfragen nach Sprache, Bootstyp und Phase, Kosten pro bestätigter Buchung, der Anteil direkter Buchungen gegenüber Portalbuchungen und, wenn Sie es teilen, wie lange Anfragen auf Antwort warten. Jeden Monat gleichen wir die Plattformzahlen mit Ihren eigenen ab; laufen sie auseinander, wird zuerst das Tracking repariert.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li>Die Flotte ist über Portale und Agenten ausgebucht, es bleiben keine Wochen für den Direktverkauf.</li>
            <li>Es gibt keine echten Fotos oder Videos Ihrer Boote und Touren.</li>
            <li>Niemand kann Anfragen schnell in der Sprache des Gastes beantworten.</li>
            <li>Das Budget reicht nur für ein paar Sommerwochen oder ist zu klein, um genug Anfragen zum Lernen zu erzeugen. Unser <a href="/de/blog/google-ads-agency-mallorca/">Leitfaden zur Wahl einer Google-Ads-Agentur auf Mallorca</a> nennt das Mindestbudget, mit dem wir arbeiten.</li>
          </ul>
          <h2>Kosten und Zusammenarbeit</h2>
          <p>Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz Ihres Werbebudgets. Wir haben also keinen Grund, die Ausgaben im Juli hochzutreiben, wenn die Buchungen es nicht rechtfertigen. Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar. Wir sind Google Partner, Meta Business Partner und Microsoft Advertising Partner. Für Charter- und Bootsbetriebe auf Mallorca, die Suche, Social und SEO aus einer Hand möchten, gibt es unsere Seite <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Wann sollte ein Charterunternehmen für den Sommer mit Werbung beginnen?', a: 'Früher als die meisten. Wochencharter folgen vier Phasen: Frühbucher im Herbst, Hauptbuchungszeit vom Winter bis ins Frühjahr, Last Minute im Frühsommer und Randwochen am Anfang und Ende der Saison. Bei Tagestouren starten die Bekanntheitskampagnen im Februar, geplant im Januar. In der Saison folgt das Budget der Verfügbarkeit.' },
        { q: 'Welche Sprachen und Länder sollte ein Yachtcharter ansprechen?', a: 'Die, aus denen Ihre Gäste kommen, jeweils in ihrer Sprache, mit eigener Kampagne und eigenen Landingpages. Wir arbeiten auf Deutsch, Spanisch, Englisch und Katalanisch; für weitere Märkte klären wir muttersprachliche Texte mit Ihnen, bevor dort Geld fließt. Kampagnen vor der Reise zielen auf die Heimatländer, Tagestour-Kampagnen für Menschen auf der Insel nutzen „Präsenz“.' },
        { q: 'Ist Google Ads oder Meta besser für Yachtcharter?', a: 'Beides, für verschiedene Aufgaben. Die Google-Suche erreicht Gäste, die schon suchen, auch nach Ihrem Namen. Meta und kurzes Video bauen die Marke auf, Monate bevor gesucht wird, und dort geben die meisten Charterunternehmen zu wenig aus. Bei Tagestouren kann TikTok der stärkste Kanal sein, wenn Sie regelmäßig Videos produzieren können.' },
        { q: 'Wie messen Sie Anfragen, die per E-Mail oder Telefon zur Buchung werden?', a: 'Anrufe, Klicks auf die E-Mail-Adresse und Anfrageformulare zählen als Conversions. Wir speichern die Klick-ID mit jeder Anfrage und melden bestätigte Buchungen mit ihrem Wert aus Ihrem Buchungssystem oder CRM an Google und Meta zurück. Jeden Monat gleichen wir die Plattformzahlen mit Ihren eigenen ab.' },
        { q: 'Sollten wir Charterportale weiter nutzen?', a: 'Ja, für das Volumen, das sie bringen. Portal-Inserate betreuen wir nicht. Wir machen den direkten Weg so bequem wie das Portal, mit Verfügbarkeit, Preisen, kurzem Anfrageformular und sichtbarer Telefonnummer, und sichern die Suche nach Ihrem Namen ab, damit Gäste, die Sie auf einem Portal finden, direkt buchen können.' },
        { q: 'Was kostet das?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz des Werbebudgets. Das Werbebudget zahlen Sie separat direkt an die Plattformen. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
      ],
    },
    hr: {
      metaTitle: 'HR-Tech- & Recruiting-Marketing: LinkedIn & CRM | pmax',
      metaDesc: 'LinkedIn, Google und Meta für HR-Software, Personalberatungen und Arbeitgeber mit vielen Stellen. Gemessen bis zum Abschluss oder zur Einstellung.',
      headline: <>HR &amp; Recruiting,<br />gemessen an <em>Abschlüssen und Einstellungen</em>.</>,
      deck: 'Für Anbieter von HR-Software, Personalberatungen und Arbeitgeber mit vielen offenen Stellen. LinkedIn dort, wo Käufer oder Kandidaten sind, Google dort, wo sie suchen, und Tracking, das jeden Lead bis in Ihr CRM oder Bewerbermanagementsystem verfolgt.',
      stats: [
        { num: 'SAL statt MQL', label: 'Woran eine B2B-Kampagne lernt, zurückgespielt aus Ihrem CRM' },
        { num: 'Klick-ID → CRM', label: 'Bei jedem Lead und jeder Bewerbung gespeichert, damit sich Ergebnisse zuordnen lassen' },
        { num: 'Pauschale', label: 'Nie ein Prozentsatz Ihres Werbebudgets' },
      ],
      prose: (
        <>
          <p>Hinter „HR-Marketing“ stecken zwei Aufgaben, die wenig gemeinsam haben. Die eine ist <strong>an HR verkaufen</strong>: HR-Software, Lohn- und Zeiterfassungstools oder Personalberatungen, die Arbeitgeber als Kunden gewinnen wollen. Das ist B2B-Leadgenerierung mit Buying Center und Vertriebszyklus. Die andere ist <strong>einstellen</strong>: Ein Arbeitgeber besetzt Stellen. Das ist Recruiting-Marketing für Kandidaten, gemessen an Bewerbungen und Einstellungen. Wir gehen beides unterschiedlich an, deshalb trennen wir es hier.</p>
          <p>Einen veröffentlichten HR-Fall haben wir noch nicht. Was folgt, ist die B2B- und LinkedIn-Methode hinter unseren veröffentlichten Projekten, angewendet auf HR.</p>
          <h2>Was wir zuerst prüfen</h2>
          <p><strong>Wenn Sie an HR verkaufen:</strong></p>
          <ul>
            <li><strong>Wer kauft, beschrieben so, dass LinkedIn es targeten kann.</strong> „HR-Entscheider“ ist keine Zielgruppe. „Head of People in mittelständischen Unternehmen in Deutschland und Spanien“ schon. Jobtitel, Seniorität, Unternehmensgröße, Branche und Region müssen feststehen, bevor wir eine Kampagne bauen. Die ganze Checkliste steht in unserem <a href="/de/blog/linkedin-ads-b2b-spain/">LinkedIn-Ads-Leitfaden</a>.</li>
            <li><strong>Was nach dem Formular passiert.</strong> Wer den Lead anruft, wie schnell, und was der Vertrieb als akzeptiert zählt.</li>
            <li><strong>Ob Ihr CRM die Klick-ID speichern kann.</strong> Ohne sie können Sie den Plattformen nicht sagen, aus welchen Leads Abschlüsse wurden.</li>
          </ul>
          <p><strong>Wenn Sie einstellen:</strong></p>
          <ul>
            <li><strong>Welche Stellen, und wie viele Einstellungen im Jahr.</strong> Eine einzelne Führungsposition ist ein Fall für Personalberater oder Jobbörse, nicht für ein Anzeigenprogramm.</li>
            <li><strong>Wo die Bewerbungen landen.</strong> Die meisten Bewerbermanagementsysteme laufen auf einer eigenen Domain. Ohne domainübergreifendes Tracking zwischen Karriereseite und Bewerbermanagementsystem sieht jede Bewerbung so aus, als käme sie von Ihrer eigenen Website. Siehe <a href="/de/blog/ga4-mistakes/">die GA4-Fehler, die wir bei jedem neuen Kunden beheben</a>.</li>
            <li><strong>Was eine qualifizierte Bewerbung ist.</strong> Vorauswahl bestanden, zum Gespräch eingeladen oder eingestellt. Die Definition legen wir mit der Person fest, die vorsortiert.</li>
          </ul>
          <h2>Welche Kanäle, und warum</h2>
          <p><strong>An HR verkaufen: LinkedIn zuerst, Google daneben.</strong> LinkedIn-Targeting beruht auf dem, was Mitglieder selbst angeben: Jobtitel, Seniorität, Unternehmensgröße, Branche. Deshalb erreicht es HR-Entscheider genauer als andere Plattformen. Wir trennen Kampagnen für Bekanntheit, Abwägung und Conversion, jeweils mit eigener Zielgruppe und eigenem Format. Wenn eine Gründerin oder ein Geschäftsführer auf LinkedIn postet, lohnt ein Test mit Thought Leader Ads (beworbenen persönlichen Beiträgen). Der Aufbau steht in unserem <a href="/de/blog/b2b-linkedin-playbook/">B2B-LinkedIn-Playbook</a>.</p>
          <p>Google-Suche läuft parallel für alle, die aktiv suchen, etwa nach „Zeiterfassung Software“ oder „Lohnabrechnung Software“. Für einen <a href="/de/cases/energieversorger/">B2B-Energieversorger</a> haben wir Google Ads, Bing, LinkedIn und Xing als ein Programm gefahren. Die Marketingleitung hob dabei besonders die Zielgruppenanalyse hervor.</p>
          <p><strong>Einstellen: Es kommt darauf an, wo die Kandidaten sind.</strong> Für Büro- und Fachstellen funktionieren LinkedIn und Google-Suchen nach Jobtitel und Stadt. Für Stellen, deren Kandidaten kaum auf LinkedIn sind (Pflege, Gastronomie, Logistik, Handwerk), findet man sie auf Meta oft besser. Für Stellenanzeigen gelten eigene Regeln: Die Plattformen schränken ein, wie Stellenanzeigen ausgerichtet werden dürfen, und Stellenanzeigen müssen in jedem Land das jeweilige Antidiskriminierungsrecht einhalten. Wir prüfen beides vor dem Start und arbeiten innerhalb dieser Regeln, mit Freigabe durch Ihre Personal- oder Rechtsabteilung.</p>
          <p><strong>Employer Branding</strong> stützt beides und wird an der Qualität der Bewerbungen gemessen, nicht an Followern.</p>
          <h2>Ein Beispiel für LinkedIn-Methode: Kampagnen in Phasen</h2>
          <p>Bei einer LinkedIn-Kampagne für einen <a href="/de/cases/vc-investor/">deutschen VC-Investor</a>, einem Projekt aus dem Jahr 2020, das unser Gründer vor der Gründung von pmax geleitet hat, ging es um Anmeldungen zu Events nur auf Einladung. Die Kampagne lief sechs Wochen in drei Phasen. Phase eins erreichte Gründer, CTOs und CEOs sowie die eigenen Listen des Kunden. Phase zwei sprach erneut an, wer das Video zur Hälfte oder zu drei Vierteln gesehen hatte. Phase drei ging nur an die engagiertesten Zuschauer. Die Klickrate der Conversion-Phase lag am Ende 250 % über der Awareness-Phase. Kampagnen für HR-Software und Recruiting brauchen dieselbe Logik, denn kaum jemand handelt nach der ersten Anzeige. Wer die Zielgruppe schrittweise verengt, gibt die zweite Budgethälfte nicht für Menschen aus, die schon Nein gesagt haben.</p>
          <h2>Leads bis zum Abschluss und zur Einstellung verfolgen</h2>
          <p>Die Klick-ID (gclid bei Google, li_fat_id bei LinkedIn, fbclid bei Meta) wird beim Absenden des Formulars erfasst und in Ihrem CRM oder Bewerbermanagementsystem gespeichert. Dann gehen die entscheidenden Stufen mit echten Werten zurück an die Plattformen: im B2B MQL, SAL, Opportunity und Abschluss, im Recruiting qualifizierte Bewerbung, Gespräch und Einstellung. Die Plattform jagt nicht mehr billigen Formularen hinterher, sondern sucht Menschen, die Ihren besten Leads ähneln. Wie das funktioniert: <a href="/de/blog/crm-conversion-imports/">Optimieren Sie auf Umsatz, nicht auf Formulare</a>.</p>
          <p>Darunter liegt das übliche Fundament: serverseitiges Tagging, Consent Mode v2 und die LinkedIn Conversions API, wo Sie LinkedIn nutzen (siehe <a href="/de/services/analytics/">Analytics &amp; Tracking</a>). Bewerbungsdaten bleiben im Bewerbermanagementsystem. An die Plattform gehen nur das Ereignis und die Klick-ID.</p>
          <h2>Was typischerweise schiefgeht</h2>
          <ul>
            <li><strong>Falsches LinkedIn-Kampagnenziel.</strong> „Website-Besuche“ bringt der Plattform bei, Klicker zu finden, nicht Interessenten.</li>
            <li><strong>Zu breite Zielgruppen.</strong> „HR-Fachleute in Deutschland“ enthält Studierende, Assistenzen und Personalberater, die mit Ihnen konkurrieren.</li>
            <li><strong>Eine Anzeige für alle.</strong> Kalte Zielgruppen brauchen Kontext, warme einen klaren, einfachen nächsten Schritt.</li>
            <li><strong>Optimierung auf Formulare.</strong> Die Menge steigt, aber die Leads werden kleiner, jünger und kaufen seltener.</li>
            <li><strong>Jobsuchende in Produktkampagnen.</strong> Eine Suchkampagne für HR-Software fängt auch „HR Jobs“ ein. Karrierebegriffe gehören in die negativen Keywords.</li>
            <li><strong>Tracking reißt am Domainwechsel ab,</strong> und niemand weiß, welcher Kanal die Einstellung gebracht hat.</li>
          </ul>
          <h2>Woran wir Erfolg messen</h2>
          <p><strong>An HR verkaufen:</strong> Wir messen vom Vertrieb akzeptierte Leads, Opportunities und Pipeline-Wert pro Kanal, und die Kosten pro Opportunity statt pro Lead. Ein MQL erfüllt die Kriterien des Marketings, zum Beispiel ein ausgefülltes Formular. Ein SAL hat der Vertrieb geprüft und akzeptiert. Wir optimieren auf SALs oder spätere Stufen, denn das verändert, welche Kampagnen mehr Budget verdienen.</p>
          <p><strong>Einstellen:</strong> Wir messen qualifizierte Bewerbungen, Gespräche und Einstellungen pro Kanal und Stelle, direkt aus Ihrem Bewerbermanagementsystem. Einmal im Monat gleichen wir die Plattformzahlen mit CRM oder Bewerbermanagementsystem ab.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Sie stellen nur wenige Leute im Jahr ein.</strong> Jobbörse oder Personalberater sind dann günstiger als eine Kampagne.</li>
            <li><strong>Ihr Auftragswert ist zu niedrig für LinkedIn.</strong> LinkedIn kostet pro Lead mehr als die meisten Plattformen. Wann sich das rechnet, steht in unserem <a href="/de/blog/linkedin-ads-b2b-spain/">LinkedIn-Leitfaden</a>. Wenn nicht, starten wir mit der Google-Suche.</li>
            <li><strong>Niemand meldet sich innerhalb eines Tages.</strong> Bezahlte Leads werden schnell kalt.</li>
            <li><strong>Ihr CRM oder Bewerbermanagementsystem kann keine Daten zurückgeben.</strong> Dann laufen Kampagnen trotzdem, optimieren aber auf Formulare, und das sagen wir Ihnen offen.</li>
          </ul>
          <h2>Zusammenarbeit</h2>
          <p>Wir arbeiten mit einer festen Monatspauschale, meist zwischen 1.500 und 5.000 € je nach Kanälen und Umfang, nie mit einem Prozentsatz Ihres Werbebudgets (<a href="/de/blog/agency-pricing-honest/">warum</a>). Die Mindestlaufzeit beträgt drei Monate, danach monatlich. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, und Gründer Philipp Enders betreut Konten weiterhin selbst. Für den Einstieg geben Sie uns Lesezugriff auf Ihre Werbekonten, und Sie bekommen eine einseitige Diagnose mit drei Punkten für dieses Quartal.</p>
        </>
      ),
      faqs: [
        { q: 'Ist LinkedIn der richtige Kanal für HR-Tech-Marketing?', a: 'Meist ja, als Leitkanal. Das Targeting beruht auf selbst angegebenem Jobtitel, Seniorität, Unternehmensgröße und Branche und erreicht HR-Leitungen und People-Verantwortliche deshalb genau. Wir kombinieren es mit Google-Suche für Käufer, die bereits nach einem Tool suchen. Bei niedrigem Auftragswert rechnen sich LinkedIns Kosten pro Lead oft nicht, dann starten wir mit Google.' },
        { q: 'Was ist der Unterschied zwischen MQL und SAL, und warum ist er wichtig?', a: 'Ein MQL (Marketing Qualified Lead) erfüllt die Kriterien des Marketings, etwa ein ausgefülltes Formular. Ein SAL (Sales Accepted Lead) hat der Vertrieb geprüft und akzeptiert. Wer auf SALs oder spätere Stufen optimiert, verteilt Budget anders, weil billige Formulare oft nie zu Abschlüssen werden.' },
        { q: 'Schalten Sie auch Stellenanzeigen für unsere offenen Positionen?', a: 'Ja, wenn die Menge es rechtfertigt. LinkedIn und Google funktionieren für Büro- und Fachstellen, Meta erreicht Kandidaten, die kaum auf LinkedIn sind. Stellenanzeigen haben eigene Plattform- und Rechtsregeln. Wir prüfen sie vor dem Start und halten sie ein, mit Freigabe durch Ihre Personal- oder Rechtsabteilung. Für ein oder zwei Einstellungen im Jahr sind Jobbörse oder Personalberater meist günstiger.' },
        { q: 'Wie verfolgen Sie Leads oder Kandidaten bis zum Abschluss oder zur Einstellung?', a: 'Wir erfassen die Klick-ID beim Absenden des Formulars und speichern sie in Ihrem CRM oder Bewerbermanagementsystem. Die entscheidenden Stufen (SAL, Opportunity, Abschluss oder qualifizierte Bewerbung, Gespräch, Einstellung) gehen mit echten Werten zurück an die Plattformen. Das domainübergreifende Tracking zwischen Karriereseite und Bewerbermanagementsystem richten wir so ein, dass Bewerbungen ihre Quelle behalten.' },
        { q: 'Wann lohnt sich bezahltes HR- oder Recruiting-Marketing nicht?', a: 'Wenn Sie nur wenige Leute im Jahr einstellen, wenn Ihr Auftragswert für LinkedIns Kosten zu niedrig ist, wenn niemand Leads innerhalb eines Tages nachfasst oder wenn Ihr CRM oder Bewerbermanagementsystem keine Daten zurückgeben kann. Dann sagen wir das und schlagen etwas Günstigeres vor.' },
        { q: 'Was kostet das?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz vom Werbebudget. Die Mindestlaufzeit beträgt drei Monate, danach monatlich. Das Mediabudget zahlen Sie zusätzlich und direkt an LinkedIn, Google oder Meta.' },
      ],
    },
    retail: {
      metaTitle: 'Filialisten & Franchise-Netze: lokale Google Ads | pmax',
      metaDesc: 'Lokale Google Ads für Händler, Showrooms und Franchise-Netze: Anrufe und Anfragen als Leads gemessen, Kampagnen je Standort, Angebote passend zur Filiale.',
      headline: <>Filialen und Franchise-Netze,<br /><em>lokal</em> vermarktet.</>,
      deck: 'Für Händler, Showroom-Betriebe und Franchise-Netze, deren Kunden in der Nähe suchen und dann anrufen, eine Anfrage schicken oder vorbeikommen. Wir bauen das Konto um die Standorte herum, zählen die Leads, die wirklich in einer Filiale ankommen, und halten Anzeigen, Landingpages und das, was jeder Standort liefern kann, im Gleichschritt. Monatliche Pauschale, nie ein Prozentsatz Ihres Werbebudgets.',
      stats: [
        { num: '−93 %', label: 'Kosten pro Lead, Formulare und Anrufe zusammen: Luxaflex®-Franchise-Netz, über drei Jahre' },
        { num: '+3.191 %', label: 'Monatliche Kontaktanfragen im selben Netz und Zeitraum' },
        { num: '+184 %', label: 'Showroom-Besuche im gesamten Händlernetz' },
        { num: '0 %', label: 'Ihres Werbebudgets als unser Honorar' },
      ],
      prose: (
        <>
          <h2>Für wen diese Seite ist</h2>
          <p>Für Unternehmen mit mehreren Standorten, bei denen der Abschluss in der Filiale, im Showroom oder am Telefon passiert: Filialketten, Händler- und Franchise-Netze und Showroom-Betriebe mit Maßanfertigung. Unsere Referenz aus dem Handel ist das <a href="/de/cases/luxaflex/">Luxaflex®-Franchise-Netz</a> (Jalousien, Markisen und Rollläden) mit mehr als 60 Franchisenehmern. Sie hatten Paid Search schon einmal versucht, ohne dass es sich gerechnet hätte. Drei Jahre nach unserem Neuaufbau lagen die Kosten pro Lead um 93 % niedriger, die monatlichen Kontaktanfragen um 3.191 % höher, und die Showroom-Besuche im gesamten Netz waren um 184 % gestiegen. Dieselbe standortbasierte Struktur nutzen wir auch für andere Betriebe mit mehreren Standorten, etwa für einen <a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter mit drei Standorten</a>, der bei gleichem Budget 2,2-mal so viele Leads bekam.</p>
          <p>Wenn Sie vor allem online verkaufen, ist unsere <a href="/de/industries/ecommerce/">E-Commerce-Seite</a> der bessere Einstieg. Philipp Enders, der pmax gegründet hat, betreut Konten weiterhin selbst. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner.</p>
          <h2>Was wir klären, bevor wir die Anzeigen anfassen</h2>
          <p>Bei Luxaflex war in den ersten Wochen im Konto nichts zu sehen. Wir haben uns mit jedem Franchisenehmer zusammengesetzt und verstanden, wie er arbeitet: Fertigung und Lieferzeiten, Bruttomarge je Produktfamilie, Aktionen und was ein typischer Kunde will, wenn er zum Telefon greift. Erst dann haben wir die Kanäle gewählt, und die Antwort war nicht „mehr Kanäle“, sondern Paid Search, richtig gemacht, ausgerichtet auf Leads, die die Händler auch bedienen konnten.</p>
          <p>Für jedes Unternehmen mit mehreren Standorten brauchen wir zuerst Antworten auf vier Fragen:</p>
          <ul>
            <li>Welche Standorte können mehr Kunden aufnehmen, welche sind schon ausgelastet?</li>
            <li>Was muss ein Lead oder ein Besuch an jedem Standort wert sein, damit sich die Werbung rechnet?</li>
            <li>Was zählt als echter Lead: ein Formular, ein Anruf, ein gebuchter Termin, ein Besuch? Seitenaufrufe nicht.</li>
            <li>Wer nimmt Anrufe an und bearbeitet Anfragen, und wie schnell?</li>
          </ul>
          <h2>Wie das Konto aufgebaut ist</h2>
          <ul>
            <li><strong>Vier Keyword-Ebenen.</strong> Die Marke, verteidigt mit gedeckeltem Budget. Generische Produktbegriffe. Hyperlokale Suchen mit Ortsnamen oder „in meiner Nähe“, dem nächstgelegenen Standort zugeordnet. Und Angebotskampagnen, abgestimmt auf das, was jeder Standort vorrätig hat und liefern kann. So war das Luxaflex-Konto aufgebaut.</li>
            <li><strong>Kampagnen je Standort.</strong> Beim Schulungsanbieter je Standort eine Marken- und eine generische Kampagne, damit Budget, Gebote und Anzeigentexte der lokalen Nachfrage folgen statt einem Durchschnitt über drei Städte. Eine bundesweite Kampagne ohne Standortbezug, die rund ein Viertel des Jahresbudgets zu etwa 570 € pro Conversion verbraucht hatte, haben wir abgeschaltet, ebenso einen Standort außerhalb des Kerneinzugsgebiets.</li>
            <li><strong>Budget nach Potenzial, nicht nach Gewohnheit.</strong> Standorte mit mehr Nachfrage und freier Kapazität bekommen mehr Budget. Eine gleichmäßige Verteilung finanziert die schwächsten Einzugsgebiete mit.</li>
            <li><strong>Ein Konto für das ganze Netz.</strong> Das Luxaflex-Netz lief die vollen drei Jahre über dasselbe Google-Ads-Konto. So bleiben Budgets und Angebote über alle Standorte abgestimmt.</li>
            <li><strong>Saisonalität je Produkt und Gebiet.</strong> Markisen verkaufen sich im Frühjahr, Rollläden im Herbst, Jalousien das ganze Jahr mit regionalen Spitzen. Budgetsteuerung und Anzeigen haben wir je Produktfamilie und Franchise-Gebiet im Voraus danach geplant.</li>
            <li><strong>Eine Seite und ein Unternehmensprofil je Standort.</strong> Lokale Ergebnisse hängen davon ab, wo und in welcher Sprache jemand sucht. Jeder Standort braucht deshalb eine eigene Landingpage und ein gepflegtes Google-Unternehmensprofil. Warum Ihr Ranking-Bericht etwas anderes zeigt als Ihre Kunden sehen, erklärt <a href="/de/blog/google-ranking-was-kunden-sehen/">dieser Beitrag</a>.</li>
          </ul>
          <h2>Messen, was in der Filiale passiert</h2>
          <p>Das Schwierige am Marketing für den stationären Handel: Der Verkauf findet oft dort statt, wo die Werbeplattformen nicht hinsehen. Wir nutzen, nach Verlässlichkeit geordnet:</p>
          <ol>
            <li><strong>Anrufe und Formulare als Conversions mit Wert.</strong> Bei Luxaflex zählen beide zusammen in die Kosten pro Lead. Beim Schulungsanbieter zählte das alte Setup Seitenaufrufe als Conversions und verpasste manche echte Anfrage. Das haben wir vor jeder Gebotsänderung korrigiert.</li>
            <li><strong>Offline-Importe.</strong> Wo CRM, Buchungssystem oder Kasse festhalten, welche Anfragen zu Käufen wurden, spielen wir das mit dem Verkaufswert an Google zurück. So lernt das Bidding, welche Leads zu Kunden werden. Wie das funktioniert: <a href="/de/blog/crm-conversion-imports/">Auf Umsatz optimieren statt auf Formulare</a>.</li>
            <li><strong>Ladenbesuche als Conversion in Google Ads,</strong> wo Google sie für das Konto anbietet. Sie sind modelliert, deshalb lesen wir sie als Trend, nicht als Zählung.</li>
            <li><strong>Angebote oder Codes, die nur in der Filiale einlösbar sind,</strong> sofern die Kasse sie erfassen kann.</li>
          </ol>
          <p>Server-seitiges Tagging hält den Online-Teil dieser Daten auch bei Consent-Bannern und Adblockern zusammen. Das Setup beschreibt unsere <a href="/de/services/analytics/">Analytics-Leistung</a>.</p>
          <h2>Local Inventory Ads: wann sie sich lohnen</h2>
          <p>Local Inventory Ads zeigen Produkte, die in einer Filiale in der Nähe vorrätig sind. Sie brauchen einen Produktfeed je Filiale und Bestandsdaten, die oft genug aktualisiert werden, damit die Anzeige nie etwas verspricht, das nicht im Regal liegt. Für Händler mit Standardprodukten und einem verlässlichen Warenwirtschaftssystem lohnt ein Test. Bei Maßanfertigung wie bei Luxaflex gibt es keinen Regalbestand, den man zeigen könnte; dort sind Anfragen und Showroom-Termine das richtige Ziel.</p>
          <h2>Weitere Kanäle, wenn sie passen</h2>
          <p>Bei Einrichtung und anderen Käufen, die über Wochen geplant werden, hält Retargeting auf YouTube, Pinterest und im Display-Netzwerk einen Standort im Blick, begrenzt auf das Einzugsgebiet des Showrooms und mit der Adresse im Creative (<a href="/de/blog/pinterest-ads-home-interiors-local-2026/">für wen Pinterest Ads funktionieren</a>). Meta kann das Umfeld jedes Standorts aus einer gemeinsamen Creative-Bibliothek ansprechen. Beides kommt erst, wenn die Suche funktioniert, und nur, wenn es Creative gibt. Mehr auf unserer Seite zu <a href="/de/services/paid-social/">Paid Social</a>.</p>
          <h2>Was typischerweise schiefläuft</h2>
          <ul>
            <li><strong>Angebote, die nicht zur Realität passen.</strong> Verspricht eine Anzeige „20 % auf Außenrollläden an diesem Wochenende“, muss die Landingpage dasselbe sagen, der Händler das Produkt haben und die Person am Telefon davon wissen. Bei Luxaflex haben wöchentliche Abstimmungen mit den Franchisenehmern das sichergestellt, und das hat mehr Verkäufe gebracht als jede Gebotsänderung.</li>
            <li><strong>Seitenaufrufe als Conversions gezählt,</strong> sodass der Algorithmus mehr Seitenaufrufe einkauft.</li>
            <li><strong>Bundesweite Kampagnen ohne Standortbezug,</strong> die für Menschen ausgeben, die keinen Standort erreichen.</li>
            <li><strong>Dasselbe Budget für jeden Standort,</strong> egal wie viel Potenzial er hat.</li>
          </ul>
          <h2>Woran wir Erfolg messen</h2>
          <p>Kosten pro Lead und Zahl der Leads je Standort, Formulare und Anrufe zusammengezählt. Conversion-Wert, wo der Verkaufswert bekannt ist. Dieselben Monate im Vorjahresvergleich, weil lokale Nachfrage saisonal ist: Die Ergebnisse des Schulungsanbieters vergleichen März bis Juli 2026 mit denselben Monaten 2025, bei nahezu gleichen Ausgaben. Jeden Monat stellen wir dieselbe Frage: Hat jeder Standort Kunden bekommen, die er bedienen konnte, zu Kosten, die er tragen kann?</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Wenn Anrufe unbeantwortet bleiben oder Anfragen tagelang liegen,</strong> kosten mehr Leads mehr und verkaufen nichts. Erst die Nachverfolgung in Ordnung bringen.</li>
            <li><strong>Wenn Standorte die Angebote aus den Anzeigen nicht einhalten können,</strong> erzeugen zentrale Kampagnen Beschwerden statt Verkäufe.</li>
            <li><strong>Für ein einzelnes Geschäft mit kleinem Einzugsgebiet</strong> bringen ein gepflegtes Unternehmensprofil und eine gute Standortseite oft mehr als Paid Search.</li>
          </ul>
          <h2>Was es kostet</h2>
          <p>Eine monatliche Pauschale, typischerweise 1.500 bis 5.000 €, je nachdem, wie viele Kanäle wir betreuen, nie ein Prozentsatz Ihres Werbebudgets (<a href="/de/blog/agency-pricing-honest/">warum wir so abrechnen</a>). Das Werbebudget zahlen Sie direkt an Google und Meta. Die Mindestlaufzeit beträgt drei Monate, danach läuft die Zusammenarbeit von Monat zu Monat. Die Kanäle im Einzelnen: <a href="/de/services/google-ads/">Google Ads</a>, <a href="/de/services/seo/">SEO</a> und <a href="/de/services/paid-social/">Paid Social</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Was richtet pmax bei einem Franchise-Netz oder Filialisten zuerst ein?', a: 'Bevor wir Anzeigen ändern, verstehen wir, wie jeder Standort arbeitet: Kapazität, Lieferzeiten, Marge je Produktfamilie, Aktionen und wer Anfragen bearbeitet. Dann legen wir fest, was als echter Lead zählt (Formulare und Anrufe, keine Seitenaufrufe), erfassen ihn mit Wert und bauen die Kampagnen um Standorte und vier Keyword-Ebenen: Marke, generisch, hyperlokal und angebotsbasiert.' },
        { q: 'Wie messen Sie, ob Online-Anzeigen Kunden in die Filiale bringen?', a: 'Nach Verlässlichkeit geordnet: Anrufe und Formulare als Conversions mit Wert; Offline-Importe, wenn CRM, Buchungssystem oder Kasse festhalten, welche Anfragen gekauft haben; Ladenbesuche als Conversion, wo Google sie anbietet, als Trend gelesen, weil sie modelliert sind; und Angebote oder Codes, die nur in der Filiale einlösbar sind.' },
        { q: 'Lohnen sich Local Inventory Ads für Händler?', a: 'Für Händler mit Standardprodukten und Bestandsdaten, die je Filiale verlässlich aktualisiert werden, lohnt ein Test. Die Anzeigen zeigen Produkte, die in der Nähe vorrätig sind; ein falscher Bestand schickt Kunden vor ein leeres Regal. Bei Maßanfertigung gibt es keinen Regalbestand, dann sind Anfragen und Showroom-Termine das bessere Ziel.' },
        { q: 'Wie verteilen Sie das Budget auf die Standorte?', a: 'Nach Potenzial, nicht nach Gewohnheit. Standorte mit mehr Nachfrage und freier Kapazität bekommen mehr, eine gleichmäßige Verteilung finanziert die schwächsten Einzugsgebiete mit. Jeder Standort erhält eigene Marken- und generische Kampagnen; Kampagnen ohne Standortbezug und Standorte außerhalb des Kerneinzugsgebiets schalten wir ab, wenn sie sich nicht rechnen.' },
        { q: 'Wie halten Sie Franchisenehmer und Zentrale bei Angeboten auf einer Linie?', a: 'Mit regelmäßiger Abstimmung. Beim Luxaflex-Netz war sie wöchentlich, damit jedes Angebot in der Anzeige, auf der Landingpage und am Telefon gleich lautete und der Händler das Produkt verfügbar hatte. Diese Abstimmung hat mehr Verkäufe gebracht als jede Gebotsänderung.' },
        { q: 'Was kostet pmax für ein Unternehmen mit mehreren Standorten, und wie lange binde ich mich?', a: 'Eine monatliche Pauschale, typischerweise 1.500 bis 5.000 €, je nachdem, wie viele Kanäle wir betreuen, nie ein Prozentsatz Ihres Werbebudgets. Das Mediabudget zahlen Sie direkt an Google und Meta. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
      ],
      relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'Ähnliche Arbeit — Luxaflex-Franchise-Netz: −93 % Kosten pro Lead, +3.191 % monatliche Kontaktanfragen' },
    },
    automotive: {
      metaTitle: 'Autohaus- & Automotive-Marketing: Google, Meta | pmax',
      metaDesc: 'Google Ads, Meta und lokales SEO für Autohausgruppen und Automarken. Kampagnen pro Standort, Anzeigen passend zum Bestand, Anfragen bis zum Verkauf.',
      headline: <>Automotive-Marketing<br />für <em>Autohäuser und Marken</em>.</>,
      deck: 'Für Autohausgruppen, freie Händler und Gebrauchtwagenhändler sowie Marken mit Awareness-Kampagnen. Lokale Suche für jeden Standort, Anzeigen, die Ihrem Bestand folgen, und Anfragen, die sich bis zur Probefahrt oder zum Verkauf verfolgen lassen.',
      stats: [
        { num: '+9,4 %', label: 'Geschätzter Ad-Recall-Lift, Meta-Markenkampagne für Jaguar Land Rover, 2020 von unserem Gründer geleitet, vor pmax' },
        { num: '−68 %', label: 'Kosten pro Landingpage-Aufruf, gleiche Kampagne' },
        { num: 'Pro Standort', label: 'Marken- und generische Kampagnen je Autohaus statt einer bundesweiten Sammelkampagne' },
      ],
      prose: (
        <>
          <p>Automotive-Marketing besteht aus zwei Aufgaben. <strong>Markenmarketing</strong> für Hersteller und Importeure soll ein Modell bei Menschen verankern, die in ein, zwei Jahren ein Auto kaufen. Gemessen wird an Erinnerung und Kaufbereitschaft. <strong>Händlermarketing</strong> soll Showroom und Terminkalender füllen: Anfragen, Probefahrten, Inzahlungnahme-Bewertungen und Verkäufe, Standort für Standort. Viele Händler haben noch eine dritte Aufgabe: <strong>Gebrauchtwagen bewegen</strong>, deren Bestand sich jede Woche ändert.</p>
          <p>Unser einziger Automotive-Fall ist die Markenkampagne weiter unten, ein Projekt aus dem Jahr 2020, das unser Gründer vor der Gründung von pmax geleitet hat. Die Händlerseite dieser Methode stammt aus Projekten mit mehreren Standorten in anderen Branchen: einem Franchise-Händlernetz und einem Schulungsanbieter mit drei Standorten. Beide sind gebaut wie eine Autohausgruppe: eine Marke, mehrere Standorte, lokale Nachfrage und unterschiedlicher Bestand.</p>
          <h2>Was wir zuerst prüfen</h2>
          <ul>
            <li><strong>Was als Lead zählt.</strong> Anrufe, Kontaktformulare, Probefahrt-Buchungen, Inzahlungnahme-Anfragen, WhatsApp. Wir listen alles auf und prüfen, ob jede Aktion gemessen wird, nicht nur das Formular. Bei einem Luxus-Vermietungskunden waren Klicks auf die Telefonnummer das Ereignis, das Buchungen am besten vorhersagte. Auch im Autohandel ist das Telefon oft der wichtigste Kanal.</li>
            <li><strong>Wohin Leads gehen.</strong> In ein CRM oder Dealer-Management-System, und ob der Lead dort seine Quelle behält.</li>
            <li><strong>Wie die Standorte aufgesetzt sind.</strong> Ein Konto oder mehrere, gemeinsame oder getrennte Budgets, und ob Ihre Standorte auf dieselben Markenbegriffe gegeneinander oder gegen den Hersteller bieten.</li>
            <li><strong>Was Sie den Portalen schon zahlen.</strong> Händler zahlen bereits Portalen wie mobile.de, AutoScout24 oder coches.net für Anfragen. Eigene Anzeigen müssen diese Kosten pro Anfrage schlagen, sonst lohnen sie nicht.</li>
          </ul>
          <h2>Welche Kanäle, und warum</h2>
          <p><strong>Google-Suche, aufgebaut pro Standort.</strong> Menschen suchen nach einem Modell, einem Händler oder einem Service in ihrer Nähe. Für das <a href="/de/cases/luxaflex/">Luxaflex-Händlernetz</a> haben wir vier Keyword-Ebenen gebaut: Marke (geschützt, mit gedeckeltem Budget), generisches Produkt, hyperlokale Begriffe, die dem nächstgelegenen Händler zugeordnet sind, und Angebote, die an den Händlerbestand gekoppelt sind. Bei einem <a href="/de/cases/schulungsanbieter-google-ads/">Schulungsanbieter mit drei Standorten</a> haben wir eine bundesweite Sammelkampagne durch je eine Marken- und eine generische Kampagne pro Standort ersetzt, damit Budget und Gebote der lokalen Nachfrage folgen. Eine Autohausgruppe braucht dieselbe Struktur. Mehr unter <a href="/de/services/google-ads/">Google Ads</a>.</p>
          <p><strong>Ein Google-Unternehmensprofil für jeden Standort,</strong> mit richtigen Öffnungszeiten für Verkauf und Werkstatt und echten Bewertungen. Das erscheint in den lokalen Ergebnissen und auf Maps.</p>
          <p><strong>Meta für Bestand, Angebote und das Einzugsgebiet.</strong> Das funktioniert für Gebrauchtwagen, neue Modelle und befristete Angebote, ausgespielt im Umkreis, den ein Standort bedienen kann.</p>
          <p><strong>Markenkampagnen in Herstellergröße.</strong> Meta und YouTube erreichen Menschen lange bevor sie suchen. Sie lohnen sich nur, wenn sie richtig gemessen werden (siehe unten).</p>
          <h2>Anzeigen, Bestand und Autohaus im Gleichschritt</h2>
          <p>Das Wichtigste an der Luxaflex-Arbeit war keine Gebotsänderung, sondern die wöchentliche Abstimmung mit den Händlern. Wenn eine Anzeige ein Angebot versprach, stand dasselbe auf der Landingpage, das Produkt war vorrätig, und am Telefon wusste man davon. Laut Fallstudie hat das mehr Verkäufe gebracht als jede Gebotsanpassung.</p>
          <p>Für Autohäuser heißt das: Verkaufte Fahrzeuge verschwinden schnell aus den Anzeigen, abgelaufene Angebote am letzten Tag, und der Verkauf weiß, was läuft, bevor das Telefon klingelt.</p>
          <h2>Probefahrten und Verkäufe messen</h2>
          <p>Wir bauen das Tracking so auf, wie es auf unserer <a href="/de/services/analytics/">Analytics-Seite</a> steht: serverseitiges Tagging, Consent Mode v2 und Conversion-APIs auf den Plattformen, die Sie nutzen. Dazu kommt:</p>
          <ul>
            <li><strong>Jede Lead-Art ist eine eigene Conversion</strong> mit eigenem Wert. Eine Probefahrt-Buchung ist mehr wert als ein Prospekt-Download.</li>
            <li><strong>Die Klick-ID wird mit dem Lead gespeichert,</strong> in Ihrem CRM oder Dealer-Management-System. Stattgefundene Probefahrten und Verkäufe gehen dann zurück an Google und Meta, damit das Bidding von Verkäufen lernt, nicht von Formularen. Wie weit das geht, hängt davon ab, was Ihr System exportieren kann. Siehe <a href="/de/blog/crm-conversion-imports/">Optimieren Sie auf Umsatz, nicht auf Formulare</a>.</li>
            <li><strong>Einmal im Monat gleichen wir</strong> die Plattformzahlen mit Ihren Verkaufszahlen ab.</li>
          </ul>
          <h2>Markenkampagnen richtig messen</h2>
          <p>Der Fall in unserem Archiv ist eine Meta-Markenkampagne für <a href="/de/cases/automobil/">Jaguar Land Rover</a>, von April bis November 2020 auf Facebook und Instagram. Geleitet hat sie unser Gründer Philipp Enders, bevor er pmax gegründet hat. Leitkennzahl war der Ad Recall, also wie viele Menschen sich an die Anzeige erinnern, ergänzt um die Kosten pro Landingpage-Aufruf als Effizienzkontrolle. Jede Zielgruppe und jedes Format lief gegen eine Kontrollgruppe, damit der Lift belastbar war. Getestet wurden Formate, Gebotsoptionen und Zielgruppen, und das Budget folgte dem günstigsten Recall. Am Ende lag die Verteilung bei etwa 60/40 zugunsten von Facebook. Über acht Monate stieg der geschätzte Ad Recall um 9,4 %, die Kosten pro geschätztem Recall-Lift sanken um 8,5 % und die Kosten pro Landingpage-Aufruf um 68 %.</p>
          <p>Die Lehre für jedes Markenbudget: Legen Sie vor dem Start fest, was gemessen wird, und messen Sie gegen eine Kontrollgruppe. Reichweite und Impressionen zeigen nur, dass das Geld ausgegeben wurde, nicht, dass sich jemand erinnert.</p>
          <h2>Was typischerweise schiefgeht</h2>
          <ul>
            <li><strong>Eine bundesweite Kampagne für alle Standorte,</strong> die Unterschiede zwischen den Standorten wegmittelt. Beim Schulungsanbieter kostete die bundesweite Kampagne rund ein Viertel des Budgets bei etwa 570 € pro Conversion.</li>
            <li><strong>Autohäuser bieten gegeneinander</strong> auf dieselben Marken- und Modellbegriffe.</li>
            <li><strong>Werkstatt-, Teile- und Jobsuchen landen in Verkaufskampagnen.</strong> Diese Suchabsichten brauchen negative Keywords oder eigene Seiten.</li>
            <li><strong>Anzeigen für längst verkaufte Fahrzeuge</strong> und abgelaufene Angebote.</li>
            <li><strong>Formulare gelten als Erfolg,</strong> während niemand prüft, wer davon ein Auto gekauft hat.</li>
            <li><strong>Markenbudgets werden an Klicks gemessen,</strong> obwohl Markenkampagnen nicht für Klicks gebaut sind.</li>
          </ul>
          <h2>Woran wir Erfolg messen</h2>
          <p><strong>Autohäuser:</strong> qualifizierte Anfragen und Probefahrten pro Standort und Kanal, Kosten pro Probefahrt und, wo Verkäufe zurückgespielt werden, Kosten pro Verkauf. Marken- und generische Suchen weisen wir getrennt aus, weil Suchen nach dem eigenen Autohaus meist ohnehin passiert wären.</p>
          <p><strong>Marken:</strong> Ad Recall und Kaufbereitschaft gegen eine Kontrollgruppe, dazu Effizienzwerte wie die Kosten pro Landingpage-Aufruf.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Eine Brand-Lift-Studie für ein einzelnes Autohaus.</strong> Das Budget reicht meist nicht für ein belastbares Ergebnis. Messen Sie stattdessen Anfragen.</li>
            <li><strong>Der Bestand ist dünn</strong> oder dreht sich schneller, als Anzeigen nachkommen.</li>
            <li><strong>Die Portale liefern schon genug Anfragen,</strong> günstiger als eigene Anzeigen es könnten.</li>
            <li><strong>Niemand ruft Leads am selben Tag zurück.</strong> Bezahlte Anfragen werden schnell kalt.</li>
          </ul>
          <h2>Zusammenarbeit</h2>
          <p>Wir arbeiten mit einer festen Monatspauschale, meist zwischen 1.500 und 5.000 € je nach Kanälen, Standorten und Umfang, nie mit einem Prozentsatz Ihres Werbebudgets (<a href="/de/blog/agency-pricing-honest/">warum</a>). Die Mindestlaufzeit beträgt drei Monate, danach monatlich. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, und Gründer Philipp Enders betreut Konten weiterhin selbst. Für den Einstieg geben Sie uns Lesezugriff auf Ihre Werbekonten, und Sie bekommen eine einseitige Diagnose mit drei Punkten für dieses Quartal.</p>
        </>
      ),
      faqs: [
        { q: 'Wie betreuen Sie Google Ads für eine Autohausgruppe mit mehreren Standorten?', a: 'Mit Marken- und generischen Kampagnen je Standort statt einer bundesweiten Kampagne, damit Budgets und Gebote der lokalen Nachfrage folgen. Markenbegriffe schützen wir mit gedeckeltem Budget, lokale Suchen ordnen wir dem nächsten Standort zu, und Angebote koppeln wir an den Bestand vor Ort. Jeder Standort bekommt ein eigenes Google-Unternehmensprofil.' },
        { q: 'Wie messen Sie Probefahrten und Verkäufe aus Online-Anzeigen?', a: 'Jede Lead-Art (Anruf, Formular, Probefahrt-Buchung, Inzahlungnahme-Anfrage) wird als eigene Conversion mit Wert gemessen. Die Klick-ID speichern wir mit dem Lead in Ihrem CRM oder Dealer-Management-System. Stattgefundene Probefahrten und Verkäufe gehen zurück an Google und Meta, damit das Bidding von Verkäufen lernt. Wie weit das geht, hängt davon ab, was Ihr System exportieren kann.' },
        { q: 'Was ist eine Brand-Lift-Studie, und wann lohnt sie sich?', a: 'Sie vergleicht Menschen, die Ihre Kampagne gesehen haben, mit einer Kontrollgruppe ohne Kontakt und misst Unterschiede bei Ad Recall, Bekanntheit oder Kaufbereitschaft. Sie lohnt sich für Budgets von Herstellern und Importeuren. Für ein einzelnes Autohaus reicht das Budget meist nicht für ein lesbares Ergebnis. Dann messen wir Anfragen und Probefahrten.' },
        { q: 'Sollten Autohäuser auf Meta werben?', a: 'Ja, für Gebrauchtwagen, neue Modelle und befristete Angebote, ausgespielt im Einzugsgebiet des jeweiligen Standorts. Meta erreicht Menschen, bevor sie suchen. Die Anzeigen müssen dem Bestand folgen: Verkaufte Fahrzeuge und abgelaufene Angebote verschwinden schnell.' },
        { q: 'Haben Sie Automotive-Kunden?', a: 'Unser Automotive-Fall ist eine Meta-Markenkampagne für Jaguar Land Rover mit einem geschätzten Ad-Recall-Lift von 9,4 %: ein Projekt aus dem Jahr 2020, das unser Gründer vor der Gründung von pmax geleitet hat. Unsere Händlermethode stammt aus Projekten mit mehreren Standorten in anderen Branchen, darunter ein Franchise-Händlernetz, in dem wir Anzeigen, Landingpages und Händlerbestand jede Woche abgestimmt haben. Im ersten Gespräch sagen wir Ihnen, wie sich das auf Ihre Gruppe übertragen lässt.' },
        { q: 'Was kostet das?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen, Standorten und Umfang, nie ein Prozentsatz vom Werbebudget. Die Mindestlaufzeit beträgt drei Monate, danach monatlich. Das Mediabudget zahlen Sie zusätzlich und direkt an Google oder Meta.' },
      ],
      relatedCase: { slug: 'automotive', variant: 'is-slate', title: 'Jaguar Land Rover: +9,4 % geschätzter Ad-Recall-Lift auf Meta (2020 von unserem Gründer geleitet, vor der Gründung von pmax)' },
    },
    energy: {
      metaTitle: 'B2B-Energiemarketing für Versorger & Anbieter | pmax',
      metaDesc: 'Google Ads, LinkedIn und SEO für Energieversorger mit Geschäftskunden. CRM-Tracking für lange Einkaufszyklen. Pauschale statt Prozent vom Budget.',
      headline: <>Energiemarketing<br />für <em>Geschäftskunden</em>.</>,
      deck: 'Für Energieversorger, Stadtwerke mit Gewerbekundengeschäft und Energiedienstleister, die an Unternehmen verkaufen. Lange Entscheidungswege, der Einkauf sitzt mit am Tisch, die Sprache ist reguliert, am Ende steht ein Vertrag. Wir führen Suche, LinkedIn und SEO als ein Programm und messen es an unterschriebenen Verträgen, nicht an Whitepaper-Downloads.',
      stats: [
        { num: '+52 %', label: 'Paid-Search-Conversions für einen B2B-Energieversorger' },
        { num: '+31 %', label: 'Organische Impressionen im Jahresvergleich, gleiches Programm' },
        { num: '+24,4 %', label: 'Durchschnittliche Rankingposition, gleiches Programm' },
      ],
      prose: (
        <>
          <h2>Für wen diese Seite ist</h2>
          <p>Diese Seite richtet sich an Unternehmen, die Strom, Gas oder Energiedienstleistungen an andere Unternehmen verkaufen: Versorger mit Industrie- und Gewerbekunden, Stadtwerke mit eigenem Geschäftskundenvertrieb und Energiedienstleister, die Effizienz, Flexibilität oder Eigenerzeugung an Betriebsleiter verkaufen. Wenn Sie Photovoltaik, Wärmepumpen oder Wallboxen an Eigenheimbesitzer und kleine Betriebe verkaufen, sieht die Arbeit ganz anders aus. Das beschreiben wir auf unserer <a href="/de/industries/renewables/">Seite für erneuerbare Energien</a>.</p>
          <p>Unsere veröffentlichte Energie-Fallstudie stammt von einem börsennotierten deutschen Versorger, der Industriekunden mit Strom und Erdgas beliefert. Wir haben dort Google Ads, Microsoft Ads, LinkedIn und Xing neben einem langen SEO-Programm betreut. Das meiste auf dieser Seite kommt aus diesem Mandat und aus der Art, wie wir bei jedem B2B-Kunden das Lead-Tracking aufsetzen.</p>
          <h2>Was Energievertrieb an Unternehmen anders macht</h2>
          <ul>
            <li><strong>Es kauft eine Gruppe.</strong> Einkauf, Finanzen, Betriebsleitung oder Energiemanager, manchmal ein externer Berater. Alle suchen nach anderen Dingen, und selten füllt dieselbe Person das Formular aus.</li>
            <li><strong>Den Zeitpunkt bestimmt der Vertrag, nicht die Kampagne.</strong> Ein Unternehmen kann meist nur wechseln, wenn der laufende Vertrag ausläuft oder eine Ausschreibung startet. Den größten Teil des Jahres kann der größte Teil Ihres Markts gar nicht kaufen.</li>
            <li><strong>Die Sprache ist reguliert.</strong> Aussagen zu Preis, Einsparung oder Ökostrom laufen über Recht oder Compliance. Beim Versorger galt: Selbst die richtige Art von Kundenkommunikation kann als falsch gelten. Jede Änderung wartete auf Freigabe.</li>
            <li><strong>Von außen sieht das Produkt gleich aus.</strong> Strom ist Strom. Den Unterschied machen Vertragsmodell, Service, Beschaffung und wie verständlich Sie das erklären.</li>
            <li><strong>Wenig Suchvolumen, aber wertvolles.</strong> Ein paar Dutzend Suchanfragen der richtigen Unternehmen zählen mehr als Tausende Klicks von Haushalten, die einen günstigeren Tarif suchen.</li>
          </ul>
          <h2>Was wir zuerst prüfen und aufsetzen</h2>
          <ol>
            <li><strong>Was ein guter Lead ist.</strong> Wir legen mit dem Vertrieb die Phasen im CRM fest, etwa Anfrage, qualifiziert, Angebot verschickt, Vertrag unterschrieben, und wer welche Phase setzt. Gibt es diese Phasen noch nicht, definieren wir sie, bevor wir an die Kampagnen gehen.</li>
            <li><strong>Was die Konten heute zählen.</strong> Whitepaper-Downloads, Newsletter-Anmeldungen und Seitenaufrufe stehen oft gleichberechtigt neben echten Anfragen. In unserer <a href="/de/cases/schulungsanbieter-google-ads/">Fallstudie zur Bildungseinrichtung</a> zählte das Konto Seitenaufrufe als Conversions, und Smart Bidding kaufte fleißig mehr davon. Wir reduzieren auf Aktionen, die Geschäft bedeuten.</li>
            <li><strong>Für wen Sie bezahlen.</strong> Wir lesen die Suchbegriffe. Allgemeine Energie-Suchen ziehen Haushalte, Studierende und Bewerber an. Geschäftskunden suchen anders. Ausschließende Keywords und engere Keyword-Optionen kommen vor jeder Budgeterhöhung.</li>
            <li><strong>Wie Freigaben laufen.</strong> Wir klären, wer Texte, Landingpages und Tracking freigibt und wie lange das dauert. Der Plan richtet sich dann nach dem Tempo, in dem sich Ihr Haus tatsächlich bewegen kann.</li>
          </ol>
          <h2>Kanäle, und warum jeder dabei ist</h2>
          <p><strong>Google Ads und Microsoft Ads</strong> erreichen Einkäufer, die schon suchen: Stromlieferverträge für Gewerbe, Unterstützung bei Ausschreibungen, ein bestimmtes Vertragsmodell. Beim Versorger liefen beide. Viele Büro-PCs suchen über Edge, und dort ist Bing voreingestellt. Deshalb lohnt sich Microsoft Ads im B2B öfter als im Privatkundengeschäft. Mehr auf unserer <a href="/de/services/google-ads/">Google-Ads-Seite</a>.</p>
          <p><strong>LinkedIn</strong> erreicht die Entscheidergruppe, bevor das Vertragsfenster aufgeht; für den Versorger haben wir zusätzlich Xing eingesetzt. Über Funktion, Hierarchiestufe, Branche und Unternehmensgröße erreichen Sie den Energiemanager statt der ganzen Belegschaft. Die Marketing-Leitung des Versorgers hat es so formuliert: „Philipp hat eine sehr sorgfältige Zielgruppenanalyse durchgeführt und wir konnten einige sehr interessante Leads generieren.“ Formate und Aufbau stehen in unserem <a href="/de/blog/b2b-linkedin-playbook/">B2B-LinkedIn-Playbook</a>, die Frage nach den Lead-Kosten im Beitrag zu <a href="/de/blog/linkedin-ads-b2b-spain/">LinkedIn Ads für B2B in Spanien</a>.</p>
          <p><strong>SEO und Content</strong> beantworten, was Einkäufer recherchieren, bevor sie mit jemandem sprechen: Festpreis, Indexmodell oder strukturierte Beschaffung, was eine Ausschreibung braucht, wie Herkunftsnachweise funktionieren. Beim Versorger haben wir mit technischen Korrekturen begonnen und Inhalte Schritt für Schritt dazugenommen, als das Vertrauen wuchs. <a href="/de/cases/preo/">PREO</a> zeigt dasselbe Prinzip in einem anderen B2B-Nischenmarkt: Inhalte, die die Kategorie erklären, bevor sie verkaufen. Siehe unsere <a href="/de/services/seo/">SEO-Leistung</a>.</p>
          <p><strong>Paid und Organic als ein Budget.</strong> Beim Versorger überschnitten sich mindestens 5 % der Conversions zwischen bezahlter und organischer Suche. Wir berichten beides zusammen, damit Sie sehen, wo Anzeigen zusätzliche Käufer bringen und wo sie Klicks bezahlen, die Sie ohnehin bekommen hätten.</p>
          <p>Meta und Display spielen bei Geschäftskunden im Energiemarkt selten eine Rolle. Wir nutzen sie höchstens für Retargeting.</p>
          <h2>Tracking für Entscheidungen, die länger dauern als ein Cookie</h2>
          <p>Ein im Browser gesetztes Tracking-Cookie lebt oft nur wenige Tage (warum, steht in unserem Beitrag zu <a href="/de/blog/cookieless-tracking/">Cookieless Tracking</a>). Ein Vertrag, der Monate nach dem ersten Klick unterschrieben wird, ist für Standard-Tracking unsichtbar. Deshalb:</p>
          <ul>
            <li>erfassen wir die Klick-ID von Google, Microsoft oder LinkedIn beim Absenden des Formulars und speichern sie im CRM;</li>
            <li>spielen wir CRM-Phasen als Offline-Conversions an die Werbeplattformen zurück, mit Werten nach erwartetem Deckungsbeitrag des Vertrags, nicht nach Verbrauchsmenge;</li>
            <li>setzen wir serverseitiges Tagging und Consent Mode auf, damit die Daten, die Sie erheben dürfen, auch ankommen.</li>
          </ul>
          <p>Ein Haken, den viele Anleitungen auslassen: Google nimmt importierte Conversions nur innerhalb eines begrenzten Zeitfensters nach dem Klick an, und das ist deutlich kürzer als ein Energievertrieb. Wir bieten deshalb auf eine frühere Phase, die in dieses Fenster fällt, meist „vom Vertrieb qualifiziert“, und importieren unterschriebene Verträge fürs Reporting. Die Methode im Detail: <a href="/de/blog/crm-conversion-imports/">Hören Sie auf, auf Formulare zu optimieren</a> und unsere <a href="/de/services/analytics/">Analytics-Leistung</a>. Neues Tracking läuft einige Wochen parallel zum alten, bevor wir umstellen.</p>
          <h2>Was schiefgeht, und wie wir damit umgehen</h2>
          <ul>
            <li><strong>Die Lead-Zahl sinkt, wenn Downloads nicht mehr zählen.</strong> Das ist erwartbar, und die verbleibenden Leads sind mehr wert. Wir sagen das der Geschäftsführung vor der Umstellung, nicht danach.</li>
            <li><strong>Änderungen hängen in der Freigabe.</strong> Wir liefern Änderungen freigabefertig, mit vorformulierten Compliance-Texten, gebündelt. Für Wochen, in denen sich die Großhandelspreise bewegen, vereinbaren wir vorab freigegebene Anzeigenvarianten.</li>
            <li><strong>Der Vertrieb pflegt das CRM nicht.</strong> Ohne Phase kein Signal. Eine verantwortliche Person auf Ihrer Seite und ein kurzer wöchentlicher Blick auf offene Leads lösen das meiste.</li>
            <li><strong>Zu wenige Abschlüsse zum Lernen.</strong> Bei einer Handvoll Verträgen im Quartal hat Smart Bidding keine Grundlage. Wir halten das Konto einfach, bieten auf die qualifizierte Phase und bauen erst Volumen auf, dann Automatisierung.</li>
          </ul>
          <h2>Wie wir Erfolg messen</h2>
          <p>Die Hauptkennzahlen sind vertriebsqualifizierte Leads, Pipeline-Wert und Kosten pro qualifiziertem Lead, je Kanal. Unterschriebene Verträge zählen auch, mit ausgewiesenem Zeitverzug, weil sie lange nach den Ausgaben kommen. Frühe Signale sind Sichtbarkeit bei den relevanten Suchanfragen, sauberere Suchbegriffe und die Überschneidung zwischen Paid und Organic. Wir berichten monatlich und gehen die Zahlen mit Ihrer Vertriebsleitung durch.</p>
          <p>Beim Versorger über die Programmlaufzeit: organische Impressionen +31 % im Jahresvergleich, durchschnittliche Rankingposition +24,4 %, Absprungrate −15 % und Paid-Search-Conversions +52 %. Erst langsam, dann stetig. <a href="/de/cases/energieversorger/">Zur Fallstudie Energieversorger</a>.</p>
          <h2>KI-Antworten</h2>
          <p>Technische Einkäufer fragen heute auch ChatGPT, Perplexity oder Gemini nach einer Anbieter-Shortlist. Wir prüfen mit crunchjunkie, dem KI-Zitations-Tracker, den Philipp mitgegründet hat, was diese Systeme über Sie sagen und welche Seiten sie zitieren. Die Lösung ist meist dieselbe Content-Arbeit wie oben: klare, zitierfähige Seiten zu Vertragsmodellen und Branchen, die Sie beliefern. Siehe <a href="/de/services/ai-visibility/">KI-Sichtbarkeit</a>.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li><strong>Neugeschäft kommt fast nur über Berater oder Ausschreibungen, zu denen Sie eingeladen werden.</strong> Investieren Sie in diese Beziehungen und halten Sie Suche klein, damit man Sie findet, wenn ein Einkäufer nachschaut.</li>
            <li><strong>Kein CRM-Ergebnis lässt sich den Anzeigen zuordnen.</strong> Das zuerst lösen, sonst optimiert Paid auf Downloads.</li>
            <li><strong>Sie brauchen Abschlüsse innerhalb eines Quartals.</strong> Paid Search zeigt früh, wie gut die Leads sind. SEO in einem regulierten Unternehmen braucht länger.</li>
            <li><strong>Ein einzelner Vertrag ist wenig wert.</strong> Dann rechnen sich LinkedIns Lead-Kosten nicht. Der LinkedIn-Beitrag rechnet das durch.</li>
          </ul>
          <h2>So arbeiten wir</h2>
          <p>Eine feste monatliche Pauschale, typischerweise 1.500–5.000 €, je nach Zahl der Kanäle, nie ein Prozentsatz Ihres Werbebudgets. Mindestlaufzeit drei Monate, danach monatlich kündbar. Philipp Enders, unser Gründer, betreut Konten weiterhin selbst: Wer mit Ihnen spricht, ändert auch die Kampagnen. pmax ist Google Partner, Meta Business Partner und Microsoft Advertising Partner, arbeitet auf Deutsch, Englisch und Spanisch und sitzt in Calvià auf Mallorca.</p>
        </>
      ),
      faqs: [
        { q: 'Welche Kanäle funktionieren für Energieversorger mit Geschäftskunden?', a: 'Suche über Google Ads und Microsoft Ads für Einkäufer, die schon suchen, LinkedIn, um die Entscheidergruppe vor dem Vertragsfenster zu erreichen, und SEO für die Recherche, die Einkäufer allein machen. Beim deutschen Versorger aus unserer Fallstudie liefen Google Ads, Microsoft Ads, LinkedIn und Xing zusammen mit SEO als ein Programm, Paid und Organic wurden gemeinsam ausgewertet. Meta und Display spielen bei Geschäftskunden selten eine Rolle.' },
        { q: 'Wie messen Sie Leads, wenn der Vertrieb viele Monate dauert?', a: 'Wir erfassen die Klick-ID beim Absenden des Formulars, speichern sie im CRM und spielen Phasen wie „qualifiziert“ und „Vertrag unterschrieben“ mit Wert an die Werbeplattformen zurück. Google nimmt Importe nur innerhalb eines begrenzten Zeitfensters nach dem Klick an. Deshalb bieten wir auf eine frühere Phase, meist „vom Vertrieb qualifiziert“, und importieren Verträge fürs Reporting.' },
        { q: 'Lohnt sich LinkedIn im B2B-Energiemarketing?', a: 'Wenn ein Vertrag viel wert ist und Sie die entscheidenden Rollen benennen können, ja: Über Funktion, Hierarchiestufe und Unternehmensgröße erreichen Sie den Energiemanager, nicht die ganze Firma. Sind einzelne Verträge klein, rechnen sich die Lead-Kosten meist nicht. Unser Beitrag zu LinkedIn Ads für B2B in Spanien rechnet das durch.' },
        { q: 'Wann sehen wir Ergebnisse?', a: 'Paid Search zeigt in den ersten Monaten, wie gut die Leads sind, sobald das Tracking echte Anfragen zählt. SEO in einem regulierten, börsennotierten Unternehmen ist langsamer, weil Änderungen auf Freigaben warten. Beim Versorger aus unserer Fallstudie ging es erst langsam, dann stetig, bis zu +31 % organischen Impressionen und +52 % Paid-Search-Conversions im Jahresvergleich.' },
        { q: 'Arbeiten Sie auch mit Solar-, Wärmepumpen- und Wallbox-Anbietern?', a: 'Ja, aber das ist eine andere Aufgabe. Installateure, die an Eigenheimbesitzer und kleine Betriebe verkaufen, brauchen lokale Suche, vorqualifizierende Formulare und Landingpages rund um die Förderung, kein Beschaffungsmarketing. Diese Arbeit beschreiben wir auf unserer Seite für erneuerbare Energien.' },
        { q: 'Was kostet das?', a: 'Eine feste monatliche Pauschale, typischerweise 1.500–5.000 €, je nach Zahl der Kanäle, nie ein Prozentsatz Ihres Werbebudgets. Mindestlaufzeit drei Monate, danach monatlich kündbar.' },
      ],
      relatedCase: { slug: 'energy-utility', variant: 'is-blue', title: 'Die Arbeit ansehen — B2B-Energieversorger: +52 % Paid-Search-Conversions, +31 % organische Impressionen' },
    },
    hospitality: {
      metaTitle: 'Hotelmarketing: mehr Direktbuchungen für Ihr Haus | pmax',
      metaDesc: 'Wie wir Google, Meta und TikTok für Hotels, Fincas und Restaurants steuern: zuerst Buchungen messen, Budget nach Saison, Anzeigen in der Sprache der Gäste.',
      headline: <>Hotellerie-Marketing<br />für <em>Direkt</em>buchungen.</>,
      deck: 'Für Hotels, Ferienvermietungen, Restaurants und Erlebnisanbieter, die mehr Buchungen über die eigene Website und das eigene Telefon wollen, nicht nur über Booking.com und Expedia. Wir fangen bei den Buchungsdaten an, planen das Budget nach Ihrer Saison und schalten Kampagnen in den Sprachen, in denen Ihre Gäste suchen. Feste Monatspauschale, nie ein Prozentsatz Ihres Werbebudgets.',
      stats: [
        { num: '+183 %', label: 'Klicks auf die Telefonnummer im Jahresvergleich für Unisono Luxury Homes, eine Villenmarke auf Mallorca' },
        { num: '+25 %', label: 'Anfragen über die deutsche Kontaktseite, gleiches Programm' },
        { num: '4', label: 'Sprachen, in denen wir arbeiten: Deutsch, Spanisch, Englisch, Katalanisch' },
        { num: '0 %', label: 'Ihres Werbebudgets berechnen wir als Honorar' },
      ],
      prose: (
        <>
          <h2>Für wen diese Seite ist</h2>
          <p>Für inhabergeführte Hotels und Landhotels, Villen- und Ferienhausvermieter, Restaurants und Beach Clubs sowie Anbieter von Ausflügen und Erlebnissen. Den Großteil unserer Arbeit in der Hotellerie machen wir auf Mallorca, wo unser Büro ist. Die Methode gilt aber für das ganze Mittelmeer: Die Gäste kommen aus mehreren Ländern, entscheiden Wochen vor der Reise, und das Jahr hat eine scharfe Spitze. Was sich von Betrieb zu Betrieb ändert, ist der Kanal-Mix.</p>
          <h2>Zuerst: Sehen Sie Ihre eigenen Buchungen?</h2>
          <p>Bevor wir eine Kampagne anfassen, prüfen wir, was die Werbeplattformen eigentlich zählen. In der Hotellerie läuft die Buchung meist über eine separate Buchungsmaschine, oft auf einer anderen Domain, und genau dort bricht das Tracking. Die Plattform sieht den Klick, verliert den Gast in der Buchungsmaschine und übersieht die Buchung oder zählt sie doppelt.</p>
          <p>In den ersten Wochen klären wir vier Fragen:</p>
          <ul>
            <li>Kommt eine bestätigte Buchung samt Wert bei Google Ads, Meta und GA4 an, oder nur der Klick auf „Jetzt buchen“?</li>
            <li>Werden Anrufe und E-Mail-Anfragen gezählt? Bei Villen und höherpreisigen Aufenthalten wird oft am Telefon gebucht.</li>
            <li>Ist Consent Mode v2 eingerichtet, und laufen Enhanced Conversions mit gehashten E-Mail-Adressen (mit Einwilligung)?</li>
            <li>Werden Buchungen, die eine OTA gebracht oder mitverursacht hat, Ihren Anzeigen gutgeschrieben?</li>
          </ul>
          <p>Der letzte Punkt kommt häufig vor. Als die <a href="/de/blog/meta-ads-agency-vs-in-house/">Finca Es Pinar</a>, ein kleines Landhotel in Calvià, ihre Meta-Werbung von der eigenen Betreuung zu uns verlegte, zählte ein falsch eingerichtetes Pixel OTA-gestützte Conversions doppelt. Das Dashboard sah besser aus als das Geschäft. Wir haben die Conversions API von Meta an das Hotelverwaltungssystem angebunden, damit die Plattform aus echten Buchungen lernt. Die vollständige Checkliste steht in unserem <a href="/de/blog/tracking-setup-guide/">Leitfaden zum Tracking-Setup</a>.</p>
          <h2>Direktbuchungen neben den OTAs, nicht statt ihnen</h2>
          <p>Wir raten niemandem, Booking.com oder Expedia zu verlassen. Die Portale bringen Gäste, die Sie sonst nicht erreichen. Das Ziel ist, keine Provision mehr für Gäste zu zahlen, die ohnehin nach Ihnen gesucht haben, und mehr von denen zu gewinnen, die vergleichen.</p>
          <ul>
            <li><strong>Ihr eigener Name.</strong> Wer Sie auf einem Portal findet, sucht danach oft nach Ihrem Hotelnamen. Werben Sie nicht selbst darauf, kann ein anderer diesen Klick bekommen. Eine Markenkampagne mit einem echten Grund für die Direktbuchung (besserer Preis, Frühstück, flexible Stornierung, was immer Sie ehrlich bieten können) ist meist die günstigste Buchung im ganzen Konto.</li>
            <li><strong>Preisparität.</strong> Ist Ihre Website für dieselbe Nacht teurer als das Portal, hilft keine Anzeige. Das prüfen wir, bevor wir Budget ausgeben.</li>
            <li><strong>Googles Hotelsuche.</strong> Wir prüfen, ob Ihre Buchungsmaschine Preise und Verfügbarkeit an Googles Hotel Center übergeben kann. Wenn ja, erscheint Ihr eigener Preis neben denen der Portale, als kostenloser Buchungslink und als bezahlte Hotelanzeige. Wenn nicht, arbeiten wir mit Suchkampagnen und Performance Max.</li>
            <li><strong>Der Buchungsablauf.</strong> Zählen Sie auf dem Handy die Schritte von „Jetzt buchen“ bis zur Bestätigung. Jeder zusätzliche Schritt und jede langsame Seite kostet Buchungen, für die die Anzeigen schon bezahlt haben. Liegt das Problem dort, gehört <a href="/de/services/conversion-design/">Conversion Design</a> zur Arbeit.</li>
          </ul>
          <h2>Das Budget folgt Ihrer Saison, und die Saison beginnt früh</h2>
          <p>Gäste entscheiden vor der Reise. Wer erst im Juni mit Werbung anfängt, hat den größten Teil der Entscheidung verpasst. Der Kalender, von dem wir meist ausgehen, steht ausführlich in unserem <a href="/de/blog/how-to-advertise-business-mallorca/">Leitfaden zur Werbung auf Mallorca</a>:</p>
          <ul>
            <li><strong>Februar bis April, Bekanntheit:</strong> Meta und TikTok auf Deutsch und Englisch, ausgespielt an Menschen in ihren Heimatländern, bevor sie buchen.</li>
            <li><strong>März bis Juni, Abwägung:</strong> Google-Suche für alle, die schon suchen, dazu Remarketing an Website-Besucher und Videozuschauer.</li>
            <li><strong>Mai bis August, Buchung:</strong> Suche und Performance Max, mit echten Buchungen als Conversions zurückgespielt. Das Budget für Bekanntheit sinkt.</li>
            <li><strong>Oktober und November, Wiederkehr:</strong> E-Mails an frühere Gäste und Meta-Zielgruppen aus Ihrer Gästeliste, damit Stammgäste direkt buchen.</li>
          </ul>
          <p>Dann passen wir das an Ihre Auslastung an, nicht an eine Vorlage. Die Finca Es Pinar zum Beispiel ist im Mai/Juni und im September/Oktober am stärksten gefragt, nicht im August. In der Hochsaison steigen die Anzeigenpreise auf allen Plattformen, Zielgruppen baut man also günstiger vorher auf. Ist eine Woche ausgebucht, nehmen wir dort Budget heraus. Haben Sie Lücken, sagen die Anzeigen das. Betriebe, die von Einheimischen leben, etwa ein Restaurant mit Winteröffnung, fahren stattdessen ein gleichmäßigeres, lokales Budget.</p>
          <h2>Sprache und Standort: Gäste dort erreichen, wo sie wohnen</h2>
          <p>Zwei Einstellungen sind wichtiger als jede Gebotsstrategie.</p>
          <p><strong>Standort.</strong> Google Ads steht standardmäßig auf „Präsenz oder Interesse“. Damit sehen Ihre Anzeigen alle, die irgendwann Interesse an Ihrer Region gezeigt haben, egal wo sie sind. Für ein Restaurant oder alles, was sich an Menschen auf der Insel richtet, stellen wir am ersten Tag auf „Präsenz“ um. Für Buchungen vor der Reise machen wir es umgekehrt: Wir zielen auf die Heimatländer der Gäste, und das Reiseziel steckt im Suchbegriff und in der Anzeige. Das sind getrennte Kampagnen mit getrennten Budgets. Mehr dazu in unserem <a href="/de/blog/google-ads-mallorca/">Google-Ads-Leitfaden für Mallorca</a>.</p>
          <p><strong>Sprache.</strong> Eine Kampagne pro Sprache, mit Suchbegriffen, Anzeigen und Landingpages in dieser Sprache, keine maschinell übersetzten Kopien. Deutsch ist die Lücke, die wir am häufigsten sehen: Deutschsprachige Gäste gehören zu den größten Märkten der Insel, trotzdem läuft der Großteil der Werbung auf der Insel auf Spanisch oder Englisch. Wir arbeiten auf Deutsch, Spanisch, Englisch und Katalanisch. Spricht ein großer Teil Ihrer Gäste eine andere Sprache, sagen wir Ihnen, was dieser Markt wirklich braucht, bevor wir dort Geld ausgeben. Unsere Berichte trennen die Kosten pro Buchung nach Sprache und Monat.</p>
          <h2>Welche Kanäle für welchen Betrieb</h2>
          <ul>
            <li><strong>Hotels und Fincas:</strong> Google-Suche auf Ihren Namen und auf das, wonach Gäste suchen, Googles Hotelsuche, wenn die Buchungsmaschine es kann, Meta für die Zeit vor der Reise, danach Remarketing und frühere Gäste.</li>
            <li><strong>Villen und Ferienhäuser:</strong> Suche in jeder Gästesprache, das Telefon als Conversion gezählt. So betreuen wir <a href="/de/cases/unisono/">Unisono Luxury Homes</a>, eine Villenmarke auf Mallorca mit Verkauf und hochwertiger Saisonvermietung: Klicks auf die Telefonnummer +183 % im Jahresvergleich, Anfragen über die deutsche Kontaktseite +25 %. Die Fallstudie erklärt auch, warum sich Microsoft Ads für diese Zielgruppe gelohnt hat.</li>
            <li><strong>Restaurants und Beach Clubs:</strong> zuerst Google-Unternehmensprofil und Maps. Niemand sucht Wochen vorher nach einem schönen Restaurant; man entscheidet am Tag, auf Instagram oder in Maps. Suchanzeigen nur für gezielte Nachfrage wie Events, Gruppen oder Exklusivbuchungen.</li>
            <li><strong>Ausflüge und Bootstouren:</strong> kurze Videos auf TikTok und Instagram, wenn Sie regelmäßig welche produzieren und ab Februar ein kleines Budget laufen lassen; TikTok erinnert sich nicht an den letzten Sommer. Unser <a href="/de/blog/tiktok-ads-mallorca-tourism/">TikTok-Leitfaden für den Tourismus auf Mallorca</a> erklärt das; alles zum Charter steht auf unserer <a href="/de/industries/boating/">Seite für Bootsbranche und Yachting</a>.</li>
          </ul>
          <p>Die Creatives zeigen Ihre echten Zimmer, Ausblicke, Gerichte und Gäste. Wiederverwendete Instagram-Posts funktionieren selten als Buchungsanzeigen. Bei der Finca Es Pinar wurden die Creatives für jede Phase der Buchung neu gebaut, mit Frequenzgrenzen und einer Remarketing-Abfolge, die zur Phase des Gastes passt.</p>
          <h2>Was meistens schiefläuft</h2>
          <ul>
            <li><strong>Ein gleiches Budget das ganze Jahr.</strong> Geld fließt in Monate, in denen niemand bucht, und fehlt in den Monaten, in denen entschieden wird.</li>
            <li><strong>Eine Kampagne für alle Länder und Sprachen.</strong> Die Unterschiede mitteln sich heraus, und beide Zielgruppen werden schlecht bedient.</li>
            <li><strong>Optimierung auf Klicks auf „Jetzt buchen“.</strong> Die Plattform findet Menschen, die klicken, nicht Menschen, die übernachten.</li>
          </ul>
          <h2>Wie wir messen</h2>
          <p>Entscheidend sind Direktbuchungen und Direktumsatz, und zwar laut Buchungsmaschine oder Hotelverwaltungssystem, nicht laut Werbeplattform. Jeden Monat vergleichen wir Direktbuchungen und -umsatz mit dem Vorjahresmonat, den Anteil der Direktbuchungen an allen Buchungen, die Kosten pro Direktbuchung mit der Provision, die dieselbe Buchung über ein Portal gekostet hätte, sowie Anrufe und Anfragen nach Sprache. Außerdem stellen wir die Zahlen der Plattformen neben die des PMS. Laufen sie auseinander, ist in der Tracking-Kette etwas kaputt, und das wird zuerst repariert.</p>
          <p>Rechnen Sie damit, dass die ersten Wochen in Tracking und Struktur gehen; ein kleines lokales Konto braucht Wochen, bis die Daten belastbar sind.</p>
          <h2>Wann es sich nicht lohnt</h2>
          <ul>
            <li>Sie sind die ganze Saison über Portale und Reiseveranstalter ausgebucht und haben nichts mehr direkt zu verkaufen. Dann geht es um Preise und Vertriebswege, nicht um mehr Werbung.</li>
            <li>Die Buchungsmaschine kann keine Buchungen melden und lässt sich nicht ändern. Wir können trotzdem werben, aber Sie bewerten die Anzeigen dann nach Klicks, und das sagen wir vorher.</li>
            <li>Es gibt keine Fotos oder Videos vom echten Haus. Hotelwerbung verkauft, was der Gast sehen wird.</li>
            <li>Das Budget ist zu klein, um genug Buchungen zum Lernen zu erzeugen. Unser <a href="/de/blog/google-ads-agency-mallorca/">Leitfaden zur Wahl einer Google-Ads-Agentur auf Mallorca</a> nennt das Mindestbudget, mit dem wir arbeiten.</li>
          </ul>
          <h2>Kosten und Zusammenarbeit</h2>
          <p>Eine feste Monatspauschale, meist 1.500–5.000 €, je nach Kanälen und Umfang, und nie ein Prozentsatz Ihres Werbebudgets. So haben wir nichts davon, Ihr Budget in der Hochsaison hochzutreiben, wenn die Buchungen es nicht rechtfertigen (<a href="/de/blog/agency-pricing-honest/">warum wir Pauschalen berechnen</a>). Die Mindestlaufzeit beträgt drei Monate, danach monatlich kündbar. Wir sind Google Partner, Meta Business Partner und Microsoft Advertising Partner. Wenn Sie einen Betrieb auf Mallorca führen und Google, Meta und SEO aus einer Hand möchten, finden Sie alles auf unserer Seite <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a>.</p>
        </>
      ),
      faqs: [
        { q: 'Wie bekommt ein Hotel mehr Direktbuchungen, ohne Booking.com aufzugeben?', a: 'Behalten Sie die Portale für die Gäste, die sie bringen, und zahlen Sie keine Provision mehr für Gäste, die ohnehin nach Ihnen gesucht haben. Konkret: auf den eigenen Hotelnamen werben, mit einem echten Grund für die Direktbuchung; den Website-Preis auf Portalniveau oder darunter halten; den eigenen Preis in Googles Hotelsuche bringen, wenn die Buchungsmaschine das kann; Schritte im Buchungsablauf streichen; frühere Gäste per E-Mail und Meta-Zielgruppen zurückholen.' },
        { q: 'Wann sollte ein Saisonbetrieb mit Werbung anfangen?', a: 'Im Januar planen, im Februar mit Bekanntheitskampagnen starten. Gäste entscheiden vor der Reise, und Zielgruppen sind vor der Hochsaison günstiger aufzubauen. Danach wandert das Budget von Bekanntheit über Suche und Remarketing zur Buchung und im Herbst zu den Stammgästen. Wir passen diesen Kalender an Ihre Auslastung an und nehmen Budget aus Wochen, die schon voll sind.' },
        { q: 'Welche Länder und Sprachen sollte ein Hotel ansprechen?', a: 'Die, aus denen Ihre Gäste kommen, in deren Sprache. Wir bauen eine Kampagne pro Sprache mit eigenen Anzeigen und Landingpages, zielen für Buchungen vor der Reise auf die Heimatländer und nutzen „Präsenz“ für alles, was sich an Menschen auf der Insel richtet. Auf Mallorca ist Deutsch die am wenigsten genutzte Werbesprache, obwohl deutschsprachige Gäste zu den größten Märkten gehören.' },
        { q: 'Wie messen Sie Buchungen über eine externe Buchungsmaschine oder per Telefon?', a: 'Wir sorgen dafür, dass die bestätigte Buchung samt Wert bei Google Ads, Meta und GA4 ankommt, nicht nur der Klick auf „Jetzt buchen“. Anrufe und E-Mail-Anfragen zählen als Conversions. Consent Mode v2 und Enhanced Conversions werden eingerichtet, und wo möglich verbinden wir Metas Conversions API mit Ihrem Hotelverwaltungssystem. Jeden Monat gleichen wir die Plattformzahlen mit dem PMS ab.' },
        { q: 'Lohnen sich Google Hotel Ads für ein kleines Hotel?', a: 'Das hängt von Ihrer Buchungsmaschine ab. Wir prüfen, ob sie Preise und Verfügbarkeit an Googles Hotel Center übergeben kann. Wenn ja, erscheint Ihr eigener Preis neben denen der Portale, als kostenloser Buchungslink und als bezahlte Hotelanzeige, und das lohnt sich. Wenn nicht, arbeiten wir mit Suchkampagnen auf Ihren Namen und auf das, wonach Gäste suchen, plus Performance Max.' },
        { q: 'Was kostet pmax für ein Hotel oder eine Ferienvermietung?', a: 'Eine feste Monatspauschale, meist 1.500–5.000 € je nach Kanälen und Umfang, nie ein Prozentsatz des Werbebudgets. Das Werbebudget zahlen Sie separat direkt an die Plattformen. Die Mindestlaufzeit beträgt drei Monate, danach monatlich.' },
      ],
      relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: Villenvermietung, gebucht per Telefon in drei Sprachen — +183 % Klicks auf die Telefonnummer' },
    },
  } as Record<string, IndustryDetail>,

  cases: {
    metaTitle: 'Referenzen — digitale Marketing-Ergebnisse | pmax',
    metaDesc: '11 Fallstudien: +365 % SEO-Umsatz, −93 % Kosten pro Lead, +307 % Anmeldungen. Echte Ergebnisse aus E-Commerce, Immobilien, SaaS, Einzelhandel und mehr.',
    eyebrow: 'Ausgewählte Referenzen · 2024–2026',
    title: <>Echte <em>Zahlen</em><br />von echten Kunden.</>,
    deck: 'Elf Projekte, bei denen die richtige kleine Änderung das Unternehmen bewegt hat. Wir zeigen, was wir gebaut haben, was funktioniert hat — und, wo es nützlich ist, was nicht.',
    allKicker: 'Alle Referenzen · 2024–2026',
    allTitle: 'Elf Projekte.',
    seeServices: 'Alle Leistungen →',
    promoEyebrow: 'Ähnliche Ergebnisse gewünscht?',
    promoHeadline: 'Erzählen Sie uns, was Sie aufbauen wollen.',
    promoDeck: 'Wir schauen auf Ihre Zahlen, Ihre Mitbewerber und Ihre Kategorie — und sagen Ihnen ehrlich, ob wir das richtige Team sind.',
    promoBtn: 'Projekt starten',
    items: [
      { slug: 'unisono', stamp: 'MAI 2026', kicker: 'Luxus-Immobilien · Villenvermietung · Mallorca', title: 'Unisono Luxury Homes: +138 % CTR, +183 % Anruf-Leads — ein Multi-Channel-Programm', deck: 'SEO, Google Ads, Microsoft Ads und Webentwicklung als wöchentliches Programm — für eine unabhängige Luxus-Villa-Marke in einer Kategorie, die von internationalen Portalen dominiert wird.', result: { num: '+183 %', label: 'Anruf-Leads YoY' }, variant: 'is-pink' },
      { slug: 'imero', stamp: 'APR 2026', kicker: 'SaaS · Wein- & Spirituosen-Compliance', title: 'IMERO e-label: −60 % CPC und +307 % Anmeldungen durch Google Ads Rebuild', deck: 'Smart Bidding, Display + YouTube-Expansion und Landingpage-Arbeit — aus Google Ads eine Anmeldemaschine für ein reguliertes SaaS über 11 Sprachen.', result: { num: '+307 %', label: 'Anmeldungen YoY' }, variant: 'is-yellow' },
      { slug: 'training-school-google-ads', stamp: 'APR 2026', kicker: 'Bildung · Mehrere Standorte · Deutschland', title: 'Schulungsanbieter mit drei Standorten: 2,2× so viele Leads bei gleichem Google-Ads-Budget', deck: 'Erst das Tracking auf echte Anfragen umgebaut, dann je Standort eine Brand- und eine generische Kampagne — für einen Kursanbieter, dessen Dashboard Seitenaufrufe als Conversions gezählt hatte.', result: { num: '−55 %', label: 'Kosten pro Lead YoY' }, variant: 'is-violet' },
      { slug: 'ledxpress', stamp: 'MRZ 2026', kicker: 'E-Commerce · LED-Beleuchtung · DACH', title: 'LEDXpress: +365 % Umsatz durch SEO in acht Monaten', deck: 'Ein vollständiger SEO-Neuaufbau für einen europäischen LED-Onlineshop — Wachstum von der Paid-Ads-Tretmühle in compoundierenden organischen Traffic verlagert.', result: { num: '+365 %', label: 'Monatsumsatz, 8 Monate' }, variant: 'is-mint' },
      { slug: 'gabionas', stamp: 'JAN 2026', kicker: 'E-Commerce · Garten & Outdoor', title: 'Gabiona: +27 % Umsatz und +33 % durchschnittlicher Bestellwert bei gleichem Budget', deck: 'Google Shopping und dynamisches Remarketing in fünf europäischen Märkten, mit demselben Google-Ads-Budget wie im Vorjahr.', result: { num: '+27 %', label: 'Umsatz bei gleichem Budget' }, variant: 'is-violet' },
      { slug: 'primundus', stamp: 'DEZ 2025', kicker: 'Gesundheit · Regionale Pflege', title: 'PRIMUNDUS: +535 % Impressionen und +182 % Klicks durch regionales SEO', deck: 'Eine Local-First-SEO-Strategie für einen deutschen Pflegeanbieter — stadtweise Seiten, Vertrauenssignale und Inhalte, die wirklich helfen.', result: { num: '+535 %', label: 'Impressionen, letzte 6 Monate vs. Vorperiode' }, variant: 'is-pink' },
      { slug: 'preo', stamp: 'OKT 2025', kicker: 'B2B SaaS · Software-Wiederverkauf', title: 'PREO Software AG: +72 % organische Klicks und +143 % Seite-1-Keywords', deck: 'Ein B2B-SEO-Programm für einen Kategorie-Schöpfer: nicht „für Keywords ranken", sondern „der Name werden, den Käufer eintippen".', result: { num: '+72,2 %', label: 'Organische Klicks YoY' }, variant: 'is-yellow' },
      { slug: 'energy-utility', stamp: 'JUL 2025', kicker: 'Energie · B2B-Versorger', title: 'B2B-Energieversorger: +31 % organische Impressionen und +52 % Paid-Search-Conversions', deck: 'Ein geduldiges, technisches SEO-Programm für einen deutschen Energieversorger — für Käufer gebaut, die zwölf Monate recherchieren, bevor sie etwas unterschreiben.', result: { num: '+31 %', label: 'Organische Impressionen YoY' }, variant: 'is-blue' },
      { slug: 'vc-investor', stamp: 'MAI 2025', kicker: 'Finance · Venture Capital', title: 'VC-Investor: +50 % View-through-Rate und −48 % CPM gegenüber LinkedIn-Benchmarks', deck: 'LinkedIn-Marketing für einen Venture-Capital-Fonds — Awareness, Consideration und eine einzige hochwertige Conversion: Gründer, die sich für Invitation-Only-Events anmelden.', result: { num: '+50 %', label: 'Video-View-through-Rate über LinkedIns globalem Benchmark' }, variant: 'is-mint' },
      { slug: 'automotive', stamp: 'FEB 2025', kicker: 'Automotive · Brand', title: 'Automobilhersteller: +9,4 % Werbeerinnerung und −68 % Kosten pro Landingpage-Aufruf auf Meta', deck: 'Eine Meta + Instagram-Brand-Kampagne für einen großen europäischen Automobilhersteller — mit Brand-Lift-Studie, die bewies, dass sie funktioniert hat.', result: { num: '+9,4 %', label: 'Geschätzter Werbeerinnerungslift' }, variant: 'is-slate' },
      { slug: 'luxaflex', stamp: 'NOV 2024', kicker: 'Einzelhandel · Sonnenschutz', title: 'Luxaflex Händlernetz: −93 % Kosten pro Lead und +3.191 % Kontaktanfragen', deck: 'Ein Multi-Location-Performance-Marketing-System für das europäische Luxaflex-Händlernetz — zentrale Qualitätssicherung, lokale Relevanz.', result: { num: '+3.191 %', label: 'Wachstum monatlicher Kontaktanfragen über drei Jahre' }, variant: 'is-orange' },
    ],
  },

  blog: {
    metaTitle: 'Journal — Leitfäden zu digitalem Marketing | pmax',
    metaDesc: '18 praxisnahe Leitfäden zu Google Ads, Meta, SEO, KI-Sichtbarkeit und Analytics. Geschrieben von den Menschen, die die Kampagnen betreiben.',
    eyebrow: 'Das Journal',
    title: <>Klartext über<br /><em>digitales Marketing</em>.</>,
    deck: 'Praxisnotizen, Playbooks und Meinungen. Geschrieben von den Menschen, die die Arbeit machen, für die Menschen, die die Arbeit machen. Kein Content-Marketing-Bullshit.',
    langNotice: 'Dieser Artikel ist auf Englisch verfügbar.',
    readInEn: 'Auf Englisch lesen →',
    promoEyebrow: 'Thema vorschlagen',
    promoHeadline: <>Kein Newsletter.<br />Aber fragen Sie gern.</>,
    promoDeck: 'Wir betreiben keine E-Mail-Liste — aber wenn Sie ein Thema haben, über das wir schreiben sollen, lassen Sie es uns wissen.',
    promoBtn: 'Thema einreichen',
    posts: [
      { slug: 'google-ranking-not-what-customers-see', title: 'Ihr Google-Ranking ist nicht das, was Ihre Kunden sehen', deck: 'Google bewertet Ihre Seite und sortiert die Liste dann für jede Person neu: nach Sprache, Standort und Verlauf. Was das im dreisprachigen Mallorca bedeutet.' },
      { slug: 'google-ads-learning-phase-black-friday-2026', title: 'Vor dem Black Friday: Was die Google-Ads-Lernphase neu startet und was sich von selbst einschaltet', deck: 'Ziel oder Budget ändern startet keine Lernphase, bestätigt Google. Neue Kampagnen schon, und ab 4. Dezember holen neue PMax-Kampagnen Bilder Ihrer Website.' },
      { slug: 'ai-visibility-tool-free-trial', title: 'KI-Sichtbarkeits-Tools richtig testen: 7 oder 14 Tage', deck: '7 oder 14 Tage zeigen nicht, wie sichtbar Ihre Marke in KI-Antworten ist. Aber sie zeigen, ob das Tool taugt. So prüfen Sie es vor der ersten Abbuchung.' },
      { slug: 'performance-max-bidding-change-august-2026', title: 'Performance Max: Was die Gebotsänderung vom 17. August bedeutet', deck: 'Ab dem 17. August führt Google übererfüllende Performance-Max-Kampagnen automatisch auf ihr Ziel zurück. Was Sie vorher prüfen und anpassen sollten.' },
      { slug: 'what-is-a-geo-audit', title: 'Was ist ein GEO-Audit – und wie führen Sie es durch?', deck: 'Ein GEO-Audit zeigt, was ChatGPT, Perplexity und Gemini über Ihre Marke sagen und wo sie danebenliegen. So führen Sie es Schritt für Schritt durch.' },
      { slug: 'perplexity-visibility', title: 'Perplexity-Sichtbarkeit verbessern — ein Praxisleitfaden', deck: 'Ein verständlicher Leitfaden zur Perplexity-Sichtbarkeit 2026: was sie ist, warum sie anders funktioniert als ChatGPT und fünf Maßnahmen für diesen Monat.' },
      { slug: 'how-to-test-ai-max', title: 'AI Max testen, ohne sich selbst zu täuschen', deck: 'Die meisten AI-Max-Tests messen die Lernphase, eine Budgetänderung oder eine Kampagne, die sich selbst kannibalisiert — nicht AI Max. So geht ein sauberer Test.' },
      { slug: 'google-ads-agency-mallorca', title: 'Google Ads Agentur Mallorca: Was Sie prüfen sollten, bevor Sie unterschreiben', deck: 'Die meisten Google-Ads-Agenturen auf Mallorca verkaufen dasselbe Paket. Hier ist, wie Sie erkennen, welche den Markt wirklich kennen — und die drei Fragen, die eine gute Agentur von einer mittelmäßigen trennen.' },
      { slug: 'how-to-advertise-business-mallorca', title: 'Werbung auf Mallorca: Der vollständige Leitfaden für Unternehmen', deck: 'Mallorca hat 900.000 Einwohner und fast 10 Millionen Besucher pro Jahr. Deutsche Touristen geben im Schnitt 1.200 € pro Aufenthalt aus. Der vollständige Leitfaden zu digitaler Werbung auf Mallorca — alle wichtigen Kanäle, mit konkreten Budgets und Mallorca-spezifischem Kontext.' },
      { slug: 'was-kostet-google-ads', title: 'Google Ads Kosten 2026: Was Sie wirklich zahlen', deck: 'Ein ehrlicher, konkreter Leitfaden zu Google Ads Kosten 2026. Durchschnittliche Klickpreise nach Branche in Deutschland, die Gesamtkosten-Gleichung, drei Budgetszenarien — und eine Immobilienagentur in Palma, die den Cost-per-Lead von 200 € auf 83 € senkte.' },
      { slug: 'conversion-rate-optimisation-checklist', title: 'Conversion-Rate-Optimierung Checkliste 2026: 15 Punkte, die wirklich etwas bewegen', deck: 'Eine praktische 15-Punkte-CRO-Checkliste für Unternehmer und Marketer. Branchenbenchmarks, Quick Wins, strukturelle Fixes — und ein echtes Fallbeispiel: von 28 auf 71 qualifizierte Leads pro Monat, ohne das Werbebudget zu erhöhen.' },
      { slug: 'what-is-generative-engine-optimisation', title: 'Was ist Generative Engine Optimisation (GEO)?', deck: 'GEO ist nicht SEO mit neuem Namen. Es ist eine andere Disziplin für ein neues Such-Paradigma — und die Forschung belegt: Gezielte Maßnahmen steigern Ihre Zitationsrate um bis zu 40 %. Das definitive Handbuch inklusive Acht-Schritte-Framework.' },
      { slug: 'performance-marketing-agency-vs-in-house', title: 'Performance-Marketing-Agentur oder In-House-Team: Unsere ehrliche Einschätzung', deck: 'Die meisten Agenturen empfehlen sich selbst. Wir nicht immer. Eine ehrliche Analyse der echten Kosten, des Break-even-Punkts — und wann der Aufbau eines eigenen Teams die richtige Entscheidung ist.' },
      { slug: 'linkedin-ads-b2b-spain', title: 'LinkedIn Ads für B2B in Spanien: CPL-Benchmarks, Targeting und was wirklich funktioniert', deck: 'Realistische CPL-Benchmarks nach Branche, die LinkedIn-Targeting-Checkliste und eine Palma-Anwaltskanzlei, die den Cost-per-Lead in 16 Wochen von 184 € auf 67 € senkte.' },
      { slug: 'google-shopping-kampagne-leitfaden', title: 'Google Shopping Kampagnen 2026: Der Setup-Leitfaden', deck: 'Standard Shopping vs. Performance Max, Merchant-Center-Feed-Anforderungen und ROAS-Benchmarks nach Kategorie — ein praxisnaher Schritt-für-Schritt-Leitfaden.' },
      { slug: 'tiktok-ads-mallorca-tourism', title: 'TikTok Ads für Gastgewerbe und Tourismus auf Mallorca: Was wirklich funktioniert', deck: 'CPM-Benchmarks, Creative-Formate und die Zielgruppen-Analyse, die Mallorca-Tourismus-Content in echte Charter- und Hotelbuchungen auf TikTok verwandelt.' },
      { slug: 'ki-sichtbarkeit-ai-visibility', title: 'KI-Sichtbarkeit: Wie Ihre Marke von ChatGPT und anderen KI-Engines zitiert wird', deck: 'Die meisten Marken wissen nicht, was ChatGPT über sie sagt — oder warum. Der datenbasierte Leitfaden zur KI-Sichtbarkeit: wie Zitierungen funktionieren, welche Hebel wirken und was unsere eigenen Zahlen über 10 Engines zeigen.' },
      { slug: 'meta-ads-agency-vs-in-house', title: 'Meta Ads Agentur oder In-House? Ein ehrlicher Vergleich.', deck: 'Agentur-Retainer, In-House-Stelle oder Freelancer — echte Kosten, realistische ROAS-Benchmarks und wann welche Option wirklich die richtige ist.' },
      { slug: 'free-website-design', title: 'Wir bauen Ihre Website kostenlos neu. Das ist unser Deal.', deck: 'Wir gestalten und bauen Websites ohne Vorabkosten – im Gegenzug übernehmen wir Ihre Paid-Media-Kampagnen. Der vollständige Deal: wie er funktioniert, für wen er passt und wie ein echter Neuaufbau in der Praxis aussieht.' },
      { slug: 'ai-visibility-tracking-tools-2026', title: 'KI-Sichtbarkeits-Tools 2026: Was Sie prüfen sollten, bevor Sie zahlen', deck: 'Wie die meisten KI-Sichtbarkeits-Tools still einschränken, was Sie tracken können — und was Sie vor dem Kauf fragen sollten. Ein Käuferführer mit verifizierten Preisen.' },
      { slug: 'google-ads-ai-disclosure-label', title: 'Googles KI-Label steht auf Ihren Anzeigen. Sie haben das wahrscheinlich nicht entschieden.', deck: 'Seit Juli 2026 erscheint auf europäischen SERPs: „KI-Offenlegung: Anzeige wurde mit KI erstellt oder bearbeitet." Die meisten Werbetreibenden, die das Label tragen, haben es nicht bewusst gewählt — Performance Max hat es für sie gesetzt.' },
      { slug: 'pinterest-ads-home-interiors-local-2026', title: 'Pinterest Ads 2026: wer sie wirklich schalten kann — und wer sollte.', deck: 'Für welche Branchen Pinterest Ads funktionieren, wie Retargeting wirklich funktioniert und warum ein lokales Rollo-Studio dem Sweet Spot der Plattform näher ist als die meisten E-Commerce-Shops.' },
      { slug: 'google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026', title: 'Google Ads vs. Meta Ads vs. TikTok Ads für E-Commerce 2026.', deck: 'Kein Marketing-Lehrbuch. Keine Hersteller-Folien. Ein brutal praktischer Side-by-Side-Vergleich, wo jede Plattform 2026 wirklich Geld einbringt — und wo sie still und leise Budget verbrennt.' },
      { slug: 'how-to-get-mentioned-by-chatgpt', title: 'So wird Ihr Unternehmen von ChatGPT, Perplexity und Gemini empfohlen', deck: 'Ein verständlicher Leitfaden zur KI-Sichtbarkeit 2026 — was es ist, warum es wichtig ist und fünf Maßnahmen für diesen Monat.' },
      { slug: 'performance-max-2026', title: 'Performance Max 2026: Was sich geändert hat — und was wir jetzt tun', deck: 'Ein praktischer Überblick über die sieben Performance-Max-Einstellungen, die wir bei jedem neuen Kunden-Account zuerst ändern.' },
      { slug: 'tracking-setup-guide', title: 'Ein klarer Leitfaden zum richtigen Aufbau von Marketing-Tracking', deck: 'Warum die meisten Dashboards ein bisschen lügen, wo die Abweichung herkommt und wie Sie Tracking so aufbauen, dass die Zahlen stimmen.' },
      { slug: 'meta-creative-volume', title: 'Meta sagt, Creative ist 56 % der Performance. So produzieren Sie wirklich so viel.', deck: 'Ein wöchentliches Creative-Produktionssystem, das läuft, ohne Ihre Designer zu überlasten.' },
      { slug: 'google-ads-mallorca', title: 'Google Ads gewinnen, wenn Ihre Kunden auf Mallorca leben und Ihre Mitbewerber nicht', deck: 'Geo-Targeting, Sprachsignale, lokales Conversion-Tracking und die kleinen Einstellungen, die einen großen Unterschied machen.' },
      { slug: 'shopify-seo-2026', title: 'Shopify SEO 2026: Die acht Änderungen, die sich lohnen', deck: 'Die meisten Shopify-Shops verlieren standardmäßig SEO-Wert. Die wenigen Theme- und Struktur-Fixes, die den organischen Traffic am stärksten bewegen.' },
      { slug: 'b2b-linkedin-playbook', title: 'Das B2B-LinkedIn-Playbook, das wir an jeden neuen SaaS-Kunden liefern', deck: 'Conversation Ads, Lead Scoring, CRM-basierte Offline-Conversions und der Creative-Rhythmus, der einen B2B-Account frisch hält.' },
      { slug: 'cookieless-tracking', title: 'Cookieless Tracking ist da. Die meisten Marketer sind nicht bereit.', deck: 'Was Consent Mode v2, server-seitiges Tagging und das Ende von Third-Party-Cookies für Ihre Conversion-Daten bedeuten.' },
      { slug: 'hotel-direct-bookings', title: 'Wie ein Mallorca-Hotel Direktbuchungen in 11 Wochen um 52 % steigerte', deck: 'Eine kurze Fallstudie darüber, was Mar y Roca tat, um die Abhängigkeit von Booking.com zu durchbrechen.' },
      { slug: 'real-estate-lead-gen', title: 'Immobilien-Lead-Gen 2026: Warum Ihr Formular das Problem ist', deck: 'Die meisten Immobilien-Websites verlieren 80 % der kaufbereiten Interessenten am Formular. Fünf Fixes, die funktionieren.' },
      { slug: 'tiktok-organic-paid', title: 'TikToks Organic-Paid-Loop: Was 2026 wirklich funktioniert', deck: 'Die drei TikTok-Content-Muster, die Impressionen generieren, und das Paid-Setup, das wir darüber legen.' },
      { slug: 'solar-marketing-spain', title: 'Solar-Marketing in Spanien: Die unspektakuläre Arbeit, die den Ausschlag gibt', deck: 'Warum die meisten Solar-Installateure auf Meta Geld verlieren — und die Funnel-Struktur, die aus einem €40-Klick eine €6.000-Installation macht.' },
      { slug: 'creative-testing-framework', title: 'Ein Creative-Testing-Framework, das sich wirklich aufbaut', deck: 'Wie man Ad-Creative so testet, dass man eine Bibliothek von Gewinnern aufbaut — keinen Friedhof von Einmal-Launches.' },
      { slug: 'gpt-shopping', title: 'Was „ChatGPT Shopping" für E-Commerce-Marken 2026 bedeutet', deck: 'OpenAI baut still eine Shopping-Schnittstelle in ChatGPT. So stellen Sie sicher, dass Ihre Produkte auftauchen.' },
      { slug: 'ga4-mistakes', title: 'Die sieben GA4-Setups, die wir bei jedem neuen Kunden korrigieren', deck: 'GA4 ist gut. Die meisten GA4-Installationen sind es nicht. Die sieben spezifischen Dinge, die wir in Woche eins immer ändern.' },
      { slug: 'crm-conversion-imports', title: 'Hören Sie auf, auf Formulareinsendungen zu optimieren. Optimieren Sie auf Umsatz.', deck: 'Warum das Importieren von Offline-Conversions aus Ihrem CRM die wirkungsstärkste Einzelmaßnahme ist, die ein B2B-Marketing-Team dieses Jahr ergreifen kann.' },
      { slug: 'yachting-marketing', title: 'Ein Yachting-Charter-Unternehmen vermarkten: ein Acht-Sprachen-, Zwölf-Monats-Problem', deck: 'Wie wir Media für ein Saisongeschäft mit sechsstelligem Durchschnittsbuchungswert und Kunden in drei Zeitzonen planen.' },
      { slug: 'agency-pricing-honest', title: 'Warum wir Festpreise berechnen, keine Prozentsätze des Mediabudgets', deck: 'Eine kurze Notiz über die perversen Anreize, unter denen die meisten Agenturen operieren — und warum wir das nicht tun.' },
    ],
  },

  caseDetail: {
    automotive: {
      metaTitle: 'Jaguar Land Rover — +9,4 % Werbeerinnerung via Meta | pmax',
      metaDesc: 'Brand-Awareness-Kampagne für Jaguar Land Rover auf Facebook und Instagram. +9,4 % Werbeerinnerungslift und −68 % Kosten pro Landingpage-Aufruf über 8 Monate.',
      heroTitle: 'Wie wir die Werbeerinnerung für Jaguar Land Rover um 9,4 % steigerten — und die Kosten pro Landingpage-Aufruf um 68 % senkten.',
      stats: [
        { num: '+9,4 %', label: 'Geschätzter Werbeerinnerungslift' },
        { num: '−8,5 %', label: 'Kosten pro Werbeerinnerungslift (pro Person)' },
        { num: '−68 %', label: 'Kosten pro Landingpage-Aufruf' },
        { num: '2,38 Mrd.', label: 'Monatlich aktive Nutzer auf Meta' },
      ],
      prose: (<>
        <div className="case-brief"><p><em>Projekt aus dem Jahr 2020, geleitet von unserem Gründer Philipp Enders vor der Gründung von pmax.</em></p><p>Einer der ursprünglichen Allradantrieb-Hersteller — seit 65+ Jahren im Bau robuster, leistungsstarker SUVs — wollte Metas Reichweite nutzen, um bei kaufbereiten Autokäufern über mehrere Modelllinien hinweg präsent zu bleiben. Das Briefing lautete: Awareness. Aber der CMO wollte es sauber gemessen haben — nicht Impressionen und Reichweite, sondern ob die Anzeigen tatsächlich verändert haben, was die Menschen in Erinnerung behielten.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Das Briefing — Marke messbar machen</h2><p>Mit 2,38 Milliarden monatlich aktiven Nutzern waren Facebook und Instagram die offensichtliche Skalierungsoption für einen SUV-Launch. Die schwierigere Frage war, wie man beweist, dass das Budget wirkte. Wir wählten Ad Recall als primäre KPI — eine Brand-Lift-Kennzahl, die misst, wie einprägsam eine Anzeige für ihr Publikum ist — weil sie der sauberste Frühindikator dafür ist, dass das Creative seinen Job im Feed macht. Kosten pro Landingpage-Aufruf saßen daneben als Effizienz-Plausibilitätsprüfung.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die richtigen Fragen stellen, dann testen</h2><p>Die Arbeit begann als Prozess, nicht als Mediaplan. Wir schrieben die Fragen auf, die wirklich zählten, und entwickelten Tests, um sie zu beantworten:</p><ul><li>Welche Inhalte engagiert dieses Publikum bereits auf den organischen Facebook- und Instagram-Seiten von Jaguar Land Rover?</li><li>Welche Anzeigenformate performen besser — Video, Einzelbild, Karussell, dynamische Anzeigen?</li><li>Welche Gebotsoption liefert den günstigsten zuverlässigen Werbeerinnerungslift?</li><li>Wie schneiden interessenbasierte Zielgruppen gegenüber breiteren verhaltensbezogenen im großen Maßstab ab?</li></ul><p>Eine datengetriebene Drittanbieter-Testplattform führte die Experimente durch. Jedes Publikum und Format lief gegen eine Hold-out-Gruppe, damit die Lift-Zahlen verteidigbar und nicht nur richtungsweisend waren.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Das Creative-System</h2><p>Die Kreativagentur von Jaguar Land Rover produzierte Videos und Fotos. Wir überführten sie in eine funktionierende Anzeigenbibliothek über Facebook Feed, Instagram Feed und Instagram Stories — gebaut, um in den Placements zu performen, in denen Käufer tatsächlich scrollen, nicht nur gut in Deck-Vorschauen aussehen.</p><p>Die Kampagnen zielten auf potenzielle Autokäufer ab 25 Jahren ab, dann verengten wir, sobald sich Zielgruppen bewiesen hatten. Interest-Targeting schichtete Personen mit angrenzenden Interessen hinzu — Outdoor-Sport, Premium-Automotive-Content, Off-Road-Communities — damit das Budget auf Menschen floß, deren Leben zum Produkt passt.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Automatische Placements, bewusster Split</h2><p>Wir ließen Metas automatische Placements ihre Effizienzarbeit tun, aber das Budget landete am Ende grob 60/40 zugunsten von Facebook — was dem Ort entsprach, wo Werbeerinnerung am günstigsten einzukaufen war. Die Kampagnen fügten sich in Jaguar Land Rovers breiteren integrierten Launch neben TV, Print und Out-of-Home ein — die Brand-Lift-Studie erfasste den kanalübergreifenden Halo-Effekt.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Ergebnisse — April bis November 2020</h2><p>Acht Monate Always-on-Awareness- und Engagement-Kampagnen auf Facebook und Instagram, sauber gemessen:</p><ul><li><strong>+9,4 %</strong> geschätzter Werbeerinnerungslift</li><li><strong>−8,5 %</strong> Kosten pro Werbeerinnerungslift (pro Person)</li><li><strong>−68 %</strong> Kosten pro Landingpage-Aufruf</li></ul><p>Der Werbeerinnerungslift war am bedeutsamsten. Er ist die Kennzahl, die beweist, dass eine Markenausgabe Markenarbeit leistet — nicht nur Reichweite kauft, die verschwindet, sobald die Kampagne endet.</p></section>
        <div className="prose-callout"><div className="prose-callout-kicker">Das Fazit</div><p>Brand auf Meta funktioniert nur, wenn jemand jede Woche die richtigen Fragen stellt. Die Plattform gibt gerne ein sechsstelliges monatliches Budget für Impressionen aus, an die sich niemand erinnert. Die Arbeit, die die Werbeerinnerung um 9,4 % hebt, ist die Arbeit, die niemand sieht: wöchentliche Format-Auswertungen, Zielgruppen-Schnitte, Bid-Strategie-Tests, Creative-Refreshes. Nichts davon ist glamourös. Alles davon akkumuliert sich.</p></div>
      </>),
    },
    'energy-utility': {
      metaTitle: 'B2B-Energieversorger — SEO & Paid Search Fallstudie | pmax',
      metaDesc: 'Wie geduldige B2B-Suchstrategie die organischen Impressionen um 31 % steigerte und Paid-Conversions um 52 % erhöhte — für einen deutschen Energieversorger mit Industriekunden.',
      heroTitle: '+31 % organische Impressionen, +52 % Paid-Conversions — was passiert, wenn eine B2B-SEO-Agentur auf einen börsennotierten Energiekonzern trifft.',
      stats: [
        { num: '+31 %', label: 'Organische Impressionen YoY' },
        { num: '+24,4 %', label: 'Verbesserung der durchschnittlichen Rankingposition' },
        { num: '−15 %', label: 'Absprungrate vs. Vorjahr' },
        { num: '+52 %', label: 'Paid-Search-Conversions' },
      ],
      prose: (<>
        <div className="case-brief"><p>Ein börsennotierter deutscher Energieversorger, der Strom und Erdgas an Industriekunden sowie ein Portfolio an B2B-Energiepartnern liefert. Das Briefing umfasste sowohl organische als auch bezahlte Suche — organisch war die schwerere, langsamere, interessantere Hälfte der Aufgabe. Innerhalb einer hochregulierten Branche, mit einer enormen internen Stakeholder-Landschaft und einer Website-Architektur aus Jahren von Fusionen und Rebrandings.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: kein technisches Problem, sondern ein Koordinationsproblem</h2><p>Energieversorger mit Industriekunden haben sehr spezifische Anforderungen an Performance Marketing. Lange Entscheidungszyklen, vergabegeleitete Entscheidungen, regulierte Sprache, vertragsintensiver Kauf. Wir wurden hinzugezogen, um organischen Traffic und qualifizierte Leads zu steigern — lernten aber schnell, dass die technischen Fixes der einfache Teil waren. Die eigentliche Einschränkung war intern: Änderungen in einer regulierten, börsennotierten Organisation werden im Tempo des langsamsten Stakeholders umgesetzt, nicht im Tempo der schnellsten SEO-Empfehlung.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die Erkenntnis: „Rom wurde nicht an einem Tag gebaut"</h2><p>Eine vertraute Idee in jedem großen Unternehmen — weniger vertraut für die agilen, kleineren Agenturen, die mit ihnen zusammenarbeiten. Organisches Wachstum für diesen Versorger erforderte mehr als Metadaten-Bereinigung, Mobile-Friendliness-Fixes und Core-Web-Vitals-Korrekturen. Es erforderte Geduld und Beziehungsaufbau genauso wie technisches SEO-Know-how.</p><p>Wir wurden anfangs nicht beauftragt, Content-Änderungen oder On-Page-Optimierung zu empfehlen. Aber jeder gute B2B-SEO-Partner weiß, dass technische Korrektheit allein die Kurve nicht bewegt — guter Content und eine starke User Experience tun es. Also erweiterten wir den Gesprächsumfang, langsam, durch verdienstbasiertes Vertrauen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Die Realität: reguliert, börsennotiert, vorsichtig</h2><p>Es klingt einfach. Einige Änderungen an einer Website und die Metriken verbessern sich. In einem börsennotierten Goliath dieser Größe, in einer regulierten Branche, sind die Stakeholder vorsichtig, die Systeme und Prozesse starr, und Veränderungen brauchen Zeit.</p><p>Durch geduldige, konsistente Zusammenarbeit mit vielen internen Stakeholdern begannen Änderungen zu greifen — zunächst langsam, dann in einem gleichmäßigeren Rhythmus, als die Beziehung stärker wurde.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Die Methodik: Organisch und Paid als eine Einheit</h2><p>Parallel zum SEO-Programm betrieben wir eine B2B-Performance-Marketing-Strategie, die Paid Search auf Google Ads und Bing Ads mit bezahlten LinkedIn- und Xing-Kampagnen kombinierte — den Kanälen, die Beschaffungsentscheider in deutschen Industrieunternehmen tatsächlich nutzen.</p><ul><li>Technisches SEO (Metadaten, Mobile-Friendliness, Core Web Vitals, Schema, interne Verlinkung)</li><li>Content und On-Page-Optimierung, im Laufe der Zeit in den Scope gebracht</li><li>Paid Search auf Google Ads &amp; Bing Ads mit B2B-spezifischer Bid- und Zielgruppenstrategie</li><li>Bezahlte LinkedIn- und Xing-Kampagnen für industrielle Beschaffung und Energieeinkäufer</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Das Ergebnis: Charts bewegen, langsam, dann stetig</h2><ul><li><strong>+31 % organische Impressionen YoY</strong> — gezielt aufgebaute Sichtbarkeit in den relevanten Suchanfragen.</li><li><strong>+24,4 % durchschnittliche Rankingposition</strong> — ein struktureller Lift, keine Spitze.</li><li><strong>−15 % Absprungrate</strong> — die On-Page-Arbeit matchte Landingpages mit der Suchintention.</li><li><strong>+52 % Paid-Search-Conversions</strong> — das Paid-Programm verstärkte das organische, ohne es zu kannibalisieren.</li></ul></section>
        <div className="case-callout"><span className="case-callout-kicker">Kundenstimme</span><p>„Wir können nur Positives über die Zusammenarbeit mit pmax berichten. Sie haben Google Ads, Bing und LinkedIn Ads übernommen und kombinierte kanalübergreifende Kampagnen gefahren. Wir sind ein reiner B2B-Energieversorger, also kein einfaches Umfeld. Philipp hat eine sehr sorgfältige Zielgruppenanalyse durchgeführt und wir konnten einige sehr interessante Leads generieren. Die Zusammenarbeit war eine Freude."</p><span className="case-callout-attr">— Marketing-Leitung, B2B-Energieversorger (Deutschland)</span></div>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Ein guter Partner sein bedeutet, viele Hüte zu tragen — viele, die nicht passen, viele, die man nicht gewohnt ist. Es bedeutet, den Anruf um 17:30 Uhr an einem Freitag anzunehmen, eine einstündige Diskussion über etwas zu führen, wofür man kein Briefing hatte, und zu verstehen, dass Menschen in großen Organisationen oft viele Hürden überwinden müssen, um irgendetwas voranzubringen. Geduld, Verständnis und der stetige Aufbau guter Beziehungen. Das ist es, was den Chart bewegt, wenn das Briefing lautet: „Ranke dieses regulierte, börsennotierte, komplexe Unternehmen."</p></div>
      </>),
    },
    gabionas: {
      metaTitle: 'Gabiona — +27 % Google-Ads-Umsatz bei gleichem Budget | pmax',
      metaDesc: 'Google Shopping und dynamisches Remarketing steigerten Gabionas Umsatz um 27 % und den durchschnittlichen Bestellwert um 33 % — über fünf europäische Märkte bei gleichem Budget.',
      heroTitle: '+27 % Umsatz, +33 % durchschnittlicher Bestellwert — bei gleichem Google-Ads-Budget.',
      stats: [
        { num: '+33 %', label: 'Durchschnittlicher Bestellwert YoY' },
        { num: '+27 %', label: 'Google-Ads-Umsatz YoY (gleiches Budget)' },
        { num: '+79 %', label: 'Klicks YoY (gleiches Budget)' },
        { num: '5', label: 'Europäische Märkte, eine Strategie' },
      ],
      prose: (<>
        <div className="case-brief"><p>Gabiona ist ein deutscher Hersteller und Online-Händler von Gabionen-Produkten — Körbe, Zäune, Mauern und Zubehör für Landschaftsbau, Gartengestaltung und Architektur. Sie verkaufen europaweit, aber Deutschland ist der Heimatmarkt und bindet den Großteil der internen Ressourcen. Unser Auftrag umfasste alles außerhalb des Heimatmarktes: die Märkte mit niedrigerer interner Priorität, den schwereren Wirtschaftlichkeiten und demselben Budget wie im Vorjahr.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: schwerere Wirtschaftlichkeiten außerhalb Deutschlands</h2><p>Gabionen europaweit zu verkaufen klingt unkompliziert, bis man sich die operative Realität ansieht. Mehrsprachige Website-Ressourcen waren begrenzt — die meiste Produkttiefe existierte nur auf Deutsch. Der Versand aus Deutschland in andere europäische Länder war langsamer und teurer als moderne Käufer erwarten. Trusted Shops, ein bedeutendes Vertrauenssignal in dieser Kategorie, war nur auf dem Heimatmarkt implementiert.</p><p>Nichts davon lag in unserem Einflussbereich. Das Briefing war daher anders: Mit demselben Budget wie im Vorjahr Umsatz und durchschnittlichen Bestellwert in den Märkten steigern, die wir bespielten — mit Google-Ads-Strategie allein.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die zwei Hebel: Google Shopping und dynamisches Remarketing</h2><p>Wir entschieden früh, uns auf zwei Kanäle zu konzentrieren statt das Budget dünn über den gesamten Google-Bestand zu verteilen. Shopping für neue Nachfrage. Dynamisches Remarketing für die Käufer, die Shopping bereits mit der Marke bekannt gemacht hatte.</p><h3>Google Shopping — der primäre Umsatztreiber</h3><p>Smart Shopping war das Arbeitspferd. Wir identifizierten gemeinsam mit der Marke die Produktlinien und Kategorie-Chancen, die die schwerste Budgetzuteilung rechtfertigten — nicht nach Bauchgefühl, sondern durch strukturierte Marktforschung darüber, wo die grenzüberschreitende Nachfrage tatsächlich war.</p><h3>Dynamisches Remarketing — die Lücke schließen</h3><p>Gabionen sind kein Impulskauf. Der Entscheidungszyklus ist lang, der Warenkorb groß, und die meisten Käufer kehren mehrfach zur Website zurück. Dynamisches Remarketing gab uns die Touchpoints, um diese zurückkehrenden Käufer zu den exakten Produkten zurückzubringen, die sie bereits angesehen hatten — nicht generisches Brand-Creative, sondern die tatsächliche SKU. Dort kam der AOV-Lift her.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Zielgruppenstrategie: auf echtem Nutzerverhalten aufgebaut</h2><p>Um Display-Remarketing wirklich rentabel zu machen, erstellten wir Kundenlisten in Google Analytics, die abbildeten, wo sich jeder Nutzer im Entscheidungszyklus befand — nicht nur „hat die Website in den letzten 30 Tagen besucht". Dann nutzten wir die Marktforschung, um Remarketing-Creative an den Momenten entlang der User Journey zu positionieren, an denen die Intention stieg.</p></section>
        <div className="case-quote"><blockquote>„Wir arbeiten schon seit einer Weile mit dem Team zusammen und sind sehr zufrieden mit den Ergebnissen. Philipp ist ein durchdachter, kenntnisreicher Partner für alles rund um Performance Marketing — weshalb wir die Partnerschaft fortführen."</blockquote><cite>Nelson Vollertsen · Ibendahl &amp; Thomsen GmbH</cite></div>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Das Ergebnis: mehr Käufe, größere Warenkörbe, gleiche Ausgaben</h2><p>Über das Jahr hinweg, ohne Budgeterhöhung, lieferte die Arbeit drei akkumulierende Dinge:</p><ul><li><strong>+79 % Klicks YoY</strong> — die strukturelle Shopping- und Bidding-Arbeit ließ jeden Euro deutlich mehr Käufer erreichen.</li><li><strong>+27 % Umsatz YoY</strong> — die zusätzlichen Klicks waren kein günstiger Traffic; sie konvertierten.</li><li><strong>+33 % durchschnittlicher Bestellwert YoY</strong> — Remarketing machte seinen Job. Käufer kamen zurück, kauften mehr pro Bestellung.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Disziplin über Breite. Smart Shopping als Kern-Revenue-Engine, gespeist mit Marktforschung darüber, wo die echte grenzüberschreitende Chance lag. Dynamisches Remarketing auf den Entscheidungszyklus einer High-Consideration-Kategorie abgestimmt. Zielgruppen aus echtem Nutzerverhalten aufgebaut, nicht aus Plattform-Defaults. Und ein mehrsprachiges Setup, das über jeden Markt hinweg funktionierte.</p></div>
      </>),
    },
    imero: {
      metaTitle: 'IMERO — −60 % CPC und +307 % Anmeldungen via Google Ads | pmax',
      metaDesc: 'Google-Ads-Neuaufbau — Smart Bidding, Display, YouTube und Landingpage-CRO — senkte CPC um 60 % und verdreifachte Anmeldungen für ein reguliertes SaaS in 11 Sprachen.',
      heroTitle: '−60 % CPC, +307 % Anmeldungen — ein Google-Ads-Neuaufbau für ein reguliertes SaaS, in 11 Sprachen.',
      stats: [
        { num: '−59,95 %', label: 'Durchschnittlicher Cost-per-Click' },
        { num: '+306,75 %', label: 'Anmeldungen beim E-Label-Tool' },
        { num: '−62,19 %', label: 'Kosten pro Conversion (Anmeldung)' },
        { num: '11', label: 'Sprachen parallel im Betrieb' },
      ],
      prose: (<>
        <div className="case-brief"><p>IMERO Technologies baut e-label, ein digitales Etikettierungstool, das QR-Code-Etiketten für Nährwert- und Zutatendaten auf Wein und anderen alkoholischen Getränken erzeugt — die regulatorische Schicht, die die EU jetzt von Produzenten verlangt. Ein echtes Produkt, das ein echtes Compliance-Problem löst, in einem Markt, der noch nicht weiß, dass er die Antwort braucht. Unser Auftrag: Google Ads in eine Anmeldemaschine verwandeln.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: ein Account, der auf das Falsche optimierte</h2><p>Als wir den Account übernahmen, waren die Ineffizienzen vertraut aber teuer. Unstrukturiertes Setup. Unklare Kampagnenziele. Unvollständige Keyword-Recherche. Eine Bid-Strategie, die Cost-per-Click anstatt Conversions jagte. Die Plattform tat, was ihr gesagt wurde — günstige Klicks liefern — nicht was das Business brauchte: qualifizierte Anmeldungen für ein Nischen-SaaS-Tool. Unser Ziel: Account restrukturieren, Anzeigenrelevanz steigern, datengetriebene Bid-Strategie für maximale e-label-Anmeldungen einführen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die Methodik: eine datengetriebene Google-Ads-Strategie</h2><p>Fünf parallele Arbeitsstränge, wöchentlich auditiert:</p><ul><li><strong>Google Search priorisiert.</strong> Wir starteten mit Search, um Unternehmen zu erfassen, die aktiv nach digitalen Etikettierungslösungen suchen. Kampagnen nach Kernangebot und Zielgruppe segmentiert.</li><li><strong>Anzeigenrelevanz und Targeting neu aufgebaut.</strong> Anzeigentexte für IMEROs echten Käufer umgeschrieben — Produzenten vor der neuen EU-Anforderung — mit Botschaften, die auf die Suchintention abgestimmt sind.</li><li><strong>Smart Bidding (Target CPA).</strong> Von CPC-Bidding auf Target CPA umgestellt, damit die Plattform auf hochwertige Leads zum richtigen Preis optimiert.</li><li><strong>Display und YouTube-Expansion.</strong> Display und YouTube hinzugefügt — nicht für Vanity-Reichweite, sondern um potenzielle Käufer in der Awareness- und Consideration-Phase zu erreichen.</li><li><strong>Kontinuierliche Optimierung.</strong> Bids wöchentlich angepasst. Gewinnende Keyword-Sets erweitert, verlierende gestrichen. Landingpages iteriert.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Retargeting und Anzeigenerweiterungen für Sichtbarkeit</h2><p>Die meisten Besucher konvertieren nicht beim ersten Besuch — besonders wenn das Produkt eine Regulierung löst, über die sie gerade erst anfangen zu lesen. Wir starteten Retargeting-Kampagnen für Besucher, die die Website berührt aber nicht konvertiert hatten, und fügten Sitelinks und Callout-Erweiterungen hinzu.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Das Ergebnis: günstigere Klicks, mehr Anmeldungen, Kategorie-Fußabdruck</h2><ul><li><strong>−59,95 % durchschnittlicher CPC</strong> — gleiche Bids, klügere Plattformsignale.</li><li><strong>+306,75 % Anmeldungen</strong> beim e-label-Tool YoY.</li><li><strong>−62,19 % Kosten pro Conversion</strong> — der Hebel, der den CFO wirklich interessiert.</li><li><strong>~22 % Click-through-Rate</strong> auf Search-Kampagnen — weit über Kategorie-Benchmarks.</li><li><strong>11 Sprachen</strong> parallel im Betrieb, entsprechend IMEROs europäischem Marktfußabdruck.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Google Ads als Engineering-Problem behandeln, nicht als Media-Buying-Problem. Struktur neu aufbauen. Bid-Strategie an das eigentliche Geschäftsziel anpassen. Display und YouTube hinzufügen, um einen Käufer zu erreichen, der noch nicht wusste, dass er das Problem hat. Hart retargeten, wöchentlich optimieren, Landingpages fixen, wann immer eine CRO-Chance auftaucht. So wird ein Google-Ads-Account zur Anmeldemaschine.</p></div>
      </>),
    },
    'training-school-google-ads': {
      metaTitle: 'Schulungsanbieter — 2,2× Leads bei gleichem Google-Ads-Budget | pmax',
      metaDesc: 'Ein Schulungsanbieter mit drei Standorten in Deutschland: Tracking auf echte Anfragen umgebaut, Kontostruktur je Standort neu aufgesetzt. 250 verifizierte Leads in fünf Monaten zu je 41 € — beim Budget des Vorjahres.',
      heroTitle: 'Gleiches Budget, 2,2× so viele Leads — ein Google-Ads-Konto mit mehreren Standorten, vom Tracking aus neu gebaut.',
      heroDeck: 'Dem Konto fehlte kein Budget. Ihm fehlten ehrliche Daten. Wir haben zuerst geklärt, was als Conversion zählt, dann die Struktur neu aufgebaut — und erst danach Smart Bidding die Zügel gelassen.',
      stats: [
        { num: '2,2×', label: 'Leads bei gleichem Budget (März–Juli, YoY)' },
        { num: '−55 %', label: 'Kosten pro Lead, 92 € → 41 €' },
        { num: '+114 %', label: 'Non-Brand-Leads' },
        { num: '2,5×', label: 'Conversion Rate, 1,1 % → 2,9 %' },
      ],
      prose: (<>
        <div className="case-brief"><p>Ein deutscher Schulungsanbieter mit drei Standorten, der praxisnahe Kurse verkauft — Kurse, die Interessenten buchen, nachdem sie eine Handvoll lokaler Anbieter verglichen haben. Google Search ist der wichtigste Akquisekanal: Interessenten suchen, landen auf einer Kursseite und schicken eine Anfrage oder buchen direkt. Das Briefing war schnell formuliert und schwerer umzusetzen: mehr echte Anfragen, ohne das Budget zu erhöhen. Wir haben den Kunden anonymisiert und Marke, Städte und alles andere weggelassen, was Rückschlüsse zulassen würde. Die Zahlen sind unverändert.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: ein Dashboard, dem niemand trauen konnte</h2><p>Das erste Problem lag nicht in den Kampagnen, sondern im Conversion-Setup. Das Konto zählte teilweise Seitenaufrufe als Conversions, während manche echten Anfragen überhaupt nicht erfasst wurden. Die gemeldeten Zahlen waren also gleichzeitig aufgebläht und unvollständig — und keine davon hatte einen Wert. Smart Bidding lernte aus einem Signal, das Menschen, die kurz eine Seite angesehen hatten, mit Menschen vermischte, die einen Kurs buchen wollten.</p><p>Die Struktur hatte dasselbe Problem. Über die Jahre hatten sich Kampagnen angesammelt, Brand- und Non-Brand-Traffic liefen durch dieselben Kampagnen, und in den älteren Kampagnen waren viele Anzeigen abgelehnt. Zwei Kampagnen fielen auf, sobald wir sie auseinandergenommen hatten:</p><ul><li>Eine bundesweite Kampagne ohne Standortbezug verbrauchte rund ein Viertel des Jahresbudgets — bei etwa <strong>570 € pro Conversion</strong>.</li><li>Eine einzelne Stadtkampagne verbrauchte ein weiteres Viertel — bei etwa <strong>300 € pro Conversion</strong>.</li></ul><p>Zusammen: rund die Hälfte des Budgets für etwa 14 % der Conversions. Und das nach der alten, schmeichelhaften Definition einer Conversion. Gemessen an echten Anfragen schnitten sie noch schlechter ab.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Erst die Messung reparieren, dann die Gebote</h2><p>Wer ein Konto auf ein kaputtes Signal optimiert, wird nur besser im Falschen. Also haben wir zuerst das Tracking um die Aktionen herum neu aufgebaut, die tatsächlich Geschäft bedeuten:</p><ul><li><strong>Server-seitiges Tagging</strong>, damit Conversions Ad-Blocker, Browser-Beschränkungen und Consent-Lücken deutlich besser überstehen als bei reinem Browser-Tracking.</li><li><strong>Nur echte Conversions.</strong> Formularanfragen und andere echte Anfrage-Aktionen zählen. Seitenaufrufe nicht.</li><li><strong>Conversion-Werte für jeden Lead</strong>, damit der Gebotsalgorithmus eine wertvolle Anfrage von einer billigen unterscheiden kann, statt sie nur zu zählen.</li></ul><p>Zum ersten Mal wusste das Konto, was ein Lead wert ist. Von März bis Juli erfasste es rund 13.000 € Conversion-Wert. Im Vorjahr hatte es praktisch keinen erfasst.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Die Struktur um Standorte und Suchintention neu bauen</h2><p>Im Februar haben wir das Konto so aufgebaut, wie Menschen tatsächlich nach einem lokalen Kursanbieter suchen: nach Standort — und danach, ob sie die Marke schon kennen.</p><ul><li><strong>Je Standort eine Brand- und eine generische Kampagne</strong>, damit Budget, Gebote und Anzeigentexte der lokalen Nachfrage folgen, statt über drei Städte gemittelt zu werden.</li><li><strong>Ballast abgeworfen.</strong> Die bundesweite Sammelkampagne, dynamische Suchanzeigen, Gutschein-Kampagnen und ein Standort außerhalb des Kerneinzugsgebiets wurden abgeschaltet.</li><li><strong>Keine Lücke im Lead-Fluss.</strong> Die alten Kampagnen liefen bis April parallel mit „Klicks maximieren“ weiter, während die neue Struktur genug Conversion-Historie aufbaute, um sauber bieten zu können.</li><li><strong>Hochsaison abgesichert.</strong> Im Juni und Juli kamen Kampagnen mit Ziel-Impressionsanteil dazu, um die Sichtbarkeit bei den wichtigsten Suchanfragen zu halten, wenn die Nachfrage am höchsten war.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Die Ergebnisse: März bis Juli 2026 im Vergleich zu denselben Monaten 2025</h2><p>Wir vergleichen März bis Juli, weil die neue Struktur in diesem Zeitraum vollständig live war und er in beiden Jahren dieselbe Saison abdeckt. Die Ausgaben waren nahezu identisch: 10.272 € gegenüber 10.552 €.</p><ul><li><strong>250 Leads statt 115</strong> — 2,2× so viele bei gleichem Budget.</li><li><strong>Kosten pro Lead um 55 % gesenkt</strong>, von 92 € auf 41 €.</li><li><strong>Conversion Rate von 1,1 % auf 2,9 %</strong>.</li><li><strong>Non-Brand-Leads +114 %</strong>, zu rund 53 € statt 118 € pro Lead. Das Wachstum kam also nicht von Menschen, die ohnehin schon nach der Marke gesucht haben.</li><li><strong>Bester Monat: Mai 2026</strong> mit 31 € pro Lead und 3,2 % Conversion Rate — gegenüber 67 € ein Jahr zuvor.</li></ul><div className="prose-callout"><div className="prose-callout-kicker">Ein Hinweis zum Vergleich</div><p>Die beiden Jahre wurden nicht gleich gemessen. Die Zahlen für 2025 enthalten Seitenaufrufe, die als Conversions gezählt wurden, und es fehlen manche echte Anfragen; 2026 zählen ausschließlich verifizierte Anfragen. Die prozentualen Veränderungen sind deshalb als Richtung zu lesen, nicht als exakter Wert. Was keine Schätzung ist: 250 echte Anfragen in fünf Monaten, jede mit Wert erfasst, zu je 41 € — beim Budget des Vorjahres.</p></div></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Die meisten schwachen Lead-Gen-Konten haben kein Gebotsproblem. Sie haben ein Messproblem, das wie ein Gebotsproblem aussieht. Wenn Seitenaufrufe als Conversions zählen, kauft der Algorithmus fröhlich mehr Seitenaufrufe. Die Reihenfolge entscheidet: festlegen, was ein echter Lead ist, ihn sauber und mit Wert erfassen, die Struktur danach ausrichten, wie Kunden tatsächlich suchen — und erst dann Smart Bidding mehr davon finden lassen.</p></div>
      </>),
    },
    ledxpress: {
      metaTitle: 'LEDXpress — +365 % SEO-Umsatz in 8 Monaten | pmax',
      metaDesc: 'Strukturiertes SEO-Programm steigerte LEDXpress-Umsatz in 8 Monaten um 365 % — technische Grundlagen, intentionsorientierter Content und Paid-Daten-Validierung.',
      heroTitle: <>+365 % Umsatz in 8 Monaten — wie strukturiertes SEO den Channel-Mix von LEDXpress neu aufbaute.</>,
      stats: [
        { num: '+365 %', label: 'Monatliches Umsatzwachstum in 8 Monaten' },
        { num: '+230 %', label: 'Organische Klicks (1.030 → 3.430 / Monat)' },
        { num: '+59 %', label: 'Conversion Rate (1,45 % → 2,30 %)' },
        { num: '+46 %', label: 'Durchschn. Rankingposition (41,6 → 22,3)' },
      ],
      prose: (<>
        <div className="case-brief"><p>LEDXpress ist ein europäischer Online-Shop für LED-Beleuchtung, Lampen und elektrische Komponenten. Als sie zu uns kamen, wuchs das Business — aber das Wachstum wurde eingekauft, nicht verdient. Der Großteil des Umsatzes wurde durch Paid Ads generiert, und steigende Anzeigenkosten begannen die Marge zu komprimieren. Das Briefing war einfach: ein skalierbares SEO-Programm aufbauen, das nachhaltiges Wachstum unabhängig von stetig steigenden Media-Ausgaben liefert.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: ungenutztes SEO-Potenzial</h2><p>Das Bild beim Kickoff war vertraut für jeden, der einen mittelgroßen E-Commerce-Shop auditiert hat. Wichtige kommerzielle Keywords hatten keine Top-Rankings. Kategorie- und Produktseiten waren nicht auf tatsächliche Suchintention ausgerichtet. Technische SEO-Basics — Crawl, Indexierung, interne Verlinkung, strukturierte Daten — waren nur teilweise vorhanden.</p><p>Unser Ziel war es, das umzukehren. Nicht nur mehr organischer Traffic, sondern der richtige Traffic — Besucher mit Kaufintention, die konvertieren und sich über die Zeit akkumulieren.</p></section>
        <div className="case-quote"><blockquote>„Wir sind wirklich zufrieden mit der Partnerschaft. Was auffällt ist, dass das Team nicht nur ausführt — sie denken mit und hinterfragen unsere Annahmen. Zusammen haben wir echte Fortschritte bei unserer Website und unserer Werbung gemacht, immer mit Fokus auf nachhaltiges, messbares Wachstum."</blockquote><cite>Harrie Staps · LEDXpress</cite></div>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Technisches SEO als Fundament</h2><p>Keine Content- oder Ranking-Arbeit akkumuliert sich auf einer kaputten technischen Basis. Also begannen wir dort:</p><ul><li>Crawling und Indexierung — Parameter-URLs, Facetten-Nav-Lecks, Canonical-Ketten und Seiten bereinigt, die Crawl-Budget absorbierten, ohne je zu konvertieren.</li><li>Page Speed — Core-Web-Vitals-Arbeit über Templates, Image-Pipeline und Third-Party-Tag-Bloat. Mobile Ladezeit sank messbar.</li><li>Interne Verlinkung — Kategorie-zu-Produkt-Fluss restrukturiert, damit Authority endlich zu den Seiten floß, die sie brauchten.</li><li>Strukturierte Daten — Product-, Offer-, BreadcrumbList-, Organization- und Review-Schema über den gesamten Katalog. Rich Results folgten innerhalb von Wochen.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Keyword-Recherche auf Intention ausgerichtet</h2><p>Der Fehler der meisten E-Commerce-SEO-Programme ist die Optimierung auf Traffic. Wir optimierten auf Umsatz. Jedes Keyword wurde gegen drei Dinge bewertet: kommerzielle Intention, Traffic-Potenzial und die Marge der Produkte, die es surfacen würde.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Content &amp; On-Page — zum Konvertieren gebaut</h2><p>Jede Kategorie und wichtige Landingpage wurde mit dem Käufer im Sinn neu geschrieben, nicht für den Algorithmus. Neue Kategorienseiten dort, wo die alte Struktur ganze kommerzielle Cluster fehlte. Überarbeitete Metadaten, Überschriften und On-Page-Copy über das bestehende Inventar.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Der Hebel, den die meisten SEO-Agenturen übersehen: Paid-Daten</h2><p>Der schnellste Weg herauszufinden, welche Keywords tatsächlich Umsatz generieren, ist auf die zu schauen, die bereits in Google Ads konvertieren. Wir nutzten den Paid-Account als permanenten A/B-Test für die SEO-Ausrichtung:</p><ul><li>Keyword-kommerzieller Wert mit Live-Conversion-Daten validiert, nicht mit Schätzungen.</li><li>Profitable Long-Tail-Terms identifiziert, auf die die organische Strategie dann verdoppelte.</li><li>Lernzyklus von Quartalen auf Wochen verkürzt — Paid sagte uns, was funktioniert, Organisch verstärkte die Gewinner.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">06</span><h2>Die Ergebnisse, 8 Monate später</h2><p>Die Headline-Zahl ist der Umsatz: <strong>+365 % monatliches Umsatzwachstum in 8 Monaten</strong>. Aber die Aufschlüsselung zeigt, dass das Wachstum strukturell ist, keine Spitze:</p><ul><li><strong>+230 % organische Klicks</strong> — von 1.030 auf 3.430 pro Monat.</li><li><strong>+59 % Conversion Rate</strong> — von 1,45 % auf 2,30 %.</li><li><strong>+46 % Verbesserung der durchschnittlichen Rankingposition</strong> — von 41,6 auf 22,3.</li></ul><p>Traffic rauf. Qualität des Traffics rauf. Conversion rauf. So sieht akkumulierendes SEO tatsächlich aus.</p></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Ein Full-Stack-SEO-Programm — technisch, Content und Off-Page als ein Workstream betrieben. Datengetriebene Priorisierung, die Paid-Conversion-Daten nutzte, um jede organische Wette zu entrisiken. Und ein unerbittlicher Fokus auf Conversion-qualitäts-Traffic statt Vanity-Volumen.</p></div>
      </>),
    },
    luxaflex: {
      metaTitle: 'Luxaflex — −93 % Lead-Kosten, +3.191 % Kontaktanfragen | pmax',
      metaDesc: 'Lokale Paid-Search verwandelte ein scheiterndes Luxaflex-Franchise in eine 3.191%-Wachstumsmaschine — Kosten pro Lead in drei Jahren um 93 % gesenkt.',
      heroTitle: <>Ein scheiterndes Paid-Search-Programm, zur 3.191%-Wachstumsmaschine umgebaut — durch wirklich <em>lokales</em> Vorgehen.</>,
      heroDeck: 'Luxaflex® ist Marktführer für Rollläden, Markisen und Jalousien und einer der größten Händler bekannter Vorhangsmarken. Wir wurden beauftragt, ein Franchise-Paid-Search-Programm zu reparieren, bei dem die Kosten zu hoch und die Verkäufe zu niedrig waren.',
      stats: [
        { num: '−93 %', label: 'Kosten pro Lead — Kontaktformulare und Anrufe kombiniert' },
        { num: '+3.191 %', label: 'Wachstum monatlicher Kontaktanfragen über drei Jahre' },
        { num: '+527 %', label: 'Steigerung des Conversion-Werts im Franchise-Netzwerk' },
        { num: '+270 %', label: 'Verbesserung der Conversion Rate trotz dramatisch gestiegenem Traffic' },
        { num: '+184 %', label: 'Showroom-Besuche im gesamten Händlernetz' },
        { num: '60+', label: 'Franchisenehmer im Netzwerk' },
      ],
      prose: (<>
        <div className="case-brief"><p>Luxaflex®-Franchisenehmer hatten bereits Paid Media betrieben. Es hatte nicht funktioniert — der Kosten-pro-Akquisition war zu hoch und die resultierenden Verkäufe zu dünn, um die Investition zu rechtfertigen. Wir wurden gebeten, die Aufgabe ordentlich zu erledigen: ein Paid-Search-Programm aufzubauen, das sich selbst finanzieren und über ein nationales Franchise-Netzwerk skalieren kann, in dem jeder Händler verschiedene Bestände, verschiedene Lieferzeiten und verschiedenen lokalen Wettbewerb hat.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Erstmal in die Daten schauen, bevor man die Anzeigen anfasst</h2><p>Das Erste, was wir taten, war nichts Sichtbares. Wir saßen mit jedem Franchisenehmer und lernten ihr kommerzielles, operatives und Promotions-Ökosystem von innen kennen — Fertigungsprozess, Lieferzeiten, Bruttomarge pro Produktfamilie, und was der typische Luxaflex-Kunde wirklich will, wenn er zum Telefon greift.</p><p>Erst wenn wir die Unit Economics jedes Händlers verstanden hatten, entschieden wir, auf welche Kanäle wir uns stützten. Die Antwort war nicht mehr Kanäle; es war Paid Search, richtig gemacht, fokussiert auf hochvolumige, günstige Leads, die die Händler tatsächlich erfüllen konnten.</p></section>
        <blockquote className="case-pullquote"><p>„Das Verständnis der Bedeutung lokaler Suche für diese Franchise-Operation war der einzige wichtigste Durchbruch — und das Ding, das frühere Agenturen immer wieder verpassten."</p><cite>— LUXAFLEX FRANCHISE MARKETING TEAM</cite></blockquote>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>46 % der Google-Suchen sind lokal. Der Großteil unseres Keyword-Budgets war es nicht.</h2><p>Brand-Terms waren wertvoll, aber gedeckelt. Das Suchvolumen — und die wirklich inkrementelle Nachfrage — saß in Long-Tail-Non-Brand-Anfragen, die dennoch geografisch verankert waren: „Rollos Hamburg", „Markisen München", „Jalousien in meiner Nähe".</p><p>Wir bauten die Account-Struktur um vier sich überlappende Keyword-Layer neu auf:</p><ul><li><strong>Brand</strong> — defensiv, gedeckeltes Budget, hohe Intention</li><li><strong>Generisches Produkt</strong> — Nachfrage auf Kategorieebene, durch Landing-Page-Targeting qualifiziert</li><li><strong>Hyper-lokal</strong> — Long-Tail-Geo-Modifier, auf den nächsten Franchisenehmer gemapped</li><li><strong>Angebots-basiert</strong> — saisonale Promotionen synchronisiert mit Franchisenehmerlager und -kapazität</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Saisonalität und Händler-Koordination erledigten den Rest</h2><p>Sonnenschutz ist ein saisonales Geschäft — Markisen verkaufen sich im Frühling, Rollläden im Herbst, Jalousien ganzjährig aber mit regionalen Spitzen. Wir modellierten Saisonalität pro Produktfamilie und pro Franchisenehmerbezirk, dann bauten wir Creative- und Budget-Pacing-Pläne vorab darum.</p><p>Die andere Hälfte der Arbeit war unglamouröse Koordination: wöchentliche Check-ins mit Franchisenehmern, um Promotionen konsistent über Anzeigen, Landingpages und Lager zu halten. Wenn eine Anzeige „20 % Rabatt auf Außenrollläden dieses Wochenende" versprach, stand dasselbe auf der Landingpage, der Händler hatte das Produkt verfügbar, und das Team am Telefon wusste von dem Angebot.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Was die Zahlen taten</h2><p>Nach drei Jahren sah dasselbe Netzwerk über denselben Google-Ads-Account wie ein anderes Business aus:</p><ul><li>Conversion Rate um <strong>+270 %</strong> gestiegen, obwohl der Traffic stark stieg</li><li>Conversion Value um <strong>+527 %</strong> gestiegen</li><li>Monatliche Conversions um <strong>+3.191 %</strong> gestiegen</li><li>Kosten pro Conversion um <strong>−93 %</strong> gefallen</li></ul><p>Kein neuer Mediakanal. Kein Wunderprodukt. Nur ein sauber strukturierter Account, ehrliches lokales Targeting und die Disziplin, Anzeigen, Landingpages und Händler-Realität synchron zu halten.</p></section>
      </>),
    },
    preo: {
      metaTitle: 'PREO Software — +72 % organische Klicks, +143 % Seite 1 | pmax',
      metaDesc: 'Content-getriebenes SEO öffnete die gebrauchte Software-Lizenzkategorie für PREO — organische Klicks um 72 % und Seite-1-Keyword-Rankings um 143 % gesteigert.',
      heroTitle: '+72 % organische Klicks, +143 % Seite-1-Keywords — wie content-getriebenes SEO eine B2B-Nischenkategorie erschloss.',
      stats: [
        { num: '+72,2 %', label: 'Organische Klicks YoY' },
        { num: '+17,7 %', label: 'Verbesserung der Durchschnittsposition YoY' },
        { num: '+143 %', label: 'Seite-1-Keyword-Rankings vs. Vorjahr' },
        { num: '132', label: 'Keywords auf Seite 1, 41 in Top 5, 25 in Top 3' },
      ],
      prose: (<>
        <div className="case-brief"><p>PREO Software AG ist ein Spezialhandel für gebrauchte Software-Lizenzen — eine Kategorie, die die meisten Beschaffungsteams nicht kennen, bis jemand sie darauf hinweist. Die Gründer bauten das Business auf der Erkenntnis auf, dass Unternehmen jeder Größe Lizenzen tragen, die sie nicht mehr brauchen, und andere Unternehmen Lizenzen brauchen, für die sie keinen Vollpreis zahlen wollen. Der Markt funktioniert. Das Problem war, dass fast niemand danach suchte — weil fast niemand wusste, wie.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: ein funktionierendes Business mit einer Brand-Awareness-Decke</h2><p>PREO hatte echte Enterprise-Accounts durch Outbound und Direktvertrieb gewonnen. Das Produkt funktionierte, die Wirtschaftlichkeit funktionierte, die Referenzen waren stark. Was nicht funktionierte, war Inbound: das Nischenprodukt-Problem deckelierte organische Nachfrage, weil Beschaffungsteams nicht nach „gebrauchten Software-Lizenzen" googelten. Unser Auftrag: organische Suche in eine zweite Wachstumsmaschine verwandeln, nachhaltig, ohne Abkürzungen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die Erkenntnis: Content muss das Educating übernehmen</h2><p>In einer Kategorie, in der der Käufer noch nicht weiß, dass die Kategorie existiert, kann SEO kein Keyword-Volumen-Spiel sein. Es muss ein Bildungsspiel sein. Der Content muss Beschaffungs- und IT-Entscheider darüber aufklären, was eine gebrauchte Lizenz ist, wann sie legal ist, wie sie in der Praxis funktioniert, wie die Einsparungen tatsächlich aussehen — und erst dann wird die „Von PREO kaufen"-Suchanfrage möglich.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Die Methodik: Content + Keyword-Struktur als eine Einheit</h2><ul><li>Intensive Keyword-Recherche kartierte die echte Käuferreise — von „Wie funktionieren gebrauchte Software-Lizenzen" bis „Ist der Kauf von gebrauchtem Microsoft 365 legal" bis hin zu Bottom-of-Funnel-kommerziellen Anfragen.</li><li>Ein Content-Programm um diese Map herum aufgebaut — Langform-Stücke, Vergleichsseiten, rechtliche Explainer, Einsparkalkulator — jedes an eine spezifische Suchintention gebunden.</li><li>Website-Copy neu geschrieben, um Ziel-Keywords gezielt einzusetzen, im Dienst der Klarheit für den Leser — nie gestopft.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Das Ergebnis: Klicks, Positionen und Kategorie-Fußabdruck</h2><ul><li><strong>+72,2 % organische Klicks YoY</strong> — keine Vanity-Impressionen, echte Besuche von Menschen, die die Kategorie recherchieren.</li><li><strong>+17,7 % Durchschnittsposition</strong> — struktureller Ranking-Lift über das gesamte getrackte Keyword-Set.</li><li><strong>+143 % Seite-1-Keywords vs. Vorjahr</strong> — der Kategorie-Fußabdruck wuchs, nicht nur das Ranking auf bestehenden Terms.</li><li><strong>132 Keywords auf Seite 1, 41 in den Top 5, 25 in den Top 3</strong> — verteidigbare Positionen auf den kommerziellen Anfragen, die tatsächlich Anfragen generieren.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Akzeptieren, dass eine B2B-Nischenkategorie Content braucht, der aufklärt, bevor er verkauft — und das mit einer Keyword-Strategie zu koppeln, die den Käufer von Awareness zu Intention führt. Dann die unglamouröse Disziplin monatlichen technischen SEOs und gezielter Off-Page-Arbeit, jeden Monat, ohne Unterbrechungen. Für Kategorien, in denen der Käufer noch nicht weiß, dass deine Kategorie existiert, ist das der einzige ehrliche Weg, wie SEO skaliert.</p></div>
      </>),
    },
    primundus: {
      metaTitle: 'PRIMUNDUS — regionales SEO, +535 % Impressionen | pmax',
      metaDesc: 'Regionales SEO, neu ausgerichtet am echten Käufer, steigerte die Impressionen von PRIMUNDUS um 535 % und die Klicks um 182 % — für einen deutschen 24-Stunden-Pflegeanbieter.',
      heroTitle: '+535 % Impressionen, +182 % Klicks — durch eine regionale SEO-Strategie, die auf dem echten Suchverhalten von Pflegefamilien aufgebaut wurde.',
      stats: [
        { num: '+535 %', label: 'Impressionen, letzte 6 Monate vs. Vorperiode' },
        { num: '+182 %', label: 'Klicks, letzte 6 Monate vs. Vorperiode' },
        { num: '−9,95', label: 'Verbesserung der durchschn. Rankingposition' },
        { num: '193', label: 'Keywords auf Seite 1' },
      ],
      prose: (<>
        <div className="case-brief"><p>PRIMUNDUS ist ein deutscher Pflegeanbieter im 24-Stunden-Pflegesegment, der polnische Pflegekräfte an Familien in ganz Deutschland vermittelt. Die Pflegekräfte werden intern ausgebildet, sprechen gutes Deutsch und übernehmen Pflege, Begleitung und Haushaltsführung. Das Unternehmen hat über 10.000 Pflegekräfte in mehr als einem Jahrzehnt vermittelt — aber der Großteil dieses Wachstums kam durch Empfehlungen, nicht durch Online-Präsenz. Unser Auftrag: organische Suche zur zweiten Wachstumsmaschine machen.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: starkes Business, dünner Online-Fußabdruck</h2><p>PRIMUNDUS ist nach Volumen einer der führenden Anbieter im Segment, aber die organische Präsenz der Website spiegelte das nicht wider. Wer außerhalb von Markensuchanfragen suchte, hätte sie nicht gefunden. Das Ziel war nachhaltig: organischen Traffic steigern und — wichtiger noch — den Anteil qualifizierter Anfragen aus organischer Suche erhöhen. Dafür brauchten wir eine regionale SEO-Strategie, die die Website darauf ausrichtete, wie Familien in bestimmten Städten und Regionen tatsächlich suchen, wenn ein Elternteil plötzlich Rund-um-die-Uhr-Pflege braucht.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die Erkenntnis: Der Käufer ist nicht der Patient</h2><p>Eine frühe Erkenntnis, die die gesamte Strategie neu formte. In dieser Kategorie ist die suchende Person fast nie die gepflegte Person. Es ist das erwachsene Kind, der Ehepartner, die Nichte, die die Familienlogistik übernimmt. Sie suchen mit anderer Sprache, in anderen Momenten, mit anderen Einwänden als der Patient. Die alte Website war für den Patienten geschrieben. Die neue musste für den Käufer geschrieben werden.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Die Methodik: regionale Seiten auf echter Nachfrage aufgebaut</h2><p>Sobald wir die Keyword-Landschaft kartiert hatten, wurde ein klares Muster sichtbar: Best Practice in dieser Kategorie ist keine einzelne nationale Seite für „24-Stunden-Pflege". Es ist ein Netzwerk regionaler Seiten, jede auf eine bestimmte Stadt oder ein Einzugsgebiet ausgerichtet, jede für den Käufer in der Region geschrieben.</p><ul><li>Intensive Keyword-Recherche auf Stadtebene — welche Regionen hatten echte Suchnachfrage, die eine eigene Seite rechtfertigte.</li><li>Neue Informationsarchitektur — um Regionen, Pflegebedarf und Käufer-Entscheidungsmomente herum neu aufgebaut.</li><li>On-Page-Content neu geschrieben mit Ziel-Keywords gezielt eingesetzt — geschrieben, um natürlich für das suchende Familienmitglied zu lesen.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Die technische und Off-Page-Ebene</h2><p>Keine regionale Arbeit akkumuliert sich ohne die Grundlagen darunter. Technisches SEO — Crawl, Indexierung, interne Verlinkung, strukturierte Daten, Page Speed — überlagert mit einem gezielten, langfristigen Off-Page-Programm, das qualitätsvolle Backlinks aus Quellen aufbaut, die in der deutschen Healthcare- und Seniorenpflege-Landschaft relevant sind. Vertrauenssignale (echte Autoren, echte Bewertungen, datierter Content) verstärkten die E-E-A-T-Signale, die Google braucht, um eine YMYL-Website in einer sensiblen Kategorie sicher empfehlen zu können.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Das Ergebnis: Sichtbarkeit, die in Anfragen umgewandelt wurde</h2><ul><li><strong>+535 % Impressionen</strong> in den letzten sechs Monaten vs. den vorherigen sechs.</li><li><strong>+182 % Klicks</strong> im gleichen Zeitraum — Sichtbarkeit, die in qualifizierten Traffic umgewandelt wurde.</li><li><strong>Durchschnittliche Rankingposition um 9,95 verbessert</strong> — die Art von strukturellem Shift, den man schwer wieder verliert.</li><li><strong>193 Keywords auf Seite 1</strong>, <strong>79 in den Top 3</strong>, <strong>22 auf Position eins</strong>.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Eine regionale SEO-Strategie, die das echte Verhalten der Kategorie respektierte — ein Käufer, viele Einzugsgebiete, alle tief lokal. Eine Site-Architektur, die um den Käufer herum neu aufgebaut wurde, nicht um den Patienten. Und die Disziplin, unglamouröse technische Grundlagen mit einem gezielten Off-Page-Programm zu kombinieren.</p></div>
      </>),
    },
    unisono: {
      metaTitle: 'Unisono Luxury Homes — +183 % Anruf-Leads, +138 % CTR | pmax',
      metaDesc: 'SEO, Google Ads, Microsoft Ads und Website-Neuaufbau für eine Mallorca-Luxusvilla-Marke. +183 % Telefonnummer-Klicks, +138 % organische CTR im Jahresvergleich.',
      heroTitle: 'Unisono Luxury Homes — ein Multi-Channel-Programm, aufgebaut darum, wie ein Luxus-Kunde tatsächlich bucht.',
      stats: [
        { num: '+138 %', label: 'Organische CTR YoY (0,8 % → 1,9 %)' },
        { num: '+14,7', label: 'Durchschnittliche Rankingpositionen gewonnen (34,9 → 20,2)' },
        { num: '+183 %', label: 'Telefonnummer-Klicks YoY' },
        { num: '+8,8 %', label: 'Miet-Kontaktanfragen YoY' },
      ],
      prose: (<>
        <div className="case-brief"><p>Unisono Luxury Homes ist eine Mallorca-basierte Luxusvilla-Marke — Verkauf und hochwertiger Saisonmietvertrieb, mit einer Kundschaft, die in drei Sprachen recherchiert und telefonisch bucht. Unser Auftrag: organische Sichtbarkeit in einer von internationalen Portalen dominierten Kategorie besitzen, Google und Microsoft Ads als Profitkanal statt Kostenlinie betreiben, und die Website neu aufbauen, damit die obige Arbeit sich auszahlt.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Der Ausgangspunkt: eine von Portalen dominierte Kategorie</h2><p>Luxusmiet-Suchen auf Mallorca gehören einer Handvoll internationaler Plattformen mit achtstelligen Anzeigenbudgets. Für eine unabhängige Marke — ein kleines Team, ein kuratiertes Portfolio, eine Telefonnummer, die die Leute tatsächlich nutzen — sieht organisches Ranking gegen sie auf dem Papier unmöglich aus.</p><p>Ist es nicht. Es braucht nur andere Spielregeln: engere Intention, schnellere Seiten, besserer Content, echtes Schema und die Geduld, ein 12-Monats-Spiel zu spielen, wenn die Portale ein 12-Wochen-Spiel spielen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Die Methodik: vier Kanäle, ein Kalender</h2><p>Vier Disziplinen, als ein Programm betrieben, wöchentlich auditiert:</p><ul><li><strong>SEO.</strong> Topic-Cluster um Käuferintention aufgebaut. Property-Seiten mit echtem Schema, echter Fotografie und Copy, die die Frage beantwortet, die ein HNW-Mieter tatsächlich hat. Hreflang sauber über Englisch, Deutsch und Spanisch.</li><li><strong>Google Ads.</strong> Markenschutz plus eng segmentierte Non-Brand-Search rund um Langzeitmiet- und Kaufintention. Offline-Conversion-Imports aus dem CRM.</li><li><strong>Microsoft Ads.</strong> Oft bei Luxus übersprungen, sollte es nie sein. Bings Publikum über-indexiert auf genau die Demografik, die diese Marke verkauft. Niedrigere CPCs, höherer AOV, 30–40 % bessere Conversion Economics als Google in mehreren Mietsegmenten.</li><li><strong>Web-Entwicklung.</strong> Vollständiger Site-Neuaufbau — gleiches visuelles Design, neuer Tech-Stack — nachdem wir diagnostiziert hatten, dass die Legacy-Plattform die einzige größte Bremse bei der Conversion war.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Die organischen Ergebnisse: gleiche Site, dramatisch effizienter</h2><ul><li><strong>Organische CTR: 0,8 % → 1,9 %.</strong> Ein relativer Lift von 138 %. Dieselbe Fläche in Google konvertiert jetzt einen viel höheren Anteil von Impressionen in Klicks.</li><li><strong>Durchschnittsposition: 34,9 → 20,2.</strong> Von Seite vier auf Seite zwei im Durchschnitt.</li><li><strong>Impressionen auf 19,8k normalisiert</strong> — absichtlich, als wir dünne und intention-fremde Seiten beschnitten. Weniger Impressionen auf Anfragen, die nie konvertieren; mehr auf denen, die es tun.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Die Conversion-Ergebnisse: wo es sich wirklich zeigt</h2><ul><li><strong>Telefonnummer-Klicks: +183,33 % YoY.</strong> Das einzeln prädiktivste Event für dieses Business. Wer die Telefonnummer klickt, bucht.</li><li><strong>Miet-Anfrage-Einreichungen: +8,77 % YoY.</strong> Das primäre Formular-Fill, wachsend auf einer bereits starken Basis.</li><li><strong>Deutsche Kontaktseiten-Einreichungen: +25 % YoY.</strong> Ein gezieltes Wachstumsgebiet — einer der margenstarks­ten Quellmärkte für die Marke.</li></ul></section>
        <section className="case-chapter"><span className="case-chapter-num">05</span><h2>Warum es funktionierte: die langweiligen Antworten</h2><ul><li><strong>Ein Kalender.</strong> SEO, Google, Microsoft und Web liefen von einem gemeinsamen wöchentlichen Rhythmus — nicht vier Agenturen, vier Roadmaps, vier Prioritätensätze.</li><li><strong>Neuaufbau vor Optimierung.</strong> Kein SEO oder Paid-Spend würde eine Site reparieren, die unter Last crawlte und Formular-Einreichungen stillschweigend verlor.</li><li><strong>Telefon ist ein Kanal.</strong> Im Luxusmietgeschäft ist der Anruf die Conversion. Den Weg dorthin zu optimieren — sichtbar, anklickbar, sprachbewusst — produzierte den größten Einzellift im Programm.</li></ul></section>
        <div className="case-takeaway"><span className="case-takeaway-kicker">Was es zum Erfolg gemacht hat</span><p>Unisono als eine Marke mit vier ineinandergreifenden Wachstumsflächen zu behandeln statt als vier Kanäle hintereinander. Organische Sichtbarkeit verdoppelte die Click-through-Rate jedes Auftritts in Google. Paid übernahm den ungebrandeten Long-Tail. Microsoft Ads erfasste das hochwertige Publikum, das Google falsch bepreist. Und der Website-Neuaufbau ließ alle drei Investitionen bei der Landung härter arbeiten.</p></div>
      </>),
    },
    'vc-investor': {
      metaTitle: 'VC-Investor LinkedIn-Kampagne — +50 % VTR, −48 % CPM | pmax',
      metaDesc: 'Phasenweise LinkedIn-Awareness-zu-Conversion-Kampagne für einen führenden Frühphasen-VC. +50 % View-through-Rate über LinkedIns globalem Benchmark, −48 % CPM.',
      heroTitle: 'Wie eine phasenweise LinkedIn-Kampagne +50 % VTR und −48 % CPM für einen führenden Frühphasen-VC-Investor erreichte.',
      stats: [
        { num: '+50 %', label: 'Video-View-through-Rate über LinkedIns globalem Benchmark' },
        { num: '−48 %', label: 'CPM unter LinkedIns globalem Benchmark' },
        { num: '+45 %', label: 'Video-CTR der Conversion-Phase über Standard für Sponsored-Content-Video' },
        { num: '+250 %', label: 'Conversion-CTR vs. Awareness-Phase' },
      ],
      prose: (<>
        <div className="case-brief"><p><em>Projekt aus dem Jahr 2020, geleitet von unserem Gründer Philipp Enders vor der Gründung von pmax.</em></p><p>Einer der größten und aktivsten Frühphasen-VC-Investoren in Deutschland — bekannt für seine Arbeit mit Tech-Unternehmen — musste während der Pandemie Flaggschiff-Präsenz-Netzwerk-Events online verlagern. Das Briefing: kosteneffiziente digitale Anmeldungen für ein Event, das Startups, innovative Denker, Top-Operatoren, Experten und Visionäre verbinden sollte. LinkedIn war die richtige Plattform; die Frage war, wie man sie richtig nutzt.</p></div>
        <section className="case-chapter"><span className="case-chapter-num">01</span><h2>Phasenstrategie — Awareness, Consideration, Conversion</h2><p>LinkedIns Campaign Manager ist ausgefeilter als die meisten Leute ihm zutrauen. Wir nutzten sein erweitertes Targeting, um eine sechswöchige Phasenkampagne zu fahren: Sichtbarkeit in Phase eins aufbauen, in Phase zwei auf engagierte Zielgruppen verengen, in Phase drei auf hochintentionierte Anmeldungen drängen.</p></section>
        <section className="case-chapter"><span className="case-chapter-num">02</span><h2>Awareness — die relevanten Räume finden</h2><p>Phase eins zielte auf CTOs, CEOs, Gründer und Senior-Leute in Business Development, IT, Operations und Projektmanagement ab — plus Custom Audiences aus den eigenen First-Party-Listen des Kunden. Wir zeigten ihnen ein poliertes 30-Sekunden-Video, das das Event mit direktem „Anmelden"-CTA vorstellte.</p><div className="prose-callout"><div className="prose-callout-kicker">Hinweis zum Aufbau von Zielgruppen</div><p>Nicht sicher, wen man targeten soll? Fragen Sie Ihr eigenes Team. Anstatt in einem Meetingraum zu spekulieren, sprechen Sie mit den Leuten in Ihrem Call Center oder Vertrieb — die, die Ihre Kunden wirklich kennen.</p></div></section>
        <section className="case-chapter"><span className="case-chapter-num">03</span><h2>Consideration — wo es interessant wurde</h2><p>Für Phase zwei schalteten wir einen frischen Schnitt des Videos ein, um Creative-Ermüdung zu vermeiden, und schichteten mehr „Reasons to Believe" auf. Neue Copy-Varianten fügten einen zeitbasierten Push hinzu. Die Zielgruppe wurde enger: Wir retargeteten alle, die sich mit dem Awareness-Video oder der Company-Page des Kunden engagiert hatten, und spalteten Video-Zuschauer in zwei Kohorten — 50 % und 75 % angesehen.</p><div className="prose-callout"><div className="prose-callout-kicker">CTR-Steigerung</div><p>Phase-zwei-CTR lief 200 % höher als Phase eins. Der ganze Sinn von Phasing ist, dass man vermeidet, die zweite Hälfte des Budgets für Leute auszugeben, die einem bereits gesagt haben, dass sie nicht interessiert sind.</p></div></section>
        <section className="case-chapter"><span className="case-chapter-num">04</span><h2>Conversion — letzter Push, engste Zielgruppe</h2><p>Phase drei startete ein drittes Video gegen die engste Kohorte — Zuschauer, die 75 % und 97 % des vorherigen Assets angesehen hatten. Interessanterweise übertraf die 75-%-Kohorte die 97-%-Kohorte. Wir haben noch keine vollständig befriedigende Erklärung dafür und berichten es, weil jede ehrliche Fallstudie mindestens ein Ergebnis haben sollte, das man nicht ordentlich erklären kann.</p><p>Conversion-Phase-CTR lief +250 % höher als die Awareness-Phase und +17 % höher als die Consideration-Phase — sauberer Beweis, dass progressive Zielgruppen-Verengung die Arbeit tat, die sie tun sollte.</p></section>
        <div className="prose-callout"><div className="prose-callout-kicker">Das Ergebnis</div><p>Ticket-Verkaufsziele des Kunden wurden übertroffen. Kosten pro Anmeldung lagen deutlich unter dem internen Benchmark des Kunden, und die Kampagne wurde zur Vorlage für jedes nachfolgende Event, das das Unternehmen in den folgenden 18 Monaten online durchführte. Das Entscheidende war die phasenweise Struktur: dasselbe Mediabudget, mit progressiv engeren Zielgruppen eingesetzt, produzierte 250 % höhere CTR in der Abschlussphase als ein einzelner Broadcast-Äquivalent erzielt hätte.</p></div>
      </>),
    },
  } as Record<string, LocalizedCaseDetail>,

  blogPostDetail: {
'how-to-advertise-business-mallorca': {
      toc: [
        'Der Mallorca-Markt: Was ihn besonders macht',
        'Google Ads auf Mallorca',
        'Meta Ads für Mallorca-Unternehmen',
        'TikTok Ads für Tourismus und Hotellerie',
        'LinkedIn Ads für B2B und professionelle Dienstleistungen',
        'Eine Multi-Channel-Strategie aufbauen',
      ],
      faqs: [
        {
          q: 'Was ist die beste Möglichkeit, ein Unternehmen auf Mallorca zu bewerben?',
          a: 'Es gibt keinen einzelnen besten Kanal — die richtige Antwort hängt von Ihrem Unternehmenstyp, Ihrer Zielgruppe und der Jahreszeit ab. Für Suchanfragen mit hoher Kaufabsicht (Immobilien, professionelle Dienstleistungen) funktioniert Google Ads am besten. Für Discovery-Marketing in Tourismus und Hotellerie liefern Meta und TikTok im Pre-Trip-Fenster (Februar–Juni) die stärksten Ergebnisse. Für B2B-Dienstleistungen, die die deutschsprachige Expat-Community ansprechen, ist LinkedIn der einzige Kanal mit der nötigen Targeting-Präzision.',
        },
        {
          q: 'Wie viel sollte ein Mallorca-Unternehmen für digitale Werbung ausgeben?',
          a: 'Mindestbudgets auf dem Mallorca-Markt: Google Ads 800 €/Monat, Meta Ads 500 €/Monat (saisonal), TikTok Ads 400 €/Monat (saisonal, März–Oktober), LinkedIn Ads 1.000 €/Monat. Darunter generieren Sie zu wenig Daten für sinnvolle Optimierungsentscheidungen. Die meisten unserer etablierten Kunden mit saisonalen Unternehmen geben in der Hochsaison 1.500–4.000 €/Monat aus und reduzieren im Winter deutlich.',
        },
        {
          q: 'Funktionieren Google Ads auf Mallorca?',
          a: 'Ja, für die richtigen Kategorien. Google Ads funktioniert stark für Immobilien, Rechtsdienstleistungen, Privatmedizin, Steuerberater und alle Unternehmen, bei denen Kunden mit konkreter Kaufabsicht suchen. Es funktioniert weniger gut für entdeckungsgetriebene Unternehmen — niemand sucht vor der Landung auf Mallorca nach „schönem Restaurant"; das passiert über Instagram oder Google Maps vor Ort. Geo-Targeting muss sorgfältig konfiguriert sein: breites Spanien-Targeting verschwendet Budget für Klicks vom Festland ohne Mallorca-Bezug.',
        },
        {
          q: 'Welche Plattform eignet sich am besten, um deutsche Touristen auf Mallorca zu erreichen?',
          a: 'Deutsche Touristen erreicht man am besten an der Quelle — in Deutschland, Österreich oder der Schweiz, bevor sie buchen. Meta (Instagram und Facebook) mit deutschsprachigen Creatives, gezielt nach Reiseinteressen und geografischen Signalen, ist der kosteneffizienteste Awareness-Kanal. Google Search auf Deutsch für Mallorca-spezifische Anfragen ("Finca Mallorca mieten", "Hotel Mallorca buchen") erfasst kaufbereite Suchanfragen in der Consideration-Phase. Deutschsprachige Kampagnen erfordern Texte, Creatives und Landingpages auf Deutsch — genau hier scheitern die meisten Mallorca-Werbetreibenden.',
        },
        {
          q: 'Ist Social-Media-Werbung für saisonale Mallorca-Unternehmen effektiv?',
          a: 'Ja, aber der Zeitpunkt ist entscheidend. Social-Media-Werbung für saisonale Mallorca-Unternehmen funktioniert am besten als Pre-Season-Awareness-Maßnahme — von Februar bis Mai, um Touristen in der Consideration-Phase zu erreichen, bevor sie buchen. Ab Juni gegen bereits etablierte Awareness-Brands zu konkurrieren kostet mehr und bringt weniger. Die Unternehmen, die auf Mallorca den größten Nutzen aus Meta und TikTok ziehen, planen ihren Creative-Kalender im Januar und gehen im Februar live.',
        },
      ],
      prose: (
        <>
          <p>Mallorca ist kein normaler lokaler Markt. Die st&auml;ndige Bev&ouml;lkerung betr&auml;gt rund 900.000 &mdash; klein nach europ&auml;ischen Ma&szlig;st&auml;ben. Doch der Tourismus macht rund 70&nbsp;% des BIP der Balearen aus. Fast 10 Millionen Besucher kommen j&auml;hrlich auf die Insel.</p>
          <p>Deutsche Touristen: 3,7 Millionen pro Jahr, 37&nbsp;% der Gesamtbesucher, durchschnittlich 1.200&nbsp;&euro; Ausgaben pro Aufenthalt laut Balearischen Tourismusstatistiken. UK-Touristen: 1,6 Millionen pro Jahr (16&nbsp;%). Diese Gruppen unterscheiden sich in Kaufverhalten, Sprache und Plattformnutzung so stark, dass eine gemeinsame Werbestrategie fast nie funktioniert.</p>
          <p>Dieser Leitfaden richtet sich an Unternehmer auf Mallorca &mdash; insbesondere deutschsprachige Gesch&auml;ftsinhaber, Expats und Unternehmen, die deutsche Touristen als Zielgruppe haben. Wir sind eine <a href="/de/marketing-agentur-mallorca/">Marketingagentur mit Sitz in Calvi&agrave;</a>. Das ist der Markt, in dem wir t&auml;glich arbeiten.</p>

          <h2 id="mallorca-market">Der Mallorca-Markt: Was ihn besonders macht</h2>
          <p>Drei Fakten bestimmen die Mallorca-Werbelandschaft.</p>
          <p><strong>Zwei M&auml;rkte, eine Insel.</strong> Die einheimische Bev&ouml;lkerung z&auml;hlt rund 900.000 &mdash; ein kleiner Markt. Der Tourismus &mdash; rund 70&nbsp;% des BIP der Balearen &mdash; bringt fast 10 Millionen Besucher pro Jahr. Deutsche Touristen sind die gr&ouml;&szlig;te Gruppe: 3,7 Millionen j&auml;hrlich, 1.200&nbsp;&euro; durchschnittlicher Ausgaben pro Aufenthalt. Dauereinwohner und kaufkr&auml;ftige Touristen haben nahezu nichts gemein in Kaufverhalten, Sprache und Plattformnutzung. Ihre Werbestrategie muss beide separat adressieren.</p>
          <p><strong>Die Saison komprimiert das Fenster.</strong> Die Tourismussaison l&auml;uft von April bis Oktober. Juli und August sind Hochsaison. Ein Unternehmen, das seine Tourismus-Werbung im Juni startet, hat das Pre-Trip-Consideration-Window bereits verpasst &mdash; deutsche und britische Touristen recherchieren und buchen 4 bis 12 Wochen im Voraus. Die leistungsst&auml;rksten Mallorca-Kampagnen, die wir betreuen, starten im Februar.</p>
          <p><strong>Deutsch ist ein unterversorgter Wettbewerbsvorteil.</strong> 37&nbsp;% der j&auml;hrlichen Mallorca-Besucher kommen aus dem deutschsprachigen Raum. Die meisten suchen, surfen und buchen auf Deutsch. Dennoch l&auml;uft der Gro&szlig;teil der digitalen Werbung auf Mallorca auf Spanisch oder Englisch. Gut strukturierte deutschsprachige Kampagnen &mdash; die deutsche Touristen an der Quelle, vor ihrer Buchung, in ihrer eigenen Sprache ansprechen &mdash; sind die am meisten unterschätzte Chance im Mallorca-Markt. Die meisten englischsprachigen und spanischen Agenturen betreiben kein Deutsch-Marketing auf diesem Niveau.</p>

          <h2 id="google-ads-mallorca">Google Ads auf Mallorca</h2>
          <p>Google Ads ist der richtige Kanal f&uuml;r Suchanfragen mit hoher Kaufabsicht: Immobilien, Rechtsdienstleistungen, Steuerberater, Privatmedizin, professionelle Dienstleistungen aller Art. Wer mit konkreter Absicht und Handlungsbereitschaft sucht, erscheint zuerst in der Google-Suche.</p>
          <p><strong>Geo-Targeting erfordert Pr&auml;zision.</strong> Das Targeting auf &bdquo;Spanien&ldquo; zieht Traffic aus Madrid und Barcelona an, der keine Absicht hat, Ihr Mallorca-Unternehmen zu besuchen. Wir bauen Kampagnen mit inselspezifischem Geo-Targeting plus erweiterter Abdeckung f&uuml;r Touristen, die vor ihrer Abreise aus Deutschland und dem Vereinigten K&ouml;nigreich suchen &mdash; zwei sehr verschiedene Konfigurationen, die die meisten Standard-Setups verpassen.</p>
          <p><strong>Deutschsprachiges Suchvolumen ist unterversorgt.</strong> &bdquo;Finca mieten Mallorca&ldquo;, &bdquo;Immobilien Mallorca kaufen&ldquo;, &bdquo;Zahnarzt Mallorca&ldquo; &mdash; deutschsprachige Suchanfragen f&uuml;r Mallorca-spezifische Dienstleistungen erzeugen relevantes Volumen und stehen vor deutlich weniger Wettbewerb als englische Pendants. Deutschsprachige Anzeigen auf deutschsprachige Landingpages, ausgeliefert an Nutzer in Deutschland vor ihrem Urlaub, konvertieren auf Raten, die die meisten Mallorca-Werbetreibenden nicht aussch&ouml;pfen.</p>
          <p>Mindestbudget: 800&nbsp;&euro;/Monat. Darunter sind die Daten zu d&uuml;nn f&uuml;r sinnvolle Optimierungsentscheidungen. Unser ausf&uuml;hrlicher Leitfaden: <a href="/de/blog/google-ads-mallorca/">Google Ads auf Mallorca</a>.</p>

          <h2 id="meta-ads-mallorca">Meta Ads f&uuml;r Mallorca-Unternehmen</h2>
          <p>Meta ist der dominante Discovery-Kanal f&uuml;r Hotellerie, Tourismus und B2C-Unternehmen auf Mallorca. Hier finden Menschen Restaurants, Erlebnisse und Ferienunterk&uuml;nfte, bevor sich eine konkrete Kaufabsicht gebildet hat.</p>
          <p><strong>Das Pre-Trip-Fenster f&uuml;r deutsche Touristen.</strong> Deutsche Instagram-Nutzer, die nach Mallorca reisen, sind 4 bis 8 Wochen vor der Abreise aktiv auf der Plattform. Instagram Stories und Reels, die deutschsprachige Zielgruppen nach Reiseinteressen und geografischen Signalen ansprechen, &uuml;bertreffen konsistent das En-Route-Targeting f&uuml;r Hospitality-Kunden. Ein Nutzer in M&uuml;nchen, der Mallorca-Strandclubs recherchiert, ist erheblich mehr wert als ein Nutzer, der bereits gebucht hat und gelandet ist.</p>
          <p><strong>Saisonales Timing ist entscheidend.</strong> Auf Touristen ausgerichtete Meta-Kampagnen sollten von Februar bis M&auml;rz hochlaufen, im Mai bis Juni f&uuml;r Pre-Trip-Buchungen ihren H&ouml;hepunkt erreichen und bis Oktober weiterlaufen. Gleichm&auml;&szlig;ige Ganzjahresbudgets bei saisonalen Unternehmen verschwenden Geld im Winter und verpassen das Consideration-Window.</p>
          <p><strong>Ganzj&auml;hrige Lokalkampagnen.</strong> Unternehmen, die Dauereinwohner bedienen &mdash; Zahnärzte, Fitnessstudios, Rechtsdienstleister &mdash; fahren grundlegend andere Strategien: lokaler Radius, ganzj&auml;hriges Budget, keine saisonale Eskalation.</p>
          <p>Mindestbudget: 500&nbsp;&euro;/Monat in der Saison. Mehr dazu auf unserer <a href="/de/industries/hospitality/">Hospitality-Branchenseite</a>.</p>

          <h2 id="tiktok-ads-mallorca">TikTok Ads f&uuml;r Tourismus und Hotellerie</h2>
          <p>TikTok hat sich f&uuml;r Tourismus- und Erlebnisunternehmen auf Mallorca zu einem ernstzunehmenden Paid-Kanal entwickelt. Die organischen Inhalte mit den meisten Views &mdash; Katamaran-Tagestouren, Beach Clubs, Bergrestaurants &mdash; passen direkt zu den TikTok-Anzeigenformaten, die performen.</p>
          <p>TikTok funktioniert f&uuml;r Mallorca-Unternehmen, wenn Sie ein visuell starkes Produkt haben, Kunden zwischen 18 und 34 Jahren ansprechen und Kurzvideos in konsistenter Menge produzieren k&ouml;nnen. F&uuml;r B2B-Dienstleistungen, professionelle Dienstleistungen mit langen Verkaufszyklen oder hochpreisige Immobilien ist es der falsche Kanal.</p>
          <p><strong>Saisonale Dringlichkeit</strong> ist die leistungsst&auml;rkste TikTok-Mechanik f&uuml;r den Mallorca-Tourismus: &bdquo;Jetzt buchen &mdash; noch 3 Pl&auml;tze im Juli frei.&ldquo; Verf&uuml;gbarkeitsbasierte Creatives erzeugen Dringlichkeit, die statische Bildanzeigen nicht replizieren k&ouml;nnen.</p>
          <p>Mindestbudget: 400&nbsp;&euro;/Monat, M&auml;rz bis Oktober.</p>

          <h2 id="linkedin-ads-mallorca">LinkedIn Ads f&uuml;r B2B und professionelle Dienstleistungen</h2>
          <p>LinkedIn-Anzeigen sind teuer &mdash; auch auf Mallorca. Typische CPCs liegen bei 4 bis 8&nbsp;&euro;. Aber f&uuml;r bestimmte Anwendungsf&auml;lle sind sie das einzige Instrument mit der n&ouml;tigen Targeting-Pr&auml;zision.</p>
          <p>Mallorca-spezifische LinkedIn-Einsatzf&auml;lle:</p>
          <ul>
            <li><strong>B2B-Dienstleistungen f&uuml;r die deutschsprachige Expat-Community</strong> &mdash; Steuerberater, Rechtsanw&auml;lte, Unternehmensberater, die deutsche und britische Gesch&auml;ftsinhaber auf der Insel betreuen</li>
            <li><strong>Immobilien f&uuml;r kaufkr&auml;ftige DACH-K&auml;ufer</strong> &mdash; Targeting leitender Fachleute in Deutschland, &Ouml;sterreich und der Schweiz, die im Mallorca-Luxusimmobilienmarkt aktiv sind</li>
            <li><strong>Professionelle Dienstleistungen f&uuml;r Unternehmen mit Mallorca-Pr&auml;senz</strong> &mdash; Maritime Dienstleistungen, Logistik, Unternehmensreisen</li>
          </ul>
          <p>Der Mallorca-B2B-Markt ist auf LinkedIn klein. Planen Sie Frequenz statt Reichweite &mdash; wiederholte Kontakte mit einer definierten Zielgruppe von 5.000 bis 15.000 Personen funktionieren besser als breite Streuung bei niedriger Frequenz.</p>
          <p>Mindestbudget: 1.000&nbsp;&euro;/Monat. Mehr in unserem <a href="/de/blog/linkedin-ads-b2b-spain/">B2B-LinkedIn-Leitfaden f&uuml;r Spanien</a>.</p>

          <h2 id="multi-channel">Eine Multi-Channel-Strategie aufbauen</h2>
          <p>Kein einzelner Kanal deckt die gesamte Mallorca-Customer-Journey ab. Die Unternehmen, die am schnellsten wachsen, kombinieren Kan&auml;le gezielt &mdash; jeden auf die richtige Phase abgestimmt.</p>
          <p>Ein vereinfachtes Framework f&uuml;r die meisten Mallorca-Tourismus- oder Hospitality-Unternehmen:</p>
          <ul>
            <li><strong>Awareness (Februar&ndash;April):</strong> Meta und TikTok, deutschsprachige und britische Zielgruppen vor der Reise</li>
            <li><strong>Consideration (M&auml;rz&ndash;Juni):</strong> Google Search f&uuml;r intentionsgesteuerte Anfragen; Meta-Retargeting von Website-Besuchern</li>
            <li><strong>Conversion (Mai&ndash;August):</strong> Google Performance Max mit echten Buchungsdaten als Offline-Conversions</li>
            <li><strong>Retention (Oktober&ndash;November):</strong> E-Mail an fr&uuml;here G&auml;ste; Meta Custom Audiences f&uuml;r Direktbuchungen</li>
          </ul>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Plattform</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Geeignet f&uuml;r</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Saison</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Mindestbudget</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: 'Google Ads', best: 'Immobilien, professionelle Dienstleistungen', season: 'Ganzjährig', budget: '800 €/Monat' },
                  { platform: 'Meta Ads', best: 'Hotellerie, Restaurants, B2C', season: 'Apr–Okt', budget: '500 €/Monat' },
                  { platform: 'TikTok Ads', best: 'Tourismus, Bootstouren, Erlebnisse', season: 'Mrz–Okt', budget: '400 €/Monat' },
                  { platform: 'LinkedIn Ads', best: 'B2B, Expats, Fachkräfte', season: 'Ganzjährig', budget: '1.000 €/Monat' },
                  { platform: 'Pinterest Ads', best: 'Wohndesign, Hochzeiten, Lifestyle', season: 'Ganzjährig', budget: '300 €/Monat' },
                ].map(row => (
                  <tr key={row.platform} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8', fontWeight: 500 }}>{row.platform}</td>
                    <td style={{ padding: '10px 16px', color: '#949494', fontSize: 12 }}>{row.best}</td>
                    <td style={{ padding: '10px 16px', color: '#949494', fontSize: 12, whiteSpace: 'nowrap' }}>{row.season}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.budget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Das ist ein Ausgangspunkt, keine Vorschrift. Ein Boutique-Hotel mit zw&ouml;lf Zimmern f&auml;hrt eine grundlegend andere Strategie als eine Restaurantgruppe mit drei Standorten. Was f&uuml;r eine Immobilienagentur funktioniert, hat kaum &Auml;hnlichkeit mit dem, was f&uuml;r ein Boot-Charter-Unternehmen funktioniert.</p>
          <p>Wir arbeiten mit Unternehmen auf allen diesen Kan&auml;len &mdash; von unserem B&uuml;ro in Calvi&agrave; aus. Falls Sie wissen m&ouml;chten, welche Kombination f&uuml;r Ihr Unternehmen sinnvoll ist, ist ein erstes Gespr&auml;ch der richtige Ausgangspunkt. Die Fallstudie zu <a href="/de/blog/hotel-direct-bookings/">Hotel-Direktbuchungen</a> zeigt, wie ein Mallorca-Hotel die OTA-Abh&auml;ngigkeit in 11 Wochen deutlich reduziert hat.</p>
          <h2>Haben Sie Fragen dazu?</h2>
          <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=how-to-advertise-business-mallorca">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
'was-kostet-google-ads': {
      title: 'Google Ads Kosten 2026: Was Sie wirklich zahlen',
      deck: 'Ein ehrlicher, konkreter Leitfaden zu Google-Ads-Kosten 2026. Durchschnittliche Klickpreise nach Branche in Deutschland, die Gesamtkosten-Gleichung, drei Budgetszenarien — und ein Palma-Fall mit 58,5 % niedrigerem Cost-per-Lead.',
      toc: [
        'Wie Google-Ads-Preise tats&auml;chlich funktionieren',
        'Durchschnittliche Klickpreise nach Branche in Deutschland',
        'Die Gesamtkosten-Gleichung',
        'Budgetszenarien: Was 500&thinsp;&euro;, 2.000&thinsp;&euro; und 5.000&thinsp;&euro; bringen',
        'Der Palma-Fall: Immobilienagentur',
        'Billige Klicks sind keine profitablen Klicks',
      ],
      faqs: [
        {
          q: 'Was kostet Google Ads pro Monat in Deutschland?',
          a: 'Es gibt keinen festen Monatspreis &mdash; Google Ads l&auml;uft auf einer Auktion. Ihre monatlichen Ausgaben ergeben sich aus CPC &times; Klicks, begrenzt durch Ihr Tagesbudget. Ein kleines lokales Unternehmen kann mit 500&thinsp;&euro; Werbebudget monatlich starten und relevante Leads generieren. Ein wettbewerbsintensives E-Commerce-Konto ben&ouml;tigt m&ouml;glicherweise 5.000&thinsp;&euro;+ monatlich f&uuml;r statistisch aussagekr&auml;ftiges Volumen. Die meisten KMU, mit denen wir arbeiten, bewegen sich zwischen 1.500&thinsp;&euro; und 8.000&thinsp;&euro; monatlichem Werbebudget.',
        },
        {
          q: 'Was ist der durchschnittliche Klickpreis auf Google Ads in Spanien?',
          a: 'Spanische CPCs liegen aufgrund niedrigerer Wettbewerbsdichte in der Regel 15&ndash;25&thinsp;% unter deutschen CPCs in vergleichbaren Branchen. Eine Immobilienagentur in Palma zahlt f&uuml;r Immobilien-Keywords oft 1,80&thinsp;&euro;&ndash;2,20&thinsp;&euro; pro Klick, verglichen mit 2,40&thinsp;&euro;&ndash;3,00&thinsp;&euro; f&uuml;r eine vergleichbare Kampagne in M&uuml;nchen. Ihr tats&auml;chlicher CPC h&auml;ngt vom Qualit&auml;tsfaktor, der Keyword-Spezifizit&auml;t und der Auktionsdynamik ab.',
        },
        {
          q: 'Was ist das Mindestbudget, mit dem sich Google Ads lohnt?',
          a: '500&thinsp;&euro;/Monat Werbebudget k&ouml;nnen f&uuml;r ein eng ausgerichtetes lokales Dienstleistungsunternehmen mit hochmargiger Conversion und optimierter Landingpage funktionieren. Unter 500&thinsp;&euro;/Monat generieren Sie selten gen&uuml;gend Daten f&uuml;r eine sinnvolle algorithmische Optimierung. Wir empfehlen 1.000&thinsp;&euro;/Monat als realistisches Minimum f&uuml;r eine Kampagne, die lernen und sich verbessern kann.',
        },
        {
          q: 'Was kostet Google Ads Management?',
          a: 'Agenturhonorare variieren stark. Der Branchenstandard ist entweder eine prozentuale Mediaef&uuml;hr (10&ndash;15&thinsp;% des Budgets) oder eine monatliche Pauschale. Prozentmodelle schaffen Anreize, das Budget zu vergr&ouml;&szlig;ern statt die Effizienz zu steigern &mdash; pmax berechnet Monatspauschalen, um diesen Interessenkonflikt zu vermeiden. Pauschalen f&uuml;r KMU-Konten liegen typischerweise bei 500&thinsp;&euro;&ndash;2.000&thinsp;&euro;/Monat, abh&auml;ngig von Kontokomplexit&auml;t und Kanalanzahl.',
        },
        {
          q: 'Ist Google Ads g&uuml;nstiger als Meta Ads?',
          a: 'Meta Ads haben in der Regel niedrigere CPCs &mdash; oft 0,30&thinsp;&euro;&ndash;0,80&thinsp;&euro; auf breite Zielgruppen &mdash; aber niedrigere Conversion-Absicht. Google Search Ads erreichen Menschen, die aktiv nach Ihrem Angebot suchen; Meta Ads unterbrechen Menschen beim Scrollen. F&uuml;r Direct-Response-Kampagnen mit kaufbereitem Traffic generiert Google Search trotz h&ouml;herem CPC oft niedrigere Cost-per-Lead, weil die Traffic-Qualit&auml;t h&ouml;her ist.',
        },
      ],
      prose: (
        <>
          <p>Die h&auml;ufigste Frage von Unternehmen, die Google Ads erw&auml;gen: &bdquo;Was kostet das?&ldquo; Die ehrliche Antwort: es kommt darauf an &mdash; und es ist komplizierter, als die meisten Ratgeber zugeben.</p>
          <p>Es gibt keine Flatrate. Google Ads l&auml;uft auf einer Auktion. Sie zahlen, wenn jemand auf Ihre Anzeige klickt &mdash; zu einem Preis, der in Echtzeit durch Wettbewerb, Relevanz und Ihre eigene Kontoqualit&auml;t bestimmt wird. Dieser Leitfaden erkl&auml;rt, wie das tats&auml;chlich funktioniert, was durchschnittliche Klickpreise nach Branche in Deutschland kosten und was drei verschiedene Monatsbudgets realistisch liefern.</p>

          <h2 id="how-pricing-works">Wie Google-Ads-Preise tats&auml;chlich funktionieren</h2>
          <p>Google Ads ist kein Werbeplatz-Kauf. Jedes Mal, wenn jemand eine Suche ausf&uuml;hrt, l&auml;uft eine automatisierte Auktion. Jeder Werbetreibende, der auf relevante Keywords bietet, nimmt teil. Google bewertet alle und entscheidet: Wer wird gezeigt &mdash; in welcher Position, zu welchem Preis?</p>
          <p>Gewinner ist nicht automatisch der H&ouml;chstbietende. Google nutzt den sogenannten Ad Rank &mdash; eine Kombination aus Gebot, Qualit&auml;tsfaktor (1&ndash;10, eine Ma&szlig;zahl f&uuml;r Anzeigen-Relevanz und Landingpage-Qualit&auml;t) und weiteren Faktoren wie Anzeigenerweiterungen und erwarteter Klickrate. Ein Qualit&auml;tsfaktor von 8 bedeutet: Sie zahlen weniger pro Klick als ein Wettbewerber mit Faktor 4, selbst bei gleichem Gebot. Das ist kein Detail &mdash; es bestimmt ma&szlig;geblich, was Sie pro Klick zahlen.</p>
          <p>Die meisten Search-Kampagnen f&uuml;r KMU laufen auf Cost-per-Click-Basis (CPC). Sie setzen ein maximales CPC-Gebot &mdash; das H&ouml;chstgebot pro Klick &mdash; und der tats&auml;chlich gezahlte Betrag wird durch die Auktion bestimmt, oft darunter. Smart-Bidding-Strategien &mdash; Target CPA, Target ROAS, Conversions maximieren &mdash; automatisieren das Bieten, ben&ouml;tigen aber gen&uuml;gend Conversion-Daten (ca. 30&ndash;50 in 30 Tagen), um effektiv zu optimieren.</p>

          <h2 id="cpc-by-industry">Durchschnittliche Klickpreise nach Branche in Deutschland</h2>
          <p>CPC-Durchschnittswerte variieren erheblich nach Branche &mdash; weil der Wettbewerb variiert. In Branchen, in denen ein einziger Klick mit hoher Wahrscheinlichkeit zu einem Auftrag im f&uuml;nfstelligen Bereich f&uuml;hrt, bieten Werbetreibende aggressiv. In Branchen mit hohem Volumen und niedrigen Margen deutlich konservativer.</p>
          <p>Durchschnittliche Klickpreise in Deutschland nach Branche (WordStream 2024 Google Ads Benchmarks):</p>

          <div style={{ margin: '32px 0', overflowX: 'auto' }}>
            <svg viewBox="0 0 560 280" style={{ width: '100%', maxWidth: 560, display: 'block' }} aria-label="Durchschnittlicher Google Ads CPC nach Branche in Deutschland">
              {([['€4', 50], ['€3', 95], ['€2', 140], ['€1', 185]] as [string, number][]).map(([label, y]) => (
                <g key={label}>
                  <line x1={65} y1={y} x2={498} y2={y} stroke="#1e1e28" strokeWidth={1} />
                  <text x={58} y={y + 4} fontSize={9} fill="#6b6b6b" textAnchor="end" fontFamily="var(--font-mono)">{label}</text>
                </g>
              ))}
              {([
                ['Recht', 3.80, 65],
                ['Finanzen', 3.40, 121],
                ['B2B SaaS', 2.90, 177],
                ['Immobilien', 2.60, 233],
                ['Gesundheit', 2.10, 289],
                ['Handwerk', 1.70, 345],
                ['Hospitality', 1.30, 401],
                ['E-Commerce', 0.90, 457],
              ] as [string, number, number][]).map(([industry, cpc, bx]) => {
                const h = Math.round(180 * cpc / 4)
                const by = 230 - h
                return (
                  <g key={industry}>
                    <rect x={bx} y={by} width={38} height={h} fill="#3cffd0" rx={2} />
                    <text x={bx + 19} y={by - 6} fontSize={10} fill="#3cffd0" textAnchor="middle" fontFamily="var(--font-mono)">&euro;{cpc.toFixed(2)}</text>
                    <text
                      x={bx + 19}
                      y={248}
                      fontSize={9}
                      fill="#6b6b6b"
                      textAnchor="end"
                      fontFamily="var(--font-mono)"
                      transform={`rotate(-42 ${bx + 19} 248)`}
                    >{industry}</text>
                  </g>
                )
              })}
              <line x1={65} y1={230} x2={498} y2={230} stroke="#2d2d2d" strokeWidth={1} />
            </svg>
            <p style={{ fontSize: 11, color: '#6b6b6b', fontFamily: 'var(--font-mono)', marginTop: 8 }}>Quelle: WordStream 2024 Google Ads Benchmarks &middot; Deutschland &middot; Richtwerte</p>
          </div>

          <p>Rechtsberatung und Finanzdienstleistungen haben die h&ouml;chsten CPCs, weil ein einzelner konvertierter Kunde Tausende von Euro wert ist. E-Commerce liegt am anderen Ende &mdash; niedrigere CPCs, aber auch niedrigere Durchschnittsbestellwerte. Hospitality liegt im unteren Bereich, aber Saisonspitzen k&ouml;nnen CPCs in Buchungshochzeiten deutlich &uuml;ber den Jahresdurchschnitt treiben.</p>
          <p>Dies sind Richtwerte, keine Garantien. Ihr tats&auml;chlicher CPC h&auml;ngt von Qualit&auml;tsfaktor, Keyword-Spezifizit&auml;t, geografischer Ausrichtung und Wettbewerbsintensit&auml;t ab. Reale CPCs k&ouml;nnen 30&ndash;40&thinsp;% &uuml;ber oder unter diesen Werten liegen.</p>

          <h2 id="total-cost-equation">Die Gesamtkosten-Gleichung</h2>
          <p>Der CPC allein sagt nicht, was Google Ads kostet. Die vollst&auml;ndige Gleichung hat mehr Variablen.</p>
          <p><strong>Werbeausgaben</strong> = CPC &times; Klicks. Bei 2,10&thinsp;&euro; CPC und 500 Klicks im Monat: 1.050&thinsp;&euro; Werbeausgaben.</p>
          <p><strong>Klicks sind keine Conversions.</strong> Bei 4&thinsp;% Landingpage-CVR erzeugen 500 Klicks 20 Leads. Cost-per-Lead: 52,50&thinsp;&euro;.</p>
          <p><strong>Der Qualit&auml;tsfaktor beeinflusst alles.</strong> Ein niedriger Qualit&auml;tsfaktor erh&ouml;ht Ihren CPC, was den Cost-per-Lead steigert &mdash; selbst bei gleichbleibender Conversion-Rate. Qualit&auml;tsfaktor von 4/10 auf 7/10 zu verbessern, kann den CPC um 30&ndash;40&thinsp;% senken &mdash; das bedeutet 30&ndash;40&thinsp;% mehr Klicks f&uuml;r dasselbe Budget.</p>
          <p><strong>Agenturhonorar.</strong> pmax berechnet Monatspauschalen &mdash; keine prozentualen Mediageb&uuml;hren. Mehr zur Begr&uuml;ndung auf unserer <a href="/de/google-ads-agentur-spanien/">Google-Ads-Agentur-Seite</a>. Das Gesamtbudget ist Werbeausgaben plus Honorar &mdash; das ist die Zahl, die beim Return z&auml;hlt.</p>

          <h2 id="budget-scenarios">Budgetszenarien: Was 500&thinsp;&euro;, 2.000&thinsp;&euro; und 5.000&thinsp;&euro; tats&auml;chlich bringen</h2>
          <p><strong>500&thinsp;&euro;/Monat Werbebudget.</strong> Bei 2,00&thinsp;&euro; CPC rund 250 Klicks pro Monat. Bei 4&thinsp;% CVR: 10 Leads. Cost-per-Lead: 50&thinsp;&euro;. Funktioniert f&uuml;r lokale Dienstleister mit hochmargiger Conversion, engem geografischem Targeting und optimierter Landingpage. Funktioniert nicht f&uuml;r wettbewerbsintensiven E-Commerce oder f&uuml;r Unternehmen, die gleichzeitig mehrere Regionen abdecken m&ouml;chten. Bei 500&thinsp;&euro;/Monat m&uuml;ssen Targeting und Landingpage sehr pr&auml;zise sein. Smart Bidding ist bei diesem Volumen selten verl&auml;sslich &mdash; manueller CPC oder Enhanced CPC ist die stabilere Wahl.</p>
          <p><strong>2.000&thinsp;&euro;/Monat Werbebudget.</strong> Bei 2,00&thinsp;&euro; CPC rund 1.000 Klicks. Bei 4&thinsp;% CVR: 40 Leads. Cost-per-Lead: 50&thinsp;&euro;. Der Unterschied zu 500&thinsp;&euro;/Monat liegt nicht nur im Volumen. Bei 2.000&thinsp;&euro;/Monat haben Sie gen&uuml;gend Daten f&uuml;r sinnvolle Anzeigentext-A/B-Tests, f&uuml;r die Identifikation konvertierender Keyword-Themen und f&uuml;r den Aufbau von Remarketing-Zielgruppen. Der Algorithmus hat mehr Signal f&uuml;r die Gebotsoptimierung. Smart Bidding beginnt, effektiv zu arbeiten.</p>
          <p><strong>5.000&thinsp;&euro;/Monat Werbebudget.</strong> Auf diesem Niveau werden die meisten Kampagnen nicht mehr durch das Budget eingeschr&auml;nkt. Sie haben gen&uuml;gend Volumen f&uuml;r Performance Max neben Search, f&uuml;r simultane Tests mehrerer Landingpage-Varianten und f&uuml;r segmentiertes Remarketing &uuml;ber Googles gesamtes Inventar. Bei 5.000&thinsp;&euro;/Monat sind Kampagnenstruktur und Bidding-Strategie wichtiger als das Budget &mdash; denn das Budget ist selten der Engpass. Sie k&ouml;nnen Zielgruppensignale schichten, Mitbewerber-Kampagnen fahren und Asset-Group-Tests in Performance Max mit aussagekr&auml;ftigen Ergebnissen durchf&uuml;hren.</p>

          <h2 id="palma-real-estate">Der Palma-Fall: Immobilienagentur</h2>
          <p>Einer unserer Kunden ist eine Immobilienagentur in Palma. Als sie zu uns kamen, gaben sie 800&thinsp;&euro;/Monat f&uuml;r Google Ads aus und generierten etwa vier Leads pro Monat. Cost-per-Lead: 200&thinsp;&euro;.</p>
          <p>Das Problem war nicht das Budget. Es war die Struktur. Das Konto lief auf Broad-Match-Keywords ohne Ausschlussliste. Der Traffic landete auf einer Homepage mit elf Formularfeldern und ohne klaren Call-to-Action. Die Qualit&auml;tsfaktoren lagen im Durchschnitt bei 3&ndash;4/10 &mdash; was die CPCs deutlich &uuml;ber das marktgerechte Niveau trieb.</p>
          <p>Wir restrukturierten: Exact- und Phrase-Match auf hochintentionale Keywords, eine vereinfachte Landingpage mit Zwei-Felder-Formular und einem einzigen CTA, eine Ausschlussliste mit 240 Begriffen sowie Gebotsanpassungen nach Tageszeit und Ger&auml;t. Das Budget wurde auf 1.500&thinsp;&euro;/Monat erh&ouml;ht &mdash; nicht weil mehr Budget das Problem l&ouml;st, sondern weil ein gut strukturiertes Konto gen&uuml;gend Volumen f&uuml;r Smart Bidding ben&ouml;tigt.</p>
          <p>Nach 60 Tagen: 18 Leads pro Monat bei 83&thinsp;&euro; Cost-per-Lead. Gleicher Markt, gleiche Agentur, gleiches Produkt. Werbeausgaben stiegen um 87,5&thinsp;%. Leads stiegen um 350&thinsp;%. Cost-per-Lead sank um 58,5&thinsp;%. Das ist der Unterschied zwischen mehr Geld in eine kaputte Struktur pumpen und zuerst die Struktur fixen. Weitere Ergebnisse finden Sie in unseren <a href="/de/cases/">Referenzen</a>.</p>

          <h2 id="cheap-clicks">Billige Klicks sind keine profitablen Klicks</h2>
          <p>Lohnt sich Google Ads f&uuml;r mein Unternehmen? Es kommt darauf an &mdash; aber nicht auf den CPC allein.</p>
          <p>Wir haben Konten auditiert mit 0,50&thinsp;&euro; CPC und 400&thinsp;&euro; Cost-per-Lead &mdash; weil Keywords zu breit waren, Landingpages zur Suchintention nicht passten und kein Conversion-Ziel gesetzt war, das die Kampagne h&auml;tte optimieren k&ouml;nnen. G&uuml;nstige Klicks ohne Relevanz liefern keinen Return.</p>
          <p>Profitabilit&auml;t in Google Ads ist eine Funktion: CPC &times; (1&thinsp;&divide;&thinsp;CVR) = Cost-per-Lead. Dann: Cost-per-Lead &times; (1&thinsp;&divide;&thinsp;Abschlussrate) = Kundenakquisitionskosten. Im Vergleich mit dem Kundenwert.</p>
          <p>Wenn ein durchschnittlicher Kunde 5.000&thinsp;&euro; wert ist und Sie jeden f&uuml;nften Lead abschlie&szlig;en, ergeben 200&thinsp;&euro; Cost-per-Lead Kundenakquisitionskosten von 1.000&thinsp;&euro; &mdash; ein 5:1-Return. Wenn ein durchschnittlicher Kunde 500&thinsp;&euro; wert ist und Sie jeden zehnten Lead abschlie&szlig;en, ergeben 30&thinsp;&euro; Cost-per-Lead Kosten von 300&thinsp;&euro; &mdash; ein 1,7:1-Return. Das zweite Szenario hat billigere Klicks. Es ist deutlich weniger profitabel.</p>
          <p>Die richtige Frage ist nicht: &bdquo;Was kostet Google Ads?&ldquo; Die richtige Frage ist: &bdquo;Was ist ein Kunde wert &mdash; und was kostet seine Gewinnung?&ldquo; Beantworten Sie die zweite Frage zuerst. Dann beantwortet sich die erste von selbst.</p>
          <p>Weiterlesen: <a href="/de/blog/google-shopping-kampagne-leitfaden/">Google Shopping Kampagnen Leitfaden</a> &middot; <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a></p>

          <h2>Haben Sie Fragen dazu?</h2>
          <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=was-kostet-google-ads">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
'conversion-rate-optimisation-checklist': {
  title: 'Conversion-Rate-Optimierung Checkliste 2026: 15 Punkte, die wirklich etwas bewegen',
  deck: 'Eine praktische 15-Punkte-CRO-Checkliste für Unternehmer und Marketer auf Mallorca. Branchenbenchmarks, Quick Wins, strukturelle Fixes — und ein echtes Fallbeispiel: von 28 auf 71 qualifizierte Leads pro Monat, ohne das Werbebudget zu erhöhen.',
  toc: [
    'Was Conversion-Rate-Optimierung wirklich bedeutet',
    'Branchenbenchmarks: Wo stehen Sie?',
    'Die 15-Punkte-CRO-Checkliste',
    'Quick Wins vs. strukturelle Fixes',
    'Ein CRO-Fallbeispiel: Portals Properties',
    'Wie man priorisiert',
  ],
  faqs: [
    {
      q: 'Was ist eine gute Conversion Rate für eine Unternehmenswebsite?',
      a: 'Das hängt von der Branche ab. Laut Unbounce Conversion Benchmark Report 2024 liegen die medianen Conversion Rates bei: Immobilien 1,4 %, E-Commerce 2,9 %, Gesundheitswesen 3,4 %, Hotellerie 3,6 %, professionelle Dienstleistungen 4,8 %, Finanzen 5,0 %. Das sind Medianwerte — das obere Viertel jeder Branche liegt typischerweise beim Zwei- bis Dreifachen. Wenn Sie deutlich unter dem Branchenmedian liegen, haben Sie ein strukturelles Problem.',
    },
    {
      q: 'Wie verbessere ich die Conversion Rate meiner Website ohne Entwickler?',
      a: 'Mehrere der wirkungsstärksten CRO-Maßnahmen erfordern keinen Code. Schreiben Sie den Text Ihres CTA-Buttons um: von "Absenden" zu "Kostenloses Angebot anfordern". Platzieren Sie ein echtes Kundenfeedback direkt neben Ihr Kontaktformular. Entfernen Sie nicht notwendige Felder aus Ihrem Formular — jedes gestrichene Feld steigert die Abschlussrate um ca. 11 %. Fügen Sie eine Telefonnummer in die Kopfzeile ein. Komprimieren Sie Bilder über 200 KB. Diese fünf Maßnahmen kosten weniger als zwei Stunden und beheben die häufigsten Conversion-Probleme.',
    },
    {
      q: 'Was kostet Conversion-Rate-Optimierung?',
      a: 'Das hängt stark vom Umfang ab. Quick-Win-CRO — Texte, Formular-Optimierung, Bildkomprimierung, CTA-Platzierung — kostet oft nur die Zeit zur Umsetzung. Strukturelle CRO — Seitenumbau, Mobile-UX-Überarbeitung, A/B-Test-Infrastruktur — kostet typischerweise 2.000–15.000 €. Laufende CRO-Programme mit regelmäßigen A/B-Tests und Analyse liegen bei 1.000–3.000 €/Monat. Unsere Conversion-Design-Leistung beschreiben wir unter /de/services/conversion-design/.',
    },
    {
      q: 'Was ist der häufigste Grund für eine niedrige Conversion Rate?',
      a: 'Nach unserer Erfahrung aus Dutzenden von Website-Audits ist die häufigste Ursache Formular-Reibung — zu viele Felder, vager CTA-Text, keine Bestätigung, was nach dem Absenden passiert. Die zweithäufigste Ursache ist Seitengeschwindigkeit: ein LCP-Wert über 3 Sekunden verliert messbar Besucher, bevor ein Inhalt gelesen wird. Drittens: fehlendes Vertrauen — keine sichtbare Telefonnummer, keine aktuellen Bewertungen, kein benannter Ansprechpartner.',
    },
    {
      q: 'Wie lange dauert es, bis CRO-Maßnahmen Ergebnisse zeigen?',
      a: 'Quick Wins — Formular-Vereinfachung, CTA-Texte, Vertrauenssignale — können bei ausreichend Traffic innerhalb von ein bis zwei Wochen messbare Ergebnisse liefern. Strukturelle Änderungen benötigen typischerweise vier bis acht Wochen zur Umsetzung und weitere zwei bis vier Wochen zur Messung. A/B-Tests brauchen statistische Signifikanz: bei weniger besuchten Seiten kann das sechs bis acht Wochen pro Test bedeuten. Die schnellsten CRO-Gewinne entstehen durch das Beheben offensichtlicher struktureller Probleme — danach folgt iteratives Testen.',
    },
  ],
  prose: (
    <>
      <p>Conversion-Rate-Optimierung ist die Praxis, den Anteil der Besucher zu erh&ouml;hen, die eine gew&uuml;nschte Handlung ausf&uuml;hren &mdash; ein Formular ausf&uuml;llen, einen Kauf abschlie&szlig;en, ein Gespr&auml;ch buchen. Sie brauchen daf&uuml;r keinen zus&auml;tzlichen Traffic und kein gr&ouml;&szlig;eres Werbebudget.</p>
      <p>Sie m&uuml;ssen Reibung beseitigen.</p>
      <p>Eine Website mit 2&nbsp;% Conversion Rate schickt 98 von 100 Besuchern weg, ohne dass etwas passiert. Verbessert man das auf 4&nbsp;%, verdoppelt sich der Output des Werbebudgets &mdash; ohne zus&auml;tzliche Ausgaben. Das ist kein theoretisches Szenario. Das ist das Ergebnis strukturierter, methodischer CRO-Arbeit auf echten Unternehmenswebsites. Unsere <a href="/de/services/conversion-design/">Conversion-Design-Leistung</a> baut auf denselben 15 Punkten dieser Checkliste auf.</p>

      <h2 id="what-is-cro">Was Conversion-Rate-Optimierung wirklich bedeutet</h2>
      <p>Ihre Conversion Rate ist die Anzahl der Conversions geteilt durch die Anzahl der Besucher, ausgedr&uuml;ckt als Prozentsatz. Wenn 1.000 Menschen im Monat Ihre Website besuchen und 30 ein Formular ausf&uuml;llen, betr&auml;gt Ihre Conversion Rate 3&nbsp;%.</p>
      <p>CRO ist die Arbeit, die diese Zahl verschiebt. Es ist kein Raten. Es ist ein strukturierter Prozess: messen, was passiert; identifizieren, wo Besucher abspringen; eine Hypothese aufstellen, warum; eine &Auml;nderung testen; neu messen. Richtig gemacht, summiert sich das. Eine Verbesserung um 0,5&nbsp;% in einem Monat, gefolgt von weiteren 0,5&nbsp;% im n&auml;chsten, f&uuml;hlt sich nicht dramatisch an &mdash; &uuml;ber zw&ouml;lf Monate ist es transformativ.</p>
      <p>Das Wichtigste bei CRO: Sie brauchen keinen zus&auml;tzlichen Traffic. Wenn Ihre Website bei 1,5&nbsp;% konvertiert und der Branchenmedian bei 4,8&nbsp;% liegt, haben Sie kein Traffic-Problem. Sie haben ein Reibungsproblem. Und Reibungsprobleme sind l&ouml;sbar.</p>

      <h2 id="cro-benchmarks">Branchenbenchmarks: Wo stehen Sie?</h2>
      <p>Bevor Sie beurteilen, ob Ihre Conversion Rate Arbeit braucht, ben&ouml;tigen Sie einen Referenzpunkt. Diese Werte stammen aus dem Unbounce Conversion Benchmark Report 2024 und zeigen mediane Conversion Rates &uuml;ber Landing Pages in sechs Branchen.</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Branche</th>
              <th style={{ textAlign: 'right', padding: '8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Medianer CVR (Unbounce 2024)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { sector: 'Immobilien', cvr: '1,4 %' },
              { sector: 'E-Commerce', cvr: '2,9 %' },
              { sector: 'Gesundheitswesen', cvr: '3,4 %' },
              { sector: 'Hotellerie', cvr: '3,6 %' },
              { sector: 'Professionelle Dienstleistungen', cvr: '4,8 %' },
              { sector: 'Finanzen', cvr: '5,0 %' },
            ].map(row => (
              <tr key={row.sector} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.sector}</td>
                <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cvr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Wenn Sie deutlich unter dem Branchenmedian liegen, haben Sie ein strukturelles Problem &mdash; Seitengeschwindigkeit, Vertrauen, Formularl&auml;nge oder CTA-Platzierung. Wenn Sie in der N&auml;he des Medians liegen, werden gezielte Verbesserungen die Zahl verschieben. Wenn Sie dar&uuml;ber liegen, sind Sie im Bereich des iterativen A/B-Testens.</p>

      <h2 id="cro-checklist">Die 15-Punkte-CRO-Checkliste</h2>
      <p>Arbeiten Sie diese Liste der Reihe nach durch. Die ersten Punkte haben die h&ouml;chste Wirkung bei den geringsten Implementierungskosten.</p>
      <ol>
        <li><strong>Seitengeschwindigkeit.</strong> Pr&uuml;fen Sie Ihre Core Web Vitals in der Google Search Console: Largest Contentful Paint (LCP) unter 2,5 Sekunden, Interaction to Next Paint (INP) unter 200 ms, Cumulative Layout Shift (CLS) unter 0,1. Jede zus&auml;tzliche Sekunde Ladezeit reduziert Conversions um ca. 7&nbsp;%. Mobilger&auml;te haben Vorrang &mdash; der gr&ouml;&szlig;te Teil Ihres Traffics kommt von Smartphones.</li>
        <li><strong>CTA oberhalb des Faltbereichs.</strong> Ihr prim&auml;rer Call-to-Action muss auf einem Mobilger&auml;t ohne Scrollen sichtbar sein. Wenn ein Besucher erst suchen muss, was er tun soll, werden viele es nicht tun. Das ist einer der h&auml;ufigsten Conversion-Fehler, den wir in Website-Audits finden.</li>
        <li><strong>Formularl&auml;nge.</strong> HubSpot-Daten zeigen: Formulare mit mehr als f&uuml;nf Feldern verlieren 50&nbsp;% der Ausf&uuml;llungen. Jedes zus&auml;tzliche Feld reduziert die Conversion um ca. 11&nbsp;%. F&uuml;r die meisten Lead-Generation-Szenarien reichen Name, E-Mail und eine qualifizierende Frage.</li>
        <li><strong>Headline-Klarheit.</strong> Ihre Headline sollte in einem Satz kommunizieren, was Sie tun. &bdquo;Preisgekr&ouml;nte digitale L&ouml;sungen&ldquo; sagt einem Besucher nichts. &bdquo;Google-Ads-Management f&uuml;r Unternehmen auf Mallorca&ldquo; sagt genau das Richtige.</li>
        <li><strong>Social-Proof-Platzierung.</strong> Kundenstimmen und Bewertungen geh&ouml;ren neben Ihren CTA &mdash; nicht auf eine separate Testimonials-Seite. Ein echter Name, ein konkretes Ergebnis und ein Unternehmensname, positioniert neben Ihrem Kontaktformular, reduzieren Unsicherheit im Entscheidungsmoment.</li>
        <li><strong>Mobile UX.</strong> Testen Sie auf echten Ger&auml;ten, nicht nur in Chrome DevTools. Tipp-Ziele sollten mindestens 44&times;44 px gro&szlig; sein. Text muss ohne Pinch-to-Zoom lesbar sein. Mobile Nutzer k&auml;mpfen sich nicht durch schlechte UX &mdash; sie verlassen die Seite.</li>
        <li><strong>Vertrauenssignale.</strong> SSL-Zertifikat (sichtbares Schloss), eine echte Telefonnummer in der Kopfzeile, eine Adresse und aktuelle, datierte Bewertungen. Jedes Vertrauenssignal beseitigt einen Grund, nicht zu konvertieren.</li>
        <li><strong>Bild-Optimierung.</strong> Nicht optimierte gro&szlig;e Bilder sind eine der h&auml;ufigsten Ursachen schlechter LCP-Werte. Komprimieren Sie Bilder &uuml;ber 200&nbsp;KB, konvertieren Sie zu WebP und f&uuml;gen Sie beschreibende Alt-Texte hinzu &mdash; sowohl f&uuml;r Barrierefreiheit als auch f&uuml;r SEO.</li>
        <li><strong>Seitenstruktur.</strong> Verwenden Sie eine klare H1&rarr;H2&rarr;H3-Hierarchie. Ein Besucher, der die Seite &uuml;berfliegt, sollte Ihr Kernversprechen innerhalb von zehn Sekunden verstehen, ohne jeden Satz zu lesen.</li>
        <li><strong>CTA-Text.</strong> &bdquo;Kostenloses Angebot anfordern&ldquo; &uuml;bertrifft &bdquo;Absenden&ldquo; messbar. &bdquo;30-min&uuml;tiges Gespr&auml;ch buchen&ldquo; &uuml;bertrifft &bdquo;Kontakt&ldquo;. Spezifizit&auml;t reduziert die Angst vor dem, was nach dem Klick kommt.</li>
        <li><strong>Analytics und Tracking.</strong> Sie k&ouml;nnen nicht optimieren, was Sie nicht messen. Richten Sie GA4-Event-Tracking f&uuml;r jede Formular-Einsendung, jeden Button-Klick und relevante Scroll-Tiefen ein, bevor Sie mit Tests beginnen. Unser <a href="/de/blog/tracking-setup-guide/">Tracking-Leitfaden</a> erkl&auml;rt den Aufbau Schritt f&uuml;r Schritt.</li>
        <li><strong>Heat Maps und Session-Recordings.</strong> Tools wie Microsoft Clarity (kostenlos) zeigen, wo Nutzer klicken, wo sie aufh&ouml;ren zu scrollen und wo sie abspringen. Hier entstehen echte CRO-Erkenntnisse &mdash; nicht aus Annahmen, sondern aus aufgezeichnetem Verhalten echter Besucher auf Ihren spezifischen Seiten.</li>
        <li><strong>Interne Verlinkung.</strong> Verlinken Sie von stark besuchten Seiten auf Ihre Seiten mit der h&ouml;chsten Conversion Rate. Ein Besucher, der f&uuml;r eine Leistung gekommen ist, sollte verwandte Leistungen entdecken k&ouml;nnen, ohne die Website zu verlassen.</li>
        <li><strong>A/B-Test-Disziplin.</strong> Testen Sie immer nur eine Variable gleichzeitig. &Auml;ndern Sie Headline, CTA und Layout gleichzeitig, k&ouml;nnen Sie kein Ergebnis einer spezifischen &Auml;nderung zuordnen. F&uuml;hren Sie Tests bis zur statistischen Signifikanz durch &mdash; in der Regel mindestens 100 Conversions pro Variante.</li>
        <li><strong>Exit-Intent und Scroll-Trigger.</strong> Ein gut getimter sekund&auml;rer CTA, der ausgel&ouml;st wird, wenn ein Besucher die Seite verlassen m&ouml;chte, rettet durchschnittlich 3&ndash;8&nbsp;% der sonst verlorenen Sessions. Sparsam einsetzen &mdash; maximal einen sekund&auml;ren CTA pro Seite.</li>
      </ol>

      <h2 id="quick-wins">Quick Wins vs. strukturelle Fixes</h2>
      <p>Nicht jede CRO-Ma&szlig;nahme erfordert einen Entwickler. Manche &Auml;nderungen dauern 15 Minuten und verschieben die Zahl sofort.</p>
      <p><strong>Quick Wins (kein Entwickler n&ouml;tig):</strong> CTA-Button-Text umschreiben. Eine Kundenstimme neben das Kontaktformular verschieben. Bilder &uuml;ber 200&nbsp;KB komprimieren. Telefonnummer in die Kopfzeile einf&uuml;gen. Nicht notwendige Felder aus dem Formular entfernen.</p>
      <p><strong>Strukturelle Fixes (Entwickler erforderlich):</strong> Seite auf einem schnelleren Framework neu aufbauen. Mobile Anfrage- oder Checkout-Strecke neu gestalten. Server-seitiges Rendering implementieren. Informationsarchitektur so umstrukturieren, dass der prim&auml;re CTA auf Mobilger&auml;ten oberhalb des Faltbereichs erscheint. Diese Ma&szlig;nahmen dauern l&auml;nger und kosten mehr, liefern aber dauerhaft gr&ouml;&szlig;ere Verbesserungen.</p>
      <p>Die praktische Reihenfolge: erst Quick Wins umsetzen. Sie kosten fast nichts und produzieren oft innerhalb von Wochen messbare Verbesserungen. Nutzen Sie diese Daten, um den Business Case f&uuml;r die strukturelle Arbeit zu begr&uuml;nden.</p>

      <h2 id="portals-properties">Ein CRO-Fallbeispiel: Portals Properties</h2>
      <p>Portals Properties ist eine Boutique-Immobilienagentur in Puerto Portals, Mallorca, spezialisiert auf Immobilienverkauf f&uuml;r britische K&auml;ufer. Als das Unternehmen in Q4 2025 zu uns kam, gab es 6.200 &pound;/Monat f&uuml;r Google Ads aus und generierte rund 28 qualifizierte Anfragen pro Monat &mdash; bei einem Cost per qualifiziertem Lead von 221 &pound;.</p>
      <p>Die Kampagnen waren ordentlich strukturiert. Das Problem war die Website: gebaut 2019, Core-Web-Vitals-Score 42 auf Mobilger&auml;ten, vier Klicks bis zum Kontaktformular, elf Formularfelder.</p>
      <p>Wir haben die Website in acht Wochen neu aufgebaut. Die neue Seite l&auml;dt in unter 1,5 Sekunden auf Mobilger&auml;ten (Core Web Vitals: 91), zeigt auf jeder Seite ein zweifeldiges Formular und ersetzt Stockfotos durch eigene Team-Aufnahmen. Echte Verkaufspreise und Kundenstimmen erscheinen auf jeder Objektseite.</p>
      <p>Nach 14 Wochen: qualifizierte Leads von 28 auf 71 pro Monat, Cost per Lead von 221 &pound; auf 94 &pound;. Das Werbebudget blieb unver&auml;ndert. Den vollst&auml;ndigen Bericht lesen Sie in unserem <a href="/de/blog/free-website-design/">kostenlosen Website-Design-Artikel</a>.</p>

      <div className="prose-callout" style={{ marginTop: 32 }}>
        <span className="prose-callout-kicker">Das Fazit</span>
        <p>Das Werbebudget blieb unver&auml;ndert. Was sich &auml;nderte, war das, was passierte, wenn der Traffic ankam. Das ist die gesamte Pr&auml;misse von CRO.</p>
      </div>

      <h2 id="how-to-prioritise">Wie man priorisiert</h2>
      <p>Nicht alle CRO-Arbeit ist gleich wertvoll. Das Standardframework f&uuml;r die Priorisierung multipliziert drei Faktoren: potenzieller Impact (wie viele Besucher betrifft diese Seite oder dieser Schritt?), Konfidenz (wie stark ist die Evidenz, dass diese &Auml;nderung hilft?) und Aufwand (wie schnell l&auml;sst sie sich umsetzen und testen?).</p>
      <p>In der Praxis lautet die Reihenfolge meist so: Beheben Sie zuerst die Seite mit dem h&ouml;chsten Traffic und den meisten Conversions. Beginnen Sie mit &Auml;nderungen ohne Entwickler. Messen Sie das Ergebnis. Dann gehen Sie zu strukturellen Ma&szlig;nahmen &uuml;ber, sobald Daten die Investition rechtfertigen.</p>
      <p>Die meisten Unternehmen haben eine oder zwei Seiten, die 70&ndash;80&nbsp;% aller Conversions ausmachen. Diese Seiten um 1&nbsp;% zu verbessern hat mehr Wirkung als zwanzig sekund&auml;re Seiten um je 5&nbsp;% zu verbessern. Finden Sie zuerst die Seite mit dem gr&ouml;&szlig;ten Hebel &mdash; und arbeiten Sie von dort aus.</p>
      <p>Schauen Sie sich unsere <a href="/de/cases/">Referenzen</a> an oder sprechen Sie mit uns &uuml;ber CRO auf Ihrer Website. Wir sagen Ihnen direkt, wo der gr&ouml;&szlig;te Hebel liegt.</p>

      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=conversion-rate-optimisation-checklist">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
'what-is-generative-engine-optimisation': {
      toc: [
        'GEO ist nicht SEO mit neuem Namen',
        'Was die Forschung zeigt',
        'Wie KI-Engines entscheiden, was sie zitieren',
        'Das Acht-Schritte-GEO-Framework',
        'GEO-Fortschritte messen',
        'Was wir bei pmax tun',
      ],
      faqs: [
        {
          q: 'Was ist Generative Engine Optimisation (GEO)?',
          a: 'GEO ist die Praxis, Website-Inhalte so zu gestalten, dass sie in KI-generierten Suchantworten — von Engines wie ChatGPT, Perplexity und Gemini — häufiger zitiert werden. Anders als klassisches SEO, das auf eine Position in einer Ergebnisliste optimiert, optimiert GEO auf Inklusion in einer synthetisierten Antwort. Die entscheidenden Hebel sind andere: zitierte Statistiken, direkte Expertenaussagen, server-gerenderter Inhalt und KI-Crawler-Zugang — statt Linkaufbau und Keyword-Dichte.',
        },
        {
          q: 'Wie unterscheidet sich GEO von SEO?',
          a: 'SEO optimiert für eine Ranking-Position in einer Ergebnisliste. GEO optimiert für Inklusion in einer synthetisierten KI-Antwort — es gibt keine Liste, nur Inklusion oder Exklusion. SEO belohnt Backlinks, Domain-Authority und Keyword-Relevanz. GEO belohnt zitierte Statistiken, direkte Expertenaussagen, extrahierbare Inhaltsstrukturen und technische Crawler-Zugänglichkeit. Einige Inputs überschneiden sich — eine schnelle, gut strukturierte Website hilft beiden — aber die spezifischen Maßnahmen, die die Zitationsrate bewegen, sind verschieden.',
        },
        {
          q: 'Wie optimiere ich meine Website für ChatGPT und Perplexity?',
          a: 'Beginnen Sie mit technischen Grundlagen: Stellen Sie sicher, dass GPTBot und PerplexityBot nicht in Ihrer robots.txt oder WAF blockiert sind, und dass Ihre Seiten server-gerendert statt JavaScript-only sind. Dann zu den Inhalten: Fügen Sie auf jeder Schlüsselseite zitierte Statistiken mit namentlich genannten Quellen ein, ergänzen Sie direkte Expertenaussagen, strukturieren Sie Inhalte mit nummerierten Listen und Vergleichstabellen, und implementieren Sie FAQPage-JSON-LD-Schema. Erstellen Sie abschließend eine llms.txt-Datei und beginnen Sie, Ihre Zitationsrate zu messen.',
        },
        {
          q: 'Welche GEO-Technik ist laut Forschung am wirksamsten?',
          a: 'Aggarwal et al. (2024), veröffentlicht auf der KDD 2024, fanden, dass das Hinzufügen direkter Expertenaussagen die KI-Zitationsrate um 27,8 % verbesserte — der größte Einzeleffekt aller getesteten Techniken. Zitierte Statistiken steigerten die Zitationsrate um 25,9 %. Beide übertrafen Autoritätssignale, Keyword-Optimierung und Verbesserungen der Textflüssigkeit.',
        },
        {
          q: 'Wie erfahre ich, ob meine Website von KI-Engines zitiert wird?',
          a: 'Sie brauchen ein KI-Sichtbarkeits-Tracking-Tool, das konfigurierte Prompts über mehrere KI-Engines laufen lässt und misst, ob Ihre Marke oder Ihre Inhalte in den Antworten erscheinen. Wir verwenden CrunchJunkie, das 10 Engines trackt — ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek — mit automatisierten wöchentlichen Scans und statistischen Konfidenzintervallen für jede Metrik.',
        },
        {
          q: 'Was ist eine llms.txt-Datei?',
          a: 'Eine llms.txt-Datei ist ein aufkommender Standard — analog zu robots.txt — der KI-Crawlern Hinweise zu Ihren Website-Inhalten, Schlüsselseiten und bevorzugten Zusammenfassungen gibt. Sie liegt im Root-Verzeichnis Ihrer Domain. Noch nicht universell verbreitet, aber die Adoption wächst schnell. Sie jetzt zu erstellen kostet nahezu nichts und signalisiert KI-Crawlern, dass Ihre Website für KI-Indexierung vorbereitet ist.',
        },
      ],
      prose: (
        <>
          <p>Wer eine Frage in ChatGPT oder Perplexity eingibt, bekommt keine zehn blauen Links. Er bekommt eine direkte Antwort. Diese Antwort zieht Quellen heran &mdash; manche namentlich genannt, manche nicht. Die zitierten Websites sind nicht zwangsläufig die, die auf Seite eins von Google ranken. Es sind die, die KI-Systeme am einfachsten lesen, extrahieren und einordnen können.</p>
          <p>Das ist der Kern von Generative Engine Optimisation. GEO ist die Praxis, Inhalte so zu gestalten, dass sie in KI-generierten Antworten h&auml;ufiger zitiert werden. Es ist keine Umbenennung von SEO. Es ist eine andere Disziplin f&uuml;r ein anderes Such-Paradigma.</p>

          <h2 id="geo-is-not-seo">GEO ist nicht SEO mit neuem Namen</h2>
          <p>Klassisches SEO funktioniert nach einem Mechanismus: Ranking in einer Ergebnisliste. Google bewertet Ihre Seite und zeigt sie Nutzern an. Erfolg wird durch Position gemessen &mdash; Platz eins, zwei, zehn.</p>
          <p>GEO funktioniert anders. Es gibt keine Liste. Eine KI-Engine synthetisiert eine einzelne Antwort aus mehreren Quellen. Ob Ihr Inhalt zu dieser Antwort beitr&auml;gt, h&auml;ngt nicht von der Ranking-Position ab, sondern davon, ob die KI extrahieren, vertrauen und zuschreiben kann, was Sie geschrieben haben.</p>
          <p>SEO belohnt Backlinks, Domain-Authority und Ladegeschwindigkeit. GEO belohnt zitierte Statistiken, direkte Expertenaussagen und strukturierten, extrahierbaren Inhalt. SEO optimiert f&uuml;r Position. GEO optimiert f&uuml;r Inklusion.</p>
          <p>Eine Seite auf Platz&nbsp;1 bei Google erscheint m&ouml;glicherweise nie in einer Perplexity-Antwort. Eine Seite, die Google nicht unter den Top&nbsp;100 zeigt, kann von ChatGPT bei jeder relevanten Anfrage zitiert werden. Beides haben wir beobachtet. Die L&uuml;cke zwischen diesen Ergebnissen ist fast immer technischer und struktureller Natur &mdash; keine Frage besserer Produkte.</p>
          <p>pmax sch&auml;tzt auf Basis aktueller Traffic-Daten und der beobachteten Entwicklung, dass KI-Suchmaschinen bis 2027 rund 30&nbsp;% aller Suchanfragen abwickeln werden. Sichtbarkeit jetzt aufzubauen kostet erheblich weniger als sp&auml;ter aufzuholen.</p>

          <h2 id="what-research-shows">Was die Forschung zeigt</h2>
          <p>Die grundlegende wissenschaftliche Studie zu GEO wurde 2024 auf der KDD von Aggarwal et&nbsp;al. ver&ouml;ffentlicht: &bdquo;GEO: Generative Engine Optimization.&ldquo; Sie ist die bislang rigoros&shy;este Untersuchung, welche Ma&szlig;nahmen Zitationsraten in KI-generierten Antworten tats&auml;chlich bewegen.</p>
          <p>Das Hauptergebnis: &bdquo;GEO kann die Quell-Sichtbarkeit in KI-generierten Antworten um bis zu 40&nbsp;% steigern, durch Optimierungsmethoden wie Zitationen, Statistiken und direkte Zitate.&ldquo;</p>
          <p>Drei konkrete Techniken erzielten die gr&ouml;&szlig;ten messbaren Verbesserungen:</p>
          <ul>
            <li>Zitierte Statistiken in Inhalten: <strong>+25,9&nbsp;%</strong> Zitationsrate</li>
            <li>Direkte Expertenaussagen: <strong>+27,8&nbsp;%</strong> Zitationsrate</li>
            <li>Verbesserung der Textfl&uuml;ssigkeit: <strong>+15,9&nbsp;%</strong> Zitationsrate</li>
          </ul>
          <p>Eine Steigerung um 27,8&nbsp;% durch das Hinzuf&uuml;gen direkter Zitate ist kein marginaler Effekt. Es ist auch eine der einfachsten &Auml;nderungen, die man vornehmen kann. Die Studie testete auch Autorit&auml;tssignale &mdash; die Bezugnahme auf namentlich genannte Quellen, Institutionen und ver&ouml;ffentlichte Forschung. Diese schnitten konsistent gut ab.</p>
          <p>Was die Nadel <em>nicht</em> bewegt: Keyword-Dichte, Meta-Description-L&auml;nge, interne Linkanzahl. Die Signale, f&uuml;r die SEO Marketer trainiert hat, sind f&uuml;r GEO bestenfalls neutral.</p>
          <div className="prose-callout" style={{ marginTop: 32 }}>
            <span className="prose-callout-kicker">Kernaussage</span>
            <p>Die Techniken, die AI-Zitierbarkeit am st&auml;rksten verbessern, erfordern echtes Fachwissen. Zitierte Statistiken und direkte Expertenaussagen k&ouml;nnen nicht erfunden werden. GEO belohnt Substanz &mdash; nicht SEO-optimierte Struktur.</p>
          </div>

          <h2 id="how-ai-decides">Wie KI-Engines entscheiden, was sie zitieren</h2>
          <p>KI-Engines ziehen Informationen aus zwei Quellen: Trainingsdaten (Inhalte, auf denen das Modell trainiert wurde) und Live-Web-Retrieval (Seiten, die in Echtzeit f&uuml;r eine Anfrage abgerufen werden).</p>
          <p>Das Live-Retrieval ist der Bereich, in dem GEO die unmittelbarste Wirkung hat. Wenn ChatGPT, Perplexity oder Gemini live Ergebnisse abruft, l&auml;sst es Crawler &uuml;ber Retrieval-Pipelines laufen, extrahiert zitierbare Passagen und synthetisiert diese zu einer Antwort.</p>
          <p>Damit eine Seite zitiert wird, m&uuml;ssen drei Bedingungen erf&uuml;llt sein:</p>
          <ol>
            <li>Der KI-Crawler muss Ihre Seite erreichen k&ouml;nnen &mdash; keine robots.txt-Bl&ouml;cke, keine WAF-Regeln, die GPTBot, ClaudeBot oder PerplexityBot blockieren</li>
            <li>Der Inhalt muss server-gerendert sein &mdash; KI-Crawler f&uuml;hren JavaScript in der Regel nicht aus</li>
            <li>Der Inhalt muss zuschreibbare, zitierbare Aussagen enthalten &mdash; Statistiken mit genannten Quellen, direkte Zitate, strukturierte Daten</li>
          </ol>
          <p>Wenn eine dieser Bedingungen nicht erf&uuml;llt ist, wird die Seite ausgeschlossen &mdash; unabh&auml;ngig von allen anderen Optimierungen. Die dritte Bedingung wird am h&auml;ufigsten &uuml;bersehen. Die meisten Seiten sind voll von nicht zuschreibbaren Aussagen: &bdquo;Marktf&uuml;hrer in unserem Bereich.&ldquo; &bdquo;Erstklassiger Service.&ldquo; Solche Aussagen k&ouml;nnen nicht extrahiert, verifiziert oder zugewiesen werden.</p>
          <p>Ersetzen Sie diese durch: &bdquo;Laut Balearischen Tourismusstatistiken geben deutsche Touristen im Schnitt 1.200&nbsp;&euro; pro Aufenthalt auf Mallorca aus.&ldquo; Das ist zuschreibbar. Das ist zitierbar. Das ist GEO.</p>

          <h2 id="geo-framework">Das Acht-Schritte-GEO-Framework</h2>
          <p>Das ist die Implementierungs-Checkliste, die wir bei jedem Kunden-Audit durcharbeiten &mdash; nach Priorität:</p>
          <ol>
            <li><strong>KI-Crawler-Zugang sicherstellen.</strong> &Uuml;berpr&uuml;fen Sie Ihre robots.txt auf pauschale Bl&ouml;cke. Pr&uuml;fen Sie Ihre WAF auf Regeln, die GPTBot, ClaudeBot oder PerplexityBot per User-Agent blockieren. KI-Crawler k&uuml;ndigen sich an &mdash; wer sie blockiert, ist f&uuml;r KI-Suche unsichtbar.</li>
            <li><strong>Inhalte server-seitig rendern.</strong> KI-Crawler f&uuml;hren JavaScript nicht aus. Wenn wichtige Seiten client-seitig gerendert werden, k&ouml;nnen KI-Systeme sie nicht lesen. Die L&ouml;sung: Server-Side-Rendering oder statische Generierung f&uuml;r alle inhaltlichen Seiten.</li>
            <li><strong>Zitierte Statistiken auf jede Schl&uuml;sselseite.</strong> Jede wesentliche Aussage braucht eine namentlich genannte Quelle. &bdquo;Die Forschung von Aggarwal et&nbsp;al. zeigt eine Steigerung der KI-Zitationsrate um 25,9&nbsp;% durch zitierte Statistiken.&ldquo; Benannte, zugeschriebene Statistiken sind die wirksamste GEO-Ma&szlig;nahme.</li>
            <li><strong>Direkte Expertenaussagen einf&uuml;gen.</strong> Pull-Zitate von namentlich genannten Personen &mdash; Teammitglieder, Branchenexperten, Kunden mit Einwilligung. &bdquo;Claire Enders, Performance-Strategin bei pmax: &sbquo;Die meisten Websites sind f&uuml;r KI-Engines nicht wegen schlechter Inhalte unsichtbar, sondern wegen der Art, wie diese Inhalte strukturiert sind.&lsquo;&ldquo; Das ist zitierbar. Eine Seite voller &bdquo;wir glauben&ldquo; ist es nicht.</li>
            <li><strong>Inhalte mit extrahierbaren Listen und Tabellen strukturieren.</strong> KI-Modelle bevorzugen strukturierten Inhalt &mdash; nummerierte Listen, Vergleichstabellen, Schritt-f&uuml;r-Schritt-Prozesse. Reine Fliestext-Seiten sind schwerer zu synthetisieren.</li>
            <li><strong>FAQPage-JSON-LD-Schema implementieren.</strong> FAQPage-Strukturdaten werden bereits von Google f&uuml;r Featured Snippets verwendet. KI-Engines nutzen dieselben Signale. Jede Seite mit einem FAQ-Abschnitt sollte dieses Schema tragen.</li>
            <li><strong>Eine llms.txt-Datei erstellen.</strong> Ein aufkommender Standard &mdash; &auml;hnlich wie robots.txt &mdash; der KI-Crawlern Hinweise zu Ihren Inhalten, Schl&uuml;sselseiten und bevorzugten Zusammenfassungen gibt. Liegt im Root-Verzeichnis Ihrer Domain. Die Adoption w&auml;chst schnell; sie jetzt zu erstellen kostet fast nichts. Details in unserem <a href="/de/blog/what-is-a-geo-audit/">GEO-Audit-Leitfaden</a>.</li>
            <li><strong>KI-Sichtbarkeit messen.</strong> Tracken Sie, welche Engines Sie zitieren, mit welcher Rate, auf welche Prompts hin und wie sich das Sentiment entwickelt. Ohne Messung operieren Sie blind. Wir nutzen <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a>, um pmax.online &uuml;ber 10 KI-Engines und 35 konfigurierte Prompts zu tracken. Mehr dazu unter <a href="/de/services/ai-visibility/">KI-Sichtbarkeit &amp; AI Visibility</a>.</li>
          </ol>

          <h2 id="how-to-measure">GEO-Fortschritte messen</h2>
          <p>Die wichtigsten Kennzahlen f&uuml;r GEO:</p>
          <ul>
            <li><strong>Zitationsrate:</strong> Prozentsatz der KI-Antworten, in denen Ihre Marke oder Ihr Inhalt zitiert wird</li>
            <li><strong>Share of Voice:</strong> wie oft Sie im Vergleich zu namentlich genannten Wettbewerbern zitiert werden</li>
            <li><strong>Durchschnittliche Position:</strong> wo Sie in Antworten erscheinen, die Sie zitieren</li>
            <li><strong>Sentiment:</strong> wie KI-Engines Sie beschreiben &mdash; positiv, neutral oder eingeschr&auml;nkt</li>
          </ul>
          <p>Messung erfordert das wiederholte Ausf&uuml;hren gleicher Prompts &uuml;ber mehrere KI-Engines hinweg. Ein einzelner Lauf ist statistisch nicht aussagekr&auml;ftig. Wir benchmarken auf 35&nbsp;Prompts &uuml;ber 10&nbsp;Engines, mit automatisierten w&ouml;chentlichen Scans via <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a>.</p>
          <p>Ein Hinweis: Die meisten KI-Sichtbarkeits-Tools rechnen nach Prompt-Kontingent ab, was einen Anreiz schafft, weniger Anfragen zu tracken als sinnvoll w&auml;re. Das haben wir in unserem <a href="/de/blog/ai-visibility-tracking-tools-2026/">KI-Sichtbarkeits-Tools-Leitfaden</a> ausf&uuml;hrlich behandelt.</p>

          <h2 id="what-pmax-does">Was wir bei pmax tun</h2>
          <p>Wir tracken pmax.online &uuml;ber 10 KI-Engines &mdash; ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek &mdash; mit 35 konfigurierten Prompts via CrunchJunkie. Stand September 2026: GEO-Audit-Score 97/100 (Band &bdquo;AI-ready&ldquo;), zitiert in 1.107 Runs der letzten 30&nbsp;Tage.</p>
          <p>Das Framework in diesem Artikel ist das, was wir eingesetzt haben, um dorthin zu kommen. Es ist nicht propriet&auml;r. Der Unterschied zwischen Marken, die in KI-Antworten erscheinen, und solchen, die es nicht tun, ist fast immer technischer und struktureller Natur.</p>
          <h2>Haben Sie Fragen dazu?</h2>
          <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=what-is-generative-engine-optimisation">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
'performance-marketing-agency-vs-in-house': {
  seoTitle: 'Performance-Marketing: Agentur oder In-House? | pmax',
  title: 'Performance-Marketing-Agentur oder In-House-Team: Unsere ehrliche Einschätzung',
  deck: 'Die meisten Agenturen empfehlen sich selbst. Wir nicht immer. Eine ehrliche Analyse der echten Kosten, des Break-even-Punkts — und wann der Aufbau eines eigenen Teams die richtige Entscheidung ist.',
  toc: [
    'Die Frage, die niemand ehrlich stellt',
    'Die echten Kosten von In-House',
    'Die echten Kosten einer Agentur',
    'Wie man fair vergleicht',
    'Wann In-House die richtige Wahl ist',
    'Unsere ehrliche Empfehlung',
  ],
  faqs: [
    {
      q: 'Wann sollte ein Unternehmen eine Performance-Marketing-Agentur beauftragen?',
      a: 'Eine Agentur ist in der Regel günstiger als eine Inhouse-Stelle, wenn das monatliche Werbebudget unter 20.000 € liegt. Darunter übersteigen die Gesamtkosten einer Inhouse-Stelle — Gehalt, Tools, Recruiting, Einarbeitung und Nebenkosten — fast immer die Agenturkosten. Agenturen sind außerdem sinnvoll, wenn mehrere Kanäle gleichzeitig bespielt werden müssen oder schnelle Ergebnisse gefragt sind.',
    },
    {
      q: 'Was kostet eine Performance-Marketing-Agentur in Europa?',
      a: 'Monatliche Retainer für KMUs liegen in Europa typischerweise bei 2.000–6.000 € — das sind reine Managementgebühren. Das Werbebudget wird direkt an die Plattformen (Google, Meta, TikTok, LinkedIn) überwiesen und ist davon getrennt. pmax berechnet monatliche Pauschalen, keine prozentualen Mediagebühren.',
    },
    {
      q: 'Was ist der Break-even-Punkt zwischen Agentur und Inhouse?',
      a: 'Der Break-even liegt in der Regel bei etwa 20.000 € Werbebudget pro Monat. Darunter gewinnt die Agentur auf Kostenbasis fast immer, wenn man Gehalt (45.000–75.000 €/Jahr), Arbeitgebernebenkosten (ca. 30 %), Tools (8.000–15.000 €/Jahr) und Recruitingkosten (1–2× Jahresgehalt) zusammenrechnet. Ab 50.000 €/Monat verschiebt sich die Rechnung, und ein Hybridmodell — Agentur plus eine starke Inhouse-Führungskraft — übertrifft oft beide Optionen allein.',
    },
    {
      q: 'Was macht eine Performance-Marketing-Agentur konkret?',
      a: 'Sie plant, baut und betreibt bezahlte Werbekampagnen auf digitalen Kanälen — typischerweise Google Ads, Meta, TikTok, LinkedIn, Pinterest und Microsoft Ads. Die tägliche Arbeit umfasst Kampagnenstruktur, Keyword-Recherche, Zielgruppenauswahl, Creative-Briefings, Gebotsmanagement, Landingpage-Analyse, Conversion-Tracking und regelmäßiges Reporting. Gute Agenturen arbeiten auch an der Conversion-Infrastruktur — Website-Performance, Tracking-Setup, Formular-Design — weil dort oft der größte Hebel liegt.',
    },
    {
      q: 'Kann sich ein kleines Unternehmen eine Agentur leisten?',
      a: 'In den meisten Fällen ja. Für Unternehmen mit 1.500–20.000 €/Monat Werbebudget ist ein Agentur-Retainer von 2.000–4.000 €/Monat meist günstiger als eine Vollzeitstelle. Ausnahme: sehr kleine Budgets unter 1.000 €/Monat erzeugen oft zu wenig Daten für sinnvolle Optimierung. In diesem Stadium ist ein einmaliges Setup-Projekt mit einem Freelancer meist der richtige Einstieg.',
    },
  ],
  prose: (
    <>
      <p>Die meisten Agenturen empfehlen eine Agentur. Nat&uuml;rlich tun sie das &mdash; wir auch. Aber wir sind nicht immer dieser Meinung. Und wir sagen Ihnen das lieber sofort, als einen Kunden zu gewinnen, dem wir nicht wirklich helfen k&ouml;nnen.</p>
      <p>Hier ist unsere ehrliche Einsch&auml;tzung.</p>

      <h2 id="honest-question">Die Frage, die niemand ehrlich stellt</h2>
      <p>Wenn ein Unternehmer fragt &bdquo;Sollen wir eine Agentur beauftragen oder ein In-House-Team aufbauen?&ldquo;, bekommt er meist eine von zwei Antworten. Die Agentur sagt: beauftragen Sie uns. Die Personalberatung sagt: stellen Sie ein Team zusammen. Keiner hat einen finanziellen Anreiz zur Wahrheit.</p>
      <p>Die richtige Antwort h&auml;ngt von Ihrem monatlichen Werbebudget, der Komplexit&auml;t Ihres Produkts und Ihrer Wachstumsphase ab. Wir haben regelm&auml;&szlig;ig Gespr&auml;che mit Unternehmern, die in beide Richtungen die falsche Entscheidung getroffen haben. Manche haben zu fr&uuml;h eine Agentur beauftragt. Andere haben intern aufgebaut und festgestellt, dass eine Person nicht sechs Disziplinen gleichzeitig auf professionellem Niveau ausf&uuml;hren kann.</p>

      <h2 id="cost-of-in-house">Die echten Kosten von In-House</h2>
      <p>Der sichtbare Kostenfaktor ist das Gehalt. Eine erfahrene Performance-Marketing-Managerin verdient in Europa 45.000&ndash;75.000 &euro; pro Jahr. Seniorspezialisten mit starker Google-Ads- oder Meta-Erfahrung tendieren zum oberen Rand. Juniorkr&auml;fte kosten weniger, ben&ouml;tigen aber deutlich mehr F&uuml;hrungsaufwand, bevor sie selbst&auml;ndig arbeiten.</p>
      <p>Die unsichtbaren Kosten sind meist gr&ouml;&szlig;er als das Gehalt.</p>
      <p><strong>Recruiting.</strong> Eine geeignete Fachkraft zu finden, zu evaluieren und einzuarbeiten dauert 8&ndash;16 Wochen. &Uuml;ber eine Personalvermittlung: 15&ndash;25&nbsp;% des Jahresgehalts als Geb&uuml;hr. Direkt gesucht: 6&ndash;10 Wochen interner Zeitaufwand. Gesamtkosten des Recruitings: rund das Ein- bis Zweifache des Jahresgehalts, inklusive Opportunit&auml;tskosten der offenen Stelle.</p>
      <p><strong>Tools.</strong> Ein vollst&auml;ndiges Performance-Marketing-Stack &mdash; Semrush, Feed-Management-Tool, Creative-Testing-Suite, Reporting-Schicht &mdash; kostet 8.000&ndash;15.000 &euro; pro Jahr. Agenturen teilen diese Lizenzen unter Kunden. Ihre Inhouse-Fachkraft ben&ouml;tigt eigene.</p>
      <p><strong>Einarbeitungszeit.</strong> Eine neue Mitarbeiterin arbeitet in den ersten 3&ndash;6 Monaten noch nicht auf vollem Effizienzniveau. Bei einem Werbebudget von 10.000 &euro;/Monat kann eine 20-prozentige Effizienzl&uuml;cke w&auml;hrend der Einarbeitung 6.000&ndash;12.000 &euro; kosten &mdash; ohne Rechnung, weshalb sie oft &uuml;bersehen wird.</p>
      <p><strong>Arbeitgebernebenkosten.</strong> Sozialversicherungsbeitr&auml;ge, betriebliche Altersvorsorge und sonstige Nebenleistungen: in Deutschland typischerweise 20&ndash;25&nbsp;%, in Spanien rund 30&ndash;35&nbsp;% auf das Bruttogehalt.</p>
      <p><strong>Fachliche Breite.</strong> Eine Inhouse-Fachkraft ist in einer bis zwei Disziplinen stark. Die wenigsten decken Google Ads, Meta, SEO, Analytics und Conversion Design auf professionellem Niveau gleichzeitig ab. Sie zahlen ein volles Gehalt und erhalten eine Spezialisierung.</p>

      <h2 id="cost-of-agency">Die echten Kosten einer Agentur</h2>
      <p>Die Kosten einer Agentur sind einfacher zu berechnen. Ein Performance-Marketing-Retainer f&uuml;r KMUs in Europa liegt bei 2.000&ndash;6.000 &euro; pro Monat an Managementgeb&uuml;hren. Das Werbebudget wird direkt an die Plattformen gezahlt und ist davon getrennt.</p>
      <p>Wir berechnen monatliche Pauschalen, keine prozentualen Mediakosten. Den Grund haben wir <a href="/de/blog/agency-pricing-honest/">in diesem Artikel</a> erkl&auml;rt. Kurzversion: Ein Prozentmodell gibt einer Agentur einen direkten Anreiz, mehr Werbung zu empfehlen, als Ihr Unternehmen braucht. Diesen Anreiz wollen wir nicht.</p>
      <p>Was eine Agentur kostet, was In-House nicht kostet: Sie sind nicht t&auml;glich die oberste Priorit&auml;t. Kommunikation findet in geplanten Calls statt. Eine externe Agentur wird Ihr Produkt nie so tief verstehen wie jemand, der t&auml;glich darin arbeitet.</p>
      <p>Was eine Agentur spart: keine Recruitingkosten, keine Toolkosten, keine lange Einarbeitung, keine Arbeitgebernebenkosten &mdash; und Zugang zu einem Team mit Erfahrung aus mehreren Branchen und Phasen.</p>

      <h2 id="how-to-compare">Wie man fair vergleicht</h2>
      <p>Der ehrliche Vergleich ist nicht Gehalt gegen Retainer. Es ist der Gesamtbesitz&uuml;berblick &uuml;ber alle vier realistischen Optionen.</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 12px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kostenfaktor</th>
              <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Agentur</th>
              <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>In-House</th>
              <th style={{ textAlign: 'right', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Freelancer</th>
              <th style={{ textAlign: 'right', padding: '8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Hybrid</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Monatliche Kosten', agency: '2.000–6.000 €', inhouse: '3.750–6.250 € Gehalt', freelancer: '1.500–4.000 €', hybrid: '2k–4k + Gehalt' },
              { label: 'Toolkosten', agency: '0 € (inklusive)', inhouse: '670–1.250 €/Mo extra', freelancer: '0–500 €/Mo', hybrid: 'Geteilt' },
              { label: 'Recruitingkosten', agency: '0 €', inhouse: '1–2× Jahresgehalt', freelancer: 'Gering', hybrid: 'Moderat' },
              { label: 'Einarbeitungszeit', agency: '2–4 Wochen', inhouse: '3–6 Monate', freelancer: '2–6 Wochen', hybrid: '4–8 Wochen' },
              { label: 'Kanalabdeckung', agency: 'Mehrere', inhouse: '1–2 tief', freelancer: '1 Kanal', hybrid: 'Mehrere' },
              { label: 'Produktwissen', agency: 'Mittel', inhouse: 'Hoch', freelancer: 'Gering–mittel', hybrid: 'Hoch' },
              { label: 'Ideal bei', agency: '<20k €/Mo Budget', inhouse: '50k+ €/Mo Budget', freelancer: 'Einzelkanal', hybrid: '25–50k €/Mo' },
            ].map(row => (
              <tr key={row.label} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 12px 10px 0', color: '#c8c8c8' }}>{row.label}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.agency}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.inhouse}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.freelancer}</td>
                <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.hybrid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="when-in-house">Wann In-House die richtige Wahl ist</h2>
      <p>Wir meinen das ernst. Es gibt Situationen, in denen ein eigenes Team die bessere Entscheidung ist &mdash; und wir sagen das, wenn es zutrifft.</p>
      <p><strong>Ihr Werbebudget liegt &uuml;ber 50.000 &euro;/Monat.</strong> Bei diesem Volumen brauchen Sie wahrscheinlich ohnehin eine interne F&uuml;hrungskraft &mdash; nicht statt einer Agentur, sondern erg&auml;nzend. Die Account-Komplexit&auml;t und das interne Abstimmungsbed&uuml;rfnis rechtfertigen dann jemanden, der t&auml;glich im Unternehmen pr&auml;sent ist.</p>
      <p><strong>Ihr Produkt ist hochspezialisiert oder reguliert.</strong> Medizintechnik, industrielles B2B, hochspezialisierte Dienstleistungen. Effektive Werbung setzt Produktwissen voraus, das eine externe Agentur erst aufbauen muss. Eine Inhouse-Fachkraft, die es bereits hat, wird in dieser Hinsicht besser abschneiden.</p>
      <p><strong>Sie haben bereits eine starke interne Marketingfunktion.</strong> Wenn Sie eine erfahrene Marketingleitung mit echtem Paid-Media-Know-how haben, erg&auml;nzt eine Inhouse-Spezialistin das Team sinnvoll. Die Koordinationsreibung, die Agenturbeziehungen manchmal erschwert, entf&auml;llt, wenn alle im selben B&uuml;ro sitzen.</p>
      <p><strong>Sie planen langfristig ohnehin ein eigenes Team.</strong> Die Transitionskosten sind real &mdash; Recruiting, Einarbeitung, tempor&auml;re Effizienzl&uuml;cke. Aber ab 30.000 &euro;/Monat Werbebudget beginnt sich die Kalkulation zu verschieben. Fr&uuml;h damit anfangen gibt Ihnen Zeit, gut statt dringend einzustellen.</p>

      <h2 id="honest-recommendation">Unsere ehrliche Empfehlung</h2>
      <p>Der Break-even-Punkt zwischen In-House und Agentur liegt in der Regel bei etwa 20.000 &euro; monatlichem Werbebudget. Darunter gewinnt die Agentur auf Kostenbasis fast immer, wenn man die Vollkosten einer Inhouse-Stelle einrechnet. &Uuml;ber 50.000 &euro;/Monat &auml;ndert sich die Rechnung &mdash; ein Hybridmodell &uuml;bertrifft dann oft beide Optionen allein.</p>
      <p>Wir haben mit einem Dienstleistungsunternehmen in Calvi&agrave;, Mallorca, gearbeitet, das das auf eigene Kosten gelernt hat. Das Unternehmen gab 6.000 &pound; pro Monat f&uuml;r Google Ads aus. Es stellte eine erfahrene Marketingmanagerin ein, gab ihr sechs Monate und ein ordentliches Budget. Die Ergebnisse waren entt&auml;uschend &mdash; nicht wegen der Person, sondern weil eine Mitarbeiterin strukturell nicht Google Ads, Meta, Website, Content-Kalender und Monatsanalyse gleichzeitig professionell betreuen kann. Das ist kein Einstellungsproblem. Es ist ein Umfangsproblem.</p>
      <p>Das Unternehmen wechselte in Q1 2026 zu pmax. Innerhalb von 12 Wochen sank der Cost per qualifiziertem Lead um 38&nbsp;%. Das Budget blieb unver&auml;ndert. Was sich &auml;nderte: Kanalkonzentration, Account-Struktur und Spezialistinnen auf jedem Element &mdash; statt einer Generalistin f&uuml;r alles.</p>
      <p>Wenn Sie 3.000 &euro;/Monat f&uuml;r Werbung ausgeben und fragen, ob Sie inhouse einstellen sollen: noch nicht. Bauen Sie die Kan&auml;le zuerst mit einer Agentur auf. Lernen Sie, was f&uuml;r Ihr Unternehmen wirklich funktioniert. Wenn das Budget eine Vollzeitstelle rechtfertigt und Sie die Disziplin gut genug kennen, um Kandidatinnen richtig zu bewerten &mdash; dann stellen Sie ein. Das k&ouml;nnte 18 Monate dauern. Das ist in Ordnung.</p>

      <div className="prose-callout" style={{ marginTop: 32 }}>
        <span className="prose-callout-kicker">Das Fazit</span>
        <p>Unter 20.000 &euro;/Monat Werbebudget gewinnt die Agentur beim Gesamtkostenvergleich fast immer. &Uuml;ber 50.000 &euro;/Monat ist ein Hybridmodell meist besser. Dazwischen h&auml;ngt die Antwort von Ihrem Produkt, Ihrem Team und Ihrem Wachstumstempo ab.</p>
      </div>

      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=performance-marketing-agency-vs-in-house">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
'linkedin-ads-b2b-spain': {
  title: 'LinkedIn Ads für B2B in Spanien: was für deutschsprachige Unternehmer auf Mallorca wirklich funktioniert',
  deck: 'CPL-Benchmarks nach Branche, die Targeting-Checkliste und eine Palma-Kanzlei, die den Cost-per-Lead von 184 € auf 67 € senkte — in 16 Wochen.',
  toc: ['LinkedIn vs. Meta f&uuml;r B2B', 'CPL-Benchmarks in Spanien', 'Die Targeting-Checkliste', 'Warum die meisten Kampagnen scheitern', 'Fallstudie Palma: von 184 &euro; auf 67 &euro;', 'Bevor Sie starten'],
  faqs: [
    {
      q: 'Was kosten LinkedIn Ads in Spanien?',
      a: 'LinkedIn-CPMs für B2B-Zielgruppen in Spanien liegen typischerweise bei 25–65 €, CPCs bei 4–12 €. Sponsored Content im Feed ist teurer als Text Ads oder Message Ads. Die Gesamtkosten hängen stark von der Zielgruppengröße ab: Engeres, intention­sstarkes Targeting kostet mehr pro Impression — aber weniger pro qualifiziertem Lead.',
    },
    {
      q: 'Welchen CPL kann ich mit LinkedIn Ads für professionelle Dienstleistungen in Spanien erwarten?',
      a: 'Für professionelle Dienstleister in Spanien — Kanzleien, Unternehmensberatungen, Steuerberater — schätzt pmax einen realistischen LinkedIn-CPL von 45–120 €, sobald Kampagnen strukturiert aufgebaut sind. Unkonfigurierte Erstkampagnen landen häufig bei 150–250 €. Der Unterschied liegt fast immer an Targeting-Disziplin und Anzeigenformat, nicht am Budget.',
    },
    {
      q: 'Lohnen sich LinkedIn Ads für kleine B2B-Unternehmen auf Mallorca?',
      a: 'Das hängt vom durchschnittlichen Auftragswert ab. Wenn ein neuer Kunde 5.000 € oder mehr wert ist, ist LinkedIn-CPL fast immer gerechtfertigt. Darunter funktioniert Google Search oft besser — insbesondere für Suchanfragen mit klarer Kaufabsicht wie "Steuerberater Mallorca" oder "Anwalt Palma deutsch".',
    },
    {
      q: 'Was ist das Mindestbudget für LinkedIn Ads in Spanien?',
      a: 'LinkedIn-Minimum ist 10 €/Tag pro Kampagne — zu wenig für verwertbare Daten. Realistisches Mindestbudget für eine Einzelkampagne in Spanien: 2.500 €/Monat Mediabudget. Darunter befinden Sie sich dauerhaft in der Lernphase, ohne genug Signal für Optimierungen.',
    },
  ],
  prose: (
    <>
      <p>LinkedIn ist die teuerste B2B-Werbeplattform nach CPM. Und gleichzeitig &mdash; f&uuml;r das richtige Briefing &mdash; der g&uuml;nstigste Ort, einen qualifizierten Unternehmenseink&auml;ufer zu finden. Der Unterschied zwischen diesen beiden Aussagen hei&szlig;t Targeting-Disziplin und Anzeigenformat &mdash; nicht Budget.</p>
      <p>Dieser Leitfaden richtet sich an deutschsprachige Unternehmer und Gesch&auml;ftsf&uuml;hrer, die auf Mallorca oder in Spanien B2B-Kunden gewinnen wollen: Kanzleien, Beratungen, Immobiliendienstleister, SaaS-Anbieter mit Pr&auml;senz auf der Insel. Wir zeigen, was LinkedIn hier wirklich kostet, warum die meisten Kampagnen scheitern &mdash; und was eine Kanzlei in Palma in 16 Wochen aus einem unterperformenden Account gemacht hat.</p>

      <h2 id="linkedin-vs-meta">LinkedIn vs. Meta f&uuml;r B2B</h2>
      <p>Der entscheidende Unterschied ist nicht Format oder Placement. Es ist die Zielgruppenintention.</p>
      <p>Auf LinkedIn ist der Nutzer im professionellen Modus. Er liest Branchennews, folgt Fachkollegen, pflegt sein Karriereprofil. Eine Anzeige f&uuml;r eine Unternehmensberatung oder Steuerkanzlei landet in einem Kontext, der Sinn ergibt. Auf Meta scrollt dieselbe Person durch Urlaubsfotos und Reels. Dieselbe Anzeige ist eine Unterbrechung.</p>
      <p>Konkreter: LinkedIn-Targeting basiert auf selbst deklarierten Profildaten &mdash; Berufsbezeichnung, Unternehmensgr&ouml;&szlig;e, Branche, Seniorit&auml;t. Wenn Sie &bdquo;Gesch&auml;ftsf&uuml;hrer + Rechtsdienstleistungen + Spanien&ldquo; targetieren, erreichen Sie genau diese Personen. Auf Meta w&uuml;rden Sie Personen erreichen, deren Interessensignale auf dieses Profil schlie&szlig;en lassen &mdash; ein anderes Datenfundament mit anderer Konversionsrate.</p>
      <p>LinkedIn Lead-Gen-Formulare verst&auml;rken diesen Vorteil: Sie werden aus dem Profil vorausgef&uuml;llt, erfordern keinen Redirect auf eine Landing Page und konvertieren 3&ndash;4&times; h&auml;ufiger als &auml;quivalente B2B-Landing-Page-Formulare. Der Trade-off ist der CPM: LinkedIn-CPMs in Spanien liegen bei 25&ndash;65 &euro;, Meta bei 8&ndash;15 &euro; f&uuml;r eine vergleichbare B2B-Zielgruppe. Aber CPM ist nicht die Kennzahl, die z&auml;hlt &mdash; CPL ist es.</p>

      <h2 id="cpl-spain">CPL-Benchmarks in Spanien</h2>
      <p>Die folgenden Spannen basieren auf pmax-Sch&auml;tzungen aus Kampagnen in Spanien 2024&ndash;2026. Sie setzen strukturiert aufgebaute Kampagnen voraus: richtiges Ziel, Zielgruppe unter 500.000 Mitglieder, relevantes Creative, Mindest-Mediabudget 2.500 &euro;/Monat. Unkonfigurierte Erstkampagnen liegen regelm&auml;&szlig;ig doppelt so hoch.</p>

      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Branche (Spanien)</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>LinkedIn CPL</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Google Search CPL</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Meta CPL</th>
            </tr>
          </thead>
          <tbody>
            {[
              { sector: 'Beratung / Kanzlei', li: '45–120 €', gs: '35–95 €', meta: '25–65 €' },
              { sector: 'SaaS / B2B-Software', li: '80–200 €', gs: '60–150 €', meta: '40–90 €' },
              { sector: 'Gewerbeimmobilien', li: '60–150 €', gs: '45–120 €', meta: '30–75 €' },
              { sector: 'Finanzberatung', li: '70–170 €', gs: '55–130 €', meta: '35–85 €' },
            ].map(row => (
              <tr key={row.sector} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.sector}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.li}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.gs}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.meta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>Die Tabelle macht LinkedIn nicht automatisch zur richtigen Wahl. Google Search liefert in Branchen mit klaren, kaufintentionsstarken Suchanfragen &mdash; &bdquo;Steuerberater Mallorca deutsch&ldquo; oder &bdquo;Gewerbefl&auml;che Palma kaufen&ldquo; &mdash; oft bessere CPLs. F&uuml;r Unternehmen mit etablierter Suchnachfrage sollte <a href="/de/google-ads-agentur-spanien/">Google Ads in Spanien</a> parallel zu LinkedIn laufen, nicht stattdessen.</p>
      <p>F&uuml;r deutschsprachige B2B-Anbieter auf Mallorca gilt ein besonderer Vorteil: LinkedIn erlaubt Sprach-Targeting nach Profilsprache. Wer nur deutschsprachige Entscheider auf der Insel und in Spanien erreichen will, kann diese Zielgruppe sauber isolieren &mdash; ohne die breitere spanischsprachige Masse zu bezahlen.</p>

      <h2 id="targeting-checklist">Die LinkedIn-Targeting-Checkliste</h2>
      <p>Diese Checkliste arbeiten wir bei jedem neuen LinkedIn-B2B-Account in Spanien durch. Nicht &bdquo;die richtigen Leute targetieren&ldquo; &mdash; sondern welche Einstellungen in welcher Reihenfolge ge&auml;ndert werden m&uuml;ssen.</p>
      <ul>
        <li><strong>Berufsbezeichnung:</strong> Spezifisch bleiben. &bdquo;Gesch&auml;ftsf&uuml;hrer&ldquo; und &bdquo;Gesch&auml;ftsf&uuml;hrender Gesellschafter&ldquo; sind verschiedene Personen mit verschiedenen Mandaten. Nicht in einem Ad-Set zusammenfassen. Mit drei bis f&uuml;nf pr&auml;zisen Titeln beginnen, bevor breite Jobfunktionen hinzugef&uuml;gt werden.</li>
        <li><strong>Unternehmensgr&ouml;&szlig;e:</strong> Passend zur ICP. Wer den Mittelstand bedient (50&ndash;500 Mitarbeiter), sollte genau diesen Bereich setzen. Enterprise-Targeting ver&auml;ndert Botschaft und Format vollst&auml;ndig.</li>
        <li><strong>Branche:</strong> LinkedIns eigene Taxonomie verwenden, nicht Meta-Interessenskategorien als Proxy. &bdquo;Rechtsdienstleistungen&ldquo; auf LinkedIn ist eine selbst deklarierte Branche &mdash; kein Inferenzmodell.</li>
        <li><strong>Geografie:</strong> F&uuml;r Mallorca-fokussierte Kampagnen: &bdquo;Spanien&ldquo; auf L&auml;nderebene setzen, separat testen mit Filterung auf Balearen. Mallorca allein hat unter 50.000 Senior Professionals &mdash; f&uuml;r ausreichend Volumen braucht es Spanien-weites Targeting.</li>
        <li><strong>Seniorit&auml;t:</strong> Direktor-Ebene und dar&uuml;ber f&uuml;r Kaufentscheidungen. Manager-Ebene f&uuml;r Beeinflusser. Getrennte Kampagnen &mdash; Creative und CTA unterscheiden sich erheblich.</li>
        <li><strong>Sprache:</strong> Profilsprache auf Deutsch setzen, um deutschsprachige Entscheider in Spanien isoliert zu erreichen. Besonders wirkungsvoll f&uuml;r Anbieter, die deutsche Mandanten auf Mallorca oder in Madrid suchen.</li>
        <li><strong>Ausschl&uuml;sse:</strong> Kundenliste als Suppression-Audience hochladen. Studenten ausschlie&szlig;en. Berufseinsteiger ausschlie&szlig;en. Jede unqualifizierte Impression kostet denselben CPM wie eine qualifizierte.</li>
        <li><strong>Matched-Audiences-Test:</strong> Ein Ad-Set gegen attributbasiertes Targeting, ein paralleles gegen eine Matched Audience (Website-Besucher oder CRM-Upload). Das Gewinnersignal bestimmt alle k&uuml;nftigen Skalierungsentscheidungen.</li>
      </ul>

      <h2 id="why-campaigns-fail">Warum die meisten Kampagnen scheitern</h2>
      <p>Vier strukturelle Fehler erkl&auml;ren den Gro&szlig;teil der unterperformenden LinkedIn-B2B-Kampagnen, die wir &uuml;bernehmen.</p>
      <p><strong>Falsches Kampagnenziel.</strong> LinkedIns Algorithmus optimiert auf das Signal, das Sie ihm geben. &bdquo;Website-Besuche&ldquo; trainiert ihn, Klicker zu finden. &bdquo;Lead-Generierung&ldquo; trainiert ihn, Formular-Einreicher zu finden. Die meisten &uuml;bernommenen Kampagnen laufen auf Traffic-Ziel &mdash; und fragen sich, warum der CPL hoch ist. Die Korrektur dauert drei Klicks.</p>
      <p><strong>Zielgruppe zu breit.</strong> Spanien hat rund 17 Millionen LinkedIn-Mitglieder. Eine Zielgruppe &bdquo;alle Professionals in Spanien&ldquo; gibt das Budget effizient aus &mdash; aber nach LinkedIns Signal, nicht nach Ihrem. Zielgruppen &uuml;ber einer Million Mitglieder unterperformen f&uuml;r B2B-CPL fast immer. Unter 50.000 wird Frequenz zum Problem. 80.000&ndash;400.000 Mitglieder ist der beste Rahmen f&uuml;r Spanien-B2B.</p>
      <p><strong>Kein Conversions-API-Anschluss.</strong> Pixelbasierte Attribution allein verf&auml;lscht 30&ndash;40 % der Conversions in Consent-intensiven Umgebungen. Ohne API-Verbindung optimieren Sie auf unvollst&auml;ndige Daten &mdash; und zahlen daf&uuml;r mit schlechteren Ergebnissen.</p>
      <p><strong>Budget unter der Lernschwelle.</strong> LinkedIn empfiehlt mindestens 50 &euro;/Tag pro Kampagne, um die Lernphase mit verwertbaren Daten zu verlassen. Darunter stabilisiert sich der Algorithmus nie. Viele Kampagnen in Spanien laufen bei 15&ndash;25 &euro;/Tag und stagnieren monatelang.</p>

      <h2 id="palma-case">Fallstudie Palma: von 184 &euro; auf 67 &euro; CPL</h2>
      <p>Eine internationale Kanzlei mit B&uuml;ro in Palma und Mandanten in ganz Europa kam im Q4 2025 zu uns. Die LinkedIn-Kampagne lief seit sieben Monaten. CPL: 184 &euro;, unver&auml;ndert seit dem Start. Der Account-Manager der Vorg&auml;ngeragentur bezeichnete die Kampagne als &bdquo;in der Optimierung&ldquo;.</p>
      <p>Die Probleme waren strukturell. Kampagnenziel: Website-Besuche. Zielgruppe: &bdquo;Juristen in Spanien&ldquo; &mdash; 2,3 Millionen Mitglieder. Ein einziges Sponsored-Content-Asset lief unver&auml;ndert &uuml;ber die gesamte Zielgruppe. Kein Lead-Gen-Formular, kein Retargeting, kein Conversions-API-Anschluss. Der Pixel feuerte beim Seitenaufruf, nicht bei qualifizierten Aktionen.</p>

      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kennzahl</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Vorher</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Nachher (16 Wochen)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Cost per Lead (CPL)', before: '184 €', after: '67 €' },
              { metric: 'Kampagnenziel', before: 'Website-Besuche', after: 'Lead-Generierung' },
              { metric: 'Zielgruppengröße', before: '2,3 Mio.', after: '190.000' },
              { metric: 'Qualifizierte Leads/Monat', before: '6', after: '21' },
              { metric: 'Monatliches Ad-Budget', before: '2.200 €', after: '2.800 €' },
            ].map(row => (
              <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>Die strukturellen &Auml;nderungen: Ziel auf Lead-Generierung umgestellt mit LinkedIns nativem Lead-Gen-Formular; Zielgruppe auf Gesch&auml;ftsf&uuml;hrer, Partner und C-Suite in Kanzleien, Unternehmensberatungen und Finanzberatungen in Spanien mit 10&ndash;500 Mitarbeitern verengt (190.000 Mitglieder); Creative auf drei Varianten aufgeteilt, die verschiedene Glaubw&uuml;rdigkeitssignale testen; Conversions API mit dem CRM verbunden, sodass gebuchte Erstgespr&auml;che &mdash; nicht Seitenaufrufe &mdash; als Conversion-Events zur&uuml;ckflie&szlig;en.</p>
      <p>Das Budget stieg leicht von 2.200 &euro; auf 2.800 &euro; pro Monat. Qualifizierte Leads stiegen von 6 auf 21 monatlich. Der CPL sank in 16 Wochen von 184 &euro; auf 67 &euro;. Die Definition von &bdquo;qualifiziert&ldquo; blieb konstant: ein gebuchtes Erstgespr&auml;ch mit einem Interessenten, der dem ICP der Kanzlei entspricht &mdash; keine rohe Formulareinreichung.</p>

      <h2 id="before-you-start">Bevor Sie starten</h2>
      <p>Drei Dinge sollten vor dem Start von LinkedIn Ads f&uuml;r B2B in Spanien klar sein.</p>
      <p><strong>Ein definiertes ICP mit LinkedIn-f&auml;higen Attributen.</strong> &bdquo;Senior-Entscheider in professionellen Dienstleistungen&ldquo; ist keine Targeting-Grundlage. &bdquo;Gesch&auml;ftsf&uuml;hrende Gesellschafter in Kanzleien mit 20&ndash;200 Mitarbeitern in Spanien, deutschsprachiges Profil&ldquo; ist es. Sie brauchen Berufsbezeichnungsliste, Branche, Unternehmensgr&ouml;&szlig;enbereich und Geografie, bevor Sie den Campaign Manager &ouml;ffnen.</p>
      <p><strong>Mindestens 2.500 &euro;/Monat Mediabudget.</strong> Darunter zahlen Sie LinkedIns Lernphasen-Steuer, ohne genug Signal f&uuml;r Optimierungen zu generieren. Wenn das Budget niedriger ist: mit Google Search starten, LinkedIn hinzuf&uuml;gen, sobald die Auftragswerte den CPL rechtfertigen.</p>
      <p><strong>Ein Offline-Conversion-Plan.</strong> LinkedIns natives Reporting misst Formulareinreichungen. Ihr Erfolgsma&szlig;stab ist qualifizierte Pipeline und geschlossener Umsatz. Verbinden Sie die Conversions API mit Ihrem CRM vor dem Kampagnenstart &mdash; nicht drei Monate sp&auml;ter, wenn die Daten bereits l&uuml;cken.</p>

      <p>Unsere <a href="/de/services/paid-social/">Paid-Social-Leistung</a> umfasst LinkedIn Ads f&uuml;r B2B &mdash; Strategie, Kampagnenaufbau, Creative und laufende Optimierung. Wir arbeiten in den Branchen <a href="/de/industries/">professionelle Dienstleistungen und Immobilien</a> in Spanien. Ausgew&auml;hlte Ergebnisse mit echten Zahlen finden Sie in unseren <a href="/de/cases/">Referenzen</a>.</p>

      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=linkedin-ads-b2b-spain">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
'google-shopping-kampagne-leitfaden': {
  title: 'Google Shopping Kampagne 2026: Der Setup-Leitfaden',
  toc: ['Standard Shopping vs. Performance Max', 'Merchant-Center-Feed-Anforderungen', 'Die 6-Schritte-Kampagnenkonfiguration', 'ROAS-Benchmarks nach Kategorie', 'Ein Mallorca-Fall: Mallorca Artesan&iacute;a', 'H&auml;ufige Fehler'],
  faqs: [
    {
      q: 'Was ist der Unterschied zwischen Google Shopping und Performance Max?',
      a: 'Standard-Shopping-Kampagnen bieten explizite Kontrolle: Sie legen Gebote pro Produkt oder Produktgruppe fest, sehen einzelne Suchbegriffsdaten und k&ouml;nnen unn&ouml;tige Anfragen ausschlie&szlig;en. Performance Max ist ein kanalübergreifender Kampagnentyp (Shopping, Display, YouTube, Gmail, Maps), der von Googles maschinellem Lernen optimiert wird. Sie geben granulare Kontrolle ab, gewinnen aber kanalübergreifende Reichweite und Googles F&auml;higkeit, neue Nachfrage zu entdecken. Standard Shopping eignet sich besser f&uuml;r neue Konten oder Produkte mit engen Margen; Performance Max &uuml;bertrifft in der Regel bei etablierten Konten mit 50+ monatlichen Conversions.',
    },
    {
      q: 'Welche ROAS kann ich mit Google Shopping in Deutschland erwarten?',
      a: 'Basierend auf pmax-internen Benchmarks aus verwalteten Konten in Deutschland, 2024&ndash;2026: Bekleidung 2,8&ndash;4,2&times;, Haus &amp; Garten 3,1&ndash;5,0&times;, Elektronik 1,8&ndash;3,2&times;, Sport 2,5&ndash;3,8&times;. Elektronik sieht niedrig aus, weil die Margen d&uuml;nn und der Wettbewerb intensiv ist. Berechnen Sie Ihre Break-even-ROAS, bevor Sie ein Ziel festlegen: bei 35&nbsp;% Bruttomarge liegt der Break-even bei 2,86&times;.',
    },
    {
      q: 'Was kostet eine Google-Shopping-Kampagne in Spanien?',
      a: 'Google Shopping funktioniert nach einem Cost-per-Click-Modell. CPCs im spanischen E-Commerce liegen typischerweise zwischen &euro;0,15&ndash;0,80 f&uuml;r allgemeinen Handel und &euro;0,40&ndash;2,50 f&uuml;r hochwertigere Kategorien. Sinnvolles Mindesttest-Budget: &euro;500&ndash;1.000 pro Monat f&uuml;r vier Wochen, um gen&uuml;gend Conversion-Daten f&uuml;r eine algorithmische Optimierung zu sammeln.',
    },
    {
      q: 'Wie lange dauert es, bis Google Shopping Ergebnisse zeigt?',
      a: 'Technisch k&ouml;nnen Shopping-Anzeigen innerhalb von Stunden nach Kampagnengenehmigung erscheinen. Sinnvolle Optimierung dauert 4&ndash;6 Wochen &mdash; Googles Smart Bidding ben&ouml;tigt etwa 50 Conversions pro 30-Tage-Zeitraum, um die Lernphase zu verlassen und effizient zu optimieren. Performance Max ben&ouml;tigt in der Regel l&auml;nger als Standard Shopping zur Stabilisierung.',
    },
    {
      q: 'Brauche ich ein Google-Merchant-Center-Konto f&uuml;r Shopping-Anzeigen?',
      a: 'Ja, unbedingt. Google Merchant Center ist der Ort, an dem Ihr Produkt-Feed liegt &mdash; die strukturierte Datendatei, die Google mitteilt, was Sie zu welchem Preis und mit welcher Verf&uuml;gbarkeit verkaufen. Ohne einen genehmigten Merchant-Center-Feed k&ouml;nnen Shopping-Anzeigen nicht ausgespielt werden. Merchant Center ist kostenlos; der Aufwand liegt in der Zeit, die ben&ouml;tigt wird, um einen qualitativ hochwertigen Feed zu genehmigen und aktuell zu halten.',
    },
  ],
  prose: (
    <>
      <p>Google Shopping ist 2026 nicht mehr das, was es 2022 war. Die Einf&uuml;hrung von Performance Max, die Abschaffung von Smart Shopping und drei Jahre maschinelles Lernen haben die Entscheidungsstruktur grundlegend ver&auml;ndert. Die zentrale Frage ist nicht mehr &ldquo;Wie richte ich Shopping-Anzeigen ein?&rdquo;, sondern &ldquo;Welcher Kampagnentyp &mdash; und warum?&rdquo;</p>
      <p>Dieser Leitfaden gilt prim&auml;r f&uuml;r E-Commerce-Unternehmen in Deutschland und Spanien, die Google Shopping professionell aufsetzen oder bestehende Kampagnen auf ein belastbares Fundament stellen wollen. Zum Thema Kosten lesen Sie auch unseren Leitfaden <a href="/de/blog/was-kostet-google-ads/">Was kostet Google Ads?</a></p>

      <h2>Standard Shopping vs. Performance Max</h2>
      <p>Standard-Shopping-Kampagnen geben Ihnen Kontrolle. Sie legen Gebote auf Produkt- oder Produktgruppenebene fest. Sie sehen die Suchbegriffe, die Ihre Anzeigen ausgel&ouml;st haben. Sie k&ouml;nnen Anfragen ausschlie&szlig;en, die Budget verschwenden, und Anzeigengruppen-Strukturen aufbauen, die Ihrer Kataloglogik entsprechen.</p>
      <p>Performance Max gibt Google die Kontrolle. Es schaltet Shopping-Anzeigen, aber auch Display, YouTube, Gmail und Maps &mdash; alles aus einer Kampagne, optimiert durch maschinelles Lernen auf Ihre angegebene Conversion. Sie k&ouml;nnen keine einzelnen Suchbegriffsdaten einsehen. Sie k&ouml;nnen keine produktspezifischen Gebote setzen.</p>
      <p><strong>Standard Shopping zuerst, wenn:</strong> Ihr Konto weniger als 50 Conversions pro Monat generiert; Ihre Margen stark nach Produkt variieren und Sie granulare Gebotssteuerung zur Rentabilit&auml;t brauchen; oder Ihr Feed noch Qualit&auml;tsprobleme hat &mdash; PMax verst&auml;rkt Feed-Signale, gute wie schlechte.</p>
      <p><strong>Performance Max testen, wenn:</strong> Ihr Konto konstant 50+ monatliche Conversions mit echten Umsatzwerten generiert; Sie einen breiten Katalog haben, bei dem produktgruppenbasiertes Bieten in Standard Shopping operativ nicht mehr skalierbar ist; oder Sie in neue M&auml;rkte expandieren, wo Sie noch nicht wissen, welche Suchanfragen konvertieren.</p>

      <h2>Merchant-Center-Feed-Anforderungen</h2>
      <p>Der Feed ist das Creative im Shopping. Ein gut strukturierter Feed in einer mittelm&auml;&szlig;igen Kampagne &uuml;bertrifft eine brillante Kampagnenstruktur mit schlechtem Feed. Alle Pflichtfelder m&uuml;ssen vor dem Kampagnenstart vorhanden und korrekt sein:</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Feld</th>
              <th style={{ textAlign: 'left', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Anforderung</th>
            </tr>
          </thead>
          <tbody>
            {[
              { field: 'id', req: 'Eindeutig pro Produkt, max. 50 Zeichen, nach L\u00f6schung nie wiederverwenden' },
              { field: 'title', req: 'Marke, Hauptattribute (Farbe, Gr\u00f6\u00dfe, Material) einschlie\u00dfen \u2014 nicht nur Produktname' },
              { field: 'description', req: '500\u20131.000 Zeichen; sachlich, keyword-reich, keine Werbesprache' },
              { field: 'price', req: 'Muss exakt mit der Landingpage \u00fcbereinstimmen; sale_price f\u00fcr Aktionen nutzen' },
              { field: 'availability', req: 'in_stock / out_of_stock / preorder \u2014 in Echtzeit aktualisieren' },
              { field: 'link', req: 'Direkte Produkt-URL, nicht Startseite; muss in unter 3 Sekunden laden' },
              { field: 'image_link', req: 'Mindestens 800\u00d7800 px; wei\u00dfer oder neutraler Hintergrund; Produkt f\u00fcllt 75\u202f% des Bildbereichs' },
              { field: 'gtin', req: 'EAN, ISBN oder UPC \u2014 f\u00fcr die meisten Kategorien Pflicht; fehlende GTIN reduziert Impression Share' },
            ].map(row => (
              <tr key={row.field} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#3cffd0', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{row.field}</td>
                <td style={{ padding: '10px 0 10px 16px', color: '#c8c8c8' }}>{row.req}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Der h&auml;ufigste Feed-Fehler, der zu Merchant-Center-Sperrungen f&uuml;hrt: abweichende Preise zwischen Feed und Landingpage. Der Preis im Feed muss exakt dem entsprechen, was der Nutzer beim Aufruf sieht &mdash; einschlie&szlig;lich MwSt. Das ist der h&auml;ufigste Grund f&uuml;r Kontosperrungen und der am leichtesten vermeidbare.</p>

      <h2>Die 6-Schritte-Kampagnenkonfiguration</h2>
      <p>Die folgende Reihenfolge vermeidet die h&auml;ufigsten Launch-Fehler. Schritte 1 und 2 sind Voraussetzungen &mdash; wer sie &uuml;berspringt, startet eine Kampagne, die Budget ausgibt, bevor sie lernen kann:</p>
      <ol>
        <li><strong>Feed pr&uuml;fen und bereinigen.</strong> Alle Pflichtfelder vorhanden, Preise mit Landingpages abgeglichen, GTIN wo m&ouml;glich bef&uuml;llt. Merchant Center Diagnostics ausf&uuml;hren und alle Fehler und Warnungen vor der Kampagnenerstellung beheben.</li>
        <li><strong>Conversion-Tracking mit Transaktionswerten einrichten.</strong> Kauf-Events mit echten Umsatzwerten sind f&uuml;r die ROAS-Optimierung zwingend erforderlich. GA4 mit Google Ads verkn&uuml;pfen und das Kauf-Event mit dem <code>value</code>-Parameter importieren. Sicherstellen, dass echte Ums&auml;tze, keine festen Platzhalter, &uuml;bergeben werden.</li>
        <li><strong>Standard Shopping oder Performance Max w&auml;hlen.</strong> Die oben genannten Kriterien anwenden. F&uuml;r Konten unter 50 Conversions pro Monat: Standard Shopping zuerst. F&uuml;r etablierte Konten: beide parallel mit klarer Budget-Aufteilung und einem 6-Wochen-Bewertungszeitraum testen.</li>
        <li><strong>Standard-Shopping-Kampagnen nach Produktkategorie strukturieren.</strong> Eine Kampagne pro Hauptkategorie (Bekleidung, Elektronik, Haus &amp; Garten), mit Anzeigengruppen f&uuml;r Unterkategorien. So erhalten Sie Budget- und Gebotssteuerung auf der Ebene, die z&auml;hlt &mdash; entscheidend, wenn Margen in Ihrem Katalog stark variieren.</li>
        <li><strong>Anf&auml;ngliches ROAS-Ziel konservativ setzen.</strong> Ein zu aggressives ROAS-Ziel verhungert die Kampagne in der Lernphase. 20&ndash;30&nbsp;% unter dem eigentlichen Ziel-ROAS starten und nach vier Wochen stabiler Conversion-Daten anpassen.</li>
        <li><strong>Negative Keywords und Marken-Ausschl&uuml;sse hinzuf&uuml;gen.</strong> Bei Standard Shopping eine Liste negativer Keywords hochladen. Bei Performance Max Marken-Ausschl&uuml;sse hinzuf&uuml;gen &mdash; sonst konkurriert PMax mit Ihren eigenen Brand-Search-Kampagnen um markenspezifische Suchanfragen.</li>
      </ol>

      <h2>ROAS-Benchmarks nach Kategorie</h2>
      <p>Pmax-interne Benchmarks aus verwalteten Konten in Deutschland und Spanien, 2024&ndash;2026. Als Orientierung nutzen, nicht als Ziel &mdash; Ihre Bruttomarge, Ihren durchschnittlichen Bestellwert und Ihre Retourenquote m&uuml;ssen Sie selbst einrechnen:</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kategorie</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>ROAS-Spanne</th>
              <th style={{ textAlign: 'left', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Hinweis</th>
            </tr>
          </thead>
          <tbody>
            {[
              { cat: 'Bekleidung', roas: '2,8–4,2×', note: 'Hohe R\u00fcckgabequote; Netto-ROAS nach Retouren optimieren' },
              { cat: 'Haus & Garten', roas: '3,1–5,0×', note: 'L\u00e4ngerer Kaufzyklus; Retargeting liefert +0,5\u20131,0\u00d7' },
              { cat: 'Elektronik', roas: '1,8–3,2×', note: 'D\u00fcnne Margen, hoher Wettbewerb; Break-even zuerst berechnen' },
              { cat: 'Sport', roas: '2,5–3,8×', note: 'Saisonale Peaks; Budget rechtzeitig vorladen' },
            ].map(row => (
              <tr key={row.cat} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.cat}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.roas}</td>
                <td style={{ padding: '10px 0 10px 16px', color: '#949494', fontSize: 12 }}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Die Elektronik-Spanne sieht niedrig aus. Das stimmt so. Elektronik hat die d&uuml;nnsten Margen und die preissensitivsten K&auml;ufer im deutschen E-Commerce. Ein ROAS von 2,5&times; bei einem Produkt mit 12&nbsp;% Bruttomarge ist unrentabel. Break-even-ROAS zuerst berechnen: 1 geteilt durch die Bruttomarge in Dezimalform. Bei 35&nbsp;% Marge liegt der Break-even bei 2,86&times;. Erst dann ein Ziel setzen.</p>

      <h2>Ein Mallorca-Fall: Mallorca Artesan&iacute;a</h2>
      <p>Mallorca Artesan&iacute;a ist ein E-Commerce-Unternehmen mit Sitz in Palma, das handgefertigte Keramik, Textilien und Lederwaren an europ&auml;ische Kunden verkauft. Das Unternehmen kam zu uns mit Standard Shopping und einem Konto-ROAS von 2,2&times; &mdash; technisch profitabel, aber weit unter dem, was der Katalog und die Margen erm&ouml;glichen.</p>
      <p>Die Diagnose war strukturell: 38 Anzeigengruppen, die meisten davon chronisch unterfinanziert. Google sammelte aus keiner einzelnen Gruppe gen&uuml;gend Conversion-Daten, um effektiv zu optimieren. Die Kampagnen waren so fragmentiert, dass kein Lernfortschritt m&ouml;glich war.</p>
      <p>Zuerst kam ein Feed-Qualit&auml;ts-Durchlauf: 23 fehlende GTINs erg&auml;nzt, 140 Produkttitel umgeschrieben, um Schlu&szlig;sselattribute (Material, Farbe, Herkunft) einzuschlie&szlig;en, und Lifestyle-Bilder neben den Produktfotos hinzugef&uuml;gt. Erst dann die Konsolidierung auf Performance Max.</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kennzahl</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Vorher</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Nachher (10 Wochen)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Konto-ROAS', before: '2,2×', after: '4,1×' },
              { metric: 'Conversion-Rate', before: '1,9\u202f%', after: '3,4\u202f%' },
              { metric: 'Impression Share', before: '31\u202f%', after: '58\u202f%' },
              { metric: 'Umsatz (Wochendurchschnitt)', before: '€4.100', after: '€8.800' },
            ].map(row => (
              <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Der PMax-Wechsel war nicht die eigentliche Ma&szlig;nahme. Feed-Qualit&auml;ts-Durchlauf und Conversion-Signal-Bereinigung waren die Ma&szlig;nahme. Ohne beides h&auml;tte die Konsolidierung von 38 unterfinanzierten Anzeigengruppen in Performance Max eine ebenso schwache PMax-Kampagne produziert &mdash; mit weniger Hebeln zur Diagnose. Weitere F&auml;lle finden Sie in unseren <a href="/de/cases/">Referenzen</a>.</p>

      <h2>H&auml;ufige Fehler</h2>
      <p><strong>Performance Max auf einem neuen Konto schalten.</strong> PMax ohne Conversion-Historie optimiert auf nichts Sinnvolles. Budget wird in der Lernphase ausgegeben, bevor Google ein Signal hat. Standard Shopping zuerst &mdash; 50 Conversions sammeln, dann PMax evaluieren.</p>
      <p><strong>Feed-Qualit&auml;t ignorieren.</strong> Der Feed-Titel ist das wichtigste Relevanzsignal im Shopping. &ldquo;Blaues Kleid 123&rdquo; verliert gegen &ldquo;Damen Blumenkleid Maxi &mdash; Marineblau &mdash; Gr&ouml;&szlig;en 36&ndash;48&rdquo; bei jeder relevanten Suchanfrage. Titel- und Beschreibungs-Umschreibungen erzielen konsistent den h&ouml;chsten ROI aller Feed-Optimierungsma&szlig;nahmen.</p>
      <p><strong>ROAS-Ziele ohne Kenntnis des Break-even setzen.</strong> Ziel-ROAS ohne Kenntnis Ihrer Bruttomarge ist Sch&auml;tzen. Break-even zuerst berechnen (1 geteilt durch Bruttomarge), dann Ziel dar&uuml;ber setzen &mdash; mit Puffer f&uuml;r Retourenquote und Saisonali&auml;t.</p>
      <p><strong>Fehlende Marken-Ausschl&uuml;sse in Performance Max.</strong> Ohne Marken-Ausschl&uuml;sse konkurriert PMax mit Ihren eigenen Brand-Search-Kampagnen um markenbezogene Suchanfragen. Sie zahlen zweimal f&uuml;r Nachfrage, die Sie bereits besitzen. Marken-Ausschl&uuml;sse ab dem ersten Tag hinzuf&uuml;gen.</p>
      <p>Unsere <a href="/de/services/google-ads/">Google Ads &amp; Performance Max Leistung</a> umfasst Shopping-Kampagnen, Feed-Engineering und Conversion-Setup. F&uuml;r Unternehmen mit Sitz in Deutschland oder mit Kampagnen f&uuml;r den deutschen Markt: <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a> &mdash; mit Erfahrung in beiden M&auml;rkten.</p>
      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=google-shopping-kampagne-leitfaden">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
'tiktok-ads-mallorca-tourism': {
  title: 'TikTok Ads für Gastgewerbe und Tourismus auf Mallorca',
  toc: ['Warum TikTok Tourismus-Marketing anders macht', 'Die Formate, die Buchungen generieren', 'Was TikTok-Anzeigen auf Mallorca kosten', 'Wer TikTok-Anzeigen nicht schalten sollte', 'Ein Boot-Charter-Fall: Boat Escape Mallorca', 'So starten Sie'],
  faqs: [
    {
      q: 'Was kosten TikTok-Anzeigen f&uuml;r ein Tourismusunternehmen in Spanien?',
      a: 'In-Feed-Anzeigen f&uuml;r Gastgewerbe und Tourismus auf den Balearen kosten typischerweise &euro;4&ndash;12 CPM und &euro;0,02&ndash;0,08 CPV. Ein sinnvoller Vier-Wochen-Test erfordert rund &euro;50 pro Tag &mdash; etwa &euro;1.400 Gesamtbudget. In der Hochsaison (Juni&ndash;August) steigen die CPMs auf allen Paid-Kan&auml;len, TikTok eingeschlossen.',
    },
    {
      q: 'Welches TikTok-Anzeigenformat funktioniert am besten f&uuml;r das Gastgewerbe?',
      a: 'Spark Ads haben f&uuml;r die meisten Gastgewerbe-Betriebe den h&ouml;chsten ROI. Sie bewerben vorhandenen organischen Content, der bereits Engagement erzielt hat &mdash; die Social Signals (Likes, Kommentare, Shares) bleiben erhalten. Branded Content Ads von lokalen Creatorn erzielen typischerweise das 3&ndash;5-fache der Engagement-Rate von Marken-Account-Creative f&uuml;r Tourismus-Content.',
    },
    {
      q: 'Kann ein kleines Tourismusunternehmen auf Mallorca TikTok-Anzeigen finanzieren?',
      a: 'Ja. Das Mindest-Kampagnenbudget auf TikTok ist niedriger als bei Meta oder Google. Eine Spark-Ads-Kampagne mit &euro;50 pro Tag auf drei organischen Videos ist ein realistischer Einstieg. Voraussetzung ist Video-Content, der es wert ist, beworben zu werden &mdash; TikTok belohnt kreative Qualit&auml;t mehr als Budgetgr&ouml;&szlig;e.',
    },
    {
      q: 'Was ist das Mindestbudget f&uuml;r einen sinnvollen TikTok-Ads-Test?',
      a: '&euro;1.400&ndash;1.800 f&uuml;r einen Vier-Wochen-Test liefern einen statistisch verwertbaren Signal &uuml;ber Creative- und Zielgruppen-Performance. Unter &euro;800 ist die Stichprobe zu klein f&uuml;r belastbare Schl&uuml;sse. Ab &euro;3.000 pro Monat sollten gen&uuml;gend Conversion-Daten vorliegen, um direkt auf Buchungs-Events zu optimieren.',
    },
    {
      q: 'Funktionieren TikTok-Anzeigen f&uuml;r Saisonbetriebe?',
      a: 'Saisonbetriebe k&ouml;nnen TikTok-Anzeigen effektiv nutzen, aber Kontinuit&auml;t ist entscheidend. Wer nur in der Hochsaison (Juni&ndash;September auf Mallorca) schaltet, startet jedes Jahr bei null &mdash; TikToks Algorithmus hat kein Ged&auml;chtnis f&uuml;r vergangene Kampagnen. Die effizienteste Struktur ist eine Budget-reduzierte Awareness-Kampagne ab Februar, die Audiences aufbaut, die man in der Hochsaison retargetest.',
    },
  ],
  prose: (
    <>
      <p>3,7 Millionen deutsche Touristen kommen jedes Jahr nach Mallorca. Das sind 37&nbsp;% aller Besucher der Insel &mdash; die gr&ouml;&szlig;te Besuchergruppe, mit Abstand. Wenn Sie ein Unternehmen auf Mallorca betreiben, das Touristen bedient, ist das keine abstrakte Statistik. Es ist Ihre wichtigste Zielgruppe.</p>
      <p>TikTok ist der Kanal, &uuml;ber den Sie diese Zielgruppe am fr&uuml;hesten im Entscheidungsprozess erreichen &mdash; lange bevor jemand &ldquo;Mallorca Bootsverleih&rdquo; googelt oder ein Hotel auf Booking.com sucht. Der Grund liegt in der Art, wie TikToks Algorithmus funktioniert.</p>

      <h2>Warum TikTok f&uuml;r Tourismus-Marketing anders funktioniert</h2>
      <p>Google Search f&auml;ngt Nachfrage auf, die bereits vorhanden ist. TikTok erzeugt Nachfrage. Ein 20-Sekunden-Video einer Catamaran-Ausfahrt bei Cala Figuera pflanzt eine Reiseidee in den Kopf von jemandem, der gar nicht aktiv nach etwas gesucht hat.</p>
      <p>Das ist der Unterschied zwischen Intent und Discovery. F&uuml;r ein Tourismusunternehmen &mdash; ein Hotel, eine Strandbar, ein Restaurant, ein Charter-Unternehmen &mdash; liegt der eigentliche Hebel in der Discovery-Phase. Sie verkaufen eine Erfahrung, keine Commodity.</p>
      <p>TikToks Algorithmus lernt aus Watch Time, Replays, Shares und Saves. Wenn ein deutsches Familienmitglied in M&uuml;nchen ein 25-Sekunden-Video &uuml;ber einen Mallorca-Charter sieht und bis zum Ende schaut, ist das ein Signal. Der Algorithmus zeigt das Video als n&auml;chstes jemandem mit &auml;hnlichen Mustern. F&uuml;r visuell ansprechende, aspirationale Inhalte &mdash; also genau das, was Tourismus ist &mdash; funktioniert dieses Compounding-Signal besser als auf jeder anderen Plattform.</p>
      <p>Ein wichtiger Zielgruppen-Split: Die 18&ndash;35-J&auml;hrigen sind die gr&ouml;&szlig;te TikTok-Demografiegruppe f&uuml;r Mallorca-Content. Aber die 25&ndash;44-J&auml;hrigen generieren die meisten Buchungs-Conversions. Diese Gruppe hat verf&uuml;gbares Einkommen, k&uuml;rzere Entscheidungszyklen und bucht im Durchschnitt h&ouml;herwertige Produkte. Wenn Sie auf Ums&auml;tze optimieren, ist das Ihr prim&auml;res Segment.</p>
      <p><strong>Der Deutsche-Touristen-Vorteil.</strong> TikTok erlaubt Sprach-Targeting. Wenn Ihr Content auf Deutsch produziert ist, zeigt TikTok ihn vorrangig deutschsprachigen Nutzern. Das bedeutet: Ein Mallorca-Hotel, das deutsche Videos postet, erreicht org anisch deutsche Urlauber &mdash; ohne explizites Geo-Targeting. Die Kombination aus Sprach-Signal und Interesse-Signal ist f&uuml;r die Ansprache deutscher Touristen effektiver als auf Meta oder Google.</p>

      <h2>Die Formate, die Buchungen generieren</h2>
      <p>F&uuml;nf Formate, die f&uuml;r Mallorca-Hospitality-Unternehmen relevant sind:</p>
      <ol>
        <li><strong>Spark Ads</strong> &mdash; bewirbt vorhandenen organischen Content, der bereits Engagement erzielt hat; die Likes, Kommentare und Shares bleiben sichtbar, was die Anzeige wie echten Content aussehen l&auml;sst.</li>
        <li><strong>In-Feed Ads</strong> &mdash; native Videos im For-You-Feed; 9&ndash;60 Sekunden, nach 2 Sekunden &uuml;berspringbar; das Arbeitsformat f&uuml;r Reichweite und Awareness zum niedrigsten CPM.</li>
        <li><strong>TopView</strong> &mdash; Vollbild-&Uuml;bernahme beim App-&Ouml;ffnen; h&ouml;chste Sichtbarkeit und deutlich h&ouml;herer CPM; am sinnvollsten f&uuml;r saisonale Kampagnen-Launches.</li>
        <li><strong>Branded Content Ads</strong> &mdash; Creator-produzierter Content, der als Anzeige &uuml;ber Ihren Account ausgespielt wird; typischerweise 3&ndash;5&times; h&ouml;here Engagement-Rate als Marken-Account-Creative f&uuml;r Tourismus-Content.</li>
        <li><strong>Collection Ads</strong> &mdash; ein Video kombiniert mit swipebaren Produkt-Kacheln darunter; n&uuml;tzlich f&uuml;r Betriebe mit mehreren buchbaren Produkten (Zimmertypen, Charter-Pakete, Dinner-Erlebnisse).</li>
      </ol>
      <p>F&uuml;r die meisten Mallorca-Betriebe, die auf TikTok starten, empfehlen wir Spark Ads zuerst. Vier Wochen organischen Content aufbauen, identifizieren, was echte Watch Time verdient, dann Budget hinter die Gewinner legen.</p>

      <h2>Was TikTok-Anzeigen auf Mallorca kosten</h2>
      <p>Benchmarks f&uuml;r Hospitality- und Tourismus-Kampagnen auf den Balearen, 2025&ndash;2026:</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Format</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>CPM-Spanne</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>CPV-Spanne</th>
            </tr>
          </thead>
          <tbody>
            {[
              { format: 'In-Feed (Awareness)', cpm: '€4–10', cpv: '€0,03–0,07' },
              { format: 'In-Feed (Conversion)', cpm: '€7–12', cpv: '€0,04–0,08' },
              { format: 'Spark Ads', cpm: '€4–9', cpv: '€0,02–0,06' },
              { format: 'TopView', cpm: '€18–35', cpv: 'entf.' },
            ].map(row => (
              <tr key={row.format} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.format}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cpm}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cpv}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Minimales sinnvolles Testbudget: &euro;50 pro Tag &uuml;ber vier Wochen &mdash; etwa &euro;1.400 Gesamtbudget, um einen statistisch verwertbaren Signal zu erhalten. Darunter ist die Stichprobe zu klein f&uuml;r belastbare Schl&uuml;sse.</p>
      <p>Zur Saisonalit&auml;t: Mallorcas Tourismus-Hochphase (Mai&ndash;September) treibt die CPMs auf allen Paid-Kan&auml;len nach oben. Wer im Februar&ndash;April startet, baut Audiences zu niedrigeren Kosten auf und kann diese in der Hochsaison retargeten. Das ist die Media-Planung, die effiziente von teuren Saisonkampagnen unterscheidet.</p>

      <h2>Wer TikTok-Anzeigen nicht schalten sollte</h2>
      <p><strong>B2B-Unternehmen.</strong> TikToks Audience-Index f&uuml;r B2B-Kaufabsicht ist gering. LinkedIn ist f&uuml;r dieses Ziel die sinnvollere Investition.</p>
      <p><strong>Stark saisonale Betriebe ohne Ganzjahresbudget.</strong> TikToks Algorithmus braucht Kontinuit&auml;t. Wer acht Wochen im Sommer schaltet und neun Monate pausiert, verliert jedes Jahr das gesamte algorithmische Lernkapital. Die Ekonomik funktioniert ohne Kontinuit&auml;t selten.</p>
      <p><strong>Betriebe ohne Video-Produktionskapazit&auml;t.</strong> TikTok ist Video-First. Statische Bildanzeigen liefern deutlich schwachere Ergebnisse. Wer keine 2&ndash;4 neuen Video-Pieces pro Monat produzieren kann, wird &mdash; unabh&auml;ngig vom Budget &mdash; keine guten Ergebnisse sehen.</p>

      <h2>Ein Boot-Charter-Fall: Boat Escape Mallorca</h2>
      <p>Boat Escape Mallorca ist ein Charter-Unternehmen mit Sitz in Palma, das eine Flotte von 12 Booten betreibt. Im Februar 2026 hatte das Unternehmen keinerlei TikTok-Pr&auml;senz &mdash; weder organisch noch bezahlt.</p>
      <p>Wir bauten eine Organic-First-Strategie auf: drei Videos pro Woche, die echte Abfahrten, echte G&auml;ste und echte K&uuml;stenlinien zeigen. Kein Stockmaterial, keine Drohnenaufnahmen leerer Boote. Ein Teil des Contents wurde bewusst auf Deutsch produziert, um den gr&ouml;&szlig;ten Incoming-Markt direkt anzusprechen.</p>
      <p>Nach f&uuml;nf Wochen organisch identifizierten wir drei Videos mit &uuml;ber 35&nbsp;% durchschnittlicher Watch Rate. Wir schalteten Spark Ads auf genau diese drei Videos. Budget: &euro;1.200 pro Monat. Die Kampagne lief von Februar bis Oktober.</p>
      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kennzahl</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Ergebnis</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Charter-Buchungen / Monat', result: '0 → 28' },
              { metric: 'Kosten pro Buchung (CPB)', result: '€38' },
              { metric: 'Durchschnittlicher Buchungswert', result: '€620' },
              { metric: 'TikTok-Follower (organisch)', result: '0 → 4.100' },
            ].map(row => (
              <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Ein CPB von &euro;38 bei einem durchschnittlichen Buchungswert von &euro;620 entspricht einem 16-fachen Return auf Buchungsebene &mdash; ohne Folgebuchungen oder Empfehlungen zu ber&uuml;cksichtigen. Der entscheidende Faktor war nicht das Anzeigenformat, sondern f&uuml;nf Wochen organischer Content, der zeigte, welches Creative es wert war, mit Budget unterst&uuml;tzt zu werden.</p>

      <h2>So starten Sie</h2>
      <p>Vier Schritte, in dieser Reihenfolge. Die Sequenz ist entscheidend &mdash; wer Schritt eins &uuml;berspringt, bekommt die Ergebnisse von Schritt vier nicht:</p>
      <ol>
        <li><strong>Vier Wochen organischen Content aufbauen.</strong> Drei Videos pro Woche posten. Noch kein Paid-Budget einsetzen. Den Algorithmus entscheiden lassen, was Watch Time verdient.</li>
        <li><strong>Die drei besten organischen Videos identifizieren.</strong> TikTok Business Suite nach durchschnittlicher Watch Time und Completion Rate filtern &mdash; nicht nach Likes oder Follower-Zuwachs.</li>
        <li><strong>Spark Ads auf diese drei Videos schalten.</strong> Mit &euro;50 pro Tag, aufgeteilt auf die drei Videos, starten. Drei Wochen laufen lassen, bevor &Auml;nderungen vorgenommen werden.</li>
        <li><strong>Auf Buchungen, nicht auf Traffic optimieren.</strong> TikTok Pixel installieren, Buchungs-Event konfigurieren, dem Algorithmus eine Conversion zum Optimieren geben.</li>
      </ol>
      <p>Weiterf&uuml;hrend: unsere <a href="/de/services/paid-social/">Paid Social Leistung</a> (TikTok, Meta, LinkedIn), unser <a href="/de/industries/hospitality/">Hospitality-Marketing-Playbook</a> f&uuml;r Hotels, Restaurants und Erlebnisbetriebe auf Mallorca &mdash; und unsere <a href="/de/services/creative/">Creative Production</a> f&uuml;r Betriebe ohne eigene Video-Kapazit&auml;t.</p>
      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=tiktok-ads-mallorca-tourism">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
'ki-sichtbarkeit-ai-visibility': {
      title: 'KI-Sichtbarkeit: Wie Ihre Marke von KI-Engines zitiert wird',
      deck: 'Die meisten Marken wissen nicht, was ChatGPT über sie sagt — oder warum. Der datenbasierte Leitfaden zur KI-Sichtbarkeit: wie Zitierungen funktionieren, welche Hebel wirken und was unsere eigenen Zahlen über 10 Engines zeigen.',
      toc: [
        'KI-Sichtbarkeit ist kein SEO',
        'Wie KI-Engines entscheiden, wen sie zitieren',
        'pmax-Sichtbarkeit &uuml;ber 10 Engines',
        'Die sieben Hebel',
        'Was ein technisches GEO-Audit pr&uuml;ft',
        'Wie Sie Ihre eigene KI-Sichtbarkeit tracken',
      ],
      faqs: [
        {
          q: 'Was ist KI-Suchsichtbarkeit und wie wird sie gemessen?',
          a: 'KI-Suchsichtbarkeit ist der prozentuale Anteil der KI-generierten Antworten &mdash; f&uuml;r eine definierte Menge von Suchanfragen &mdash;, in denen Ihre Marke zitiert oder empfohlen wird. Gemessen wird sie, indem jeder getrackte Prompt mehrfach &uuml;ber Ziel-Engines ausgef&uuml;hrt wird, die erscheinenden Marken erfasst werden und eine Zitierungsrate mit statistischem Fehlerbereich berechnet wird. F&uuml;nfzehn bis zwanzig Runs pro Prompt sind das Minimum f&uuml;r eine aussagekr&auml;ftige Messung.',
        },
        {
          q: 'Wie kommt mein Unternehmen in ChatGPT-Empfehlungen?',
          a: 'Die forschungsgest&uuml;tzten Hebel sind: konkrete, zitierbare Inhalte mit pr&uuml;fbaren Fakten und belegten Statistiken; FAQ-Inhalte, die Suchanfragen widerspiegeln; KI-Crawler-Zugang (WAF-Regeln f&uuml;r OAI-SearchBot und PerplexityBot &uuml;berpr&uuml;fen); konsistente Entit&auml;tsdaten &uuml;ber alle Kan&auml;le; und Drittanbieter-Erw&auml;hnungen in Quellen, die KI-Engines bereits als autorit&auml;tiv einstufen. Generische Markensprache hat keine messbare Wirkung auf Zitierungsraten.',
        },
        {
          q: 'Was ist ein GEO-Audit und warum ist er wichtig?',
          a: 'Ein GEO-Audit ist eine strukturierte Diagnose, wie bereit Ihre Website ist, von KI-Suchmaschinen gecrawlt und zitiert zu werden. Er umfasst f&uuml;nf nach Evidenzst&auml;rke gewichtete Kategorien: KI-Crawler-Zugang (30/100), Content-Zug&auml;nglichkeit (30/100), strukturierte Daten (20/100), technische SEO-Hygiene (15/100) und llms.txt (5/100).',
        },
        {
          q: 'Was ist der Unterschied zwischen KI-Sichtbarkeit und klassischem SEO?',
          a: 'SEO optimiert f&uuml;r eine Rangposition in einer Linkliste. KI-Sichtbarkeit bestimmt, ob Ihre Marke in einer synthetisierten Antwort erscheint &mdash; oft eine kurze Liste empfohlener Marken oder eine einzelne genannte Option. Es gibt keine Ergebnisliste zum Scrollen. Eine Marke mit starker SEO kann in KI-Antworten vollst&auml;ndig fehlen, wenn ihr konkrete, zitierbare Inhalte und Drittanbieter-Best&auml;tigung fehlen.',
        },
        {
          q: 'Auf welche KI-Engines sollte ich mich f&uuml;r Markensichtbarkeit konzentrieren?',
          a: 'Tracken Sie alle gro&szlig;en Engines &mdash; das Zitierungsverhalten unterscheidet sich erheblich. Unsere eigenen Daten zeigen 51,4&thinsp;% Zitierungsrate auf GPT-4o Search, aber nur 11,4&thinsp;% auf Claude &mdash; dieselbe Marke, dieselben Prompts, sehr unterschiedliche Ergebnisse. Nur eine Engine zu tracken bedeutet, einen Bruchteil eines zunehmend fragmentierten Marktes zu messen.',
        },
      ],
      prose: (
        <>
          <p>Die meisten Marken, die wir auditieren, wissen nicht, was ChatGPT &uuml;ber sie sagt. Manche haben es noch nie gefragt. Andere haben es einmal probiert, eine vage Antwort erhalten und das Thema fallen lassen. Kaum eine Marke trackt es systematisch &mdash; &uuml;ber mehrere Engines, verschiedene Fragetypen und einen l&auml;ngeren Zeitraum.</p>
          <p>Diese L&uuml;cke hat Folgen. KI-Suche ist kein Nischenkanal mehr. Google AI Mode ist heute die prim&auml;re Oberfl&auml;che f&uuml;r kommerzielle Suchanfragen in weiten Teilen Europas. ChatGPT ist f&uuml;r viele unter 45 der erste Anlaufpunkt bei Produkt- und Dienstleistungsrecherchen. Wer in diesen Antworten unsichtbar ist, verliert potenzielle Kunden, bevor sie &uuml;berhaupt Ihre Website erreichen.</p>
          <p>Dieser Beitrag erkl&auml;rt, wie KI-Engines entscheiden, wen sie zitieren, was die Forschung &uuml;ber wirksame Hebel sagt &mdash; und wie unsere eigene Sichtbarkeit &uuml;ber 10 Engines aussieht. Claire Enders, die bei pmax die <a href="/de/services/ai-visibility/">KI-Sichtbarkeits-Leistung</a> leitet und am <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a>-Produkt mitarbeitet, hat diesen Beitrag aus Live-Tracking-Daten geschrieben.</p>

          <h2 id="ai-visibility-vs-seo">KI-Sichtbarkeit ist kein SEO</h2>
          <p>Der Reflex ist, KI-Suchsichtbarkeit als SEO in neuem Format zu behandeln. Beide haben gemeinsame Grundlagen &mdash; Crawlbarkeit, strukturierte Daten, Inhaltsqualit&auml;t &mdash; aber der Mechanismus unterscheidet sich genug, dass identische Ma&szlig;nahmen sehr unterschiedliche Ergebnisse liefern.</p>
          <p>Google Search rankt Seiten. Es bewertet Signale und gibt eine gerankte Linkliste zur&uuml;ck. Ihre Aufgabe bei SEO: h&ouml;her ranken als Ihre Wettbewerber. Der Nutzer w&auml;hlt aus der Liste.</p>
          <p>KI-Engines synthetisieren Antworten. Sie ziehen aus Quellen, die sie als glaubw&uuml;rdig und belegt einsch&auml;tzen, formulieren eine Antwort in eigenen Worten und geben eine Empfehlung &mdash; oft eine kurze Liste, manchmal eine einzelne Marke. Es gibt keine Ergebnisliste. Sie sind entweder in der Antwort oder nicht. Wenn nicht, sieht der Nutzer keinen Link zu Ihnen.</p>
          <p>Eine Marke mit hoher Domain-Authority und jahrelanger SEO-Investition kann in ihrer Kategorie aus KI-Antworten vollst&auml;ndig fehlen. Das beobachten wir regelm&auml;&szlig;ig. Ein kleinerer Wettbewerber mit klaren, spezifischen, konsistent belegten Inhalten taucht dagegen in jeder Antwort auf. Der Unterschied liegt nicht in der SEO-Performance. Er liegt in der Klarheit des Markenprofils und der Zitierungsbereitschaft der Inhalte.</p>
          <p>SEO bleibt relevant &mdash; es schafft die technische Grundlage, die KI-Crawler ben&ouml;tigen. Aber es ist notwendig, nicht hinreichend.</p>

          <h2 id="how-ai-decides">Wie KI-Engines entscheiden, wen sie zitieren</h2>
          <p>Die aufschlussreichste Forschung dazu ist Aggarwal et al. (KDD 2024), die gemessen hat, welche Inhaltseigenschaften die Zitierungsrate in KI-generierten Antworten tats&auml;chlich verbessern. Zwei Befunde stechen heraus.</p>
          <p>Direkte Zitate im Content verbesserten die Zitierungsrate um 27,8&thinsp;%. Belegte Statistiken &mdash; konkrete, pr&uuml;fbare Zahlen im Flie&szlig;text &mdash; verbesserten sie um 25,9&thinsp;%. Autorit&auml;tive externe Quellenangaben: +24,9&thinsp;%. Generische Markensprache zeigte keine messbare Wirkung.</p>
          <p>Das Muster ist eindeutig. KI-Engines bevorzugen Content, der wie ein Beleg funktioniert. Nicht Marketing-Texte &mdash; referenzierte Aussagen, konkrete Zahlen, pr&uuml;fbare Fakten. &bdquo;pmax verwaltet &uuml;ber 2&thinsp;Mio.&thinsp;&euro; j&auml;hrliches Paid-Media-Budget in Google Ads und Meta&ldquo; ist zitierbar. &bdquo;Wir liefern au&szlig;ergew&ouml;hnliche Ergebnisse f&uuml;r ambitionierte Marken&ldquo; nicht.</p>
          <p>Drei strukturelle Faktoren erg&auml;nzen die Inhaltsqualit&auml;t. Erstens: KI-Crawler m&uuml;ssen Ihre Website erreichen k&ouml;nnen. Etwa 13&thinsp;% der KI-Crawler-Zugriffe werden durch WAF-Regeln (Web Application Firewall) blockiert, die f&uuml;r Scraper-Traffic geschrieben wurden &mdash; ohne zwischen b&ouml;swilligen Bots und legitimen KI-Retrieval-Bots wie OAI-SearchBot oder PerplexityBot zu unterscheiden. Zweitens: Entit&auml;tskonsistenz &mdash; identischer Markenname, Standort, Gr&uuml;ndungsjahr und Leistungen &uuml;ber alle Kan&auml;le. Widerspr&uuml;chliche Informationen erh&ouml;hen das Halluzinationsrisiko. Drittens: Erw&auml;hnungen in Quellen, die KI-Engines bereits als autorit&auml;tiv einstufen.</p>

          <h2 id="pmax-visibility-data">pmax-Sichtbarkeit &uuml;ber 10 Engines</h2>
          <p>Wir tracken unsere eigene KI-Sichtbarkeit mit <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a> &mdash; 35 Prompts &uuml;ber 10 KI-Engines, kontinuierlich. In den 30 Tagen bis zum 7. September 2026 wurde pmax in 1.107 von 3.198 Runs zitiert: eine Gesamt-Zitierungsrate von 34,6&thinsp;%.</p>
          <p>Die Aufschl&uuml;sselung nach Engine &mdash; im Vergleich mit unserem gr&ouml;&szlig;ten Wettbewerber rex4media. Wir f&uuml;hren den Gesamtvorsprung 2,4:1 (1.107 vs. 470 zitierte Runs). Wo rex4medias Balken orange wird, &uuml;bertrifft uns der Wettbewerber.</p>

          <div style={{ margin: '32px 0', overflowX: 'auto' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', marginBottom: 12, display: 'flex', gap: 20 }}>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#3cffd0', marginRight: 6, verticalAlign: 'middle' }}></span>pmax</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#6b6b8b', marginRight: 6, verticalAlign: 'middle' }}></span>rex4media</span>
            </div>
            <svg viewBox="0 0 520 300" style={{ width: '100%', maxWidth: 520, display: 'block' }} aria-label="KI-Engine-Sichtbarkeit: pmax vs. rex4media">
              {[
                ['GPT-4o Search', 51.4, 24.3, false],
                ['DeepSeek', 45.7, 31.4, false],
                ['Perplexity', 42.9, 28.6, false],
                ['Meta AI', 37.1, 17.1, false],
                ['Grok-3', 31.4, 22.9, false],
                ['Gemini Flash', 25.7, 8.6, false],
                ['Google AI Mode', 17.1, 34.3, true],
                ['AI Overview', 14.3, 0, false],
                ['Claude', 11.4, 22.9, true],
                ['Bing Copilot', 2.9, 0, false],
              ].map(([engine, pmax, rex, rexWins], i) => {
                const y = (i as number) * 29 + 10
                const barW = 300
                const scale = barW / 55
                const pmaxW = Math.round((pmax as number) * scale)
                const rexW = Math.round((rex as number) * scale)
                const rexColor = rexWins ? '#f5a14a' : '#6b6b8b'
                return (
                  <g key={engine as string}>
                    <text x={0} y={y + 8} fontSize={10} fill="#6b6b6b" fontFamily="var(--font-mono)">{engine as string}</text>
                    <rect x={120} y={y} width={pmaxW} height={11} fill="#3cffd0" rx={2} />
                    <rect x={120} y={y + 13} width={rexW} height={11} fill={rexColor} rx={2} />
                    <text x={122 + pmaxW} y={y + 9} fontSize={9} fill="#3cffd0" fontFamily="var(--font-mono)">{(pmax as number).toFixed(1)}%</text>
                    {(rex as number) > 0 && <text x={122 + rexW} y={y + 22} fontSize={9} fill={rexColor} fontFamily="var(--font-mono)">{(rex as number).toFixed(1)}%</text>}
                  </g>
                )
              })}
            </svg>
            <p style={{ fontSize: 11, color: '#6b6b6b', fontFamily: 'var(--font-mono)', marginTop: 8 }}>Quelle: CrunchJunkie AI Visibility Tracking &middot; 35 Prompts &middot; 7. Sep. 2026 &middot; <a href="https://crunchjunkie.io/" style={{ color: '#6b6b6b' }} target="_blank" rel="noopener">crunchjunkie.io</a></p>
          </div>

          <p>Unsere st&auml;rkste Engine ist GPT-4o Search mit 51,4&thinsp;%. Das spiegelt eine konsistente Pr&auml;senz in den Quellen wider, aus denen ChatGPTs Retrieval-Schicht sch&ouml;pft: unser Blog, Verzeichniseintr&auml;ge und eigene Social-Kan&auml;le.</p>
          <p>Google AI Mode (17,1&thinsp;%) und Claude (11,4&thinsp;%) sind unsere schwachen Punkte. Rex4media &uuml;bertrifft uns dort mit 34,3&thinsp;% bzw. 22,9&thinsp;% &mdash; die orangen Balken. Die Quellen-Pools, die diese Engines gewichten, unterscheiden sich von jenen, die uns bei GPT-4o beg&uuml;nstigen. Daran arbeiten wir aktiv.</p>
          <p>Der 2,4:1-Gesamtvorsprung darf nicht tr&uuml;gen. Engine-Mix z&auml;hlt genauso viel wie die Gesamt-Zitierungsrate. Wenn Google AI Mode zur prim&auml;ren kommerziellen Suche in Europa wird &mdash; und die Signale deuten darauf hin &mdash; ist unsere schw&auml;chere Position dort die relevantere Zahl.</p>

          <h2 id="seven-levers">Die sieben Hebel</h2>
          <p>Was die Forschung belegt und wir in unseren eigenen Tracking-Daten sehen:</p>
          <p><strong>1. Konkrete, zitierbare Inhalte.</strong> Ersetzen Sie generische Markenaussagen durch exakte, pr&uuml;fbare Fakten. Ihre &Uuml;ber-uns-Seite und Leistungsbeschreibungen sollten eher wie ein Wikipedia-Eintrag klingen als wie eine Brosch&uuml;re. &bdquo;pmax ist eine Performance-Marketing-Agentur in Calvi&agrave;, Mallorca, gegr&uuml;ndet 2023&ldquo; ist zitierbar. &bdquo;Wir liefern au&szlig;ergew&ouml;hnliche Ergebnisse f&uuml;r ambitionierte Marken&ldquo; nicht.</p>
          <p><strong>2. Belegte Statistiken.</strong> Untermauern Sie jede wesentliche Aussage mit Zahlen. Nicht &bdquo;die meisten Werbetreibenden&ldquo;, sondern &bdquo;13&thinsp;% der KI-Crawler-Zugriffe werden standardm&auml;&szlig;ig durch WAF-Regeln blockiert.&ldquo; Belegte Statistiken verbessern Zitierungsraten um 25,9&thinsp;% (KDD 2024).</p>
          <p><strong>3. FAQ-Inhalte.</strong> KI-Engines synthetisieren h&auml;ufig Frage-Antwort-Inhalte, weil sie direkt auf Suchanfragen passen. Jede Leistungsseite sollte einen strukturierten FAQ-Abschnitt mit echten Kundenfragen haben. FAQPage-Schema erg&auml;nzend einsetzen.</p>
          <p><strong>4. KI-Crawler-Zugang.</strong> Pr&uuml;fen Sie robots.txt und vor allem Ihre WAF-Konfiguration. OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User und Google-Extended d&uuml;rfen nicht blockiert sein. Bei einem Kunden fanden wir alle f&uuml;nf unbeabsichtigt durch eine Cloudflare-Regel blockiert. Nach der Entsperrung verbesserte sich die Sichtbarkeit innerhalb von 30 Tagen.</p>
          <p><strong>5. Entit&auml;tskonsistenz.</strong> Markenname, Gr&uuml;ndungsjahr, Team, Standort und Leistungen m&uuml;ssen &uuml;ber alle Kan&auml;le identisch sein. Widerspr&uuml;chliche Informationen erh&ouml;hen das Halluzinationsrisiko und reduzieren das Vertrauen der KI-Engines in Ihre Entit&auml;tsdaten.</p>
          <p><strong>6. Drittanbieter-Erw&auml;hnungen.</strong> Eine Erw&auml;hnung in einer anerkannten Branchenpublikation bringt mehr f&uuml;r die Zitierungsrate als zehn selbst ver&ouml;ffentlichte Beitr&auml;ge. KI-Engines gewichten Quellen, denen sie bereits vertrauen. Digitale PR, Podcast-Auftritte und gemeinsam ver&ouml;ffentlichte Fallstudien bauen die Drittanbieter-Best&auml;tigung auf, die nachhaltige Zitierungsraten erm&ouml;glicht.</p>
          <p><strong>7. Eigene Off-Site-Kan&auml;le.</strong> YouTube, LinkedIn, Substack &mdash; Content auf eigenen Kan&auml;len au&szlig;erhalb Ihrer Hauptdomain wird separat getrackt und zitiert. CrunchJunkies Off-Site-Zitations-Tracking zeigt, welche Ihrer Kan&auml;le jede Engine zu welchen Themen heranzieht und wo Ihnen Themen-Cluster fehlen.</p>

          <h2 id="geo-audit">Was ein technisches GEO-Audit pr&uuml;ft</h2>
          <p>Ein GEO-Audit ist die strukturierte Diagnose f&uuml;r die oben genannten Zugangs- und Content-Faktoren. Das Audit, das wir &uuml;ber unsere <a href="/de/services/ai-visibility/">KI-Sichtbarkeits-Leistung</a> anbieten, umf asst f&uuml;nf Kategorien &mdash; gewichtet nach Evidenzst&auml;rke.</p>
          <p><strong>KI-Crawler-Zugang (30/100).</strong> K&ouml;nnen Retrieval-Bots Ihre wichtigsten Seiten erreichen? robots.txt-Review, WAF-Audit und Live-Crawl-Verifikation mit den User-Agent-Strings von OAI-SearchBot, PerplexityBot und Claude-SearchBot. Die 13&thinsp;%-Blockierungsrate ist real und meist der wirkungsvollste Fix.</p>
          <p><strong>Content-Zug&auml;nglichkeit (30/100).</strong> Sind kritische Inhalte server-gerendert? JavaScript-abh&auml;ngige Inhalte sind f&uuml;r KI-Crawler, die JS nicht ausf&uuml;hren, oft unsichtbar. Wenn Ihre Leistungsbeschreibungen &uuml;ber eine React-Komponente geladen werden, die Browser-Rendering erfordert, m&ouml;glicherweise nicht im crawlbaren DOM.</p>
          <p><strong>Strukturierte Daten (20/100).</strong> JSON-LD-Qualit&auml;t und -Abdeckung: Organisation bzw. LocalBusiness, Service, FAQPage, Person f&uuml;r benannte Teammitglieder. Schema hilft KI-Engines, Ihre Marke als definierte Entit&auml;t mit konsistenten Attributen aufzul&ouml;sen.</p>
          <p><strong>Technische SEO-Hygiene (15/100).</strong> Canonical-Tags, Sitemap-Aktualit&auml;t, Title- und Description-L&auml;ngen. Grundlagenarbeit, die verhindert, dass Crawl-Probleme sonst solide Inhalte untergraben.</p>
          <p><strong>llms.txt (5/100).</strong> Bewusst niedrig gewichtet. Google best&auml;tigte im August 2026, dass Google Search llms.txt ignoriert. Rund 97&thinsp;% der ver&ouml;ffentlichten llms.txt-Dateien erhalten null Crawler-Anfragen. Haben ist besser als nicht haben &mdash; aber kein Priorit&auml;tsthema. Unser GEO-Audit-Score f&uuml;r pmax.online liegt bei 97/100.</p>

          <h2 id="how-to-track">Wie Sie Ihre eigene KI-Sichtbarkeit tracken</h2>
          <p>Manuelles Tracking &mdash; eigene Prompts in ChatGPT, Perplexity, Claude und Gemini &mdash; ist der Einstieg f&uuml;r jedes KI-Sichtbarkeits-Programm. Die Einschr&auml;nkung: KI-Antworten sind nicht-deterministisch. Ein einzelner Run ist ein Datenpunkt, kein Trend.</p>
          <p>F&uuml;r aussagekr&auml;ftiges Tracking ben&ouml;tigen Sie drei Dinge. <strong>Mehrere Runs pro Prompt</strong> &mdash; mindestens 15&ndash;20, um eine Zitierungsrate mit verl&auml;sslichem Fehlerbereich zu erhalten. &bdquo;34,5&thinsp;% &plusmn; 3,3&thinsp;% basierend auf 2.591 Runs&ldquo; ist eine Messung. &bdquo;34,5&thinsp;%&ldquo; ist eine Zahl. <strong>Abdeckung &uuml;ber mehrere Engines</strong> &mdash; jede Engine hat ein anderes Zitierungsverhalten. Nur ChatGPT zu tracken bedeutet, einen Bruchteil des Marktes zu messen. <strong>Trenddaten &uuml;ber Zeit</strong> &mdash; ein einmaliges Audit zeigt, wo Sie heute stehen. Systematisches Tracking &uuml;ber Wochen und Monate zeigt, ob Ihre Ma&szlig;nahmen tats&auml;chlich wirken.</p>
          <p>Wir nutzen <a href="https://crunchjunkie.io/" target="_blank" rel="noopener">CrunchJunkie</a> daf&uuml;r: alle 35 Prompts, alle 10 Engines, kontinuierliches Tracking mit Fehlerbereichs-Reporting und Wettbewerbs-Benchmarking. Unsere <a href="/de/services/ai-visibility/">KI-Sichtbarkeits-Leistung</a> umfasst Tracking-Einrichtung, ein vollst&auml;ndiges GEO-Audit und monatliches Reporting.</p>

          <h2>Haben Sie Fragen dazu?</h2>
          <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=ki-sichtbarkeit-ai-visibility">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
'meta-ads-agency-vs-in-house': {
  title: 'Meta Ads Agentur oder In-House? Ein ehrlicher Vergleich.',
  deck: 'Agentur-Retainer, In-House-Stelle oder Freelancer — echte Kosten, realistische ROAS-Benchmarks und wann welche Option wirklich die richtige ist.',
  toc: ['Die Kernfrage', 'Was es wirklich kostet', 'Wann In-House gewinnt', 'Wann die Agentur gewinnt', 'Finca Es Pinar: ein echter Wechsel', 'Sechs Fragen vor der Entscheidung'],
  faqs: [
    {
      q: 'Was kostet eine Meta Ads Agentur in Deutschland oder Spanien?',
      a: 'Ein professioneller Meta-Ads-Retainer liegt in Deutschland typischerweise bei 1.500–4.500 € pro Monat — inklusive Strategie, Kampagnenmanagement, Creative-Briefing und Reporting. Spanische Agenturen arbeiten in einer ähnlichen Spanne. Prozentuale Modelle (10–15 % des Mediabudgets) existieren, schaffen aber perverse Anreize: Die Agentur verdient mehr, wenn Sie mehr ausgeben — unabhängig vom Ergebnis.',
    },
    {
      q: 'Welchen ROAS kann ich mit Meta Ads im Hospitality-Bereich erwarten?',
      a: 'Gut strukturierte Hospitality-Kampagnen auf Meta erzielen typischerweise einen ROAS von 2,5× bis 5×. Der WordStream-2024-Facebook-Ads-Benchmark-Report weist branchenübergreifend etwa 2,87× aus. Hospitality liegt leicht darüber, wenn Creative und Landing Pages konversionsorientiert aufgebaut sind.',
    },
    {
      q: 'Kann ich Meta Ads selbst verwalten, ohne eine Agentur?',
      a: 'Ja — und bei einem Monatsbudget unter 1.500 € lohnt sich ein Agentur-Retainer wirtschaftlich für keine Seite. Meta Ads Manager ist zugänglich, und Meta Blueprint bietet kostenlose Zertifizierungskurse. Der ehrliche Engpass ist Zeit: Ein Account sauber zu führen — Creative testen, Frequenz überwachen, Zielgruppen anpassen — erfordert 8–12 Stunden pro Woche.',
    },
    {
      q: 'Ab welchem Budget lohnt sich eine Meta Ads Agentur?',
      a: 'Ab 1.500 € monatlichem Mediabudget beginnt die Retainer-Wirtschaftlichkeit zu greifen. Unter 1.000 € ist Selbstverwaltung oder eine Einmalberatung sinnvoller als ein laufendes Mandat.',
    },
  ],
  prose: (
    <>
      <p>Eine universell richtige Antwort gibt es hier nicht &mdash; das ist das Ehrlichste, was wir vorwegnehmen k&ouml;nnen. Agenturen gewinnen in bestimmten Situationen. In-House-Teams in anderen. Und Freelancer sind f&uuml;r bestimmte Projektscopes wirklich die richtige Wahl.</p>
      <p>Was wir Ihnen geben: echte Zahlen, echte Trade-offs und eine Fallstudie eines Mallorca-Hotels, das von In-House zu pmax gewechselt hat &mdash; damit Sie etwas Konkretes zum Vergleichen haben, keine Agenturmeinung im Framework-Gewand.</p>

      <h2 id="in-house-vs-agency">Die Kernfrage</h2>
      <p>Die meisten Unternehmen, mit denen wir sprechen, haben vor dem Erstkontakt bereits eine vorl&auml;ufige Entscheidung getroffen. Entweder sind sie mit einer Agentur unzufrieden oder mit dem eigenen Team. Beides kann eine valide Einsch&auml;tzung sein &mdash; und beides kann eine Fehldiagnose sein.</p>
      <p>Das Agenturmodell b&uuml;ndelt Expertise, Tools und Kontinuit&auml;t in einem monatlichen Retainer. Sie zahlen f&uuml;r ein Team, das Dutzende Accounts betreut, plattform&uuml;bergreifend testet und Muster erkennt, die ein Einzelaccount nicht hervorbringt. Der Trade-off ist Aufmerksamkeit: Ein solider Mid-Market-Agentur-Manager betreut 15&ndash;20 Kunden gleichzeitig. Ihr Account bekommt einen Bruchteil einer Arbeitswoche.</p>
      <p>Das In-House-Modell bietet volle Aufmerksamkeit, tiefes Markenwissen und enge interne Abstimmung. Der Trade-off: Lernkurve, Recruiting-Aufwand und Gesamtkosten. Eine qualifizierte Meta-Ads-Fachkraft kostet in Deutschland 45.000&ndash;70.000 &euro; all-in pro Jahr &mdash; Lohnnebenkosten, Tools und Weiterbildung eingerechnet.</p>

      <h2 id="real-costs">Was es wirklich kostet</h2>
      <p>Laut WordStream-2024-Facebook-Ads-Benchmark-Report lag der durchschnittliche CPM auf Meta bei 9,40 &euro;, die Klickrate bei 0,9&nbsp;% und der CPC bei rund 1,12 &euro;. Das sind Anzeigenkosten. Was Sie zus&auml;tzlich f&uuml;r das Management zahlen, variiert stark.</p>

      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Modell</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>J&auml;hrl. Managementkosten</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Passt f&uuml;r</th>
            </tr>
          </thead>
          <tbody>
            {[
              { model: 'Agentur', cost: '18.000–54.000 €/Jahr', suits: '1.500–25.000 €/Monat Budget' },
              { model: 'In-House-Stelle', cost: '45.000–70.000 €/Jahr all-in', suits: '>50.000 €/Monat Budget' },
              { model: 'Freelancer', cost: '10.000–28.000 €/Jahr', suits: 'Sprints, einzelne Kanäle' },
              { model: 'Selbstverwaltung', cost: '0 + Tools ~200 €/Monat', suits: '<1.500 €/Monat Budget' },
            ].map(row => (
              <tr key={row.model} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.model}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0' }}>{row.cost}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontSize: 12, color: '#949494' }}>{row.suits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>&bdquo;Die wirklichen Kosten einer In-House-Stelle erkennen die meisten Unternehmen erst nach zw&ouml;lf Monaten&ldquo;, sagt Philipp Enders, Gr&uuml;nder von pmax. &bdquo;Recruiting, Onboarding, Lernkurve &mdash; und dann die Erkenntnis, dass eine Person Creative, Strategie, Analyse und Plattformmanagement nicht gleichzeitig stemmen kann.&ldquo;</p>

      <h2 id="when-in-house-wins">Wann In-House gewinnt</h2>
      <p>Nehmen Sie das nicht unkritisch von einer Agentur. In-House ist in konkreten Situationen die richtige Wahl.</p>
      <p><strong>Sie investieren mehr als 50.000 &euro; pro Monat allein in Meta.</strong> Bei diesem Volumen wird geteilte Agenturaufmerksamkeit zum Engpass. Ein dediziertes In-House-Team iteriert schneller, brieft Creative auf k&uuml;rzeren Zyklen und h&auml;lt mehr Account-Kontext.</p>
      <p><strong>Ihre Produktdaten sind vertraulich.</strong> Wenn Ihre besten Creative-Ans&auml;tze auf internen Kundendaten oder propriet&auml;rer Marktforschung basieren, die Sie nicht teilen k&ouml;nnen oder wollen, gewinnt In-House per Definition.</p>
      <p><strong>Sie sind in einem schnelldrehenden DTC- oder Mode-Vertical.</strong> Marken, die drei Kollektionen pro Saison droppen und w&ouml;chentlich neuen Content produzieren, brauchen Creative-Operations im selben Rhythmus. Das ist &uuml;ber eine Agenturbeziehung schwerer zu halten.</p>
      <p>Ein ehrlicher Vorbehalt: Ein kompetentes In-House-Team aufzubauen dauert 6&ndash;12 Monate ab der Einstellungsentscheidung. Bis dahin lernen Sie auf lebendem Budget. Viele Unternehmen, die In-House versuchen, kommen die ersten zw&ouml;lf Monate trotzdem zur Agentur zur&uuml;ck &mdash; ein teurer Weg zum selben Ziel.</p>

      <h2 id="when-agency-wins">Wann die Agentur gewinnt</h2>
      <p>F&uuml;r die meisten Unternehmen mit 1.500&ndash;25.000 &euro;/Monat Meta-Budget liefert eine Agentur bessere Ergebnisse als die Alternativen. Die Arithmetik ist eindeutig: Account-Struktur, Creative-Strategie, Audience-Architektur, Attribution-Setup &mdash; das einzeln einzustellen kostet mehr als ein Retainer.</p>
      <p>Agenturen bringen auch plattform&uuml;bergreifende Mustererkennung. Wir verwalten Meta neben Google Ads, TikTok, LinkedIn und Pinterest f&uuml;r Kunden aus verschiedenen Branchen. Ver&auml;nderungen in Metas Algorithmus sehen wir im Portfolio fr&uuml;her als jede einzelne Marke.</p>
      <p>Unsere <a href="/de/services/paid-social/">Paid-Social-Leistung</a> deckt Meta, LinkedIn, TikTok und Pinterest ab. Ausgew&auml;hlte Ergebnisse mit echten Zahlen finden Sie in unseren <a href="/de/cases/">Referenzen</a>.</p>

      <h2 id="finca-es-pinar">Finca Es Pinar: ein echter Wechsel</h2>
      <p>Finca Es Pinar ist ein Boutique-Landhotel in Calvi&agrave;, Mallorca. Elf Zimmer, starke Stammgastbasis, saisonale Spitzen in Mai&ndash;Juni und September&ndash;Oktober. Als sie Anfang 2026 zu uns kamen, hatten sie 18 Monate lang Meta Ads intern gemanagt &mdash; durch eine Teilzeit-Koordinatorin, die gleichzeitig Social Media und Newsletter betreute.</p>
      <p>Die Kampagnen liefen. Die Ergebnisse waren m&auml;&szlig;ig: ROAS 2,1&times; bei 2.400 &euro; monatlichem Budget, rund 68 &euro; pro Buchungs-Lead. Die besten Direktbuchungsmonate h&auml;ngten trotzdem noch vom OTA-Traffic ab.</p>
      <p>Die Probleme waren struktureller Natur: Zielgruppen zu breit und nie gek&uuml;hlt, Creative aus Instagram-Posts recycelt statt f&uuml;r Conversion gebaut, Attribution mit Doppelz&auml;hlung OTA-gest&uuml;tzter Conversions durch einen falsch konfigurierten Pixel. Keine systematische Creative-Rotation, keine Frequency Caps, kein Retargeting-Trichter jenseits einer generischen Website-Besucher-Zielgruppe.</p>

      <div style={{ overflowX: 'auto', margin: '24px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
              <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kennzahl</th>
              <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Vorher</th>
              <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Nachher (12 Wochen)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Meta Ads ROAS', before: '2,1×', after: '4,3×' },
              { metric: 'Kosten pro Buchungs-Lead', before: '68 €', after: '31 €' },
              { metric: 'Monatliches Ad-Budget', before: '2.400 €', after: '2.400 €' },
              { metric: 'Direktbuchungsanteil', before: '22 %', after: '38 %' },
              { metric: 'Aktive Creative-Varianten', before: '3', after: '14' },
            ].map(row => (
              <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>Das Budget blieb unver&auml;ndert. Was sich &auml;nderte: Zielgruppensegmentierung nach Lead-Quelle und Geografie, Conversion-fokussiertes Creative von Grund auf neu, Frequency Capping pro Funnel-Stufe und eine Retargeting-Sequenz, die die Botschaft an den Buchungsfortschritt der G&auml;ste anpasste. Die Attribution wurde &uuml;ber die Meta Conversions API, direkt verbunden mit dem Property-Management-System, korrigiert.</p>

      <h2 id="what-to-ask">Sechs Fragen vor der Entscheidung</h2>
      <ol>
        <li><strong>Wie hoch ist Ihr monatliches Ad-Budget?</strong> Unter 1.500 &euro;: Selbstverwaltung oder Freelancer. 1.500&ndash;25.000 &euro;: Agentur-Wirtschaftlichkeit greift klar. &Uuml;ber 50.000 &euro;: In-House beginnt Sinn zu ergeben.</li>
        <li><strong>Haben Sie intern jemanden, der Creative briefen kann?</strong> Strategie liefert die Agentur. Creative-Briefing erfordert Markenwissen, das im Unternehmen sitzt.</li>
        <li><strong>Wie ist Ihr Attribution-Setup?</strong> Wenn Sie nicht wissen, ob Ihr ROAS View-Through oder Click-Through misst, sind Ihre aktuellen Zahlen m&ouml;glicherweise unzuverl&auml;ssig. Zuerst Attribution reparieren, dann Modelle vergleichen.</li>
        <li><strong>Sind Sie auf mehreren Paid-Kan&auml;len aktiv?</strong> Wenn ja, l&ouml;st eine Mehrkanal-Agentur die Koordination und Budget-Allokation besser als parallele In-House-Spezialisten in Silos.</li>
        <li><strong>Was kostet eine Fehlbesetzung?</strong> Eine falsche In-House-Stelle kostet 6&ndash;12 Monatsgeh&auml;lter plus Recruiting-Fees &mdash; typischerweise 40.000&ndash;70.000 &euro; Risiko. Das geh&ouml;rt ehrlich in den Vergleich.</li>
        <li><strong>Sind Sie ein Saisonbetrieb?</strong> Hotellerie, Tourismus und Events brauchen schnelle Budget-Skalierung. Agenturen skalieren leichter als Headcount.</li>
      </ol>

      <h2>Haben Sie Fragen dazu?</h2>
      <p>Falls das auf Ihr Unternehmen zutrifft, <a href="/de/contact/?topic=meta-ads-agency-vs-in-house">schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
    </>
  ),
},
    'ai-visibility-tracking-tools-2026': {
      toc: [
        'Das Abrechnungsproblem, das kein Anbieter bewirbt',
        'Was BYOK wirklich ändert',
        'Warum Sichtbarkeits-Prozentsätze ohne Stichprobengrößen lügen',
        'Eine Metrik, die kein anderes Tool erfasst: Follow-up Survival',
        'GEO-Audits: warum die Evidenzbasis zählt',
        'Eigene Off-Site-Zitationen',
        'Wann CrunchJunkie nicht die richtige Wahl ist',
        'Das ehrliche Fazit',
      ],
      faqs: [
        {
          q: 'Was ist BYOK beim KI-Sichtbarkeits-Tracking?',
          a: 'BYOK steht für Bring Your Own Key. Anstatt API-Aufrufe in ein Prompt-Kontingent zu verpacken und pauschal mit Aufschlag zu berechnen, lässt ein BYOK-Modell Sie Ihre eigenen API-Keys direkt mit den Modell-Anbietern verbinden (OpenAI, Google, Anthropic usw.). Sie zahlen die Anbieter zu Einkaufspreisen; die Plattform berechnet ein Abonnement auf anderer Basis — bei CrunchJunkie: die Anzahl der getrackten Marken. CrunchJunkie bietet BYOK neben Managed AI an. Bei Managed AI führt CrunchJunkie die Scans über eigene Konten aus und rechnet sie als eigene Position ab. In beiden Fällen gibt es kein Prompt-Limit, und die Scan-Kosten stehen separat auf der Rechnung.',
        },
        {
          q: 'Was ist Follow-up Survival in der KI-Suche?',
          a: 'Follow-up Survival ist eine Multi-Turn-KI-Sichtbarkeitsmetrik, die misst, ob eine Markenempfehlung standhält, wenn ein Käufer seine Anfrage in derselben Unterhaltung eingrenzt. Standard-KI-Sichtbarkeits-Tracking erfasst, ob eine Marke als Reaktion auf einen breiten Discovery-Prompt erschien (Turn 1). Follow-up Survival sendet eine konfigurierte, engere Folgefrage in derselben Unterhaltung (Turn 2) und misst, welche Marken die Verfeinerung überstehen. Eine Marke kann in der breiten Anfrage sichtbar sein und in dem Moment verschwinden, wenn eine reale Einschränkung angewendet wird. CrunchJunkie ist das einzige KI-Sichtbarkeits-Tool, das diese Metrik produktisiert.',
        },
        {
          q: 'Wie viele KI-Engines trackt CrunchJunkie?',
          a: 'CrunchJunkie trackt zehn KI-Engines: ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek. Alle zehn sind in jedem Plan enthalten — es gibt keine Engine-Add-ons oder gestufte Engine-Zugänge.',
        },
        {
          q: 'Was prüft ein GEO-Audit?',
          a: 'Ein GEO-Audit bewertet, wie bereit eine Website ist, von KI-Suchmaschinen gecrawlt und zitiert zu werden. CrunchJunkies Audit umfasst fünf Kategorien: Crawler-Zugang (ob KI-Bots Ihre Seiten erreichen können), Content-Zugänglichkeit (ob Content server-gerendert und für die Extraktion strukturiert ist), strukturierte Daten (JSON-LD-Qualität und -breite), technische SEO-Hygiene (Canonical, Sitemap, Title/Description-Längen) und llms.txt (das entstehende Dateiformat für KI-Crawler-Anleitungen). Jedem Check wird eine Evidenzbasis zugewiesen — Research, Documented, Convention oder Heuristic — die bestimmt, wie er im Gesamtscore von 0–100 gewichtet wird.',
        },
        {
          q: 'Welches KI-Sichtbarkeits-Tool ist am günstigsten für das Tracking mehrerer Marken?',
          a: 'Bei einer Konfiguration von 50 Prompts pro Marke, 5 Engines und wöchentlichem Scannen ist CrunchJunkie die günstigste Option, die über mehrere Marken skaliert. Bei 5 Marken betragen die Jahreskosten etwa $2.873 (Plattformgebühr plus BYOK-API-Kosten) gegenüber $3.229 für LLM Pulse, $4.884 für OtterlyAI und $9.636 für Peec AI. LLM Pulse ist bei einer einzelnen Marke günstiger (~$529/Jahr vs. CrunchJunkies ~$601), setzt aber Prompt-Limits und behandelt mehrere Engines als kostenpflichtige Add-ons. Diese Zahlen sind eine Schätzung vom August 2026 zu den damaligen Planpreisen; die CrunchJunkie-Pläne haben sich seitdem geändert.',
        },
      ],
      prose: (
        <>
          <p>Der Markt für KI-Sichtbarkeits-Tools hat ein spezifisches Problem: Er entwickelt sich schnell genug, dass die meisten Käufer noch nicht wissen, welche Fragen sie stellen sollen. Anbieter wissen das, und manche nutzen es aus.</p>
          <p>Ich habe die letzten Monate damit verbracht, diese Plattformen zu testen &mdash; nicht Demo-Calls anzuschauen, sondern sie tatsächlich auf Kundenkonten laufen zu lassen, zu prüfen, ob die Zahlen stimmen, und Fragen zu stellen, die in Verkaufsgesprächen nicht auftauchen. Das sind meine Erkenntnisse.</p>
          <p>Sie wollen gerade eine kostenlose Testphase starten? Lesen Sie vorher, <a href="/de/blog/ki-sichtbarkeits-tool-testen/">wie Sie ein KI-Sichtbarkeits-Tool in 7 oder 14 Tagen richtig testen</a>, damit die Testphase Ihre Frage beantwortet.</p>

          <h2 id="metering-problem">Das Abrechnungsproblem, das kein Anbieter bewirbt</h2>
          <p>Bevor Sie Features vergleichen, verstehen Sie, wie jedes Tool abrechnet. Das Preismodell bestimmt, was Sie sich leisten können zu tracken &mdash; und das bestimmt, was Sie tatsächlich über Ihre KI-Suchpräsenz wissen.</p>
          <p>Drei Modelle dominieren den Markt.</p>
          <p><strong>Prompt-basierte Abrechnung.</strong> Sie kaufen ein Prompt-Kontingent. 50 auf Einsteigerniveau, vielleicht 150 im nächsten Tier, 350 wenn Sie bereit sind, dafür zu zahlen. Jede Anfrage, die Sie monitoren möchten, verbraucht einen Prompt. Wollen Sie mehr kaufreisebezogene Fragen tracken? Mehr Prompts. Wollen Sie die Liste aktualisieren, wenn sich das KI-Suchverhalten ändert? Sie schöpfen aus demselben Kontingent.</p>
          <p>Die praktische Konsequenz: Sie beginnen, Ihr eigenes Tracking zu rationieren. Sie wählen 50 Prompts und hoffen, dass es die richtigen sind. Sie lassen die Long-Tail-Anfragen weg. Sie aktualisieren die Liste nicht, wenn sich etwas am Markt verändert. Am Ende haben Sie ein ordentliches Dashboard, das widerspiegelt, was Sie sich leisten konnten zu tracken &mdash; nicht das, was tatsächlich passiert.</p>
          <p><strong>Engine-basierte Abrechnung.</strong> Viele Tools inkludieren 3&ndash;4 KI-Engines im Basispaket und berechnen den Rest extra. Claude kostet oft Aufpreis. Gemini ist möglicherweise gesperrt. Copilot ist manchmal in Standard-Plänen gar nicht verfügbar.</p>
          <p>OtterlyAI berechnet je nach Plan $29&ndash;$439 extra pro Monat für Claude-Tracking. Peec AI gibt Ihnen drei der sechs unterstützten Engines pro Plan &mdash; jede weitere Engine kostet $30&ndash;$140 extra pro Monat on top. Wenn Sie einen Listenpreis sehen, müssen Sie erst die Engine-Rechnung aufmachen, bevor Sie ihn akzeptieren.</p>
          <p><strong>Abrechnung pro Domain oder Marke.</strong> Semrush&rsquo;s AI Visibility Toolkit berechnet $99 pro Domain und Monat. Transparent und planbar bei einer Marke; brutal, wenn Sie das über eine Agentur-Kundenliste multiplizieren.</p>

          <h2 id="byok">Was BYOK wirklich ändert</h2>
          <p>CrunchJunkie geht die ganze Preisfrage anders an. Statt API-Aufrufe in ein Prompt-Kontingent zu verpacken, teilt es die Rechnung in zwei Teile: ein Abonnement auf Basis der Anzahl getrackter Marken, und die Scans. Für die Scans gibt es zwei Wege. Mit Managed AI führt CrunchJunkie sie über eigene Konten aus und rechnet sie als eigene Position ab. Mit eigenen API-Keys (BYOK) gehen Ihre Anfragen direkt an OpenAI, Google, Anthropic und die anderen Anbieter, und Sie zahlen diese zu Einkaufspreisen.</p>
          <p>Das Ergebnis: kein Prompt-Limit. Alle zehn Engines &mdash; ChatGPT, Gemini, <a href="/de/blog/perplexity-visibility/">Perplexity</a>, Claude, Google AI Overviews, Google AI Mode, Microsoft Copilot, Grok, Meta AI und DeepSeek &mdash; sind in jedem Plan ab der untersten Stufe enthalten. Keine Engine-Add-ons.</p>
          <p>Das verändert die Anreizstruktur konkret. Mit einem Prompt-Limit haben Sie einen Grund, weniger Anfragen zu tracken als Sie sollten. Ohne Limit tracken Sie, was tatsächlich sinnvoll ist.</p>
          <p>So sehen die Jahreskosten bei einer konsistenten Konfiguration &mdash; 50 Prompts pro Marke, 5 Engines, wöchentliches Scannen, Jahresabrechnung &mdash; für Tools mit öffentlichen Preisangaben aus:</p>

          <div style={{ overflowX: 'auto', margin: '24px 0 8px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>Tool</th>
                  <th style={{ textAlign: 'left', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>Abrechnung</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>1 Marke / J.</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>5 Marken / J.</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b', whiteSpace: 'nowrap' }}>10 Marken / J.</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'CrunchJunkie', href: 'https://crunchjunkie.io/pricing', meter: 'nur Marken', one: '$601', five: '$2,873', ten: '$6,105', highlight: true },
                  { tool: 'LLM Pulse', href: 'https://llmpulse.ai/pricing', meter: 'Prompts + Projekt', one: '$529', five: '$3,229', ten: '$7,763', highlight: false },
                  { tool: 'Peec AI', href: 'https://peec.ai/pricing', meter: 'Prompts + Engine', one: '$1,932', five: '$9,636', ten: '—', highlight: false },
                  { tool: 'Semrush', href: 'https://www.semrush.com/prices/', meter: 'Domain', one: '$1,908 +Abo', five: '$9,540 +Abo', ten: '$19,080 +Abo', highlight: false },
                  { tool: 'OtterlyAI', href: 'https://otterly.ai/pricing', meter: 'Prompts + Engine', one: '$2,508', five: '$4,884', ten: '$7,260', highlight: false },
                  { tool: 'Scrunch *', href: 'https://scrunch.com', meter: 'Marken-Workspace', one: '~$3,000', five: '—', ten: '—', highlight: false },
                  { tool: 'Evertune', href: 'https://www.evertune.ai', meter: 'Flatrate (Prompt-Vol.)', one: '$9,600', five: '$9,600', ten: '$9,600', highlight: false },
                  { tool: 'Ahrefs †', href: 'https://ahrefs.com/pricing', meter: 'Basis + Add-on', one: '$9,936 +Abo', five: '$9,936 +Abo', ten: '$9,936 +Abo', highlight: false },
                  { tool: 'GEOly ‡', href: 'https://www.geoly.ai', meter: 'Tier + Engine-Gate', one: '$11,988', five: '$11,988', ten: '—', highlight: false },
                ].map(({ tool, href, meter, one, five, ten, highlight }) => (
                  <tr key={tool} style={{ borderBottom: '1px solid #1e1e1e' }}>
                    <td style={{ padding: '10px 16px 10px 0', fontWeight: highlight ? 600 : 400, color: highlight ? '#f6f4ef' : '#b4b4b4', whiteSpace: 'nowrap' }}><a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>{tool}</a></td>
                    <td style={{ padding: '10px 16px', fontSize: 12, color: '#6a6a6a', whiteSpace: 'nowrap' }}>{meter}</td>
                    <td style={{ textAlign: 'right', padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{one}</td>
                    <td style={{ textAlign: 'right', padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{five}</td>
                    <td style={{ textAlign: 'right', padding: '10px 0 10px 16px', fontFamily: 'var(--font-mono)', fontSize: 12, color: highlight ? '#3cffd0' : '#b4b4b4', whiteSpace: 'nowrap' }}>{ten}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12, color: '#949494', lineHeight: 1.75, marginBottom: 24, borderTop: '1px solid #2d2d2d', paddingTop: 16 }}>
            <p style={{ margin: '0 0 12px', color: '#f6f4ef' }}>Diese Zahlen sind eine Schätzung vom August 2026 zu den damaligen Planpreisen. Die CrunchJunkie-Pläne sind seitdem teurer geworden (aktuelle Preise weiter unten), und auch die Preise der Mitbewerber können sich geändert haben.</p>
            <p style={{ margin: '0 0 8px', color: '#b4b4b4', fontWeight: 500 }}>So lesen Sie diese Tabelle</p>
            <p style={{ margin: '0 0 6px' }}>Jedes Tool ist bei identischer Konfiguration bewertet, damit die Zahlen direkt vergleichbar sind: <strong style={{ color: '#f6f4ef' }}>50 Prompts pro Marke, 5 KI-Engines, wöchentliches Scannen, Jahresabrechnung</strong>. Nur die Plankosten bei dieser genauen Konfiguration werden gezeigt &mdash; kein Rosinenpicken bei günstigeren Tiers, die die Anforderungen nicht erfüllen würden.</p>
            <p style={{ margin: '0 0 6px' }}>CrunchJunkies Zahl ist das Plattform-Abonnement <em>plus</em> geschätzte BYOK-API-Kosten (was Sie OpenAI, Google, Anthropic usw. direkt zahlen). Die Schätzung ist konservativ &mdash; die tatsächlichen API-Kosten bei 50 Prompts/Woche sind typischerweise niedriger, und Sie sehen genau, was Sie ausgeben, weil Sie die Anbieter direkt zu Einkaufspreisen ohne Aufschlag zahlen.</p>
            <p style={{ margin: '0 0 12px' }}>Ein Strich (&mdash;) bedeutet, dass kein Self-Serve-Plan diese Konfiguration abdeckt &mdash; Sie bräuchten ein Custom-Enterprise-Angebot.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>* Scrunch-Preise ändern sich häufig; Angabe vom August 2026 &mdash; vor dem Zitieren auf scrunch.com prüfen.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>&dagger; Ahrefs: Basisplan ($129/Mo.) + Brand-Radar-Add-on mit allen Engines ($699/Mo.). Das enthaltene Brand-Radar-Prompt-Kontingent umfasst nur 5&ndash;20 Prompts &mdash; das Add-on ist erforderlich, um 50+ zu tracken.</p>
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>&Dagger; GEOly: 5-Engine-Abdeckung erfordert den $999/Mo.-Tier; max. 5 Marken. 10-Marken-Konfiguration nicht im Self-Serve-Plan verfügbar.</p>
            <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px' }}>Mitbewerberpreise von öffentlichen Preisseiten verifiziert, wo zugänglich; andernfalls aus sekundären Quellen. Preise ändern sich häufig &mdash; vor dem Abschluss prüfen.</p>
          </div>

          <p>Ein ehrlicher Vorbehalt, den diese Tabelle nicht verstecken sollte: <strong>LLM Pulse ist bei einer Marke günstiger</strong> (&sim;$529/Jahr vs. CrunchJunkies &sim;$601 in der Schätzung vom August). Wenn Sie ein kleines Programm betreiben, keine Multi-Engine-Abdeckung brauchen und mit einem Prompt-Limit leben können, ist es neben CrunchJunkie einen Blick wert. LLM Pulse setzt Prompt-Limits und behandelt Copilot und Claude als kostenpflichtige Add-ons &mdash; bei einer Marke mit begrenzten Prompts und wenigen Engines beißen diese Einschränkungen möglicherweise nicht.</p>
          <p>Ab fünf Marken dreht sich die Rechnung um. Ab zehn Marken kann Peec AI die Konfiguration nicht einmal ohne Custom-Enterprise-Gespräch anbieten. Semrush läuft bei $19.000+ pro Jahr, bevor das erforderliche Basis-Abonnement hinzukommt.</p>
          <p>Aktuelle CrunchJunkie-Pläne (EUR zzgl. MwSt., Jahresabrechnung): <strong>Solo &euro;12/Monat</strong> (1 Marke) &middot; <strong>Starter &euro;49/Monat</strong> (5 Marken) &middot; <strong>Pro &euro;124/Monat</strong> (20 Marken) &middot; <strong>Agency &euro;186/Monat</strong> (40 Marken). Bei monatlicher Abrechnung: &euro;14 / &euro;59 / &euro;149 / &euro;224. Die Scans kommen dazu, über Managed AI oder über eigene API-Keys zu Einkaufspreisen.</p>

          <h2 id="sample-sizes">Warum Sichtbarkeits-Prozentsätze ohne Stichprobengrößen lügen</h2>
          <p>Das Problem mit KI-Antwortsystemen, das die meisten Sichtbarkeits-Dashboards still übergehen: Sie sind nicht-deterministisch.</p>
          <p>Führen Sie denselben Prompt zweimal in ChatGPT aus, mit demselben Account, fünf Minuten auseinander. Sie können unterschiedliche Marken in der Antwort, unterschiedliches Framing, unterschiedliche Quellenlisten erhalten. <a href="https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/" target="_blank" rel="noopener noreferrer">Eine SparkToro-Studie</a> fand weniger als 1&thinsp;% Überschneidung zwischen ChatGPT und Google AI, die in zwei separaten Antworten auf dieselbe Anfrage dieselbe Markenliste nannten.</p>
          <p>Das ist kein Randfall. So funktionieren diese Systeme &mdash; sie samplen aus Wahrscheinlichkeitsverteilungen, aktualisieren sich kontinuierlich, personalisieren basierend auf Kontext. Jede KI-Sichtbarkeitszahl, die Sie sehen, basiert auf einer Stichprobe von Antworten, nicht einer vollständigen Erhebung.</p>
          <p>Wenn ein Tool Ihnen &bdquo;34&thinsp;% Sichtbarkeit&ldquo; zeigt &mdash; was bedeutet das genau? Haben sie den Prompt einmal ausgeführt? Dreimal? Zwanzig Mal? Ist 34&thinsp;% eine stabile Messung mit schmalem Fehlerbereich, oder ein einzelner Datenpunkt, der überall zwischen 10&thinsp;% und 60&thinsp;% hätte landen können?</p>
          <p>Die meisten Tools sagen es Ihnen nicht. Sie zeigen die Zahl.</p>
          <p>CrunchJunkie führt jeden Prompt mehrfach aus und zeigt Stichprobengröße und Fehlerbereich neben jeder Sichtbarkeitszahl. Die Produktphilosophie ist explizit: Eine einzelne KI-Antwort ist eine Stichprobe, kein Trend. Jede Metrikänderung wird gegen ihren Fehlerbereich abgewogen, bevor sie als handlungsrelevante Bewegung gilt.</p>
          <p>Das spielt für Agenturen die größte Rolle. Wenn Sie einem Kunden KI-Sichtbarkeit berichten und die Zahl um vier Punkte fällt, müssen Sie wissen, ob das ein echtes Signal ist oder Rauschen. Ohne Stichprobengröße und Fehlerbereiche zeigen Sie einem Kunden ein Diagramm, das möglicherweise nichts bedeutet. Mit ihnen können Sie mit Gewissheit sagen, ob sich wirklich etwas bewegt hat.</p>

          <h2 id="follow-up-survival">Eine Metrik, die kein anderes Tool erfasst: Follow-up Survival</h2>
          <p>Überlegen Sie, wie Menschen KI tatsächlich für kommerzielle Entscheidungen nutzen.</p>
          <p>Jemand fragt ChatGPT: <em>&bdquo;Was sind die besten Projektmanagement-Tools für verteilte Teams?&ldquo;</em> Ihre Marke erscheint. Sichtbarkeit: erfasst. Gewonnen.</p>
          <p>Aber die Unterhaltung geht weiter. Die Nachfrage: <em>&bdquo;Welches davon eignet sich am besten für ein Team unter fünfzehn Personen, das nicht pro Nutzer zahlen möchte?&ldquo;</em></p>
          <p>Ihre Marke verschwindet.</p>
          <p>Sie haben die breite Discovery-Anfrage gewonnen und verloren, sobald eine echte Einschränkung angewendet wurde. Das Standard-Sichtbarkeits-Dashboard hat das nie erfasst &mdash; es hat Turn&nbsp;1 gemessen und aufgehört.</p>
          <p>CrunchJunkie nennt das <strong>Follow-up Survival</strong>: eine Multi-Turn-Metrik, die misst, ob eine Empfehlung standhält, wenn ein Käufer seine Frage in derselben Unterhaltung eingrenzt. Die Plattform führt den Discovery-Prompt aus, erfasst, welche Marken erscheinen (Turn&nbsp;1), sendet eine konfigurierte Folgefrage in derselben Unterhaltung (Turn&nbsp;2) und misst, welche Marken die Verfeinerung überstehen.</p>
          <p>Kein anderes Tool in der Kategorie produktisiert das. Es ist als Opt-in-Pilotfeature auf bezahlten Plänen verfügbar und kostet ungefähr doppelt so viel pro Prompt &mdash; weil es zwei Konversations-Turns statt eines benötigt.</p>
          <p>Ein Design-Detail, das wichtig ist: Die Folgefrage wird pro Prompt konfiguriert, nicht generisch angewendet. Ein Narrower, der nach &bdquo;beste Projektmanagement-Tools für verteilte Teams?&ldquo; Sinn ergibt, ist nach &bdquo;beste Espressomaschinen unter &euro;200&ldquo; sinnlos. CrunchJunkie erfordert eine per-Prompt-Folgefrage, bietet einen KI-entworfenen Vorschlag zum Überprüfen und Bearbeiten an, und erfasst den genauen verwendeten Text bei jedem Run als Nachweis &mdash; damit Sie genau wissen, was gefragt wurde, und Ergebnisse über Zeit vergleichen können, weil die Frage konsistent bleibt.</p>
          <p>Wenn Ihre Käufer Multi-Turn-KI-Unterhaltungen zur Recherche nutzen &mdash; und B2B-Käufer tun das zunehmend &mdash; ist das Überleben in Turn&nbsp;2 kommerziell aussagekräftiger als Sichtbarkeit in Turn&nbsp;1.</p>

          <h2 id="geo-audits">GEO-Audits: warum die Evidenzbasis zählt</h2>
          <p>Jedes KI-Sichtbarkeits-Tool enthält etwas, das sich <a href="/de/blog/what-is-a-geo-audit/">GEO-Audit</a> nennt &mdash; eine Diagnose, wie bereit Ihre Website ist, von KI-Engines gecrawlt und zitiert zu werden. Die Qualität dieser Audits variiert enorm, aus einem Grund, der erst offensichtlich wird, wenn man genauer hinsieht.</p>
          <p>Die ehrliche Wahrheit zur KI-Suchoptimierung: Wir haben noch keine jahrzehntelange kontrollierte Evidenzbasis. Wir haben einige Peer-Review-Forschungen, veröffentlichte Dokumentationen von Crawler-Anbietern und viel &bdquo;das könnte helfen&ldquo;-Logik, die niemand tatsächlich gemessen hat. Die guten Audit-Tools sind explizit darüber, in welche Kategorie jeder ihrer Checks fällt. Die schlechten nicht.</p>
          <p>CrunchJunkie strukturiert seinen Audit um eine formale Evidenzleiter:</p>
          <ul>
            <li><strong>Research</strong> &mdash; durch Peer-Review-Messung von Zitatraten-Effekten belegt</li>
            <li><strong>Documented</strong> &mdash; veröffentlichtes Plattformverhalten der Crawler-Anbieter selbst</li>
            <li><strong>Convention</strong> &mdash; entstehende Praxis, noch nicht belegt als von KI-Engines konsumiert</li>
            <li><strong>Heuristic</strong> &mdash; sinnvoller Proxy, kein direkter Nachweis</li>
          </ul>
          <p>Die Gewichtung jedes Checks im Gesamtscore skaliert mit seinem Evidenzlevel. Heuristiken können eine Kategorie nicht dominieren. Convention-basierte Checks tragen bewusst geringere Gewichtung.</p>
          <p>Ein konkretes Beispiel: llms.txt. Das war ein stark gehyptes Thema. CrunchJunkie gibt ihm eine Gewichtung von 5 von 100 im Gesamtscore &mdash; bewusst niedrig. Die quartalsweise Forschungsüberprüfung ergab, dass etwa 97&thinsp;% der veröffentlichten llms.txt-Dateien null Crawler-Anfragen erhalten, und Claude Code ist der einzige bestätigte reale Leser des Standards im Maßstab. <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">Googles eigene Leitlinien</a>, aktualisiert im August 2026, stellen explizit fest, dass Google Search llms.txt ignoriert.</p>
          <p>Ein Audit-Tool, das llms.txt mit 15 oder 20 Punkten bewertet, sagt Ihnen, dass es mehr bedeutet als die Evidenz stützt. Das bläht Ihren Score auf für etwas, das Ihnen wahrscheinlich noch nicht hilft, und begräbt die Checks, die tatsächlich relevant sind.</p>
          <p>Auf der Inhaltsseite werden die Checks mit echtem Gewicht durch die <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener noreferrer">KDD-2024-Studie &bdquo;GEO: Generative Engine Optimization&ldquo;</a> (Aggarwal et al., Princeton/IIT Delhi) gestützt, die tatsächliche Zitatraten-Effekte gemessen hat. Zitate im Content verbesserten Zitatraten um 27,8&thinsp;%. Belegte Statistiken: +25,9&thinsp;%. Autoritative externe Zitate: +24,9&thinsp;%.</p>
          <p>Der Audit umfasst fünf Kategorien &mdash; Crawler-Zugang (Gewichtung 30), Content-Zugänglichkeit (30), strukturierte Daten (20), technische SEO-Hygiene (15) und llms.txt (5) &mdash; und erzeugt einen 0&ndash;100-Gesamtscore. Diagnostisch, keine Garantie, und ehrlich darüber, was er nicht weiß.</p>

          <h2 id="off-site-citations">Eigene Off-Site-Zitationen</h2>
          <p>Wenn eine KI-Engine Ihre Marke zitiert, zieht sie oft aus Inhalten, die außerhalb Ihrer Hauptdomain leben: einem YouTube-Kanal, einer LinkedIn-Unternehmensseite, einem Substack-Beitrag, einem Reddit-Thread, an dem Sie teilnehmen.</p>
          <p>&bdquo;Brand Radar&ldquo;-Tools aus dem traditionellen SEO lösen das per Web-Index-Matching &mdash; sie crawlen das offene Web und suchen nach Ihrem Markennamen. Das ist breite Abdeckung, aber rauschig: Sie krediten Ihnen Erwähnungen, die Sie nicht kontrollieren, Inhalte, die andere über Sie geschrieben haben, und Markennamen-Verwechslungen.</p>
          <p>CrunchJunkies Off-Site-Zitations-Tracking funktioniert umgekehrt. Sie deklarieren Ihre eigenen Kanäle &mdash; <code>youtube.com/@ihreMarke</code>, <code>linkedin.com/company/ihreMarke</code>, Ihr Substack, Ihr Medium-Handle. Die Plattform schreibt Ihnen eine Zitation nur zu, wenn sie auf einer URL liegt, die einem deklarierten Kanal entspricht, mit handle-präzisem Matching. Ein YouTube-Video eines anderen Erstellers mit Ihrem Markennamen im Titel zählt nicht.</p>
          <p>Die Konsequenz ist eine wesentlich handlungsrelevantere Ansicht. Sie sehen exakt, welche Ihrer eigenen Kanäle KI-Engines für welche Themen verwenden, und wo Sie Lücken haben. Das lässt sich direkt in Content-Investitionsentscheidungen übersetzen: nicht &bdquo;bauen Sie eine LinkedIn-Präsenz auf&ldquo; (die haben Sie vielleicht schon und sie funktioniert), sondern &bdquo;stärken Sie Ihre YouTube-Abdeckung für diesen spezifischen Themencluster&ldquo;.</p>

          <h2 id="cj-limits">Wann CrunchJunkie nicht die richtige Wahl ist</h2>
          <p>Ein Tool-Leitfaden, der das nicht sagt, ist ein Verkaufspitch.</p>
          <p><strong>Bei einer Marke mit knappem Budget:</strong> LLM Pulse unterbietet CrunchJunkie auf Einzelmarken-Niveau. Wenn Sie ein kleines Programm betreiben, keine Multi-Engine-Abdeckung brauchen und mit einem Prompt-Limit leben können, ist es neben CrunchJunkie einen Blick wert.</p>
          <p><strong>Wenn Sie SEO und KI-Sichtbarkeit in einer Plattform benötigen:</strong> Semrush&rsquo;s AI Visibility Toolkit sitzt in einer vollständigen SEO-Suite &mdash; Keyword-Recherche, Backlink-Analyse, Rank-Tracking, Site-Audits. Wenn Ihr Team bereits in Semrush arbeitet und KI-Sichtbarkeit ohne ein separates Tool möchte, hat diese Integration echten Wert, auch zum höheren Per-Domain-Preis. CrunchJunkie macht kein traditionelles Rank-Tracking. Es ist zweckgebaut für KI-Sichtbarkeit.</p>

          <h2 id="summary">Das ehrliche Fazit</h2>
          <p>Die meisten KI-Sichtbarkeits-Tools 2026 wurden für den Einzelmarken-Fall entwickelt und passen ihre Preise und Architektur unbeholfen für Multi-Marken-Nutzung an. Engine-Gating und Prompt-Limits sind die Art, wie sie Kosten verwalten, die sie nicht transparent an Sie weitergeben können.</p>
          <p>CrunchJunkie wurde mit Multi-Marken-Tracking als First-Class-Case gebaut. Die Scans werden getrennt vom Abonnement abgerechnet, über Managed AI oder eigene Keys, also folgen Ihre Kosten dem, was Sie tatsächlich scannen. Kein Prompt-Rationieren, keine Engine-Add-ons, keine Kontakt-Sales-Mauer ab fünf Kunden.</p>
          <p>Was es in der Praxis unterscheidet, hat weniger mit Feature-Listen zu tun und mehr mit intellektueller Ehrlichkeit: Follow-up Survival, weil Empfehlungsbeständigkeit unter Verfeinerung kommerziell wichtiger ist als Headline-Sichtbarkeit; Stichprobengrößen und Fehlerbereiche, weil KI-Antworten volatil sind; ein evidenzbasierter Audit, weil nicht alles, was Anbieter als &bdquo;GEO-Signal&ldquo; bezeichnen, tatsächlich gemessen wurde.</p>
          <p>Das sind die Dinge, die bestimmen, ob Sie darauf eine Reporting-Praxis aufbauen können &mdash; und ob das, was Sie Kunden zeigen, etwas bedeutet.</p>
          <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Mitbewerberpreise und Kostentabelle verifiziert im August 2026. CrunchJunkie-Planpreise aktualisiert am 22. Oktober 2026 auf crunchjunkie.io/pricing. Mitbewerberpreise gegen öffentliche Preisseiten verifiziert, wo zugänglich; andernfalls aus sekundären Quellen. Preise in dieser Kategorie ändern sich häufig &mdash; vor dem Abschluss prüfen.</p>
          <p>Möchten Sie wissen, wie Ihre Marke in der KI-Suche abschneidet? <a href="/de/contact/?topic=geo-audit">Schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
          <p>Weiterlesen: <a href="/de/blog/what-is-a-geo-audit/">Was ist ein GEO-Audit?</a> &middot; <a href="/de/blog/perplexity-visibility/">Perplexity-Sichtbarkeit</a> &middot; <a href="/de/services/ai-visibility/">Unser KI-Sichtbarkeits-Service</a></p>
        </>
      ),
    },
    'google-ads-ai-disclosure-label': {
      title: 'Google Ads KI-Label — Ursachen, Risiken und Reaktion',
      toc: ['Das Label in der Praxis', 'Wie Performance Max es ausgelöst hat', 'Drei Wege zum Label', 'Die CTR-Frage', 'Was jetzt im Konto zu tun ist', 'Häufige Fragen'],
      faqs: [
        {
          q: 'Was ist das Google-Ads-Label „KI-Offenlegung: Anzeige wurde mit KI erstellt oder bearbeitet"?',
          a: 'Eine Offenlegung, die Google zu Anzeigen hinzufügt, bei denen KI an der Erstellung oder Bearbeitung beteiligt war. Seit dem 9. Juli 2026 erscheint es unter der Anzeigenbeschreibung in Google Suche, YouTube und Discover — sichtbar ohne jede Interaktion. Der Rollout folgt auf Artikel 50 der EU-KI-Verordnung zu Transparenzpflichten bei KI-generierten Inhalten, der am 2. August 2026 in Kraft getreten ist.',
        },
        {
          q: 'Löst Performance Max das KI-Offenlegungslabel automatisch aus?',
          a: 'Ja, in den meisten Standardkonfigurationen. Wenn „Automatisch erstellte Assets" aktiviert ist oder Sie AI Max for Search nutzen, generiert Googles eigene KI Anzeigenvarianten, die das Label automatisch auslösen. Das Label selbst lässt sich nicht deaktivieren — nur die Asset-Generierung, die es verursacht.',
        },
        {
          q: 'Kann ich das KI-Offenlegungslabel in Google Ads deaktivieren?',
          a: 'Nicht direkt. Automatisch erstellte Assets zu deaktivieren und KI-Tools für Anzeigeninhalte zu meiden, beseitigt den Mechanismus, der das Label auslöst — aber es gibt keine Einstellung, die das Label unterdrückt, während KI-generierte Inhalte weiterhin geschaltet werden. Den KI-Inhalt zu entfernen ist der einzig wirksame Weg.',
        },
        {
          q: 'Wirkt sich das KI-Offenlegungslabel auf die Klickrate aus?',
          a: 'Es gibt noch keine statistisch belastbaren Daten. Die prominente Platzierung befindet sich scheinbar in einer Testphase, und das Label ist zu neu, um Schlüsse daraus zu ziehen. Der Bereich, den es am ehesten zu beobachten gilt, sind Branchen mit hohem Vertrauensbedarf — Gesundheit, Finanzen, Rechtsberatung — wo „KI-erstellt" als Reibungssignal wirken könnte. Die praktische Maßnahme: CTR nach Kampagnentyp und Zeitraum ab dem Erscheinen des Labels auf Ihren SERPs segmentieren.',
        },
        {
          q: 'Was ist der Unterschied zwischen automatischer und selbst deklarierter KI-Offenlegung in Google Ads?',
          a: 'Die automatische Offenlegung wird von Google vergeben, wenn eigene KI-Tools — automatisch erstellte Assets, Performance-Max-Asset-Generierung, AI Max for Search — Ihren Inhalt bearbeitet haben. Die selbst deklarierte Offenlegung ist eine neue Kontoeinstellung für Werbetreibende, die externe KI-Tools (ChatGPT, Claude, Bildgeneratoren) eingesetzt und die Ergebnisse in Google Ads hochgeladen haben. Google hat erklärt, Selbstdeklarationen nicht unabhängig zu überprüfen.',
        },
      ],
      prose: (
        <>
          <p>Eine Suche nach <em>Rezept online einlösen</em> &mdash; letzte Woche. Zwei gesponserte Ergebnisse. Beides Online-Apotheken. Beide mit einer Zeile, die vor einem Monat noch nicht dort stand: <strong>„KI-Offenlegung: Anzeige wurde mit KI erstellt oder bearbeitet."</strong> Nicht hinter dem Drei-Punkte-Menü. Direkt zwischen Anzeigentext und Sternebewertung &mdash; sichtbar für alle, die gerade entscheiden, wo sie ihr Rezept einlösen.</p>
          <p>DoktorABC. Shop Apotheke. Zusammen über 1,2 Millionen Bewertungen, beide über 4,7 Sterne. Und beide jetzt öffentlich als KI-erstellt gekennzeichnet &mdash; ausgerechnet in einer Branche, in der jedes Vertrauenssignal, das ein Werbetreibender über Jahre aufgebaut hat, neben einem kurzen Hinweis auf die Entstehung seiner Anzeigentexte steht.</p>
          <p>Das Interessante daran ist nicht, dass diese Apotheken etwas Ungewöhnliches getan haben. Es ist interessant, weil sie es höchstwahrscheinlich gar nicht getan haben &mdash; jedenfalls nicht bewusst. Sie machen das, was Google seit zwei Jahren empfiehlt: Performance Max laufen lassen, Asset-Generierung aktivieren, den Algorithmus optimieren lassen. Nicht sie haben entschieden, ihre Anzeigen mit dem KI-Label zu versehen. Performance Max hat das für sie getan.</p>

          <h2>Das Label in der Praxis</h2>
          <p>Google hat das KI-Offenlegungslabel am 9. Juli 2026 offiziell eingeführt &mdash; für Suchanzeigen, YouTube und Discover. Die Ankündigung klang zunächst unspektakulär: ein neuer Eintrag im Anzeigendetailbereich, sichtbar für Nutzer, die auf das Drei-Punkte-Menü tippen.</p>
          <p>Was der Screenshot oben zeigt, geht einen Schritt weiter: das Label erscheint direkt in der Anzeigenlistung, ohne jede Nutzerinteraktion. Das ist prominenter als das im Juli Angekündigte &mdash; und entspricht exakt dem Testmuster, das Google üblicherweise vor einer breiteren Einführung fährt. Wer das Label heute so sieht, weiß, wo das endet.</p>
          <p>Der regulatorische Hintergrund ist eindeutig. Artikel 50 der EU-KI-Verordnung &mdash; mit Transparenzpflichten für KI-generierte Inhalte &mdash; trat am 2. August 2026 in Kraft. Drei Wochen später erscheinen gut sichtbare KI-Labels auf europäischen SERPs. Google bewegt sich in Richtung EU-Compliance erfahrungsgemäß vor der formalen Durchsetzung, nicht danach.</p>

          <h2>Wie Performance Max es ausgelöst hat</h2>
          <p>Die meisten Kommentare zu diesem Thema behandeln die KI-Offenlegung so, als ob Werbetreibende aktiv entschieden hätten, KI-Tools zu nutzen. Für die Mehrzahl größerer Google-Ads-Konten ist die genauere Beschreibung: Sie haben sich für Performance Max entschieden &mdash; und Performance Max hat sich für KI entschieden.</p>
          <p>Die Asset-Generierungskette funktioniert so: Sie liefern Headlines, Beschreibungen, Bilder und eine URL. Google nutzt sie, um Anzeigenkombinationen zu bauen. Was viele dabei nicht bemerkt haben: Google generiert darüber hinaus <em>zusätzliche</em> Assets &mdash; neue Headline-Varianten, andere Beschreibungsformulierungen &mdash; auf Basis Ihrer Landingpage, testet sie und schaltet sie, ohne Ihre ausdrückliche Freigabe. Diese Funktion heißt „Automatisch erstellte Assets": ein separater Schalter, in vielen Konfigurationen standardmäßig aktiviert.</p>
          <p>Haben diese automatisch erstellten Assets auf Ihren Kampagnen gelaufen, gilt das Label. Sie haben die Vorgaben geliefert. Google hat die Texte geschrieben. Google legt das jetzt offen.</p>
          <p>AI Max for Search geht noch weiter: Es schreibt die Ziel-URL passend zur Suchabsicht um, generiert Keyword-Kombinationen über Ihre eingereichte Liste hinaus und erstellt Anzeigenvarianten, die Sie nicht verfasst haben. In den richtigen Konten bringt es echte Performance-Vorteile. Strukturell ist es KI-erstellte Werbung.</p>

          <h2>Drei Wege zum Label</h2>
          <p>Nicht alle Anzeigen mit dem Label haben es auf demselben Weg bekommen &mdash; das macht einen Unterschied für die Reaktion.</p>
          <p><strong>Weg 1 &mdash; Googles eigene KI-Tools.</strong> Automatisch erstellte Assets, Performance-Max-Asset-Generierung, AI Max for Search. Das Label wird automatisch vergeben, ohne Zutun des Werbetreibenden. Das ist der Hauptweg für die meisten Konten &mdash; und der, den die meisten nicht bewusst gewählt haben.</p>
          <p><strong>Weg 2 &mdash; Externe KI, selbst deklariert.</strong> Wer Anzeigentexte mit ChatGPT, Claude, Midjourney oder anderen externen Tools erstellt und dann in Google Ads hochgeladen hat, soll das über eine neue Kontoeinstellung selbst melden. Google hat ausdrücklich angekündigt, Selbstdeklarationen nicht zu überprüfen. Das ist Compliance auf Vertrauensbasis.</p>
          <p><strong>Weg 3 &mdash; Vollständig manuell verfasst.</strong> Jede Headline, jede Beschreibung ohne KI-Unterstützung geschrieben, automatisch erstellte Assets deaktiviert. Kein Label. Auf großen Konten, die Performance Max im Maßstab betreiben, ist das eine zunehmend seltene Position.</p>
          <p>Es gibt eine vierte Kategorie, für die noch keine klare Linie gezogen ist: Werbetreibende, die KI informell eingesetzt haben &mdash; Texte durch ein Grammatik-Tool laufen lassen, um erste Ideen gebeten und dann umgeschrieben, oder KI-Bildtools für eine Größenanpassung genutzt. Google hat diese Grenze noch nicht definiert.</p>

          <h2>Die CTR-Frage</h2>
          <p>Ehrliche Antwort: Es gibt noch keine belastbaren Daten. Die prominente Platzierung ist ein laufender Test, das Label ist zu neu, und die normale CTR-Varianz macht frühe Signale unlesbar. Was immer jetzt behauptet zu wissen, was das KI-Label mit der Klickrate macht, ist Spekulation &mdash; keine Messung.</p>
          <p>Zwei Szenarien sind gleichermaßen plausibel &mdash; und wahrscheinlich beide in unterschiedlichen Kontexten wahr. Das erste: Das Label verschwindet im visuellen Rauschen, so wie „Gesponsert" es getan hat. Wenn eine Kennzeichnung universell wird, hört sie auf, informativ zu sein. Relevante, KI-gekennzeichnete Anzeigen werden weiter besser klicken als irrelevante ohne Label. Wenn alle es tragen, hat niemand einen relativen Nachteil.</p>
          <p>Das zweite: In Branchen, in denen Vertrauen die Kaufentscheidung treibt &mdash; Gesundheit, Rechtsberatung, Finanzdienstleistungen &mdash; erzeugt „KI-erstellt" genau im falschen Moment eine Reibung. Die Apotheken-Screenshots illustrieren das am deutlichsten. Wer entscheidet, wo er sein Rezept einlöst, trifft eine Gesundheitsentscheidung. „KI-Offenlegung: Anzeige wurde mit KI erstellt oder bearbeitet" wirkt dort anders als unter einer Anzeige für Sportschuhe.</p>
          <p>Der wettbewerbsrelevante Aspekt: Wenn alle Mitbewerber auf einem SERP das Label tragen, stehen alle gleich. Wenn nur einer es hat &mdash; oder nur einer es nicht hat &mdash; wird das auf einer Seite sichtbar, auf der Nutzer aktiv vergleichen. Beobachten Sie Ihre konkreten SERPs auf Ihren wichtigsten Suchanfragen. Allgemeine Branchendaten sagen Ihnen nicht, was in Ihrem Konto passiert.</p>

          <h2>Was jetzt im Konto zu tun ist</h2>
          <p><strong>Herausfinden, was wirklich geschaltet wird.</strong> In Google Ads unter Assets &rarr; Alle Assets die Spalte „Quelle" filtern. Assets, die als „Automatisch erstellt" markiert sind, hat Google generiert. Wenn die seit Monaten laufen, ohne dass jemand sie angeschaut hat, ist das ein guter Moment &mdash; nicht nur wegen des Labels, sondern weil Anzeigentexte zu schalten, die man nie geprüft hat, eine eigene Content-Frage ist.</p>
          <p><strong>Den Schalter prüfen.</strong> Auf Kampagnenebene unter Einstellungen lassen sich automatisch erstellte Assets deaktivieren. Das stoppt die Generierung neuer KI-Assets für diese Kampagne. Bereits erstellte automatische Assets können weiter ausgeliefert werden, bis sie einzeln geprüft und verwaltet werden. Eine Massenentfernungs-Funktion gibt es nicht.</p>
          <p><strong>Jetzt eine CTR-Baseline aufbauen.</strong> Die zwei Wochen vor dem ersten Erscheinen des Labels auf Ihren SERPs in Ihrem Reporting-Tool festhalten. Nach Kampagnentyp segmentieren und innerhalb von Suche nach Anfragetyp &mdash; Markenbegriffe, Mitbewerberbegriffe, generische Suche. Nach vier Wochen Post-Label-Daten vergleichen. Das ist das früheste belastbare Signal, das verfügbar sein wird.</p>
          <p><strong>Keine bewährte Struktur auf Basis unbewiesener Risiken abbauen.</strong> Der Performance-Fall für KI-Asset-Generierung ist etabliert: mehr Kombinationen getestet, mehr Suchabsichten abgedeckt, in der Regel mehr Reichweite bei gleichem Budget. Der Performance-Schaden durch das Label ist es nicht. Kampagnenstruktur unter Ankündigungsdruck umzubauen, ohne eigene Daten als Grundlage, führt in der Regel zu schlechteren Ergebnissen als abzuwarten. Wenn Sie in einer Branche mit echten Vertrauensbedenken tätig sind, kann sich das verschieben &mdash; aber es sollte sich verschieben, wenn Ihre CTR-Daten das nahelegen, nicht wenn ein Artikel das tut.</p>

          <div className="prose-callout">
            <div className="prose-callout-kicker">Fazit</div>
            <p>Das Label ist real und da. Seine kommerzielle Wirkung auf Ihr konkretes Konto ist noch nicht belegt. Die richtige Reaktion ist saubere Messung: wissen, welche Assets KI-generiert sind, diese Woche eine CTR-Baseline aufbauen und strukturelle Kampagnenentscheidungen erst treffen, wenn die eigenen Daten eine Grundlage liefern.</p>
          </div>

          <p>Wenn Sie nicht sicher sind, welche Ihrer Kampagnen das Label trägt oder was in Ihrem Konto gerade passiert, <a href="/de/contact/?topic=google-ads-ai-label">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
          <p>Weiterlesen: <a href="/de/blog/performance-max-2026/">Performance Max 2026 &mdash; die Einstellungen, die wir zuerst ändern</a> &middot; <a href="/de/blog/performance-max-bidding-change-august-2026/">Die Gebotsänderung vom 17. August &mdash; was jetzt zu tun ist</a></p>
        </>
      ),
    },
    'what-is-a-geo-audit': {
      seoTitle: 'Was ist ein GEO-Audit? Ein Praxisleitfaden | pmax',
      toc: ['Nicht einfach ein SEO-Audit', 'Was ein GEO-Audit umfasst', 'Die GEO-Audit-Checkliste', 'Tools', 'Wie oft ist sinnvoll?', 'Häufige Fragen'],
      faqs: [
        { q: 'Was ist ein GEO-Audit?', a: 'Ein GEO-Audit ist eine strukturierte Analyse der Art und Weise, wie KI-Plattformen Ihre Marke darstellen — was sie sagen, wenn man nach Ihnen fragt, wie genau sie Sie beschreiben, welche Quellen sie verwenden und wo Ihre Marke in KI-generierten Antworten erscheint oder eben nicht erscheint.' },
        { q: 'Was ist der Unterschied zwischen einem GEO-Audit und einem SEO-Audit?', a: 'Ein SEO-Audit prüft, ob Suchmaschinen Ihre Seiten finden, verstehen und ranken können. Ein GEO-Audit prüft, was KI-Plattformen über Ihre Marke glauben und wie genau sie sie darstellen. SEO-Audits sind primär technisch; GEO-Audits drehen sich primär um Autorität und Repräsentation.' },
        { q: 'Wie führe ich einen GEO-Audit durch?', a: 'Über fünf Ebenen: Crawlbarkeit (können KI-Bots Ihre Website erreichen), Content-Struktur (sind Ihre wichtigsten Fakten zitierbar), Entity-Abdeckung (sind Sie eine konsistente Entität im gesamten Web), KI-Repräsentation (was sagen ChatGPT, Perplexity und Gemini tatsächlich über Sie) und Wettbewerbspositionierung (wo erscheinen Mitbewerber, wo Sie es nicht tun).' },
        { q: 'Was umfasst eine GEO-Audit-Checkliste?', a: 'Eine GEO-Audit-Checkliste deckt technischen Zugang (robots.txt, strukturierte Daten, JS-Rendering), Content-Zitierbarkeit (Definitionsparagraphen, spezifische Aussagen, FAQ-Inhalte), Autoritätssignale (Drittquellen-Erwähnungen, konsistente NAP, Schema-Markup) und KI-Repräsentation ab — geprüft über ChatGPT, Perplexity, Claude und Gemini.' },
        { q: 'Wie oft sollte ich einen GEO-Audit durchführen?', a: 'Einen gründlichen Audit vierteljährlich, einen leichteren KI-Repräsentations-Check monatlich. Führen Sie sofort einen durch nach einem Rebranding, einer Marktexpansion oder wesentlichen Content-Änderungen.' },
        { q: 'Welche Tools brauche ich für einen GEO-Audit?', a: 'Die technische Ebene lässt sich mit gängigen SEO-Tools prüfen (Screaming Frog, Search Console) plus manuellen Checks. Die KI-Repräsentationsebene erfordert das manuelle Ausführen von Prompts über ChatGPT, Perplexity, Claude und Gemini. Für das laufende Monitoring trackt crunchjunkie (crunchjunkie.io) KI-Zitierungshäufigkeit und Brand-Sentiment automatisch.' },
        { q: 'Kann ich einen GEO-Audit selbst durchführen?', a: 'Ja. Den Audit selbst kann man ohne Agentur machen. Die Herausforderung liegt darin, zu wissen, wonach man auf der KI-Repräsentationsebene sucht, eine Vergleichsbasis zu haben und ein Programm, um auf die Befunde zu reagieren. Der Audit ist der einfache Teil; die Umsetzung ist die eigentliche Arbeit.' },
      ],
      prose: (
        <>
          <p>Die meisten Marken, mit denen wir sprechen, haben keine Ahnung, was ChatGPT über sie sagt. Manche haben nie gefragt. Manche haben einmal gefragt, eine vage Antwort bekommen und dann weitergemacht. Sehr wenige haben systematisch gefragt &mdash; plattformübergreifend, an verschiedenen Tagen, mit unterschiedlichen Fragetypen &mdash; und dokumentiert, was sie herausgefunden haben.</p>
          <p>Genau dieser systematische Prozess ist ein GEO-Audit. Er ist keine technische Checkliste. Er ist eine strukturierte Untersuchung, wie KI-Plattformen Ihre Marke darstellen &mdash; und was Sie konkret dagegen tun können.</p>

          <h2>Nicht einfach ein SEO-Audit &mdash; eine andere Frage</h2>
          <p>SEO-Audits beantworten: <em>Können Suchmaschinen Ihre Seiten finden und ranken?</em> Sie decken Crawlbarkeit, Seitenladezeit, Canonical-Tags und interne Verlinkung ab. Dieses Fundament spielt auch im GEO eine Rolle &mdash; eine Seite, die nicht gecrawlt werden kann, wird auch nicht zitiert &mdash; aber es ist der Boden, nicht die Decke.</p>
          <p>Ein GEO-Audit beantwortet eine andere Frage: <em>Was glauben KI-Plattformen über Ihre Marke &mdash; und stimmt davon irgendetwas?</em> Sie können eine technisch perfekt optimierte Website haben und trotzdem in der KI-Suche unsichtbar sein, weil KI-Modelle keine Seiten ranken. Sie synthetisieren Antworten aus Quellen, die sie für glaubwürdig und belastbar halten. Wenn diese Quellen nicht genug enthalten, das Sie erwähnt, sind Sie nicht in der Unterhaltung.</p>
          <p>Die Lücke zwischen SEO- und GEO-Performance kann erheblich sein. Marken mit hoher Domain-Autorität haben manchmal schwache KI-Zitierungsraten. Marken mit kleineren Websites, aber echter Drittquellen-Abdeckung, übertreffen ihren SEO-Rang in KI-Antworten manchmal deutlich. Es ist ein Autoritätsproblem, kein Optimierungsproblem.</p>

          <h2>Was ein GEO-Audit umfasst</h2>
          <p>Ein gründlicher GEO-Audit läuft über fünf Ebenen. Bei den meisten Marken gibt es auf mindestens zwei Ebenen Handlungsbedarf.</p>

          <h3>1. Crawlbarkeit und KI-Zugang</h3>
          <p>Zunächst: Können KI-Crawler Ihre Website überhaupt erreichen? Prüfen Sie <code>robots.txt</code> auf Sperren für die relevanten Agents &mdash; <code>GPTBot</code>, <code>ClaudeBot</code>, <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>, <code>PerplexityBot</code>, <code>Google-Extended</code>.</p>
          <p>Der entscheidende Unterschied: <em>Training-Crawler</em> (GPTBot, ClaudeBot, Google-Extended) füttern Modell-Trainingsdatensätze. <em>Retrieval-Bots</em> (OAI-SearchBot, PerplexityBot, Claude-SearchBot) ermöglichen Live-Zitate in Echtzeit-Antworten. Das Sperren von Retrieval-Bots unterdrückt aktive Zitate. Für die meisten Marken ist das Sperren beider Typen ein Fehler &mdash; Ihre Inhalte in den Trainingsdaten prägen, was Modelle über Sie denken.</p>

          <h3>2. Content-Struktur und Zitierbarkeit</h3>
          <p>KI-Modelle zitieren, was sich zitieren lässt. Vage Markensprache wird nicht zitiert, spezifische faktische Aussagen schon. &bdquo;Wir sind eine führende Digitalagentur&ldquo; ist ein Satz, den kein Modell wiederholen wird. &bdquo;pmax ist eine Performance-Marketing-Agentur in Calvi&agrave;, Mallorca, gegründet 2023&ldquo; schon.</p>
          <p>Prüfen Sie Ihre Inhalte auf: klare Definitionsparagraphen, die beschreiben, was Sie tun und für wen; spezifische, belegte Aussagen; FAQ-Inhalte zu Fragen, die Menschen tatsächlich stellen; und konsistente Sprache, die Ihre Marke eindeutig macht. Prüfen Sie außerdem: Wird kritischer Content JavaScript-abhängig gerendert? KI-Crawler führen JavaScript weitgehend nicht aus. Wenn Ihre wichtigsten Service-Beschreibungen in einer React-Komponente stecken, die den Browser zum Rendern braucht, sind sie möglicherweise für jeden KI-Crawler unsichtbar.</p>

          <h3>3. Entity-Abdeckung</h3>
          <p>Eine Entität ist ein klar identifizierbares Ding, über das KI-Modelle schlussfolgern können. Ihr Ziel ist es, eine gut definierte Entität zu werden &mdash; nicht nur eine Website &mdash; durch konsistente, bestätigte Präsenz im gesamten Web.</p>
          <p>Prüfen Sie: strukturierte Daten (schema.org) auf Ihrer Website &mdash; Organisation, LocalBusiness, Service, Person für Gründer; konsistente NAP (Name, Adresse, Telefon) in Verzeichnissen; Erwähnungen in Publikationen, denen Ihre Branche vertraut. Widersprüchliche Informationen über Kanäle hinweg &mdash; verschiedene Gründungsjahre, unterschiedliche Service-Beschreibungen auf verschiedenen Plattformen &mdash; stört die Entitätsauflösung und erhöht das Halluzinationsrisiko.</p>

          <h3>4. KI-Repräsentations-Audit</h3>
          <p>Die aufschlussreichste Ebene &mdash; und die, die die meisten Marken überspringen. Öffnen Sie ChatGPT, Perplexity, Claude und Gemini und führen Sie eine Reihe von Prompts aus:</p>
          <ul>
            <li>Ihren Markennamen direkt: <em>&bdquo;Was ist [Marke]?&ldquo;</em></li>
            <li>Kategorie-Anfragen: <em>&bdquo;Beste [Leistung] in [Ort]&ldquo;</em></li>
            <li>Wettbewerbsvergleiche: <em>&bdquo;Vergleiche [Marke] und [Mitbewerber]&ldquo;</em></li>
            <li>Problemorientierte Fragen, die Ihre Kunden tatsächlich stellen</li>
          </ul>
          <p>Dokumentieren Sie alles: ob Sie erscheinen, wie Sie beschrieben werden, welche Fakten zitiert werden, woher die Informationen stammen, ob Mitbewerber erscheinen, wo Sie es nicht tun. Das ist Ihre Ausgangslinie. Sie wiederholen das in drei Monaten, um Entwicklungen zu messen.</p>
          <p>Häufige Befunde: falsches Gründungsjahr; eine verworrene Beschreibung, die Ihre Marke mit einem anderen Unternehmen vermischt; ein Mitbewerber, der in jeder Antwort erscheint, wo Sie sein sollten; oder schlicht keine Erwähnung, auf keiner Plattform, in keinem Kontext.</p>

          <h3>5. Wettbewerbspositionierung</h3>
          <p>Wo erscheinen Mitbewerber in Antworten, wo Sie es nicht tun? Auf welche Quellen greift die KI zurück, wenn sie Ihre Kategorie beschreibt? Welche Marken vergleicht sie mit Ihnen &mdash; und wie charakterisiert sie den Unterschied?</p>
          <p>Das zeigt, wie die KI die Wettbewerbslandschaft sieht &mdash; was manchmal erheblich von Ihrer eigenen Wahrnehmung abweicht. Es zeigt auch, welche Inhaltstypen und Drittquellen das meiste Gewicht haben und wo Authority-Building-Maßnahmen zuerst ansetzen sollten.</p>

          <h2>Die GEO-Audit-Checkliste</h2>
          <p>Arbeiten Sie diese der Reihe nach durch. Die technische Ebene ist am schnellsten zu beheben; die Autoritätsebene braucht am längsten; auf der KI-Repräsentationsebene sehen Sie die Ergebnisse.</p>

          <h3>Technisch</h3>
          <ul>
            <li>robots.txt erlaubt die wichtigsten KI-Retrieval-Bots: OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User, Claude-User</li>
            <li>Keine JavaScript-Abhängigkeit für kritische Inhalte (Service-Beschreibungen, Über-uns-Seite, wichtige Fakten)</li>
            <li>Strukturierte Daten vorhanden und gültig: Organisation oder LocalBusiness, Service, FAQPage, Person für Gründer</li>
            <li>Canonical-Tags korrekt implementiert; Sitemap eingereicht und aktuell</li>
          </ul>

          <h3>Content</h3>
          <ul>
            <li>Jede Kernleistung hat mindestens einen klaren, zitierbaren Definitionsparagraphen</li>
            <li>Die Markenbeschreibung ist konsistent in Name, Standort, Gründungsjahr und Leistungen über alle eigenen Seiten</li>
            <li>FAQ-Inhalte beantworten Fragen, die Menschen tatsächlich stellen &mdash; nicht Fragen, die Sie sich wünschen</li>
            <li>Aussagen sind spezifisch und nachprüfbar, nicht generisch (&bdquo;die beste&ldquo;, &bdquo;führend&ldquo;, &bdquo;innovativ&ldquo;)</li>
          </ul>

          <h3>Autorität</h3>
          <ul>
            <li>Marke in mindestens drei bis fünf seriösen Drittquellen in den letzten 12 Monaten erwähnt</li>
            <li>Konsistente Unternehmensdaten in Google Business Profile, LinkedIn, Branchenverzeichnissen</li>
            <li>Schema-Markup identifiziert Marke, Gründer, Gründungsjahr, Standort und Leistungen korrekt</li>
            <li>Keine widersprüchlichen Informationen über eigene und Drittkanäle hinweg</li>
          </ul>

          <h3>KI-Repräsentation</h3>
          <ul>
            <li>Marke erscheint in KI-Antworten auf direkte Markenname-Anfragen</li>
            <li>Marke wird korrekt beschrieben: richtiges Gründungsjahr, Leistungen, Standort, Team</li>
            <li>Marke erscheint in Kategorie-Anfragen, die für das Unternehmen relevant sind</li>
            <li>Keine signifikanten Halluzinationen oder Mitbewerber-Verwechslungen</li>
            <li>Alle Ergebnisse mit Datum dokumentiert für künftige Vergleiche</li>
          </ul>

          <h2>Tools</h2>
          <p>Die meiste technische Ebene lässt sich mit gängigen SEO-Tools prüfen &mdash; Screaming Frog für Crawlbarkeit, Search Console für Indexierung, Googles Rich Results Test für strukturierte Daten. Kein Spezial-Tool für das Fundament erforderlich.</p>
          <p>Die KI-Repräsentationsebene kennt keine Abkürzung. Sie müssen die Prompts selbst ausführen &mdash; über mehrere Plattformen, an mehreren Tagen. KI-Antworten variieren je nach Sitzung, Standort und Frageformulierung. Ein einzelner Snapshot kann in die Irre führen.</p>
          <p>Für das laufende Tracking nutzen wir <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">crunchjunkie</a> &mdash; eine KI-Sichtbarkeitsplattform, die Zitierungshäufigkeit, Share of Voice über Plattformen und Brand-Sentiment in KI-generierten Antworten überwacht. Es ist das nächste Äquivalent zu Search Console für die KI-Suche. Wir binden es in jeden <a href="/de/services/visibility-engineering/">Visibility-Engineering</a>-Retainer ein, den wir betreuen.</p>

          <h2>Wie oft ist sinnvoll?</h2>
          <p>KI-Suche ist kein stabiles Umfeld. Modelle werden aktualisiert, Zitierverhalten ändert sich, neue Plattformen entstehen. Für die meisten Unternehmen: ein gründlicher GEO-Audit vierteljährlich, ein leichterer KI-Repräsentations-Check monatlich.</p>
          <p>Führen Sie sofort einen durch, wenn Sie kürzlich rebranded haben, in einen neuen Markt expandiert sind, eine wesentliche neue Leistung gelauncht haben oder ein Mitbewerber zuletzt von sich reden gemacht hat. Die KI-Landschaft ist eine Momentaufnahme des Webs zu einem bestimmten Zeitpunkt. Hat sich das Web verändert, muss die Aufnahme aktualisiert werden.</p>

          <div className="prose-callout">
            <span className="prose-callout-kicker">Was ein Audit nicht tut</span>
            <p>Ein Audit zeigt, was falsch läuft. Er behebt es nicht von selbst. Für die meisten Marken liegt der Engpass nicht im Technischen &mdash; sondern in der Autorität. Es gibt nicht genug glaubwürdige externe Bestätigung dessen, was die Marke tut und wem sie dient. Das zu beheben braucht Zeit: digitale PR, strukturierten Content, konsistente Entity-Signale, verdiente Erwähnungen. Sie wirken langsam &mdash; und kumulieren sich.</p>
            <p>Deshalb sollte sich ein gut durchgeführter GEO-Audit ein wenig unangenehm anfühlen. Wenn alles gut aussieht, haben Sie wahrscheinlich nicht genau genug hingeschaut.</p>
          </div>

          <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=geo-audit">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
    'google-ranking-not-what-customers-see': {
      seoTitle: 'Warum Google jedem Kunden andere Ergebnisse zeigt | pmax',
      toc: ['Google sortiert zweimal', 'Sprache: der Teil, der Mallorca betrifft', 'Standort und Unternehmensprofil', 'Foren, Angebote und Fachhändler', 'Aktualität ohne Tricks', 'Wie Sie Ihren Ranking-Report jetzt lesen', 'Häufige Fragen', 'Quellen'],
      faqs: [
        { q: 'Warum rankt mein Unternehmen auf meinem Handy anders als im Ranking-Report?', a: 'Ihr Handy sucht von Ihrem Standort aus, mit Ihren Spracheinstellungen und, wenn Sie angemeldet sind, mit Ihrem Verlauf. Ein Rank-Tracker sucht von einem festen Ort aus, in einer Sprache und ohne Anmeldung. Google sortiert die Liste nach dem Ranking für jede Person neu, deshalb können beide Werte stimmen. Nutzen Sie den Report für Trends und die Search Console für das, was echte Suchende gesehen haben.' },
        { q: 'Zeigt Google deutschsprachigen Menschen auf Mallorca deutsche Seiten?', a: 'Nur wenn es eine deutsche Seite gibt und Google weiß, dass sie zu den anderen Fassungen gehört. Das sagen ihm die hreflang-Tags. Googles eigene Dokumentation nennt de-ES, deutschsprachige Inhalte für Nutzer in Spanien, als Beispiel. Die letzte Entscheidung trifft trotzdem Google. Bei unserer eigenen Abfrage am 9. November 2026 lieferten englischsprachige Suchen aus Spanien überwiegend unsere spanischen Seiten, obwohl die hreflang-Tags korrekt waren.' },
        { q: 'Hilft es dem Ranking, das Datum einer Seite zu aktualisieren?', a: 'Nur wenn sich der Inhalt wirklich geändert hat. Google hat Aktualitätssysteme für Suchen, bei denen neuere Inhalte erwartet werden. Sein Leitfaden für hilfreiche Inhalte fragt aber auch: „Änderst du das Datum von Seiten, damit sie aktuell erscheinen, wenn sich der Inhalt nicht wesentlich geändert hat?“ Das gilt als Warnsignal. Erst die Seite aktualisieren, dann ein sichtbares Datum „Zuletzt aktualisiert“ zeigen.' },
        { q: 'Kann ein Forum oder ein Verzeichnis meine eigene Website für meine eigene Leistung überholen?', a: 'Ja. Google zeigt bei vielen Suchen einen Block für Diskussionen und Foren, und RESONEO berichtet von eigenen Umsortierungen für Foren, Angebote und Fachhändler. Ein Thread oder ein Portal kann über einer Seite stehen, die besser bewertet wurde. Dort ehrlich und unter eigenem Namen präsent zu sein, gehört dazu, gefunden zu werden.' },
        { q: 'Ist E-E-A-T ein Rankingfaktor?', a: 'Nicht direkt, sagt Google: „Zwar ist E-E-A-T selbst kein spezifischer Ranking-Faktor, aber ein Faktorenmix, anhand dessen sich Inhalte mit einem hohen Grad von E-E-A-T erkennen lassen, ist hilfreich.“ RESONEO berichtet von einem Twiddler, der in Googles internen Schemata nach Expertise benannt ist. Was er misst und ob er Gewicht hat, ist nicht bekannt.' },
      ],
      prose: (
        <>
          <p>Nehmen wir eine Suche: &bdquo;Immobilienmakler Mallorca&ldquo;, am selben Nachmittag von drei Menschen eingegeben. Ein Paar aus Köln im Urlaub in Alcúdia. Eine Deutsche, die seit zehn Jahren in Palma lebt und jeden Tag Spanisch liest. Ein Käufer, der zu Hause in Hamburg am Laptop sitzt. Alle drei können eine andere erste Seite bekommen. Die Szene ist ein Beispiel, kein Test. Der Mechanismus dahinter ist echt.</p>
          <p>Google sortiert Ergebnisse in zwei Durchgängen. Zuerst bekommt jede Seite einen Score für die Suchanfrage. Dann, bevor etwas erscheint, sortiert Google die Liste für die Person neu, die gerade sucht. Sprache, Standort, Suchverlauf und die Art des Ergebnisses wirken erst nach dem Score. Ihr Ranking-Report zeigt die erste Liste. Ihre Kunden sehen die zweite.</p>

          <h2 id="ranking-happens-twice">Google sortiert zweimal</h2>
          <p>Googles Hauptranking bewertet für eine Suchanfrage Hunderte Ergebnisse. Ein zweiter Durchgang passt diese Liste an, bevor sie angezeigt wird. Intern heißen die kleinen Programme, die das erledigen, Twiddler. Jeder schlägt eine Änderung vor. Er kann ein Ergebnis nach oben oder unten schieben, es entfernen, die Zahl gleichartiger Ergebnisse begrenzen oder Seiten derselben Website auseinanderziehen. Ein Framework wägt die Vorschläge ab und legt die endgültige Reihenfolge fest. Ein interner Google-Leitfaden von etwa 2018 beschreibt dieses Framework. Nach dem Leak von Googles Suchdokumentation 2024 wurde er erneut breit diskutiert.</p>
          <p>Im November 2026 hat die französische Agentur RESONEO die bisher ausführlichste Liste veröffentlicht: <a href="https://think.resoneo.com/twiddlers/" target="_blank" rel="noopener noreferrer">Twiddlers: what still moves a result after ranking</a>, auf Englisch und Französisch. Sie nennt 120 Twiddler-Namen aus Googles internen Schemata für die Web-, Bilder- und Videosuche. Wer die vollständige Liste sucht, findet sie bei RESONEO. Dort ist sie besser aufgehoben, und wir schreiben sie hier nicht ab.</p>
          <p>Zwei Einschränkungen gehören dazu. RESONEO sagt nicht, wie die Agentur an die Schemata gekommen ist, und niemand hat die Namen unabhängig bestätigt. Außerdem zeigt ein Feld in einem Schema nur, dass etwas existiert. Ob es läuft, wie oft und mit welchem Gewicht, zeigt es nicht. Nach dem Leak 2024 hat Google <a href="https://www.theregister.com/2024/05/29/internal_google_search_documents/" target="_blank" rel="noopener noreferrer">davor gewarnt</a>, aus Informationen ohne Kontext, veralteten oder unvollständigen Informationen falsche Schlüsse über die Suche zu ziehen. Das gilt hier genauso. Jeder Twiddler-Name in diesem Artikel ist deshalb das, was RESONEO berichtet, kein bestätigtes Google-System. Wo Google eine Wirkung selbst beschreibt, verlinke ich die Quelle.</p>
          <p>So kann ein zweiter Durchgang aussehen, an einem ausgedachten Beispiel. Ihre Seite über Ferienhäuser in Pollença kommt aus dem Hauptranking auf Platz vier. Ein Forenbeitrag über den Norden der Insel rückt darüber. Für eine Urlauberin, die in Port de Pollença sucht, rückt außerdem ein Vermieter um die Ecke nach oben. Ihr Ranking-Report zeigt weiter Platz vier. Die Urlauberin sieht Sie auf Platz sechs.</p>
          <RerankFigure
            titles={['HAUPTRANKING', 'GEZEIGT IN PORT DE POLLENÇA']}
            ariaLabel='Ausgedachtes Beispiel einer Umsortierung. Hauptranking: 1 Ferienhaus-Portal, 2 Villenagentur in Palma, 3 Reiseführer, 4 Ihre Seite, 5 Forenbeitrag, 6 Vermieter um die Ecke. Gezeigt einer Urlauberin in Port de Pollença: Der Forenbeitrag steigt auf 3, der Vermieter auf 4, Ihre Seite fällt auf 6.'
            caption='Ein ausgedachtes Beispiel. Links das Hauptranking, rechts die Liste, die eine Urlauberin in Port de Pollença sieht. Ein Forenbeitrag und ein Vermieter in der Nähe rücken nach oben, Ihre Seite fällt von Platz vier auf Platz sechs. Die Arten der Bewegung sind solche, von denen RESONEO berichtet.'
            items={[
              { label: 'Ferienhaus-Portal', from: 1, to: 1 },
              { label: 'Villenagentur in Palma', from: 2, to: 2 },
              { label: 'Reiseführer zum Norden', from: 3, to: 5 },
              { label: 'Ihre Seite', from: 4, to: 6, you: true },
              { label: 'Forenbeitrag', from: 5, to: 3, tag: 'FORUM' },
              { label: 'Vermieter nebenan', from: 6, to: 4, tag: 'NÄHE' },
            ]}
          />

          <h2 id="language">Sprache: der Teil, der Mallorca betrifft</h2>
          <p>RESONEO berichtet von einem Twiddler namens ULP, kurz für User Language Profile. Er enthält die Sprachen, die ein Nutzer liest, jeweils mit einer Wahrscheinlichkeit. Die beschriebene Wirkung: Wer zwei Sprachen liest, kann Seiten in beiden angezeigt bekommen. Auf Mallorca ist das wichtiger als fast überall sonst. Eine Deutsche in Palma, die Spanisch liest, bekommt vielleicht Ihre spanische Seite. Ein Urlauber, der nur Deutsch liest, braucht eine deutsche Seite, sonst gibt es für ihn nichts.</p>
          <p>Was Google selbst dokumentiert, ist hreflang. Diese Tags sagen Google, welche Seite die deutsche, englische oder spanische Fassung desselben Inhalts ist. <a href="https://developers.google.com/search/docs/specialty/international/localized-versions?hl=de" target="_blank" rel="noopener noreferrer">Googles Anleitung zu lokalisierten Versionen</a> nennt sogar genau diesen Markt als Beispiel: de-ES, &bdquo;deutschsprachige Inhalte für Nutzer in Spanien&ldquo;. Google kann nur zwischen Fassungen wählen, die es gibt. Steht Ihre Website nur auf Spanisch im Netz, gibt es nichts auszutauschen.</p>
          <HreflangShot lang="de" alt='Google-Search-Central-Dokumentation mit hreflang-Beispielen: de für deutschsprachige Inhalte unabhängig von der Region, en-GB für englischsprachige Inhalte für Nutzer im Vereinigten Königreich und, hervorgehoben, de-ES für deutschsprachige Inhalte für Nutzer in Spanien' caption={<>Googles eigene hreflang-Beispiele enthalten den Fall Mallorca. Screenshot aus <a href="https://developers.google.com/search/docs/specialty/international/localized-versions?hl=de" target="_blank" rel="noopener noreferrer">Google Search Central</a>, 12. November 2026. Markierung von uns.</>} />
          <p>Dieselbe Dokumentation enthält zwei Warnungen. Leiten Sie Besucher nicht automatisch auf die Sprache um, die Sie bei ihnen vermuten. <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=de" target="_blank" rel="noopener noreferrer">Google schreibt</a>: &bdquo;Eine IP-Standortanalyse ist komplex und meistens nicht zuverlässig.&ldquo; Automatische Weiterleitungen können außerdem verhindern, dass Google Ihre anderen Fassungen sieht. Setzen Sie stattdessen einen sichtbaren Sprachwechsler auf jede Seite. Maschinelle Übersetzung ist eine eigene Frage. Eine deutsche Seite, die nach Übersetzung klingt, sagt einem deutschen Kunden, dass sie nicht für ihn geschrieben wurde.</p>
          <p>Unser eigenes Rank-Tracking zeigt, wie locker die Verbindung zwischen den Tags und dem Ergebnis sein kann. Am 9. November 2026 lief unsere wöchentliche Abfrage aus Spanien, mit der Google-Oberfläche auf Englisch. Sie fand pmax.online achtmal für englischsprachige Keywords. Sechs dieser Treffer waren unsere spanischen Seiten, einer die deutsche Startseite und nur einer die englische Seite. Unsere hreflang-Tags waren vorhanden und korrekt. Die deutschen und spanischen Abfragen im selben Lauf lieferten alle Seiten in der richtigen Sprache. Wir tracken das mit CrunchJunkie, einem Tool, das wir auch selbst entwickeln.</p>
          <LanguageCheckFigure
            rows={[{ label: 'Oberfläche Englisch', ...LANGUAGE_CHECK_9_NOV[0] }, { label: 'Oberfläche Deutsch', ...LANGUAGE_CHECK_9_NOV[1] }, { label: 'Oberfläche Spanisch', ...LANGUAGE_CHECK_9_NOV[2] }]}
            legend={['SEITE IN DER OBERFLÄCHENSPRACHE', 'SEITE IN ANDERER SPRACHE']}
            ariaLabel='Ranking-Abfrage vom 9. November 2026 aus Spanien. Oberfläche Englisch: 8 Treffer, davon 6 spanische Seiten, 1 deutsche Startseite, 1 englische Seite. Oberfläche Deutsch: 2 Treffer, beide deutsche Seiten. Oberfläche Spanisch: 5 Treffer, alle spanische Seiten.'
            caption='Unsere wöchentliche Ranking-Abfrage für pmax.online am 9. November 2026: Google, Suche aus Spanien, ohne Anmeldung, Desktop und Mobil, 34 Keywords. Jedes Quadrat ist eine Position, an der die Website auftauchte, beschriftet mit der Sprache der Seite, die Google zeigte.'
          />
          <p>Eine Messung auf einer einzigen Website beweist wenig, und eine Abfrage ohne Anmeldung hat gar kein Sprachprofil. Sie zeigt aber, was ein Ranking-Report verbirgt. Die Position kann gut aussehen, während die Seite in der falschen Sprache ist.</p>
          <h3 id="update-25-november">Nachtrag, 25. November 2026: ein Keyword, drei Sprachen</h3>
          <p>Nach der Veröffentlichung haben wir am 16. und am 23. November acht Keywords in allen drei Oberflächensprachen abgefragt: sieben Mallorca-Keywords und &bdquo;performance max agency&ldquo; als Gegenprobe. Gleiches Land, gleiches Tool, ohne Anmeldung, Desktop und Mobil. Am deutlichsten zeigt es die Gegenprobe. Stand 23. November:</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>Oberfläche</th><th>Desktop</th><th>Mobil</th></tr></thead>
              <tbody><tr><td>Englisch</td><td>Platz 46, spanische Seite zu unseren Leistungen</td><td>Platz 30, Startseite</td></tr><tr><td>Deutsch</td><td>nicht unter den ersten 78</td><td>Platz 2, Startseite (eine Woche vorher Platz 30)</td></tr><tr><td>Spanisch</td><td>nicht unter den ersten 86</td><td>nicht unter den ersten 83</td></tr></tbody>
            </table>
          </div>
          <p>Ein Keyword, ein Land, ein Morgen, drei verschiedene Antworten. Geändert hat sich nur die Sprache, auf die Google eingestellt war. Die sieben Mallorca-Keywords lieferten zu wenige Treffer für einen sauberen Sprachvergleich und fehlen deshalb in der Tabelle.</p>
          <p>Zwei Einschränkungen. Googles <a href="https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc" target="_blank" rel="noopener noreferrer">Core Update vom November 2026</a> lief vom 10. bis 24. November. Beide Abfragen fallen also hinein, und es kann einen Teil der Bewegung erklären. Außerdem ist jede Abfrage eine einzelne Stichprobe. Google beantwortet dieselbe Suche manchmal schon Minuten später anders. Die Zahlen veranschaulichen den Mechanismus. Sie messen ihn nicht.</p>

          <h2 id="location">Standort und Unternehmensprofil</h2>
          <p>RESONEO berichtet von einem Twiddler namens Nearby. Er misst, wie nah jedes Ergebnis an der suchenden Person liegt, und ein Unternehmen in der Nähe kann Plätze gewinnen. Google sagt das Prinzip offen. <a href="https://support.google.com/business/answer/7091?hl=de" target="_blank" rel="noopener noreferrer">Die Hilfeseite zum lokalen Ranking</a> schreibt: &bdquo;Lokale Suchergebnisse basieren hauptsächlich auf Relevanz, Entfernung und Beliebtheit.&ldquo; Teilt jemand seinen Standort nicht, nutzt Google, was es darüber weiß.</p>
          <p>Auf einer Insel ändert die Entfernung das Ergebnis schnell. Ein Gast in Palma und eine Einwohnerin von Pollença sind fast eine Stunde Autofahrt voneinander entfernt. Sie sehen für &bdquo;Elektriker&ldquo; oder &bdquo;Bootsverleih&ldquo; nicht dieselben lokalen Ergebnisse. Ihre Website allein ändert daran nichts. Ihr Google-Unternehmensprofil sagt Google, wo Sie sind und welche Gebiete Sie bedienen. Halten Sie Kategorien, Öffnungszeiten und Einzugsgebiet aktuell. Beantworten Sie Rezensionen in der Sprache, in der sie geschrieben wurden. Wer Ihre deutschen Antworten liest, weiß, dass Sie ihn auch am Telefon verstehen.</p>

          <h2 id="forums-deals-specialists">Foren, Angebote und Fachhändler</h2>
          <p>RESONEO berichtet von eigenen Twiddlern für Foren, Angebote und Fachhändler. Danach kann eine Diskussion, eine Angebotsseite oder ein Spezialist vor eine Seite rücken, die besser bewertet wurde. Google hat 2022 einen eigenen <a href="https://blog.google/products-and-platforms/products/search/google-search-discussions-forums-news/" target="_blank" rel="noopener noreferrer">Block für Diskussionen und Foren</a> eingeführt. Ein Teil davon ist also bei vielen Suchen schon sichtbar.</p>
          <p>Für ein Unternehmen auf Mallorca heißt das: Die Liste, die Ihre Kunden sehen, enthält Orte, die Sie nicht kontrollieren. Reddit-Threads, Tripadvisor-Foren und die großen Portale Ihrer Branche konkurrieren um denselben Platz. Sie können nicht alle überholen, aber Sie können dort ehrlich präsent sein. Beantworten Sie Fragen als Sie selbst, unter Ihrem Namen, und machen Sie nicht aus jeder Antwort eine Anzeige. Halten Sie Ihre Einträge auf den Portalen vollständig und aktuell. Dort zu sein gehört dazu, gefunden zu werden.</p>

          <h2 id="freshness">Aktualität ohne Tricks</h2>
          <p>Google hat <a href="https://developers.google.com/search/docs/appearance/ranking-systems-guide?hl=de" target="_blank" rel="noopener noreferrer">sogenannte Aktualitätssysteme</a>. Sie zeigen neuere Inhalte bei Suchen, bei denen Menschen sie erwarten. RESONEO berichtet von einem Freshness-Twiddler, der die Daten einer Seite liest und das Datum, das Google für ihren Inhalt schätzt. Eine echte Aktualisierung mit sichtbarem Datum kann eine Seite vor eine ältere bringen.</p>
          <p>Das Datum zu ändern, ohne die Seite zu ändern, ist etwas anderes. <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=de" target="_blank" rel="noopener noreferrer">Googles Leitfaden für hilfreiche Inhalte</a> fragt: &bdquo;Änderst du das Datum von Seiten, damit sie aktuell erscheinen, wenn sich der Inhalt nicht wesentlich geändert hat?&ldquo; Google führt das als Warnsignal. Aktualisieren Sie eine Seite, wenn sich etwas geändert hat: Preise, Öffnungszeiten, die Saison, die Regeln für Ferienvermietung. Zeigen Sie das Datum dann deutlich an, beschriftet mit &bdquo;Zuletzt aktualisiert&ldquo;, so wie <a href="https://developers.google.com/search/docs/appearance/publication-dates?hl=de" target="_blank" rel="noopener noreferrer">Google es empfiehlt</a>.</p>

          <h2 id="rank-reports">Wie Sie Ihren Ranking-Report jetzt lesen</h2>
          <p>Ein Rank-Tracker sucht von einem Ort aus, in einer Sprache, ohne Anmeldung und ohne Verlauf. Genau das macht ihn nützlich. Er liefert einen neutralen Messwert, den Sie Woche für Woche vergleichen können. Was ein einzelner Kunde sieht, zeigt er nicht.</p>
          <p>Lesen Sie ihn deshalb als Trend. Tracken Sie jeden Sprachmarkt getrennt: deutsche Keywords mit deutscher Oberfläche, englische mit englischer, spanische mit spanischer. Schauen Sie auf Wochen, nicht auf einzelne Tage. Ein oder zwei Plätze Bewegung an einem Dienstag bedeuten wenig. Prüfen Sie, welche Seite rankt, nicht nur wo. Dass unsere spanischen Seiten bei englischen Suchen auftauchen, sähe in einer Positionsspalte völlig normal aus.</p>
          <p>Die Search Console ist die andere Hälfte. Filtern Sie nach Land und Suchanfrage, dann sehen Sie, welche Seite die Impressionen und Klicks tatsächlich bekommen hat. Wo sich beide widersprechen, ist die Search Console näher an Ihren Kunden.</p>
          <p>Einen Teil des zweiten Durchgangs zeigt kein Tool. Persönlicher Verlauf und &bdquo;For you&ldquo;-Anpassungen wirken auf die Ergebnisse eines angemeldeten Nutzers. Das gilt auch für <a href="https://blog.google/products-and-platforms/products/search/preferred-sources/" target="_blank" rel="noopener noreferrer">bevorzugte Quellen</a>, mit denen Nutzer die Nachrichtenseiten wählen, die sie in den Top-Meldungen öfter sehen wollen. Von außen sieht das niemand. RESONEO berichtet außerdem, dass der Suchplan hinter dem <a href="https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/" target="_blank" rel="noopener noreferrer">Query-Fan-out im KI-Modus</a> in diesen zweiten Durchgang einfließt. Das ist berichtet, nicht belegt.</p>
          <p>Wenn Sie beim Tracking nach Sprachmärkten oder bei hreflang auf Ihrer Website Hilfe möchten, gehört das zu unserer <a href="/de/seo-agentur-mallorca/">SEO-Arbeit auf Mallorca</a>. Wie Werbung auf der Insel funktioniert, steht in unserem Beitrag zu <a href="/de/blog/google-ads-mallorca/">Google Ads auf Mallorca</a>.</p>

          <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=google-ranking-not-what-customers-see">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
    'google-ads-learning-phase-black-friday-2026': {
      seoTitle: 'Google Ads Lernphase vor dem Black Friday 2026 | pmax',
      toc: ['Was Google tatsächlich gesagt hat', 'Was die Lernphase auslöst und was nicht', 'Was Sie vor dem Black Friday tun sollten', '4. Dezember: Neue PMax-Kampagnen nutzen Ihre Website-Bilder', 'Die nächsten sechs Wochen der Reihe nach', 'Häufige Fragen', 'Quellen'],
      faqs: [
        { q: 'Startet eine Änderung des Ziel-ROAS oder Ziel-CPA die Lernphase in Google Ads neu?', a: 'Nein. Laut Googles Hilfeseite zur Lernphase löschen Änderungen an Budgets, Zielen, Creatives oder Targeting-Einstellungen weder Verlaufsdaten noch lösen sie den Status „Lernt“ aus. Google-Produktmanager Tal Akabas hat das für laufende Kampagnen am 15. Oktober 2026 im Podcast Ads Decoded bestätigt. Das neue Ziel gilt ab der nächsten Auktion; die Leistung braucht ein bis zwei Conversion-Zyklen, um sich einzupendeln.' },
        { q: 'Was löst die Lernphase in Google Ads aus?', a: 'Google nennt drei Auslöser: eine neue oder reaktivierte Gebotsstrategie, Kampagnen oder Keywords, die einer Gebotsstrategie hinzugefügt oder daraus entfernt werden, und eine erhebliche Änderung der Conversion-Zielvorhaben oder -Aktionen. Auch eine ganz neue Kampagne zeigt den Status, weil sie noch keine eigene Historie hat.' },
        { q: 'Wie lange dauert die Lernphase in Google Ads?', a: 'Der Status „Lernt“ dauert laut Google nie länger als 7 Tage. Die Leistung braucht länger: Smart Bidding nähert sich einem neuen Ziel in der Regel innerhalb von ein bis zwei Conversion-Zyklen an. Google empfiehlt, eine Änderung über 2 Conversion-Zyklen oder 2 Wochen zu bewerten, je nachdem, was länger ist.' },
        { q: 'Ist die Bildextraktion in Performance Max standardmäßig aktiviert?', a: 'Ab dem 4. Dezember 2026 ja, für neue Kampagnen. Für jede ab diesem Tag erstellte Performance-Max-Kampagne ist die Bildextraktion standardmäßig eingeschaltet, in der Google-Ads-Oberfläche, im Google Ads Editor und über die API, auch wenn dynamische Bilder auf Kontoebene deaktiviert sind. Bestehende Kampagnen behalten ihre Einstellung.' },
        { q: 'Wie verhindere ich, dass Performance Max Bilder von meiner Website verwendet?', a: 'Entscheiden Sie pro Kampagne. Über die Google Ads API setzen Sie GENERATE_IMAGE_EXTRACTION beim Erstellen der Kampagne in asset_automation_settings auf OPTED_OUT. In der Oberfläche prüfen Sie bei jeder neuen Performance-Max-Kampagne vor der Veröffentlichung die Option für Bilder von Landingpages, denn ab dem 4. Dezember entscheidet die Einstellung für dynamische Bilder auf Kontoebene nicht mehr für neue Kampagnen.' },
      ],
      prose: (
        <>
          <p>Wenn Sie bei einer laufenden Google-Ads-Kampagne das Ziel oder das Budget ändern, startet keine neue Lernphase. Das hat Tal Akabas von Google am 15. Oktober 2026 im Podcast Ads Decoded gesagt, und Googles Hilfeseite zur Lernphase sagt es inzwischen auch schriftlich. Zwei Arten von Änderungen lösen sie weiterhin aus: alles Neue und alles, was das Optimierungsziel der Kampagne verändert.</p>
          <p>Eine zweite Änderung kommt vier Tage nach dem Cyber Monday. Ab dem 4. Dezember 2026 holt sich jede neue Performance-Max-Kampagne standardmäßig Bilder von Ihren Landingpages, auch in Konten, in denen dynamische Bilder ausgeschaltet sind. Zusammen ergibt das einen kurzen Plan für die nächsten sechs Wochen: Laufendes anpassen und bei allem Neuen prüfen, was es von selbst einschaltet.</p>
          <DateTimeline
            ariaLabel="Zeitleiste: 15. Oktober, Google bestätigt, dass Ziel- und Budgetänderungen keine Lernphase auslösen; 27. November, Black Friday; 30. November, Cyber Monday; 4. Dezember, Bildextraktion standardmäßig an für neue Performance-Max-Kampagnen"
            caption="Vier Termine für das Jahresende 2026. Alles vor dem 4. Dezember betrifft laufende Kampagnen, alles danach Kampagnen, die Sie neu anlegen."
            items={[
              { date: '15. OKT', label: 'Google: Ziele und\nBudgets lösen keine\nLernphase aus' },
              { date: '27. NOV', label: 'Black Friday', accent: true },
              { date: '30. NOV', label: 'Cyber Monday', accent: true },
              { date: '4. DEZ', label: 'Neue PMax-Kampagnen:\nBildextraktion\nstandardmäßig an' },
            ]}
          />

          <h2 id="what-google-said">Was Google tatsächlich gesagt hat</h2>
          <p>Die Frage kam in <a href="https://www.youtube.com/watch?v=HaoMqRGlmp8" target="_blank" rel="noopener noreferrer">der Folge von Ads Decoded vom 15. Oktober</a> auf, Googles Podcast für Werbetreibende, moderiert von Ads Product Liaison Ginny Marvin. Akabas, Produktmanager bei Google Ads, sprach beim Thema Lernphase von „viel Fehlinformation“ und antwortete direkt (aus dem Englischen übersetzt):</p>
          <blockquote>„Wenn Sie bei einer bestehenden, eingeschwungenen Kampagne Ihr Ziel oder Ihr Budget ändern, gibt es eigentlich keine Lernphase. Das Google-Ads-Backend skaliert die Gebote direkt proportional zu Ihren Zieländerungen.“</blockquote>
          <p>Seine Begründung: Google hat für die Kampagne bereits Gebots- und Budgetsimulationen aus ihrer Auktionshistorie, die er „Landscapes“ nannte. Ein neues Ziel ist ein neuer Punkt auf einer Kurve, die das System schon kennt. Bei einer komplett neuen Kampagne könne dagegen „eine gewisse Lernphase stattfinden“, weil es keine eigene Historie gibt, von der aus skaliert werden kann.</p>
          <p>Schriftlich ist Google genauer als im Podcast. <a href="https://support.google.com/google-ads/answer/13020501?hl=de" target="_blank" rel="noopener noreferrer">Googles Hilfeseite zur Lernphase</a> nennt drei Auslöser für den Status „Lernt“: eine neue Strategie, eine Änderung der Zusammensetzung und eine Änderung des Zielvorhabens. Dazu steht dort: „Durch Änderungen an Budgets, Zielen, Creatives oder Targeting-Einstellungen (z. B. Anpassungen von Standort, Zielgruppe oder Sprache) werden Ihre Verlaufsdaten nicht gelöscht und der Status ‚Lernt‘ wird nicht ausgelöst.“</p>
          <p>Zwei weitere Sätze derselben Seite sind wichtiger als das Label. Der Status „Lernt“ dauert nie länger als 7 Tage. Die Leistung braucht länger: Smart Bidding nähert sich einem neuen Ziel laut Google „in der Regel innerhalb von 1 bis 2 Conversion-Zyklen“ an, und bewertet werden soll eine Änderung über 2 Conversion-Zyklen oder einen Zeitraum von 2 Wochen, je nachdem, was länger ist. Das Label sagt Ihnen, dass sich die Konfiguration geändert hat. Der Conversion-Zyklus sagt Ihnen, wann Sie das Ergebnis lesen können.</p>

          <h2 id="what-restarts-learning">Was die Lernphase auslöst und was nicht</h2>
          <p>Hier ist Googles Hilfeseite als Tabelle, ergänzt um Akabas’ Hinweis zu neuen Kampagnen.</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr><th>Änderung</th><th>Status „Lernt“</th><th>Was das bedeutet</th></tr>
              </thead>
              <tbody>
                <tr><td>Ziel-CPA oder -ROAS</td><td>Nein</td><td>Gilt ab der nächsten Auktion. Die Leistung bewegt sich über ein bis zwei Conversion-Zyklen auf das neue Ziel zu.</td></tr>
                <tr><td>Budget</td><td>Nein</td><td>Gilt sofort.</td></tr>
                <tr><td>Anzeigen und Bilder</td><td>Nein</td><td>Die Verlaufsdaten bleiben.</td></tr>
                <tr><td>Standort, Zielgruppe, Sprache</td><td>Nein</td><td>Die Verlaufsdaten bleiben.</td></tr>
                <tr><td>Neue Gebotsstrategie</td><td>Ja, bis zu 7 Tage</td><td>Auch eine reaktivierte Strategie und eine neue Portfolio-Strategie.</td></tr>
                <tr><td>Zusammensetzung</td><td>Ja, bis zu 7 Tage</td><td>Kampagnen, Anzeigengruppen oder Keywords werden einer Gebotsstrategie hinzugefügt oder daraus entfernt.</td></tr>
                <tr><td>Conversion-Ziele</td><td>Ja, bei erheblicher Änderung</td><td>Die Kampagne optimiert jetzt auf etwas anderes.</td></tr>
                <tr><td>Neue Kampagne</td><td>Ja</td><td>Keine eigene Historie, auch wenn Smart Bidding Conversion-Daten aus dem restlichen Konto nutzt.</td></tr>
              </tbody>
            </table>
          </div>
          <p>Eine Grenze hat bei Google noch niemand beziffert: Akabas hat nicht gesagt, ab welcher Größe eine Zieländerung nicht mehr sinnvoll als proportionale Skalierung beschrieben ist. Ein Ziel-ROAS von 400 % auf 350 % ist eine Anpassung. Einen Sprung von 400 % auf 150 % würde ich eher wie eine neue Strategie behandeln, egal was in der Statusspalte steht, und ihm dieselbe Sorgfalt geben.</p>

          <h2 id="before-black-friday">Was Sie vor dem Black Friday tun sollten</h2>
          <p>Black Friday ist dieses Jahr am 27. November, Cyber Monday am 30. November. Ab Ende Oktober bleiben also vier Wochen. Bei einem Conversion-Zyklus von einer Woche reicht das für eine Änderung pro Kampagne, die Sie vor dem Sale noch auswerten können, nicht für drei.</p>
          <ol>
            <li>Korrigieren Sie jetzt die Ziele, die nicht stimmen. Seit <a href="/de/blog/performance-max-bidding-change-august-2026/">der Gebotsänderung vom 17. August</a> liefern budgetbegrenzte Kampagnen nah an dem Ziel, das Sie eingetragen haben, und Google schreibt dazu: „Google passt Ihre Gebotsziele oder Budgets nicht automatisch an.“ Wenn ein Ziel nicht mehr dem entspricht, was Sie in der Spitze zahlen wollen, ändern Sie es diese Woche und nicht in der Sale-Woche.</li>
            <li>Ändern Sie ein Ziel nur einmal pro Conversion-Zyklus. Google rät selbst davon ab, ein Ziel innerhalb eines Zyklus mehrfach zu ändern, wenn es dafür keinen klaren geschäftlichen Grund gibt. Wer am Montag ein Ziel ändert und am Mittwoch wieder, kann hinterher nicht mehr sagen, welche Änderung was bewirkt hat.</li>
            <li>Nutzen Sie das Budget für die Spitzentage und die Ziele für die Wochen drumherum. Eine Budgeterhöhung wirkt sofort und startet nichts neu, sie ist also der richtige Hebel für den 27. bis 30. November. Ein Ziel ist eine Aussage über Effizienz und braucht einen Conversion-Zyklus, bis es wirkt.</li>
            <li>Passen Sie eine funktionierende Kampagne an, statt eine eigene für den Sale zu bauen. Eine neue Kampagne startet ohne eigene Historie. Akabas’ Rat für neue Weihnachtskampagnen war, sie „ein paar Tage“ vor der Aktion zu starten. Ist Ihr Conversion-Zyklus länger, würde ich einer neuen Kampagne mindestens einen vollen Zyklus geben.</li>
            <li>Lesen Sie den Conversion-Zyklus, nicht das Label. Der Status „Lernt“ heißt, dass sich die Konfiguration geändert hat. Er heißt nicht, dass die Leistung schlechter geworden ist, und sein Fehlen heißt nicht, dass eine Änderung funktioniert hat. Bewerten Sie jede Änderung nach 2 Conversion-Zyklen oder 2 Wochen, je nachdem, was länger ist.</li>
          </ol>
          <p>Wenn Sie ein lockereres Ziel nur für die Sale-Tage wollen, hat Google dafür ein Werkzeug. Mit dem <a href="https://business.google.com/in/accelerate/announcements/bidding-and-budgeting-updates-to-scale-your-growth/" target="_blank" rel="noopener noreferrer">Promotion-Modus</a> legen Sie laut Google für Spitzenzeiten vorübergehende Änderungen der ROAS-Toleranz und zusätzliches Tagesbudget fest, in Such- und Performance-Max-Kampagnen. Er startete im Juni als Beta, und Akabas sagte im Oktober, er werde breiter ausgerollt, mit der Einschränkung „ich glaube, diese Woche“. Prüfen Sie, ob er in Ihrem Konto verfügbar ist, bevor Sie damit planen.</p>

          <h2 id="image-extraction">4. Dezember: Neue PMax-Kampagnen nutzen Ihre Website-Bilder</h2>
          <p>Die zweite Änderung kam <a href="https://ads-developers.googleblog.com/2026/10/upcoming-changes-to-image-extraction-in.html" target="_blank" rel="noopener noreferrer">am 21. Oktober vom Google-Ads-API-Team</a>, gilt aber überall. Ab dem 4. Dezember 2026 ist die Bildextraktion für jede neue Performance-Max-Kampagne standardmäßig eingeschaltet, egal ob Sie sie in der Google-Ads-Oberfläche, im Google Ads Editor oder über die API anlegen. Google sucht dann auf Ihren Landingpages nach hochauflösenden Bildern und nutzt sie als Anzeigen-Assets in Suche, YouTube, Display, Discover, Gmail und Maps.</p>
          <p>Zwei Details machen daraus mehr als eine geänderte Voreinstellung. Die neue Einstellung auf Kampagnenebene gilt laut Google auch dann, wenn dynamische Bilder auf Kontoebene deaktiviert sind; bisher übernahm eine Kampagne ohne eigene Einstellung die Entscheidung des Kontos. Und bestehende Kampagnen behalten ihre Konfiguration. Betroffen sind also nur Kampagnen, die ab dem 4. Dezember entstehen.</p>
          <p>Genau darin liegt der Punkt. Die meisten Black-Friday-Kampagnen laufen vor dem 4. Dezember. Danach entstehen die Kampagnen für Weihnachten, den letzten Bestelltermin und den Januar-Sale, oft schnell und aus einer Vorlage, in Konten, in denen dynamische Bilder vor langer Zeit auf Kontoebene ausgeschaltet wurden. Dieser alte Schalter schützt sie dann nicht mehr.</p>

          <h3>Was Sie auf Ihren Landingpages prüfen sollten</h3>
          <p>Die API-Ankündigung verlangt, dass Sie alle Rechte oder Genehmigungen an den Bildern auf Ihren Landingpages haben und Google erlauben, sie für Werbung zu nutzen. <a href="https://support.google.com/google-ads/answer/10109688?hl=de" target="_blank" rel="noopener noreferrer">Googles Hilfeseite zu dynamischen Bildern</a> sagt dasselbe: Wer sie aktiviert, bestätigt, „dass Sie Inhaber sämtlicher Rechte am Bild“ sind. Ein Bild, das für Ihre Website freigegeben ist, ist nicht automatisch für Anzeigen freigegeben. Gehen Sie die Seiten durch, auf die Ihre neuen Kampagnen verlinken, und achten Sie auf:</p>
          <ul>
            <li>Stockfotos, die für die Website lizenziert sind, aber nicht für Werbung.</li>
            <li>Fotos von Mitarbeitern, Models oder Kunden, deren Einwilligung die Website abdeckt, aber keine Anzeigen.</li>
            <li>Partnerlogos, Zertifikate und Pressebadges, die ohne ihren Zusammenhang in einer Anzeige landen können.</li>
            <li>Bilder mit Preisen, Daten oder Angeboten darin, die am Tag nach dem Sale veraltet sind.</li>
            <li>Alte Kampagnenmotive, die noch auf der Seite stehen, aber nicht mehr stimmen.</li>
          </ul>
          <p>Für dynamische Bild-Assets in der Suche schreibt Google, dass extrahierte Bilder automatische und manuelle Qualitätsprüfungen durchlaufen. Diese Prüfungen betreffen Qualität und Relevanz. Ihre Lizenzen kennen sie nicht.</p>

          <h3>So steuern Sie es</h3>
          <p>In der Oberfläche finden Sie die Einstellung auf Kontoebene unter Kampagnen, Assets, Dreipunkt-Menü, Automatisch erstellte Assets auf Kontoebene, erneut Dreipunkt-Menü, Erweiterte Einstellungen, „Assets mit dynamischen Bildern“. Ab dem 4. Dezember entscheidet dieser Schalter nicht mehr für neue Performance-Max-Kampagnen. Prüfen Sie deshalb bei jeder neuen Kampagne vor der Veröffentlichung die Option für Bilder von Landingpages.</p>
          <p>Wenn Sie Kampagnen über die API oder ein Skript anlegen, nehmen Sie die Einstellung vor dem 4. Dezember in die Anfrage auf. Das ist Googles Beispiel:</p>
          <pre><code>{`{
  "name": "My Performance Max Campaign",
  "advertisingChannelType": "PERFORMANCE_MAX",
  "status": "PAUSED",
  "assetAutomationSettings": [
    {
      "assetAutomationType": "GENERATE_IMAGE_EXTRACTION",
      "assetAutomationStatus": "OPTED_OUT"
    }
  ]
}`}</code></pre>
          <p>Mit dieser Abfrage von Google sehen Sie, wie Ihre bestehenden Kampagnen eingestellt sind:</p>
          <pre><code>{`SELECT
  campaign.id,
  campaign.name,
  campaign.asset_automation_settings
FROM campaign
WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX'`}</code></pre>
          <p>Eine Kampagne ohne Eintrag für <code>GENERATE_IMAGE_EXTRACTION</code> folgt weiter der Einstellung auf Kontoebene. Eine Falle beim Ändern bestehender Kampagnen: <code>asset_automation_settings</code> ist ein wiederholtes Feld, und neue Einstellungen ersetzen laut Google das gesamte Array, statt es zu ergänzen. Schicken Sie jede andere Automatisierungseinstellung mit, die Sie behalten wollen, etwa die Automatisierung von Text-Assets, sonst schalten Sie sie versehentlich aus.</p>

          <h2 id="next-six-weeks">Die nächsten sechs Wochen der Reihe nach</h2>
          <ul>
            <li>Diese Woche: Ziele laufender Kampagnen prüfen und die falschen ändern. Eine Änderung pro Kampagne und Conversion-Zyklus.</li>
            <li>Vor dem Sale: Neue Sale-Kampagnen mindestens ein paar Tage früher starten, wie Google es vorschlägt, oder einen Conversion-Zyklus früher, wenn Ihrer länger ist.</li>
            <li>27. bis 30. November: Budgets für die Spitzentage nutzen. Keine Änderung wegen eines Status-Labels zurücknehmen.</li>
            <li>Vor dem 4. Dezember: Die Einstellung zur Bildextraktion in jede Kampagnenvorlage, jedes Skript und jede API-Integration aufnehmen.</li>
            <li>Ab dem 4. Dezember: Bei jeder neuen Performance-Max-Kampagne vor dem Start die Bildextraktion und die Landingpages dahinter prüfen.</li>
          </ul>
          <p>Wenn Sie vor dem Sale ein zweites Paar Augen auf Ihre Ziele wollen, ist genau das unsere <a href="/de/services/google-ads/">Google-Ads-Betreuung</a>. Außerdem haben wir aufgeschrieben, <a href="/de/blog/performance-max-2026/">welche Performance-Max-Einstellungen wir zuerst ändern</a>; das gilt weiterhin.</p>

          <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=google-ads-learning-phase">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
    'ai-visibility-tool-free-trial': {
      toc: ['Klären Sie, was Sie testen', 'Vor dem ersten Tag', 'Was sieben Tage zeigen können und was nicht', 'Sechs Prüfungen für jedes Tool', 'Testphasen im Überblick', 'Die Testphase von CrunchJunkie, nüchtern betrachtet', 'Wenn die Testphase endet', 'Häufige Fragen'],
      faqs: deFreeTrialFaqs,
      prose: (
        <>
          <p>Fragt man Claude oder Gemini, welche Tools für AI-Visibility-Tracking eine kostenlose Testphase haben, antwortet keiner von beiden aus dem Gedächtnis. Beide suchen zuerst im Web. Wir verfolgen genau diese Frage in CrunchJunkie, und CrunchJunkie schreibt mit, wonach eine Engine sucht, bevor sie antwortet. In den 30 Tagen bis zum 22. Oktober 2026 haben Claude und Gemini die Frage 12-mal beantwortet, und 11 dieser Antworten suchten nach „AI visibility tracking tools free trial“. Die übrigen Suchen waren Varianten: Manche hängten eine Jahreszahl, das Wort „pricing“ oder einen Anbieternamen an, andere setzten Begriffe wie „GEO“, „LLM visibility“ oder „Generative Engine Optimization“ ein. Die Frage war auf Englisch gestellt, die Suchen sind es auch.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/ai-fanout-searches-free-trial.webp" alt="Suchen, die Claude und Gemini vor der Antwort auf „Which AI visibility tracking tools have a free trial?“ ausgeführt haben: „AI visibility tracking tools free trial“ (12×), „GEO tracking tools AI search free trial“ (2×), dazu je einmal „Semrush AI visibility free trial“, „best AI search visibility tools free trial 2026 Profound Peec AI Otterly“ und acht ähnliche Suchen (CrunchJunkie, 30 Tage bis 22. Oktober 2026)" width={1998} height={488} style={{ width: '100%', height: 'auto', borderRadius: 4, border: '1px solid #e8e8e8' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>Die Suchen, die Claude und Gemini vor ihrer Antwort auf „Which AI visibility tracking tools have a free trial?“ ausgeführt haben, wörtlich erfasst von CrunchJunkie in den 30 Tagen bis zum 22. Oktober 2026. Die Angabe 12× enthält auch eine Antwort auf unsere deutsche Fassung der Frage.</figcaption>
          </figure>
          <p>Die Antworten, die daraus entstanden, widersprechen sich. Eine gab Otterly.AI 7 Tage Testphase, eine andere 14. Peec AI bekam in einer Antwort 7 Tage, in einer anderen 14 Tage mit Kreditkarte. Alle sechs Antworten von Claude rieten, die Bedingungen auf der Website des jeweiligen Anbieters nachzuprüfen.</p>
          <p>Der Rat ist richtig, aber schwerer zu befolgen, als er klingt. Am 22. Oktober stand im Hilfecenter von Otterly „7 Tage, keine Kreditkarte“. Die Startseite sagte beides: Der Button lautete „Start Your Free 14-Day Trial“, eine FAQ weiter unten nannte 7 Tage. Beide Antworten hatten also eine Quelle. Die Preisseite von Peec AI hat einen Button „Start free trial“ und sagt weder etwas zur Dauer noch zur Karte. Die 7 Tage und das „no credit card“ stehen auf einer Vergleichsseite. Eine Antwort suchte nach „Semrush AI visibility free trial“. Laut Semrushs eigener Wissensdatenbank hat das AI Visibility Toolkit gar keine kostenlose Testphase.</p>
          <p>Prüfen Sie die Bedingungen also direkt beim Anbieter, und planen Sie die Testphase, bevor die Uhr läuft. Um diese Planung geht es im Rest des Artikels.</p>
          <p>Vorab in eigener Sache: Die Daten oben stammen aus CrunchJunkie. Philipp Enders, der pmax führt, hat CrunchJunkie mitgegründet, und ich arbeite ebenfalls daran. Die Testphase von CrunchJunkie steht unten in der Tabelle, mit ihren Grenzen und nach denselben Regeln wie alle anderen.</p>

          <h2 id="what-youre-testing">Klären Sie, was Sie testen</h2>
          <p>Eine kurze Testphase sagt wenig über Ihre Marke. KI-Antworten ändern sich von Durchlauf zu Durchlauf: Wer dieselbe Frage zweimal stellt, bekommt oft eine andere Liste von Marken. Eine Woche Daten zu einer Handvoll Prompts liefert pro Prompt ein paar Antworten. Daraus lässt sich nicht ablesen, ob Ihre Sichtbarkeit gut ist, und erst recht nicht, ob sie besser wird.</p>
          <p>Was eine Testphase zeigen kann: ob das Tool etwas taugt. Sie sehen, was es speichert und was es Ihnen anzeigt, und Sie können ausrechnen, was es bei der Zahl an Prompts kosten würde, die Sie tatsächlich tracken wollen. Testen Sie das Tool, nicht Ihr Ranking.</p>
          <p>Schreiben Sie vor dem ersten Tag drei oder vier Dinge auf, die das Tool können muss. Meine sind meistens diese:</p>
          <ul>
            <li>Es speichert den vollständigen Antworttext, nicht nur ein Ja oder Nein pro Marke.</li>
            <li>Es zeigt zitierte Quellen getrennt von Markennennungen.</li>
            <li>Es zeigt, auf wie vielen Antworten jeder Prozentwert beruht.</li>
            <li>Ich kann die monatlichen Kosten bei meiner echten Prompt-Zahl ausrechnen, auf den Engines, die ich brauche.</li>
          </ul>
          <p>Fällt ein Tool schon am zweiten Tag bei einem dieser Punkte durch, haben Sie Ihre Antwort fünf Tage früher.</p>

          <h2 id="before-day-one">Vor dem ersten Tag</h2>
          <p>Verlangt die Testphase eine Karte, tragen Sie sich zwei Tage vor dem Ende eine Erinnerung in den Kalender ein. Die meisten Anbieter sagen nicht, was am letzten Tag passiert. Von denen in der Tabelle unten, die es sagen, stellen Scrunch, Searchable und Nightwatch ohne Kündigung auf einen bezahlten Plan um, ZipTie und MaxAEO hören einfach auf, und bei CrunchJunkie zahlen Sie nichts, wenn Sie vor Tag 14 kündigen. Mit der Erinnerung entscheiden Sie selbst und erfahren es nicht erst vom Kontoauszug.</p>
          <p>Dann die Prompts. Wählen Sie 10 bis 20 Fragen, die Sie tatsächlich in einen Report schreiben würden: die Fragen, die ein Käufer stellt, wenn er in Ihrer Kategorie Angebote vergleicht. Halten Sie Marken-Prompts wie „Ist [Ihre Marke] gut?“ in einer eigenen Gruppe. Sie zeigen, wie die Engines Sie beschreiben. Ob die Engines Sie empfehlen, ist eine andere Frage, und mit den übrigen Prompts vermischt lassen Marken-Prompts Ihre Zahlen besser aussehen, als sie sind.</p>
          <p>Profound ist die Ausnahme: In der Testphase bekommen Sie ein Prompt-Set, das für Ihre Branche ausgewählt wird, und können es nicht ändern.</p>
          <p>Legen Sie drei bis fünf Wettbewerber an, am besten die, an die Sie heute schon Aufträge verlieren. Eine Sichtbarkeitszahl nur für Ihre eigene Marke hat keinen Vergleichspunkt.</p>
          <p>Erledigen Sie all das in der ersten Stunde. Bei sieben Tagen kostet eine Prompt-Liste, die erst an Tag drei fertig ist, fast die Hälfte der Testphase.</p>

          <h2 id="what-a-week-shows">Was sieben Tage zeigen können und was nicht</h2>
          <p>Rechnen Sie vorher nach. Angenommen, Sie tracken 10 Prompts auf 4 Engines, und das Tool scannt wöchentlich. Dann bringt eine Testphase von sieben Tagen ein oder zwei Scans. Zwei Scans ergeben 80 Antworten insgesamt, aber nur 2 pro Prompt und Engine.</p>
          <p>Zwei Antworten pro Prompt reichen, um zu sehen, welche Engines die Marken Ihrer Kategorie überhaupt nennen und welche Quellen sie zitieren. Sie können auch prüfen, ob das Tool all das sauber erfasst. Für einen Trend reichen sie nicht. Taucht Ihre Marke in einer von zwei Gemini-Antworten auf, können die nächsten beiden sie zweimal zeigen oder gar nicht, und keins von beidem hieße, dass sich etwas verändert hat.</p>
          <p>Tägliche Scans ändern das Bild. Die Testphase von Profound fragt sieben Tage lang täglich 50 Prompts auf drei Engines ab, das sind 7 Antworten pro Prompt und Engine. Auch CrunchJunkie scannt in der Testphase täglich: 10 Prompts mit bis zu 2 Durchläufen über 14 Tage ergeben bis zu 280 Antworten, allein auf Perplexity. Das genügt, um zu sehen, wie stark sich die Antworten von Tag zu Tag bewegen. Das sollten Sie wissen, bevor Sie einer Wochenzahl trauen.</p>
          <p>Mehr als zwei Wochen sind es trotzdem nicht, und über die Entwicklung eines Quartals sagt das wenig. Nutzen Sie die Testphase für die Fragen, die sie beantworten kann, und überlassen Sie den Trend den ersten bezahlten Monaten.</p>

          <h2 id="checks">Sechs Prüfungen für jedes Tool</h2>
          <p>Gehen Sie bei jedem Tool dieselben sechs Punkte in derselben Reihenfolge durch. Dann vergleichen Sie Gleiches mit Gleichem.</p>
          <ol>
            <li>Können Sie den eigentlichen Antworttext öffnen? Ein Tool, das nur „erwähnt: ja“ anzeigt, lässt Sie nicht nachprüfen, was die Engine gesagt hat und an welcher Stelle Ihre Marke vorkam.</li>
            <li>Werden zitierte Quellen getrennt von Markennennungen gezeigt? Zitiert werden und genannt werden sind <a href="/de/blog/ki-sichtbarkeit-ai-visibility/">zwei verschiedene Probleme</a>. Eine Engine kann in derselben Antwort Ihren Blogartikel zitieren und einen Wettbewerber empfehlen.</li>
            <li>Zeigt es die Suchen, die die Engine ausgeführt hat? Für genau diese Suchanfragen müssen Ihre Seiten ranken, wenn Sie in der Antwort vorkommen wollen, so wie bei der Liste oben auf dieser Seite. Wie das bei ChatGPT funktioniert, steht in <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">unserem Leitfaden zu ChatGPT-Empfehlungen</a>.</li>
            <li>Steht neben jedem Prozentwert die Zahl der Antworten? 40&nbsp;% Sichtbarkeit aus 5 Antworten und 40&nbsp;% aus 500 Antworten sind sehr unterschiedliche Befunde.</li>
            <li>Welche Engines laufen in der Testphase, und sind es dieselben wie in dem Plan, den Sie kaufen würden? Eine Testphase auf drei Engines sagt nichts über die vierte, die Ihre Kunden nutzen. Die meisten Anbieter verraten es nicht: Von den 19 Testphasen in der Tabelle unten nennen nur sechs ihre Engines, eine davon ist unsere. Prüfen Sie es am ersten Tag, nicht am siebten.</li>
            <li>Können Sie die Daten exportieren oder in einen Report übernehmen? Bleiben sie im Dashboard, kopiert irgendwann jemand jeden Monat Zahlen von Hand in Folien.</li>
          </ol>

          <h2 id="trial-terms">Testphasen im Überblick</h2>
          <p>Das sind die Tools, die die KI-Antworten zu dieser Frage genannt haben, dazu weitere Tracker mit Testphase, jeweils mit dem, was am 22. Oktober 2026 auf den Seiten des Anbieters stand. CrunchJunkie steht oben, weil es unser eigenes Tool ist. Wo eine Seite etwas nicht angibt, steht das so in der Tabelle. Zahlen von Bewertungsportalen übernehmen wir nicht.</p>
          <TrialTermsTable
            head={['Tool', 'Testphase', 'Karte', 'Engines in der Testphase']}
            names={{ 'SE Ranking': 'SE Ranking (Plattform)' }}
            rows={[
              ['14 Tage', 'Ja, keine Abbuchung vor Tag 14', 'Perplexity kostenlos, weitere mit eigenen API-Keys'],
              ['14 Tage', 'Nein', 'Nicht auf der Seite angegeben'],
              ['14 Tage', 'Nein', 'Nicht auf der Seite angegeben'],
              ['14 Tage', 'Ja, Abbuchung am Tag nach der Testphase', 'ChatGPT, Google AI Overviews, Perplexity'],
              ['14 Tage (Wochenpläne)', 'Ja, Zahlungsmittel', 'Nicht auf der Seite angegeben'],
              ['10 Tage', 'Nicht auf der Seite angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage', 'Nein', 'Nicht auf der Seite angegeben'],
              ['7 Tage', 'Nein', 'Alle acht, die es abdeckt'],
              ['7 Tage', 'Nein', 'ChatGPT, Google AI Overviews, Microsoft Copilot'],
              ['7 Tage (Core-Plan)', 'Ja laut FAQ; die Preisseite sagt etwas anderes', 'ChatGPT, Perplexity, Google AI Overviews, Copilot'],
              ['7 Tage (Trial-Plan)', 'Nicht auf der Seite angegeben', 'ChatGPT, Gemini, Google AI Overviews'],
              ['7 Tage (Pro)', 'Nicht auf der Seite angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage', 'Ja, in der Testphase keine Abbuchung', 'Nicht genannt; der volle gewählte Plan'],
              ['7 Tage', 'Nein', 'Nicht auf der Seite angegeben'],
              ['7 Tage', 'Nicht auf der Seite angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage (Essential, Professional)', 'Nicht auf der Seite angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage', 'Für die Testphase nicht angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage (Startseite)', 'Nicht auf der Seite angegeben', 'Nicht auf der Seite angegeben'],
              ['7 Tage, nur auf einer Vergleichsseite', 'Nein, nur auf derselben Seite', 'Nicht auf der Seite angegeben'],
              ['Keine', '—', '—'],
            ]}
          />
          <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.5px', color: '#949494' }}>Jeder Toolname verlinkt auf die Anbieterseite, aus der die Zeile stammt, gelesen am 22. Oktober 2026. Der Button auf Otterlys Startseite nennt 14 Tage, das Hilfecenter und eine FAQ auf derselben Startseite nennen 7; die Tabelle folgt dem Hilfecenter. Laut Scrunch-FAQ ist eine Karte nötig, und die Testphase geht ohne Kündigung in einen bezahlten Plan über; die Preisseite sagt, es sei keine Kreditkarte nötig. Die Preisseite von Peec AI nennt keine Testbedingungen. Laut Searchables AGB wird die Karte am Tag nach der Testphase automatisch belastet, und laut Nightwatch-FAQ wird abgerechnet, wenn Sie nicht innerhalb von 14 Tagen kündigen. DeepSmiths Preisseite sagt, Dauer und Limits der Testphase erfahre man bei der Anmeldung. Semrush bietet für die meisten seiner Toolkits 7 Tage Testphase an, laut eigener Wissensdatenbank aber nicht für das AI Visibility Toolkit.</p>
          <p>Die Bedingungen ändern sich oft. Prüfen Sie deshalb am Tag der Anmeldung die Seite des Anbieters. Für Limits und Preise nach der Testphase <a href="https://tikitaka.digital/ai-visibility-tools-kostenlos-testen/" target="_blank" rel="noopener noreferrer">haben wir die Testbedingungen aller Anbieter in einem eigenen Vergleich geprüft</a>.</p>
          <h3>Was auf den Seiten der Anbieter stand</h3>
          <p>Screenshots vom 22. Oktober 2026, aufgenommen in Spanien und auf die Testbedingungen zugeschnitten. Die Preise erscheinen in Euro, weil die Seiten sie europäischen Besuchern so anzeigen.</p>
          <TrialScreenshots
            altPrefix="Screenshot von"
            captions={{
              nightwatch: 'Preisseite, unter jedem Plan „14-day free trial · No credit card required“.',
              'se-ranking': 'Preisseite mit „Start free 14-day trial“ und „No credit card required“.',
              searchable: 'Preisseite mit „Try it free, 14 days“ bei Pro und Scale; ChatGPT, Google AI Overviews und Perplexity sind enthalten.',
              'llm-pulse': 'Startseite mit „14-day free trial“ und „Cancel anytime“.',
              'se-visible': 'Preisseite: „explore SE Visible with a 10-day free trial“.',
              otterly: 'Preisseite mit Plänen, aber ohne Testbedingungen. Die 7 Tage ohne Karte stehen im Hilfecenter.',
              maxaeo: 'Startseite: „7-day free trial · no credit card“.',
              ziptie: 'Preisseite: 7 Tage kostenlos mit 25 täglichen Prompts auf ChatGPT, Google AI Overviews und Microsoft Copilot, ohne Karte.',
              scrunch: 'Preisseite: „Start 7-day free trial“ beim Core-Plan, der ChatGPT, Perplexity, Google AIO und Copilot abdeckt.',
              profound: 'Preisseite: ein kostenloser Trial-Plan mit 50 Prompts, 7 Tage lang täglich auf ChatGPT, Gemini und Google AI Overviews.',
              rankscale: 'Preisseite: „Try Pro free for 7 days“.',
              kime: 'Preisseite mit „Try for free“ bei Explorer und Core. Die 7 Tage und die Karte erklärt die FAQ.',
              writesonic: 'Startseite: „Start 7-Day Free Trial“.',
              knowatoa: 'Preisseite mit „Start free trial“, aber ohne Dauer. Die 7 Tage stehen auf der Anmeldeseite für die Testphase.',
              promptwatch: 'Preisseite: „Start 7-day free trial“ bei Essential und Professional; Business nur per Demo.',
              llmrefs: 'Preisbereich: „Start 7-day Free Trial“ und „Cancel anytime“.',
              deepsmith: 'Startseite: „Start 7-day free trial“.',
              peec: 'Startseite mit einem Button „Start Free Trial“, ohne Angaben zu Dauer oder Karte.',
            }}
          />

          <h2 id="crunchjunkie-trial">Die Testphase von CrunchJunkie, nüchtern betrachtet</h2>
          <p>Die Testphase von CrunchJunkie dauert 14 Tage. Zum Start brauchen Sie eine Karte. Abgebucht wird aber nichts vor Tag 14, und wenn Sie vorher kündigen, zahlen Sie nichts.</p>
          <p>Alle Reports und Funktionen sind enthalten. Die Sichtbarkeits-Scans laufen auf Perplexity über die API-Keys von CrunchJunkie und kosten Sie nichts. Andere Engines testen Sie in dieser Zeit mit Ihren eigenen API-Keys. Die Testphase ist auf 1 Marke und 10 Prompts mit bis zu 2 Durchläufen pro Prompt begrenzt, und die Scans laufen täglich, ohne dass Sie sie anstoßen müssen.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/crunchjunkie-pricing-trial-card.webp" alt="Preiskarte von CrunchJunkie: 37 € im Monat für 1 Marke und 20 Prompts, wöchentlich auf vier Engines geprüft, davon 12 € für die Software und 25 € für die Scans; die 14-tägige Testphase läuft kostenlos auf Perplexity" width={1042} height={1014} style={{ width: '100%', maxWidth: 521, height: 'auto', borderRadius: 4, border: '1px solid #e8e8e8' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>Die Preiskarte von CrunchJunkie: 37&nbsp;&euro; im Monat zzgl. MwSt. für eine Marke und 20 Prompts, wöchentlich auf vier Engines geprüft. Davon entfallen 12&nbsp;&euro; auf die Software und 25&nbsp;&euro; auf die Scans.</figcaption>
          </figure>
          <p>Nach der Testphase enthält jeder Plan alle zehn Engines: ChatGPT, Gemini, Claude, Perplexity, Grok, DeepSeek, Microsoft Copilot, Google AI Overviews, Google AI Mode und Meta AI. Es gibt keine Gebühr pro Engine und kein Prompt-Limit. Die Scans laufen entweder über Managed AI, dann führt CrunchJunkie sie aus und rechnet sie ab, oder über Ihre eigenen Keys zu den Preisen der Anbieter. Pläne und aktuelle Preise stehen auf der <a href="https://crunchjunkie.io/pricing" target="_blank" rel="noopener noreferrer">Preisseite von CrunchJunkie</a>.</p>
          <figure style={{ margin: '24px 0' }}>
            <Image src="/blog/crunchjunkie-plans-features-overview.webp" alt="CrunchJunkie-Pläne: Solo 12 €, Starter 49 €, Pro 124 € und Agency 186 € im Monat bei jährlicher Abrechnung, dazu die Funktionen jedes Plans: alle zehn KI-Engines ohne Gebühr pro Engine, kein Prompt-Limit, unbegrenzte Reports und Datenverbindungen, eigene API-Keys oder Managed AI" width={1400} height={803} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 4, border: '1px solid #2d2d2d' }} />
            <figcaption style={{ fontSize: 11, color: '#6a6a6a', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: 8 }}>Die CrunchJunkie-Pläne am 22. Oktober 2026, jährliche Abrechnung, zzgl. MwSt. Die Pläne unterscheiden sich bei Marken und Team-Plätzen; alle vier enthalten die zehn Engines und haben kein Prompt-Limit.</figcaption>
          </figure>
          <p>Die Einschränkung gehört offen gesagt. Ohne Karte kein Start, und die kostenlosen Scans decken eine einzige Engine ab. Wer in den 14 Tagen ChatGPT, Claude oder Gemini testen will, richtet eigene API-Keys ein. Mit 10 Prompts ist das ein guter Test des Tools und ein Ausschnitt Ihres Markts.</p>

          <h2 id="when-the-trial-ends">Wenn die Testphase endet</h2>
          <p>Nehmen Sie die Kriterien vom Anfang wieder zur Hand und haken Sie jedes als bestanden oder nicht bestanden ab, bevor Sie auf den Preis schauen.</p>
          <p>Dann vergleichen Sie die Preise, und zwar richtig. Der Preis, der groß auf der Seite steht, ist selten der, den Sie zahlen. Rechnen Sie die monatlichen Kosten für Ihre echte Prompt-Zahl aus, auf den Engines und im Scan-Rhythmus, die Sie brauchen. Manche Tools rechnen pro Prompt ab, manche verlangen für jede Engine extra, andere rechnen pro Domain. Dieselbe Arbeit kann deshalb sehr unterschiedlich viel kosten. Unser <a href="/de/blog/ai-visibility-tracking-tools-2026/">Leitfaden zu KI-Sichtbarkeits-Tools</a> zeigt, wie sich die einzelnen Preismodelle zusammenrechnen.</p>
          <p>Bestehen zwei Tools, nehmen Sie das, dessen Kosten Sie auch für die Prompt-Zahl im nächsten Jahr vorhersagen können, nicht nur für diesen Monat.</p>

          <p>Möchten Sie wissen, wie Ihre Marke in der KI-Suche abschneidet? <a href="/de/contact/?topic=geo-audit">Schildern Sie uns kurz Ihre Situation</a> &mdash; wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
    'how-to-test-ai-max': {
      toc: ['Drei Arten, wie ein AI-Max-Test lügt', 'Zuerst: Gibt es überhaupt etwas zu finden?', 'Fünf Regeln für einen sauberen Test', 'Was Sie messen — und die Kennzahl, die niemand ansieht', 'Wie Sie das Ergebnis lesen', 'Wann ein Rollout sinnvoll ist', 'Häufige Fragen'],
      faqs: [
        { q: 'Wie lange muss ein AI-Max-Test laufen?', a: 'Mindestens sechs Wochen: rund zwei Wochen Anlaufphase, die Sie aus der Auswertung ausschließen, danach mindestens vier Wochen Messung. Kürzere Tests messen vor allem, wie lange die Gebotsstrategie zum Einschwingen brauchte — nicht, was AI Max bewirkt hat.' },
        { q: 'Hat AI Max eine Lernphase, und wie lang ist sie?', a: 'Nicht im Sinne des Status „Lernt“: Googles Hilfeseite nennt als Auslöser nur neue Gebotsstrategien, Änderungen der Zusammensetzung und erhebliche Änderungen des Conversion-Zielvorhabens. Zeit braucht die Umstellung trotzdem. AI Max schickt die Kampagne auf Suchanfragen, für die sie keine Conversion-Historie hat, Googles eigene Anleitung zu AI-Max-Tests plant eine Lernphase und Anlaufzeit ein, und Smart Bidding braucht nach jeder Änderung ein bis zwei Conversion-Zyklen. Planen Sie rund zwei Wochen ein, bevor Sie die Zahlen lesen, nach dem Einschalten und ebenso nach dem Abschalten.' },
        { q: 'Kann ich AI Max mit einer duplizierten Kampagne A/B-testen?', a: 'Nein. Zwei Kampagnen, die auf dieselben Suchanfragen bieten, treten in denselben Auktionen gegeneinander an. Sie messen dann die Kollision, nicht AI Max. Nutzen Sie das eingebaute AI-Max-Experiment, das den Traffic innerhalb einer Kampagne aufteilt, oder einen sauberen Vorher-Nachher-Vergleich mit eingefrorenen Stellschrauben.' },
        { q: 'Was ist der Unterschied zwischen AI Max und Broad Match?', a: 'Broad Match geht weiterhin von einem gebuchten Keyword aus und matcht Anfragen darum herum. AI Max ergänzt keywordloses Matching: Die Kampagne kann auf Anfragen ausgespielt werden, die zu keinem Ihrer Keywords passen — Google leitet sie aus Anzeigen, Keywords und Landingpages ab. Broad Match erweitert ein Keyword, AI Max erweitert die Kampagne.' },
        { q: 'Sollte ich AI Max in einer Brand-Kampagne testen?', a: 'Meist nicht. Eine Brand-Kampagne hat kaum unentdecktes Suchvolumen, also wenig zu gewinnen — während der zusätzliche Traffic die Gebotsstrategie von genau der Anfrage wegziehen kann, die die Kampagne trägt. Testen Sie dort, wo es wirklich etwas zu entdecken gibt: in generischen Kampagnen mit offener Suchintention.' },
      ],
      prose: (
        <>
          <p>Google berichtet, dass Werbetreibende, die <a href="https://support.google.com/google-ads/answer/15910366?hl=de" target="_blank" rel="noopener noreferrer">AI Max für Suchkampagnen</a> aktivieren, typischerweise 14 % mehr Conversions oder Conversion-Wert bei ähnlichem CPA sehen. Das ist ein Durchschnitt über Konten, die sich für die Aktivierung entschieden haben. Es ist keine Prognose für Ihr Konto — und der einzige Weg herauszufinden, was es dort bewirkt, ist ein Test.</p>
          <p>Das Problem: Die meisten AI-Max-Tests beantworten eine andere Frage als die gestellte. Sie messen die Anlaufphase, eine Budgetänderung oder eine Kampagne, die gegen sich selbst antritt. Dieser Artikel ist eine Methode, kein Urteil: wie Sie einen Test so aufsetzen, dass das Ergebnis etwas bedeutet — und wie Sie es anschließend lesen.</p>

          <h2 id="how-tests-lie">Drei Arten, wie ein AI-Max-Test lügt</h2>
          <p>Drei Fehler erklären fast jeden ergebnislosen AI-Max-Test, den wir gesehen haben:</p>
          <ol>
            <li><strong>Die Anlaufphase liegt im Messfenster.</strong> Das Einschalten des Suchbegriffsabgleichs schickt die Kampagne auf Suchanfragen, für die sie keine Conversion-Historie hat. Googles Hilfeseite zählt das nicht zu den Auslösern des Status „Lernt“ (das sind neue Gebotsstrategien, Änderungen der Zusammensetzung und erhebliche Zieländerungen), aber <a href="https://support.google.com/google-ads/answer/16450159?hl=de" target="_blank" rel="noopener noreferrer">Googles eigene Anleitung zu AI-Max-Tests</a> plant trotzdem eine Lernphase und Anlaufzeit ein. Beginnt Ihr Nachher-Zeitraum am Tag des Umschaltens, beschreibt die erste Woche oder zwei vor allem ein System, das sich sortiert. Kampagnen sehen in dieser Zeit meist schlechter aus — daher die vielen AI-Max-Horrorgeschichten, die in Wahrheit Screenshots aus der Anlaufphase sind. Was eine Lernphase tatsächlich auslöst, erklären wir in <a href="/de/blog/google-ads-lernphase-black-friday-2026/">unserem Beitrag zur Lernphase</a>.</li>
            <li><strong>Gleichzeitig hat sich etwas anderes geändert.</strong> Mehr Budget, ein neuer Ziel-CPA, eine Saisonspitze, ein Landingpage-Release. Jedes Einzelne macht die Zuordnung unmöglich — und die Versuchung nachzujustieren ist genau dann am größten, wenn der Test einbricht.</li>
            <li><strong>Der A/B-Test sind zwei Kampagnen, die sich bekämpfen.</strong> Eine Kampagne zu duplizieren klingt sauber und ist die schlechteste der drei Varianten: Beide Kampagnen treten in denselben Auktionen für dieselben Anfragen an, gemessen wird die Kollision. Googles eigene <a href="https://support.google.com/google-ads/answer/16450159?hl=de" target="_blank" rel="noopener noreferrer">AI-Max-Experimente</a> umgehen das, indem sie den Traffic innerhalb einer einzigen Kampagne aufteilen.</li>
          </ol>

          <h2 id="anything-to-find">Zuerst: Gibt es überhaupt etwas zu finden?</h2>
          <p>Diese Frage gehört vor jede Testplanung — und wird fast immer übersprungen.</p>
          <p>AI Max verdient sein Geld damit, auf Anfragen auszuspielen, die Sie nie gebucht haben. Die Größe des Potenzials hängt also an einer einzigen Größe: wie viel relevante Nachfrage außerhalb Ihrer Keyword-Liste existiert. Das ist keine Meinungsfrage — Ihr Konto beantwortet sie in etwa zwanzig Minuten.</p>
          <ul>
            <li><strong>Wie viel Ihres Conversion-Volumens kommt über Markenbegriffe?</strong> Wenn es der Großteil ist, erntet die Kampagne bereits Nachfrage von Menschen, die Sie kennen. Da bleibt wenig zu entdecken und viel zu stören.</li>
            <li><strong>Wie eng ist Ihr Match-Type-Mix?</strong> Eine Kampagne auf exakt passenden Keywords in einer gut kartierten Kategorie hat einen kleineren unbekannten Raum als eine breit laufende in einem explorativen Markt.</li>
            <li><strong>Sehen Sie sich 90 Tage Suchbegriffe an.</strong> Wie viele wirklich neue, konvertierende Anfragen tauchten auf, die Sie nicht gebucht hatten? Lautet die Antwort „eine Handvoll pro Quartal", ist das Ihre realistische Obergrenze.</li>
            <li><strong>Kann Ihre Website die angrenzenden Intentionen beantworten?</strong> Dieser Punkt entscheidet mehr, als die meisten erwarten. Die Erweiterung erreicht Serviceanfragen, Händler- und Standortsuchen, Supportfragen und benachbarte Produktkategorien — und schickt alles auf die Landingpage, die Sie ohnehin nutzen. Beantwortet diese Seite genau eine Intention, kann der neue Traffic nicht konvertieren, egal wie gut geboten wird.</li>
          </ul>
          <p>Daraus folgen zwei Muster. In Kampagnen mit <strong>geschlossenem Suchvolumen</strong> — Brand-Kampagnen, eng kartierte Exact-Match-Sets — ist das Entdeckungspotenzial klein und das Risiko real. In <strong>generischen Kampagnen mit offener Suchintention</strong> gibt es tatsächlich etwas zu finden, und dort lohnt der Test.</p>
          <p>Lautet die ehrliche Antwort „hier gibt es nichts zu entdecken", haben Sie sich sechs Wochen gespart. Auch das ist ein gültiges Ergebnis dieses Schritts.</p>

          <h2 id="five-rules">Fünf Regeln für einen sauberen Test</h2>
          <p>Wenn es etwas zu finden gibt, tragen fünf Regeln die ganze Methode:</p>
          <ol>
            <li><strong>Anlaufphase ausschließen.</strong> Planen Sie zwei Wochen Anlaufphase ein, die nicht Teil der Auswertung sind. Schreiben Sie die Daten vorher auf, damit sich das Fenster nicht stillschweigend verschiebt, sobald die ersten Zahlen schlecht aussehen.</li>
            <li><strong>Stellschrauben einfrieren.</strong> Budget, Ziel-CPA oder Ziel-ROAS, Gebotsstrategie, Keyword-Struktur und Landingpages bleiben über den gesamten Test unberührt. Muss doch etwas geändert werden, endet der Test und ein neuer beginnt.</li>
            <li><strong>Mindestens vier Wochen messen</strong> — nach der Anlaufphase. Bei einer Kampagne mit wenigen Conversions pro Woche entsprechend länger: Ein Ergebnis auf Basis von fünfzehn Conversions ist ein Münzwurf mit Zwischenschritten.</li>
            <li><strong>Eine Sache testen.</strong> Automatische Textanpassung und Erweiterung der finalen URL bleiben beim ersten Test aus. Mit allen dreien messen Sie ein Paket — und wissen bei einem negativen Ergebnis nicht, welcher Teil es verursacht hat.</li>
            <li><strong>Erfolgskriterien vorher aufschreiben.</strong> Primäre Kennzahl, Schwelle für einen Erfolg, und was Sie bei welchem Ausgang tun. Kriterien, die nach dem Ergebnis entstehen, sind keine Kriterien, sondern eine Erzählung.</li>
          </ol>
          <figure style={{ margin: '36px 0' }}>
        <div style={{ overflowX: 'auto' }}>
          <svg viewBox="0 0 640 170" style={{ width: '100%', maxWidth: 640, display: 'block' }} role="img" aria-label="Testfenster: sechs Wochen davor, Umschaltung, zwei Wochen Anlaufphase ausgeschlossen, vier oder mehr Wochen gemessen">
            <rect x="0" y="54" width="196" height="40" rx="3" fill="none" stroke="#2d2d2d" strokeWidth="1.5" />
            <rect x="204" y="54" width="128" height="40" rx="3" fill="#1b1b1b" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="340" y="54" width="300" height="40" rx="3" fill="#3cffd0" fillOpacity="0.16" stroke="#3cffd0" strokeWidth="1.5" />
            <line x1="200" y1="36" x2="200" y2="112" stroke="#3cffd0" strokeWidth="2" />
            <circle cx="200" cy="36" r="4" fill="#3cffd0" />
            <text x="200" y="26" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.5" fill="#3cffd0">AI MAX AN</text>
            <text x="98" y="79" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Basis — 6 Wochen</text>
            <text x="268" y="73" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#949494">Anlaufphase — 2 Wochen</text>
            <text x="268" y="89" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1" fill="#6b6b6b">AUSGESCHLOSSEN</text>
            <text x="490" y="73" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Test — 4+ Wochen</text>
            <text x="490" y="89" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1" fill="#3cffd0">GEMESSEN</text>
            <line x1="0" y1="126" x2="640" y2="126" stroke="#2d2d2d" strokeWidth="1" />
            <text x="320" y="146" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.2" fill="#949494">BUDGET, ZIEL-CPA, KEYWORDS UND LANDINGPAGES DURCHGEHEND EINGEFROREN</text>
          </svg>
        </div>
        <figcaption style={{ fontSize: 13, color: '#949494', marginTop: 12, lineHeight: 1.6 }}>Ein Testfenster, das die Frage beantwortet: sechs Wochen Basis, danach rund zwei Wochen Anlaufphase, die nie in die Auswertung eingehen, dann mindestens vier Wochen Messung — mit eingefrorenen Stellschrauben von Anfang bis Ende.</figcaption>
      </figure>
          <p>Zum Testaufbau selbst: Googles AI-Max-Experiment teilt den Traffic innerhalb einer Kampagne in einen Kontroll- und einen Testarm — sauberer als jede Dublettenkonstruktion. Verfügbar ist es nicht überall: Kampagnen mit Portfolio-Gebotsstrategien, gemeinsamen Budgets, aktivierter Textanpassung oder einem laufenden Experiment sind ausgeschlossen. Dann bleibt der eingefrorene Vorher-Nachher-Vergleich als ehrliche Alternative. Er ist schwächere Evidenz, und das gehört so in den Report.</p>

          <h2 id="what-to-measure">Was Sie messen — und die Kennzahl, die niemand ansieht</h2>
          <p>Auf Kampagnenebene verschwindet genau diese Art von Veränderung. Conversions, Kosten pro Conversion und CTR der Gesamtkampagne sind Durchschnitte — und ein Durchschnitt schluckt eine Umverteilung, ohne sie zu zeigen.</p>
          <p>Der Mechanismus lässt sich in einem Satz sagen: Bekommt eine Smart-Bidding-Strategie zusätzlichen Traffic mit anderer Conversion-Rate, verteilt sie die Gebote neu, um ihr Ziel zu halten — und bietet dabei womöglich weniger auf die eine Anfrage, die die Kampagne getragen hat.</p>
          <p>Berichten Sie deshalb neben den Kampagnenkennzahlen Ihre <strong>wertvollste einzelne Suchanfrage</strong> gesondert:</p>
          <ul>
            <li>Klicks und CTR</li>
            <li>Anteil an oberster Impressionen-Position (absolut)</li>
            <li>Durch Rang verlorener Impressionsanteil</li>
            <li>Conversions und Kosten pro Conversion</li>
          </ul>
          <figure style={{ margin: '36px 0' }}>
        <div style={{ overflowX: 'auto' }}>
          <svg viewBox="0 0 560 190" style={{ width: '100%', maxWidth: 560, display: 'block' }} role="img" aria-label="Auf Kampagnenebene sanken die Conversions um 9 Prozent, bei der wertvollsten Einzelanfrage um 29 Prozent">
            <text x="0" y="16" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="1.5" fill="#6b6b6b">VERÄNDERUNG DER CONVERSIONS, NACHHER VS. VORHER</text>
            <text x="0" y="48" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Kampagnenebene (was im Report stand)</text>
            <rect x="0" y="58" width="135" height="26" rx="2" fill="#6b6b8b" />
            <text x="147" y="76" fontFamily="var(--font-sans), sans-serif" fontSize="14" fontWeight="700" fill="#6b6b8b">−9%</text>
            <text x="0" y="118" fontFamily="var(--font-sans), sans-serif" fontSize="13" fill="#e8e8e8">Die wertvollste einzelne Suchanfrage</text>
            <rect x="0" y="128" width="435" height="26" rx="2" fill="#3cffd0" />
            <text x="447" y="146" fontFamily="var(--font-sans), sans-serif" fontSize="14" fontWeight="700" fill="#3cffd0">−29%</text>
            <line x1="0" y1="172" x2="560" y2="172" stroke="#2d2d2d" strokeWidth="1" />
            <text x="0" y="188" fontFamily="var(--font-mono), monospace" fontSize="9" letterSpacing="1.2" fill="#6b6b6b">BRAND-KAMPAGNEN-TEST, FRÜHJAHR 2026 · GLEICHES BUDGET UND ZIEL-CPA</text>
          </svg>
        </div>
        <figcaption style={{ fontSize: 13, color: '#949494', marginTop: 12, lineHeight: 1.6 }}>Derselbe Test, zwei Berichtsebenen. Auf Kampagnenebene sieht der Verlust nach einem schlechten Monat aus. Die Anfrage, die die Kampagne getragen hat, verlor dreimal so viel — und diese eine Zeile erklärt den gesamten Rückgang.</figcaption>
      </figure>
          <p>Wir haben das auf die unangenehme Art gelernt. In einem Brand-Kampagnen-Test im Frühjahr bewegten sich die Kampagnenzahlen im einstelligen Bereich, während die eine entscheidende Anfrage 29 % ihrer Conversions verlor — der gesamte Verlust der Kampagne steckte in einer Zeile, die niemand berichtet hat. <a href="https://tikitaka.digital/ai-max-brand-kampagne/" target="_blank" rel="noopener noreferrer">Den vollständigen Test samt Zahlen haben wir veröffentlicht</a>, auf unserer Schwesterseite.</p>
          <p>Eine Berichtsgrenze sollten Sie einplanen: Ein großer Teil des AI-Max-Traffics — in unserem Test rund 60 % — erscheint im Suchbegriffsbericht nur als „andere Suchbegriffe". Ihre Analyse auf Anfrageebene ist also eine Stichprobe, keine Vollerhebung. Behandeln Sie sie als Richtungsangabe und bauen Sie keinen Beweis auf der sichtbaren Hälfte auf.</p>

          <h2 id="reading-the-result">Wie Sie das Ergebnis lesen</h2>
          <p>Drei Fragen, in dieser Reihenfolge:</p>
          <ul>
            <li><strong>Ist der Unterschied größer als Ihr normales Rauschen?</strong> Sehen Sie sich die Wochenschwankung der sechs Wochen vor dem Test an. Schwanken Conversions regelmäßig um 15 % von Woche zu Woche, ist ein Unterschied von 7 % kein Befund.</li>
            <li><strong>Hat Ihre wertvollste Anfrage überlebt?</strong> Eine Kampagne, die insgesamt 5 % gewinnt, während ihre beste Anfrage 20 % verliert, hat sich nicht verbessert. Sie hat umverteilt — und die Umverteilung geht in der Regel weiter.</li>
            <li><strong>Lässt es sich umkehren?</strong> Die günstigste Bestätigung, die es gibt: AI Max abschalten, die Anlaufphase erneut abwarten, drei unveränderte Wochen messen. Kehren die Kennzahlen zurück, haben Sie einen Mechanismus statt eines Zufalls.</li>
          </ul>
          <p>Eines lohnt sich unabhängig vom Urteil: die Anfragen behalten, die AI Max gefunden hat und die konvertiert haben. Buchen Sie sie als eigene Keywords. Selbst ein gescheiterter Test zahlt sich hier meist aus — und die Keywords bleiben Ihnen, auch nach dem Abschalten.</p>
          <p>Seien Sie außerdem ehrlich zur Beweiskraft. Ein Vorher-Nachher-Vergleich mit eingefrorenen Stellschrauben ist gute Praxisevidenz, kein Beweis — die Kampagne lief weiterhin in einer Welt, in der sich Wettbewerber, Nachfrage und Googles Systeme bewegt haben. Schreiben Sie „plausibelste Erklärung", wenn es das ist. Jeder, der Ihren Report liest, kennt den Unterschied ohnehin.</p>

          <h2 id="when-to-roll-out">Wann ein Rollout sinnvoll ist</h2>
          <p>Vier Bedingungen, die alle erfüllt sein sollten, bevor Sie AI Max über die Testkampagne hinaus ausweiten:</p>
          <ul>
            <li>Die Testkampagne hatte echte unentdeckte Nachfrage, und der Suchbegriffsbericht belegt es — neue konvertierende Anfragen, nicht nur mehr Volumen auf den alten.</li>
            <li>Ihre wertvollsten Anfragen haben ihre Position über den Test gehalten.</li>
            <li>Ihre Ausschlussliste deckt die Intentionen ab, die Sie nicht bedienen können: Service, Support, Karriere, Händler- und Standortsuchen, angrenzende Produktkategorien.</li>
            <li>Für die Intentionen, die die Erweiterung tatsächlich erreicht, existieren Landingpages. Wenn nicht: zuerst bauen. Das ist billiger, als Traffic zu bezahlen, der auf der falschen Seite landet.</li>
          </ul>
          <p>Rollen Sie Kampagne für Kampagne aus, nicht kontoweit an einem Abend. Jede Kampagne hat ihren eigenen Mix aus Marken- und generischer Nachfrage — und derselbe Mechanismus, der AI Max in der einen nützlich macht, macht ihn in der anderen teuer.</p>
          <p>Weiterlesen: <a href="/de/blog/performance-max-bidding-change-august-2026/">die Gebotsänderung bei Performance Max</a> funktioniert nach demselben Prinzip — ein Ziel, das auf einen veränderten Traffic-Mix angewendet wird. Und <a href="/de/blog/crm-conversion-imports/">CRM-Conversion-Importe</a> verhindern, dass eine Gebotsstrategie auf Leads optimiert, die nie abschließen. Wenn jemand den Aufbau prüfen soll, der solche Tests wöchentlich fährt: Das ist unsere <a href="/de/services/google-ads/">Google-Ads-Arbeit</a>.</p>

        </>
      ),
    },
    'performance-max-bidding-change-august-2026': {
      seoTitle: 'Performance Max: Gebotsänderung zum 17. August | pmax',
      toc: ['Die Änderung: Bidding Target Optimization', 'Ihr Sechs-Wochen-Fenster', 'Die zwei Betas', 'Was wir vor dem 17. August tun', 'Häufige Fragen'],
      faqs: [
        { q: 'Wann tritt die Gebotsänderung von Performance Max in Kraft?', a: 'Am 17. August 2026. Das Bid Target Adjustment Tool kommt am 6. Juli, also bleibt ein Fenster von rund sechs Wochen, um die Ziele zu setzen, bevor die Änderung automatisch greift.' },
        { q: 'Was ist Bidding Target Optimization?', a: 'Eine Backend-Gebotsänderung von Google. Budgetlimitierte Kampagnen, die ihren Ziel-CPA oder Ziel-ROAS übertroffen haben, werden zurück zum festgelegten Ziel gesteuert.' },
        { q: 'Welche Kampagnen sind betroffen?', a: 'Budgetlimitierte Kampagnen für Suche, Shopping, Performance Max, Demand Gen, Reise und Display. App, Video Reach und Video View sind ausgenommen; Hotel und Display laufen bereits so.' },
        { q: 'Ist es Opt-out, oder muss ich etwas tun?', a: 'Kein Opt-out: Es greift am 17. August automatisch, und Google passt deine Ziele oder Budgets nicht für dich an. Nichtstun bedeutet meist höhere Kosten pro Conversion.' },
        { q: 'Steigen dadurch meine Kosten pro Conversion?', a: 'Bei Kampagnen, die das Ziel übertroffen haben, sehr wahrscheinlich, außer Sie senken das Ziel vor dem 17. August. Mit dem Tool vom 6. Juli können Sie behalten, angleichen oder ein eigenes Ziel setzen.' },
      ],
      prose: (
        <>
          <p>Am 15. Juni hat Google drei Änderungen bei Geboten und Budgets in einem einzigen Beitrag angekündigt. Zwei sind optionale Betas. Die dritte ist nicht optional, greift am <strong>17. August</strong> automatisch und bedeutet für viele Konten höhere Kosten pro Conversion. Wenn Sie Performance Max nutzen, ist das die, die Sie lesen sollten.</p>
          <p>Kurz gesagt: Kampagnen, die ihren Ziel-CPA oder Ziel-ROAS bisher <em>übertroffen</em> haben, werden zurück in Richtung des Ziels gesteuert, das Sie festgelegt haben. Es gibt ein Sechs-Wochen-Fenster, um vorher selbst zu handeln &mdash; und ein Tool, das am <strong>6. Juli</strong> kommt. Unten: was sich ändert, wen es trifft und die Checkliste, die wir vor dem Stichtag über die von uns betreuten Konten laufen lassen.</p>

          <h2>Die entscheidende Änderung: Bidding Target Optimization</h2>
          <p>Aktuell kann eine budgetlimitierte Kampagne problemlos deutlich unter ihrem Ziel liefern. Googles eigenes Beispiel: eine Kampagne mit einem Ziel-CPA von 10&nbsp;$, die Conversions für rund 5&nbsp;$ holt &mdash; die Hälfte des Ziels. Ab dem 17. August zielt diese Kampagne darauf, näher an den festgelegten 10&nbsp;$ zu liefern, statt weiter bei 5&nbsp;$ zu bleiben. (Diese Zahlen sind Googles Illustration, kein gemessenes Ergebnis &mdash; Ihre echten Zahlen liefert das Tool.)</p>
          <p>Gleiche Logik beim Wert: Eine Kampagne mit 300&nbsp;% Ziel-ROAS, die zuletzt eher bei 400&nbsp;% lag, wird Richtung 300&nbsp;% zurückgesteuert.</p>
          <p>Drei Dinge, die Sie klar haben sollten &mdash; denn genau hier werden Konten kalt erwischt:</p>
          <ul>
            <li><strong>Es betrifft nur budgetlimitierte Kampagnen</strong> &mdash; die, die durch ihr Tages- oder Gesamtbudget gebremst werden, nicht durch ihr Ziel. Ist eine Kampagne durch das Ziel selbst limitiert, steht sie nicht im Fokus.</li>
            <li><strong>Es ist automatisch. Kein Opt-out.</strong> Google hat gesagt, dass es Ihre Ziele oder Budgets nicht für Sie anpasst. Tun Sie nichts, kommt die Änderung trotzdem: Ihre übererfüllenden Kampagnen driften zu veralteten Zielen, und für die meisten Konten heißt das höhere Kosten pro Conversion. Nichtstun ist hier eine Entscheidung, kein Standard.</li>
            <li><strong>Es deckt fast alle Kampagnentypen ab</strong> &mdash; Performance Max, Suche, Shopping, Demand Gen, Reise und Display. App-, Video-Reach- und Video-View-Kampagnen sind ausgenommen. Hotel und Display laufen bereits so.</li>
          </ul>
          <p>Das ist das übliche Thema der langweiligen Grundlagen: Die Änderung belohnt Konten mit Zielen, die der Realität entsprechen, und bestraft die, die mit Zahlen laufen, die seit Monaten niemand angefasst hat. Unsere <a href="/de/blog/performance-max-2026/">Übersicht zu Performance Max 2026</a> erklärt die Struktur, die das Zielmanagement dauerhaft einfacher macht.</p>

          <h2>Ihr Sechs-Wochen-Fenster &mdash; und das Tool vom 6. Juli</h2>
          <p>Zwischen dem <strong>6. Juli</strong> und dem <strong>17. August</strong> liegt der einzige Zeitraum, in dem Sie entscheiden, nicht der Algorithmus.</p>
          <p>Am 6. Juli rollt Google ein Tool zur Anpassung der Gebotsziele aus (<strong>Bid Target Adjustment Tool</strong>), das per Kontobenachrichtigung bei allen erscheint, die in den letzten 12 Monaten budgetlimitierte, zielbasierte Kampagnen hatten. Es zeigt Ihre bisherige Performance und gibt drei Optionen pro Kampagne:</p>
          <ol>
            <li><strong>Aktuelles Ziel behalten</strong> &mdash; und die Rücksteuerung dorthin am 17. August akzeptieren.</li>
            <li><strong>Ziel an die jüngste Performance angleichen</strong> &mdash; die niedrigeren Kosten pro Conversion festschreiben, die Sie ohnehin schon erzielen.</li>
            <li><strong>Eigenes Ziel festlegen.</strong></li>
          </ol>
          <p>Die eigentliche Entscheidung dahinter ist das, was wir die <em>Absichtslücke</em> nennen: <strong>Waren Ihre konservativen Ziele Absicht oder einfach veraltet?</strong></p>
          <ul>
            <li>Haben Sie einen hohen Ziel-CPA (oder einen niedrigen Ziel-ROAS) <em>bewusst</em> gesetzt, damit eine Kampagne kräftig skaliert, wird dieser Hebel gleich schwächer. Senken Sie das Ziel vor dem 17. August, um das Volumen zu halten.</li>
            <li>Sind die Ziele einfach veraltet, während sich die Performance verbessert hat, können Sie die Änderung akzeptieren und beobachten &mdash; das Konto korrigiert sich von selbst zu Zahlen, die Sie ohnehin gesetzt hätten.</li>
          </ul>
          <p>Keine Antwort ist falsch. Keine Antwort pro Kampagne zu haben, schon.</p>

          <h2>Die zwei Betas, die Sie kennen sollten</h2>
          <p><strong>Smart Bidding Exploration ist jetzt für Performance Max live.</strong> Global verfügbar für Performance-Max-Kampagnen <em>ohne</em> Produktfeed. Für Shopping und Performance Max <em>mit</em> Feed ist es in der Beta. Die Funktion lässt den Algorithmus auf Suchanfragen ohne erprobte Conversion-Historie bieten, innerhalb einer ROAS-Toleranz, um echte neue Nachfrage zu finden. Google meldet interne Zuwächse im hohen Zehnerbereich; behandeln Sie das als Herstellerangabe, bis Sie es in Ihrem Konto gegen eine saubere Baseline belegt haben.</p>
          <p><strong>Promotion Mode</strong> ist eine neue Beta nur für <strong>Suche und Performance Max</strong> (vorerst nicht Shopping oder Display). Sie plant eine zeitweise Lockerung Ihrer ROAS-Toleranz plus zusätzliches Tagesbudget über ein festes Fenster &mdash; ein Flash-Sale, ein saisonaler Peak, ein Launch. Das ist nicht dasselbe wie saisonale Anpassungen; verwechseln Sie beides nicht.</p>
          <p>Eine Randnotiz: Google hat im Juni außerdem zwei Strategien umbenannt, ohne ihr Verhalten zu ändern. &bdquo;Conversions maximieren mit einem Ziel-CPA&ldquo; heißt jetzt schlicht <strong>Ziel-CPA</strong>; &bdquo;Conversion-Wert maximieren mit einem Ziel-ROAS&ldquo; wird zu <strong>Ziel-ROAS</strong>. Rein kosmetisch &mdash; nichts zu tun.</p>

          <h2>Was wir vor dem 17. August tun</h2>
          <p>Das ist die Reihenfolge, die wir über die von uns betreuten Konten laufen lassen. Sie funktioniert genauso, wenn Sie Ihr Konto selbst führen.</p>
          <ol>
            <li><strong>Vor dem 6. Juli &mdash; Baseline festlegen.</strong> Ziehen Sie 90 Tage CPA/ROAS für jede budgetlimitierte Kampagne und markieren Sie die, die ihr Ziel konstant übertreffen. Das sind die Kampagnen, die die August-Änderung trifft.</li>
            <li><strong>Absicht von Drift trennen.</strong> Schreiben Sie für jede markierte Kampagne eine Zeile: bewusster Skalierungshebel oder veraltetes Ziel? Diese eine Entscheidung steuert alles Weitere.</li>
            <li><strong>Ab dem 6. Juli &mdash; das Bid Target Adjustment Tool öffnen.</strong> Gleichen Sie Googles Sicht mit Ihrer ab. Akzeptieren Sie nicht die Voreinstellung &mdash; wählen Sie behalten / angleichen / eigenes Ziel bewusst.</li>
            <li><strong>Ziele senken, wo Volumen zählt.</strong> Bei den bewussten Hebel-Kampagnen das Ziel vor dem 17. August neu setzen, damit der Algorithmus weiter Volumen schiebt.</li>
            <li><strong>Smart Bidding Exploration testen</strong> an ein oder zwei Performance-Max-Kampagnen und inkrementelle Conversions messen &mdash; nicht kontoweit ausrollen, nur wegen eines gemeldeten Zuwachses.</li>
            <li><strong>Promotion-Mode-Fenster vorab vorbereiten</strong> für bekannte Peaks (Sommer-Sale, Q4), damit Sie später nicht unter Druck konfigurieren.</li>
            <li><strong>Den 17. August notieren.</strong> CPA/ROAS und Ausgaben ein bis zwei Wochen danach beobachten und korrigieren, was in die falsche Richtung läuft.</li>
          </ol>

          <div className="prose-callout">
            <div className="prose-callout-kicker">Fazit</div>
            <p>Das ist keine Funktion, die Sie einschalten. Es ist eine Verhaltensänderung, die am 17. August von selbst kommt und leise die belohnt, die ihre Ziele ehrlich gehalten haben. Gehen Sie mit einem Plan pro Kampagne rein und Sie behalten Effizienz und Volumen. Gehen Sie mit Zielen rein, die seit dem Frühjahr niemand angesehen hat, und Sie werden wahrscheinlich zusehen, wie Ihre Kosten pro Conversion zu Zahlen hochdriften, die Sie vor Monaten gesetzt haben.</p>
          </div>

          <p>Wenn Sie nicht jede Kampagne von Hand vor dem Stichtag prüfen wollen &mdash; genau das ist unsere Arbeit. Wir betreuen <a href="/de/services/google-ads/">Google Ads und Performance Max</a> zum festen Monatshonorar &mdash; nie als Prozentsatz Ihrer Ausgaben &mdash; damit es nie einen Anreiz gibt, mehr Werbung zu empfehlen, als das Konto braucht. Erstgespräch sind 30 Minuten, auf unsere Rechnung: <a href="/de/contact/">Erzählen Sie uns, was Sie wachsen lassen möchten &rarr;</a></p>
          <p>Weiterlesen: <a href="/de/blog/performance-max-2026/">Performance Max 2026 &mdash; die Einstellungen, die wir zuerst ändern</a> &middot; <a href="/de/blog/cookieless-tracking/">Cookieless Tracking: Was sich geändert hat</a> &middot; <a href="/de/blog/ai-max-richtig-testen/">AI Max testen, ohne sich selbst zu täuschen</a></p>
        </>
      ),
    },
    'perplexity-visibility': {
      seoTitle: 'Sichtbarkeit in Perplexity verbessern: Leitfaden | pmax',
      title: 'Perplexity-Sichtbarkeit verbessern — ein Praxisleitfaden',
      deck: 'Ein verständlicher Leitfaden zur Perplexity-Sichtbarkeit 2026 — was sie ist, warum sie sich anders verhält als ChatGPT und fünf Maßnahmen, die Sie diesen Monat starten können.',
      toc: ['Was ist Perplexity-Sichtbarkeit?', 'Warum Perplexity ein eigenes Thema ist', 'Fünf Maßnahmen für diesen Monat', 'Wie pmax helfen kann', 'Häufige Fragen'],
      faqs: [
        { q: 'Wie werde ich von Perplexity zitiert?', a: 'Sorgen Sie dafür, dass PerplexityBot Ihre Website crawlen kann, veröffentlichen Sie antwortorientierte, leicht zitierbare Inhalte und verdienen Sie Nennungen auf den Quellen, denen Perplexity vertraut — Wikipedia, etablierte Bewertungsseiten, seriöse Publikationen und relevante Reddit-Threads. Dann messen Sie monatlich und bleiben dran.' },
        { q: 'Warum erscheint mein Unternehmen nicht in Perplexity, obwohl es bei Google rankt?', a: 'Weil es unterschiedliche Systeme sind. Perplexity bevorzugt Seiten, die es live abrufen und sauber zitieren kann, und stützt sich auf einen engen Kreis vertrauenswürdiger Domains zur Validierung. Eine Seite kann bei Google ranken und trotzdem schwer crawlbar, schwer zitierbar oder durch die Drittanbieter-Signale, die Perplexity sucht, nicht gestützt sein.' },
        { q: 'Ist Perplexity-Sichtbarkeit dasselbe wie ChatGPT-Sichtbarkeit?', a: 'Nein. Die von beiden Maschinen zitierten Domains überschneiden sich erstaunlich wenig, daher brauchen beide eigene Bestandsaufnahmen und oft eigene Taktiken. In der einen aufzutauchen überträgt sich nicht auf die andere.' },
        { q: 'Wie lange dauert Perplexity-Sichtbarkeit?', a: 'Technische und strukturelle Korrekturen können innerhalb von Wochen sichtbar werden, weil Perplexity laufend neu crawlt und neu beantwortet. Das Drittanbieter-Vertrauen aufzubauen, das Zitate verlässlich macht, dauert in der Regel etwa zwei bis drei Monate stetiger Arbeit.' },
      ],
      prose: (
        <>
          <p>Ein Kunde sagte kürzlich etwas zu uns, das hängenblieb: „Wir tauchen endlich in ChatGPT auf &mdash; aber mein Mitgründer nutzt den ganzen Tag Perplexity, und da sind wir nirgends." Diese Lücke ist real, und sie überrascht viele. Von einer KI-Antwortmaschine empfohlen zu werden, garantiert fast nichts für die nächste.</p>
          <p>Das ist ein kurzer, praktischer Leitfaden &mdash; kein Jargon, keine Panikmache. Am Ende wissen Sie, was Perplexity-Sichtbarkeit ist, warum sie ein eigenes Thema neben ChatGPT ist und welche fünf Dinge jedes Unternehmen diesen Monat beginnen kann, um zitiert zu werden.</p>

          <h2>Was ist Perplexity-Sichtbarkeit?</h2>
          <p>Wenn jemand Perplexity fragt „Was ist die beste Digitalagentur auf Mallorca?" oder „Vergleiche drei Solarinstallateure in Spanien", schreibt es eine Antwort und versieht sie mit nummerierten Quellenangaben &mdash; den konkreten Webseiten, aus denen es geschöpft hat. Perplexity-Sichtbarkeit ist die Praxis, dafür zu sorgen, dass Ihr Unternehmen eine dieser zitierten Quellen ist &mdash; idealerweise einer der Namen in der Antwort selbst.</p>
          <p>Sie gehört zur selben Familie wie die Generative Engine Optimisation (GEO), aber die Mechanik ist Perplexity-eigen. Die klassischen SEO-Grundlagen gelten weiterhin &mdash; sie sind das Fundament, nicht die Decke.</p>

          <h2>Warum Perplexity ein eigenes Thema ist</h2>
          <p>Die Versuchung ist groß, „KI-Sichtbarkeit" als eine einzige Aufgabe zu behandeln. Das ist sie nicht. Perplexity unterscheidet sich in drei Punkten von ChatGPT, die verändern, was Sie konkret tun:</p>
          <ol>
            <li><strong>Es ist abruforientiert.</strong> Perplexity führt für fast jede Frage eine Live-Websuche durch und baut seine Antwort aus dem, was es genau jetzt findet &mdash; mit sichtbaren Quellen. Es stützt sich weniger auf das, was ein Modell „erinnert", und mehr auf das, was heute crawlbar, aktuell und zitierbar ist. Frische, gut strukturierte Seiten zählen hier mehr als fast überall sonst.</li>
            <li><strong>Die Überschneidung mit ChatGPT ist gering.</strong> In unserer eigenen Bestandsaufnahme &mdash; und in unabhängigen Analysen, die zehntausende Prompts vergleichen &mdash; überschneidet sich die Menge der von Perplexity zitierten Domains kaum mit der von ChatGPT zitierten, oft nur etwa eine von zehn. Sie können die eine dominieren und in der anderen unsichtbar sein. Deshalb sagt „Wir sind in ChatGPT" nichts über Perplexity aus.</li>
            <li><strong>Zitate haben direkten Wert.</strong> Weil Perplexity seine Quellen prominent anzeigt und Menschen darauf klicken, ist ein Zitat keine Eitelkeitskennzahl &mdash; es ist eine Empfehlung mit messbarem Traffic.</li>
          </ol>

          <h2>Fünf Maßnahmen für diesen Monat</h2>
          <h3>1. Bestandsaufnahme gezielt in Perplexity</h3>
          <p>Lassen Sie eine Stunde lang 20 echte Kaufentscheidungsfragen durch Perplexity selbst laufen &mdash; nicht ChatGPT, nicht Gemini. Nutzen Sie Fragen, die ein echter Kunde stellen würde: „Bestes X in Y für Budget Z", „Vergleich A und B". Schreiben Sie auf, welche Mitbewerber genannt und welche Seiten zitiert werden. Diese Liste ist Ihre Ausgangsbasis &mdash; und sie sieht anders aus als Ihre ChatGPT-Basis.</p>

          <h3>2. PerplexityBot crawlen lassen</h3>
          <p>Weil Perplexity abruforientiert arbeitet, ist eine Seite, die es nicht abrufen kann, eine Seite, die es nicht zitieren kann. Prüfen Sie, dass Ihre <code>robots.txt</code> weder <code>PerplexityBot</code> noch <code>Perplexity-User</code> blockiert, dass wichtige Seiten sauber mit 200 antworten und dass relevante Inhalte nicht hinter Skripten verborgen sind, die ein Crawler nicht ausführt. Das ist unspektakulär &mdash; und der häufigste Grund, warum eine gute Seite nie auftaucht.</p>

          <h3>3. Antwort zuerst, in Häppchen schreiben</h3>
          <p>Perplexity übernimmt Inhalte stückweise &mdash; also strukturieren Sie dafür. Setzen Sie die direkte Antwort in die ersten ein bis zwei Sätze unter jeder Überschrift, vor den Kontext. Nutzen Sie kurze Absätze, klare Listen und dort, wo es passt, eine Vergleichstabelle. Eine Seite, die mit „Die drei besten Optionen sind …" beginnt, lässt sich weit leichter zitieren als eine, die sich erst vier Absätze lang warmläuft.</p>

          <h3>4. Dort zitiert werden, wo Perplexity bereits vertraut</h3>
          <p>Perplexity gewichtet einen relativ kleinen Kreis von Quellen stark &mdash; Wikipedia und Wikidata für Entitätsfakten, etablierte Bewertungsplattformen (G2, Capterra, Trustpilot), seriöse Fachpublikationen und insbesondere Reddit, eine seiner meistzitierten Domains. In diesem Kreis ehrliche Nennungen zu verdienen, bringt Ihrer Perplexity-Sichtbarkeit mehr als eine weitere Seite auf Ihrer eigenen Website. PR, die auf überprüfbaren Aussagen beruht, gewinnt diese Nennungen.</p>

          <h3>5. Monatlich messen</h3>
          <p>Führen Sie dieselben 20 Prompts jeden Monat erneut aus. Verfolgen Sie, welche Antworten Sie nun nennen und welche noch nicht. <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a> automatisiert das über mehrere Maschinen hinweg &mdash; oder machen Sie es manuell in einer Tabelle. Was Sie nicht messen, können Sie nicht verbessern.</p>

          <div className="prose-callout">
            <div className="prose-callout-kicker">Die ehrliche Version</div>
            <p>Perplexity-Sichtbarkeit wird verdient, nicht gehackt. Weil die Maschine abruforientiert ist, sehen Sie nach behobenen Crawl- und Strukturproblemen manchmal schneller Bewegung als bei anderen Plattformen &mdash; eine dauerhafte Präsenz braucht aber weiterhin ein paar Monate konsequenter Arbeit an Content, Struktur und Drittanbieter-Vertrauen. Wer Ihnen sofortige Zitate verspricht, verkauft Ihnen etwas.</p>
          </div>

          <h2>Wie pmax helfen kann</h2>
          <p>Wir betreiben KI-Sichtbarkeitsprogramme für Unternehmen in ganz Europa und behandeln Perplexity, ChatGPT und Googles KI-Overviews als getrennte Oberflächen mit getrennten Bewertungen &mdash; weil sie es sind. Das heißt: ein Audit pro Maschine, die technischen Grundlagen, Content und PR sowie eine monatliche Messung, die Sie tatsächlich lesen können. Wenn Sie eine kostenlose einseitige Perplexity-Sichtbarkeitsanalyse für Ihre Marke möchten, <a href="/de/contact/?topic=perplexity-audit">schildern Sie uns kurz Ihre Situation</a> und wir senden sie innerhalb einer Woche zurück.</p>

          <h2>Weiterführende Links</h2>
          <ul>
            <li><a href="/de/services/ai-visibility/">Unsere KI-Sichtbarkeits-Leistungsseite</a> — was in einem Programm steckt</li>
            <li><a href="/de/blog/how-to-get-mentioned-by-chatgpt/">So wird Ihr Unternehmen von ChatGPT empfohlen</a> — der Begleitleitfaden für die andere große Maschine</li>
            <li><a href="/de/blog/gpt-shopping/">Was „ChatGPT Shopping" für E-Commerce 2026 bedeutet</a></li>
          </ul>
        </>
      ),
    },
    'how-to-get-mentioned-by-chatgpt': {
      toc: ['Was ist KI-Sichtbarkeit', 'Warum es jetzt wichtig ist', '5 Maßnahmen für diesen Monat', 'Wie pmax helfen kann', 'Weiterführende Links'],
      prose: (<>
        <p>Jede Woche stellt uns ein Kunde dieselbe Frage: „Wir sehen weniger Klicks von Google. Liegt das an ChatGPT?" Die ehrliche Antwort: wahrscheinlich ja, teilweise. Und es wird so weitergehen. Statt dagegen anzukämpfen ist der kluge Zug, dafür zu sorgen, dass Ihr Unternehmen das ist, was ChatGPT, Perplexity und Gemini tatsächlich empfehlen.</p>
        <p>Das ist ein kurzer, praktischer Leitfaden. Kein Jargon, keine Panikmache. Am Ende wissen Sie, was KI-Sichtbarkeit ist, warum es wichtig ist und welche fünf Maßnahmen jedes Unternehmen — auch Ihres — diesen Monat beginnen kann.</p>
        <h2>Was ist KI-Sichtbarkeit überhaupt?</h2>
        <p>Wenn jemand ChatGPT fragt „Was ist die beste Digitalagentur auf Mallorca?" oder Perplexity „Vergleiche drei Solarinstallateure in Spanien", generiert die KI eine Antwort, die bestimmte Unternehmen namentlich nennt. Manchmal verlinkt sie sie. Manchmal fasst sie ihr Angebot zusammen. Manchmal empfiehlt sie sie einfach.</p>
        <p>KI-Sichtbarkeit (auch Generative Engine Optimisation oder GEO genannt) ist die Praxis, dafür zu sorgen, dass Ihr Unternehmen in dieser Antwort vorkommt. Es ist eine neue Schicht über dem klassischen SEO — die technischen Grundlagen sind dieselben — aber es kommt Arbeit rund um strukturierte Daten, Content-Qualität und Vertrauenssignale hinzu.</p>
        <h2>Warum ist es jetzt wichtig?</h2>
        <ol>
          <li><strong>Menschen nutzen KI zum Recherchieren vor dem Kauf.</strong> Untersuchungen legen nahe, dass die Mehrheit der Kaufentscheidungen heute durch mindestens eine KI-Antwortoberfläche läuft.</li>
          <li><strong>KI-Tools werden quellenehrlicher.</strong> ChatGPT, Perplexity und Gemini zeigen jetzt ihre Quellen. Zitierungen haben damit direkten, messbaren Wert.</li>
          <li><strong>Google selbst wird zur KI-Oberfläche.</strong> KI-Overviews erscheinen für die meisten informativen Anfragen über den traditionellen Ergebnissen.</li>
        </ol>
        <h2>Fünf Maßnahmen für diesen Monat</h2>
        <h3>1. Den Status quo prüfen</h3>
        <p>Verbringen Sie eine Stunde damit, 20 Fragen zu Ihrer Kategorie durch ChatGPT, Perplexity und Gemini laufen zu lassen. Fragen, die ein echter Käufer stellen würde: „Bestes X in Y für Budget Z", „Vergleich A und B". Schreiben Sie auf, welche Mitbewerber genannt werden — das ist Ihre Ausgangsbasis.</p>
        <h3>2. Die About-Seite sachlich gestalten</h3>
        <p>KI-Modelle zitieren Unternehmen, deren Identität sie verifizieren können. Ihre About-Seite sollte klar angeben: was Sie tun, wo Sie sitzen, wer gegründet hat, wann, wer leitet und wer Ihre typischen Kunden sind. Klares Deutsch, überprüfbare Fakten, kein Marketing-Fluff.</p>
        <h3>3. Die richtigen strukturierten Daten hinzufügen</h3>
        <p>Schema.org-Markup teilt KI-Crawlern mit, was jede Seite ist. Mindestens: <code>Organization</code> seitenübergreifend, <code>Service</code> oder <code>Product</code> auf den Seiten, <code>FAQPage</code> auf der FAQ. Für standortabhängige Unternehmen: <code>LocalBusiness</code> mit vollständiger Adresse.</p>
        <h3>4. An Orten zitiert werden, denen KI vertraut</h3>
        <p>Große Sprachmodelle vertrauen Quellen, denen ihre Trainingsdaten vertrauen: Wikipedia, Fachpublikationen, etablierte Bewertungsseiten (G2, Capterra, Trustpilot), hochkarätige Pressemeldungen. PR, die auf verifizierbaren Behauptungen basiert, gewinnt diese Nennungen.</p>
        <h3>5. Monatlich messen</h3>
        <p>Führen Sie dieselben 20 Prompts jeden Monat erneut aus. <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a> kann das automatisieren — oder machen Sie es manuell. Was Sie nicht messen, können Sie nicht verbessern.</p>
        <div className="prose-callout">
          <div className="prose-callout-kicker">Die ehrliche Version</div>
          <p>KI-Sichtbarkeit ist kein Hack. Sie wird verdient. Die meisten Unternehmen sehen ihre ersten zuverlässigen Nennungen nach 8–12 Wochen disziplinierter Arbeit.</p>
        </div>
        <h2>Wie pmax helfen kann</h2>
        <p>Wir betreiben KI-Sichtbarkeitsprogramme für Unternehmen in ganz Europa — das vollständige Audit, die technischen Grundlagen, Content und PR sowie die monatliche Messung. Wenn Sie ein kostenloses einseitiges Audit wünschen, <a href="/de/contact/?topic=ki-audit">schildern Sie uns kurz Ihre Situation</a> und wir senden es innerhalb einer Woche zurück.</p>
        <h2>Weiterführende Links</h2>
        <ul>
          <li><a href="/de/services/ai-visibility/">Unsere KI-Sichtbarkeits-Leistungsseite</a> — was in einem Programm steckt</li>
          <li><a href="/de/blog/perplexity-visibility/">Perplexity-Sichtbarkeit verbessern</a> — Perplexity ist retrieval-first und braucht eigene Taktiken</li>
          <li><a href="/de/blog/gpt-shopping/">Was „ChatGPT Shopping" für E-Commerce 2026 bedeutet</a></li>
          <li><a href="/de/blog/tracking-setup-guide/">Leitfaden zum richtigen Aufbau von Tracking</a></li>
        </ul>
      </>),
    },
    'performance-max-2026': {
      toc: ['Brand-Ausschlüsse sind jetzt Standard', 'Kampagnen-Value-Rules', 'Asset-Gruppen-Struktur', 'Search Themes', 'Gewinnbasierte tROAS-Ziele', 'Listing-Gruppen für Katalogkontrolle', 'First-Party-Audience-Signale'],
      prose: (<>
        <p>Performance Max begann als Black Box. 2026 ist es eine etwas weniger undurchsichtige Black Box mit deutlich mehr Steuerrädern. Hier ist, was wir tatsächlich als Erstes ändern.</p>
        <h2>Brand-Ausschlüsse sind jetzt Standard</h2>
        <p>Die wichtigste Änderung seit dem Launch: Sie können endlich Brand-Suchbegriffe von PMax ausschließen. Nutzen Sie es. Legen Sie am ersten Tag jeder PMax-Kampagne eine Brand-Ausschlussliste an und leiten Sie Brand-Traffic in eine gut verwaltete Search-Kampagne. Wir sehen Kunden, die innerhalb des ersten Monats allein dadurch 15–25 % ihres PMax-Budgets einsparen.</p>
        <h2>Kampagnen-Value-Rules</h2>
        <p>Value Rules ermöglichen es Ihnen, PMax mitzuteilen, dass ein Kunde in Deutschland 1,3-mal so viel wert ist wie ein Kunde in Italien — oder dass ein Bestandskunde 0,6-mal so viel wert ist wie ein Neukunde. Kombiniert mit First-Party-Datensegmenten ist das der am stärksten unterschätzte Hebel auf der Plattform.</p>
        <h2>Asset-Gruppen-Struktur</h2>
        <p>Legen Sie nicht Ihren gesamten Katalog in eine Asset-Gruppe. Teilen Sie nach Margen-Tier oder Produktkategorie auf — jede Gruppe bekommt ihr eigenes Creative, ihr eigenes Audience-Signal, ihr eigenes tROAS-Ziel. Das allein bewegt typischerweise den gemischten ROAS um 20–30 %.</p>
        <h2>Search Themes</h2>
        <p>Nutzen Sie sie, aber sparsam. PMax neigt dazu, Search Themes zu übergewichten und Budget für benachbarte Suchanfragen zu verschwenden. Setzen Sie Themes nur für klar unterversorgte Anfragen, bei denen Sie nachweisen können, dass sie von Ihren bestehenden Search-Kampagnen nicht bedient werden.</p>
        <h2>Gewinnbasierte tROAS-Ziele</h2>
        <p>tROAS auf Basis von Umsatz zu setzen ist ein Kategorienirrtum. Berechnen Sie ihn auf der Bruttogewinnmarge, speisen Sie Bruttogewinnwerte als Conversion-Value ein und beobachten Sie, wie der Algorithmus endlich die Kunden jagt, die Sie tatsächlich wollen.</p>
        <h2>Listing-Gruppen für Katalogkontrolle</h2>
        <p>Listing-Gruppen in PMax ermöglichen es Ihnen zu steuern, welche Produkte priorisiert werden. Wir nutzen sie, um margenstarke, niedrig bestandene, saisonale Produkte zu bestimmten Zeiten zu pushen — ein kleiner Hebel, große Auswirkung auf den Gewinn.</p>
        <h2>First-Party-Audience-Signale</h2>
        <p>Laden Sie Ihre Customer-Match-Liste, Ihr High-LTV-Cohort, Ihr Segment der jüngsten Käufer hoch. PMax nutzt diese nicht als Targeting — aber als starkes Signal für den Algorithmus. Der Lift ist real.</p>
        <p>Verwandte Leistungen: <a href="/de/services/google-ads/">Google Ads &amp; Performance Max</a> &mdash; und wie PMax in den größeren <a href="/de/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs. Meta vs. TikTok Channel-Mix</a> passt. Außerdem: <a href="/de/blog/performance-max-bidding-change-august-2026/">Gebotsänderung am 17. August</a> &mdash; was vor dem Stichtag zu tun ist.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=performance-max-2026">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'tracking-setup-guide': {
      toc: ['Warum Dashboards lügen', 'Server-seitiges Tagging', 'Consent Mode v2', 'Enhanced Conversions', 'Offline-Conversion-Imports', 'Abgleich'],
      prose: (<>
        <p>Wenn Sie Ihren Marketingdaten nicht vertrauen können, können Sie keine Entscheidungen damit treffen. Hier ist ein verständlicher Leitfaden zum Aufbau von Tracking, das nicht lügt.</p>
        <h2>Warum Dashboards lügen</h2>
        <p>Marketing-Tracking hat 2026 drei große Feinde: iOS-Datenschutzbeschränkungen, Cookie-Einwilligung und die Lücke zwischen dem Klick und dem tatsächlichen Umsatz. Das Standardsetup der meisten Websites wurde für 2018 konzipiert. Es funktioniert jetzt nicht mehr.</p>
        <h2>Server-seitiges Tagging</h2>
        <p>Hören Sie auf, Daten direkt vom Browser des Nutzers an Google, Meta und andere zu senden. Richten Sie einen server-seitigen Google Tag Manager-Container ein — üblicherweise auf einer Subdomain wie <code>track.ihredomain.com</code> — und leiten Sie alles darüber. Performance verbessert sich, Datenschutz verbessert sich, Datenqualität verbessert sich.</p>
        <h2>Consent Mode v2</h2>
        <p>Wenn Sie in der EU tätig sind und Consent Mode v2 nicht implementiert haben, sind Ihre Google Ads-Daten wesentlich schlechter als nötig. Consent Mode ermöglicht Google, modellierte Conversions für nicht einwilligende Nutzer aufzufüllen — 30–50 % der verlorenen Daten werden so zurückgewonnen.</p>
        <h2>Enhanced Conversions</h2>
        <p>Übergeben Sie gehashte E-Mail-Adressen (mit Einwilligung) an die <a href="/de/services/analytics/">Conversion-APIs</a> von Google und Meta. Diese einzelne Änderung verbessert das gemessene Conversion-Volumen in iOS-lastigen Kategorien typischerweise um 15–25 %.</p>
        <h2>Offline-Conversion-Imports</h2>
        <p>Wenn Ihr Verkaufszyklus länger als eine Woche ist, benötigen Sie Offline-Conversion-Imports. Verbinden Sie Ihr CRM mit den Offline-Events-APIs und speisen Sie tatsächlich abgeschlossene Umsätze zurück. Die Plattformen beginnen dann, für die richtigen Menschen zu optimieren.</p>
        <h2>Abgleich</h2>
        <p>Vergleichen Sie einmal im Monat den von der Anzeigenplattform gemeldeten Umsatz mit Ihrer tatsächlichen Buchhaltung. Streben Sie eine Abweichung von unter 15 % an. Alles darüber bedeutet, dass irgendetwas in der Kette defekt ist.</p>
        <p>Weiterführende Links: <a href="/de/blog/cookieless-tracking/">Cookieless Tracking 2026</a> — und <a href="/de/blog/crm-conversion-imports/">CRM-Daten für bessere Offline-Conversions nutzen</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=tracking-setup-guide">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'meta-creative-volume': {
      title: 'Meta Creative in Volumen produzieren — das System',
      toc: ['Das Volumenproblem', 'Brand als Template nicht als Asset', 'Hooks Hooks Hooks', 'UGC in großem Maßstab', 'Performance-Creative-Briefing', 'Wöchentlich aussortieren monatlich skalieren'],
      prose: (<>
        <p>Metas eigene Forschung besagt, dass Creative der größte Einzeltreiber der Paid-Social-Performance ist. Die meisten Creative-Pipelines von Marken wurden für eine Welt gebaut, in der das nicht so war. Hier ist, wie man eine aufbaut, die für 2026 geeignet ist.</p>
        <h2>Das Volumenproblem</h2>
        <p>Metas Creative-Bibliothek benötigt jetzt 10–20 neue Assets pro Woche, um die Performance stabil zu halten. Die meisten Marken liefern 2–3. Die Lücke zeigt sich als steigende Frequenz, fallende CTR und ein CPM, der jedes Quartal nach oben driftet.</p>
        <h2>Brand als Template, nicht als Asset</h2>
        <p>Bauen Sie ein eng templated Brand-System — Schriften, Farben, Motion-Primitives, Layouts — und lassen Sie dann Kreative schnell darin arbeiten. Die Brand wird durch das Template durchgesetzt; die Kreative bringen die Ideen. So liefern Sie 15 Assets pro Woche ohne 15 Brand-Reviews.</p>
        <h2>Hooks, Hooks, Hooks</h2>
        <p>Die ersten drei Sekunden jedes Videos sind die einzigen, die zählen. Wir testen Hooks mehr als alles andere — gleicher Body, sechs verschiedene Eröffnungssekunden. Der gewinnende Hook wird in der nächsten Woche wiederverwendet.</p>
        <h2>UGC in großem Maßstab</h2>
        <p>Führen Sie ein kleines, laufendes <a href="/de/services/creative/">Creator-Programm</a> durch — 5–10 Creator auf Retainer, wöchentlich gebrieft. Günstiger als Agentur-Creative, schneller als internes Creative, und Metas Algorithmus bevorzugt es tendenziell.</p>
        <h2>Performance-Creative-Briefing</h2>
        <p>Briefs gehen von Ihrem Media-Team an Ihr Creative-Team, nicht umgekehrt. Das Brief enthält: für welches Ad-Set, was der Hook testen soll, was der Proof Point ist, was der CTA antreiben muss. Brand-Input kommt danach.</p>
        <h2>Wöchentlich aussortieren, monatlich skalieren</h2>
        <p>Jeden Freitag alles unter der Performance-Schwelle beenden. Einmal im Monat die drei besten Creative-Muster identifizieren und das Creative des nächsten Monats darum herum briefen. Die Erkenntnisse kompoundieren.</p>
        <p>Weiterführende Links: <a href="/de/blog/creative-testing-framework/">Creative-Tests, die sich wirklich aufbauen</a> — und unsere <a href="/de/services/paid-social/">Paid Social Leistung</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=meta-creative-volume">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'google-ads-mallorca': {
      title: 'Google Ads Mallorca — lokales Targeting-Playbook',
      toc: ['Die Standard-Geo-Einstellungen sind falsch', 'Spracheinstellungen schneiden in beide Richtungen', 'Lokales Conversion-Tracking', 'Bidding für touristische Saisonalität', 'Local Pack und Maps'],
      prose: (<>
        <p>Anzeigen von Mallorca aus zu schalten ist anders. Ihre Kunden googeln in fünf Sprachen, Ihre Mitbewerber sitzen in Madrid, und Googles Standard-Geo-Targeting ist für Sie falsch. Hier ist, was zu korrigieren ist.</p>
        <h2>Die Standard-Geo-Einstellungen sind falsch</h2>
        <p>Google Ads wird standardmäßig mit „Präsenz oder Interesse" geliefert. Für lokale Mallorca-Unternehmen bedeutet das, Anzeigen jedem in Spanien zu zeigen, der jemals „Interesse" an Mallorca gezeigt hat — Millionen von Menschen, die niemals Kunden werden. Wechseln Sie am ersten Tag zu „Nur Präsenz".</p>
        <h2>Spracheinstellungen schneiden in beide Richtungen</h2>
        <p>Mallorca-Kunden googeln auf Spanisch, Katalanisch, Deutsch und Englisch — manchmal alle vier in einer einzigen Session. Entscheiden Sie sich nicht für eine Sprache. Bauen Sie separate Kampagnen pro Sprache auf, mit übersetzten Keywords, Anzeigen und Landingpages. Auto-übersetzte Kopien kosten Sie 30–40 % der Performance. Wie wir Kampagnen für Kunden auf der Insel und für Kunden in Deutschland trennen, beschreiben wir auf der Seite unserer <a href="/de/marketing-agentur-mallorca/">Marketing-Agentur auf Mallorca</a>.</p>
        <h2>Lokales Conversion-Tracking</h2>
        <p>Für Unternehmen an physischen Standorten sind Anruf-Tracking und Besuchs-Tracking wichtiger als Formular-Ausfüllungen. Richten Sie sie ein. Googles „Store Visits"-Conversion ist kostenlos und wird zu wenig genutzt.</p>
        <h2>Bidding für touristische Saisonalität</h2>
        <p>50 % der kommerziellen Suchanfragen auf Mallorca finden zwischen April und September statt. Fahren Sie keine flachen Gebote das ganze Jahr. Bauen Sie nach Tageszeit und Saison gestaffelte Gebotsstrategien, die der tatsächlichen Nachfragekurve entsprechen.</p>
        <h2>Local Pack und Maps</h2>
        <p>Wenn Sie ein Dienstleistungsunternehmen sind, generiert Ihr Google-Unternehmensprofil mehr Umsatz als Ihre Anzeigen. Optimieren Sie es ordentlich: Fotos monatlich aktualisiert, Reviews vierteljährlich angefragt, Leistungen richtig kategorisiert. Diese Arbeit zahlt sich über Monate aus.</p>
        <p>Unsere <a href="/de/services/google-ads/">Google Ads &amp; Performance Max Leistung</a> — gebaut für Mallorcas mehrsprachige, saisonale Nachfrage. Auf der Suche nach einer Agentur und unsicher, was zu bewerten ist? Lesen Sie unseren Leitfaden zur <a href="/de/blog/google-ads-agency-mallorca/">Auswahl einer Google Ads Agentur auf Mallorca</a>. Kampagnen in ganz Spanien? Sehen Sie unsere <a href="/de/google-ads-agentur-spanien/">Google Ads Agentur Spanien</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=google-ads-mallorca">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'shopify-seo-2026': {
      toc: ['Collection-Page-Metadaten', 'Facettierte Navigation', 'Produkt-Schema', 'Bild-Alt-Texte', 'Seitengeschwindigkeit', 'Blog-Content der wirklich rankt', 'Interne Verlinkung von Collection-Seiten', 'Hreflang für mehrsprachige Shops'],
      prose: (<>
        <p>Shopify ist eine hervorragende Commerce-Plattform mit mittelmäßigen SEO-Standardeinstellungen. Acht spezifische Fixes, die nach unserer Erfahrung den organischen Traffic mehr bewegen als der Rest zusammen.</p>
        <h2>Collection-Page-Metadaten</h2>
        <p>Shopifys Standard-Meta-Titles für Collection-Seiten sind normalerweise nur der Collection-Name. Schlecht. Schreiben Sie jeden neu nach dem Muster <code>{'{Collection-Name} | {USP} | {Marke}'}</code> — und schreiben Sie eine echte Meta-Description, keine abgekürzte Description-Tag.</p>
        <h2>Facettierte Navigation</h2>
        <p>Wenn Ihre Collections Filter haben (Größe, Farbe, Preis), erzeugt das Standard-Shopify-Setup unendliche doppelte URLs, die Crawl-Budget verwässern. Nutzen Sie Canonical-Tags aggressiv und setzen Sie Filter-URLs auf noindex, die keinen SEO-Wert hinzufügen.</p>
        <h2>Produkt-Schema</h2>
        <p>Die meisten Shopify-Themes liefern Produkt-Schema, aber es ist normalerweise unvollständig. Fügen Sie aggregateRating, Review-Anzahl, Marke, GTIN, Zustand und Verfügbarkeitsfelder zu jedem Produkt hinzu. KI-Shopping-Interfaces gewichten diese besonders stark.</p>
        <h2>Bild-Alt-Texte</h2>
        <p>Das am häufigsten übersprungene Ding in Shopify. Jedes Produktbild sollte beschreibenden Alt-Text haben, der den Produktnamen und ein relevantes Attribut enthält. Nutzen Sie Shopifys Bulk-Editor — eine Stunde Arbeit, dauerhafter SEO-Effekt.</p>
        <h2>Seitengeschwindigkeit</h2>
        <p>Shopify-Themes sind aufgebläht. Führen Sie Lighthouse aus, identifizieren Sie die 3–5 schwersten Apps und entfernen Sie sie. Nutzen Sie Shopifys native Sections statt App-basierter wo immer möglich. Ziel: LCP unter 2,5 Sekunden auf Mobilgeräten.</p>
        <h2>Blog-Content, der wirklich rankt</h2>
        <p>Nutzen Sie Shopifys Blog nicht für Pressemeldungen. Bauen Sie kategoriedefinierenden Content auf — Käuferführer, Vergleichsinhalte, Experten-Anleitungen — der auf relevante Produkt-Collections verlinkt. Hier kompoundiert Shopify-SEO.</p>
        <h2>Interne Verlinkung von Collection-Seiten</h2>
        <p>Fügen Sie echten Redaktionstext am Anfang jeder Collection-Seite hinzu (300–500 Wörter) und verlinken Sie auf verwandte Collections. Die meisten Shopify-Themes verstecken das — finden Sie den Bereich, aktivieren Sie ihn, schreiben Sie echten Content.</p>
        <h2>Hreflang für mehrsprachige Shops</h2>
        <p>Wenn Sie in mehreren Sprachen verkaufen, richten Sie Hreflang richtig ein. Shopify Markets handhabt das, wenn korrekt konfiguriert, aber die Standardeinstellungen sind normalerweise falsch. Auditieren Sie jeden Markt auf korrekte Hreflang-Tags.</p>
        <p>Weiterführende Links: unsere <a href="/de/seo-agentur-mallorca/">SEO-Leistung</a>, unser <a href="/de/industries/ecommerce/">E-Commerce-Marketing-Playbook</a> — und <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">wie strukturierte Daten auch ChatGPT-Nennungen erzeugen</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=shopify-seo-2026">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'hotel-direct-bookings': {
      title: 'Mallorca-Hotel: +52 % Direktbuchungen in 11 Wochen',
      toc: ['Der Ausgangspunkt', 'Die Vier-Wochen-Diagnose', 'Der Buchungsfluss-Neuaufbau', 'Die Paid-Media-Verschiebung', 'Die Zahlen'],
      prose: (<>
        <p>Die meisten unabhängigen Hotels verlieren 17–22 % ihres Umsatzes an OTA-Provisionen. Hier ist die echte Geschichte eines Mallorca-Hotels, das den Großteil davon in weniger als drei Monaten zurückgewann.</p>
        <h2>Der Ausgangspunkt</h2>
        <p>Mar y Roca ist ein 34-Zimmer-Boutique-Hotel in Port d&rsquo;Andratx. Im Jahr 2024 kamen 78 % ihrer Buchungen über Booking.com und Expedia — mit einer durchschnittlichen Provision von 18 %. Direktbuchungen lagen bei rund 22 %, obwohl die Website modern genug aussah.</p>
        <h2>Die Vier-Wochen-Diagnose</h2>
        <p>Die Website sah modern aus, konvertierte aber schlecht: ein fünfstufiger Buchungsfluss, keine Ratenparität, langsam auf Mobilgeräten und eine Hero-Galerie, die nicht zum tatsächlichen Gefühl des Hotels passte. Meta- und Google-Anzeigen waren generisch und erwähnten keine Preisvorteile gegenüber OTAs.</p>
        <h2>Der Buchungsfluss-Neuaufbau</h2>
        <p>Fünf Schritte wurden zu drei. Mobile-First. Eine klare Botschaft „Bester Preis garantiert — direkt buchen und X € sparen", verknüpft mit Live-OTA-Rate-Scraping, damit die Ersparnis immer real war. Die Conversion-Rate vom Buchungsmaschinen-Einstieg bis zur bestätigten Buchung stieg von 2,1 % auf 8,4 %.</p>
        <h2>Die Paid-Media-Verschiebung</h2>
        <p><a href="/de/services/paid-social/">Meta</a> und <a href="/de/services/google-ads/">Google Hotel Ads</a>. Das Meta-Creative konzentrierte sich auf die Zimmer und Ausblicke, für die das Hotel wirklich bekannt war, nicht auf generische Reisebilder. Google Hotel Ads wurden nur auf Datumsbereiche geboten, an denen das Hotel Verfügbarkeit hatte.</p>
        <h2>Die Zahlen</h2>
        <p>Nach 11 Wochen waren Direktbuchungen um 52 % gewachsen und Gesamtbuchungen um 11 %. Bei rund 350.000 € monatlichem Direktumsatz gegenüber der vorherigen Verlaufsrate betrug die jährlich eingesparte OTA-Provision etwa 184.000 €.</p>
        <p>Wir nutzten <a href="/de/services/conversion-design/">Conversion Design (CRO)</a>, <a href="/de/services/google-ads/">Google Ads</a> und <a href="/de/services/paid-social/">Meta Ads</a>. Mehr in unserem <a href="/de/industries/hospitality/">Hospitality-Marketing-Playbook</a> und unseren <a href="/de/cases/">Referenzen</a>. Auf Mallorca ansässig und suchen eine Full-Service-Agentur? Sehen Sie unsere <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=hotel-direct-bookings">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'b2b-linkedin-playbook': {
      title: 'B2B-LinkedIn-Playbook für SaaS-Kunden',
      toc: ['Zielgruppendesign', 'Drei Kampagnenziele drei Zielgruppen', 'Thought-Leader-Ads werden unterschätzt', 'Document Ads für die Consideration-Phase', 'Conversation Ads für hohe Intention', 'CRM-gespeiste Offline-Conversions', 'Lead-Scoring vor der Plattform'],
      prose: (<>
        <p>LinkedIn ist auf CPM-Basis die teuerste Werbeplattform — und der günstigste Ort, einen B2B-Käufer zu finden, wenn man es richtig macht. Hier ist das Playbook, das wir am ersten Tag jedes B2B-SaaS-Retainers einsetzen.</p>
        <h2>Zielgruppendesign — Grundprinzipien</h2>
        <p>„Senior-Entscheider in [Branche]" ist keine Zielgruppe. Es ist eine Stellenbeschreibung. Bauen Sie Zielgruppen aus echten Kunden-LTV-Daten auf: wer kauft ab, wer bleibt, wer upgradet. Dann bauen Sie LinkedIn-Zielgruppen, die diese Muster spiegeln — Jobfunktion + Seniorität + Unternehmensgröße + Tech-Stack + Geografie.</p>
        <h2>Drei Kampagnenziele, drei Zielgruppen</h2>
        <p>Eine Awareness-Kampagne, eine Consideration-Kampagne, eine Conversion-Kampagne. Jede bekommt eine andere Zielgruppengröße, ein anderes Creative-Format, eine andere Bidding-Strategie. Kollabieren Sie sie nicht in eine — LinkedIns Algorithmus braucht die Trennung.</p>
        <h2>Thought-Leader-Ads werden unterschätzt</h2>
        <p>Wenn Sie einen Gründer oder Senior-Leader haben, der auf LinkedIn postet, übertreffen Thought-Leader-Ads (bei denen Sie seinen organischen Post als bezahlte Anzeige promoten) Marken-Konto-Anzeigen 2–3x beim Engagement.</p>
        <h2>Document Ads für die Consideration-Phase</h2>
        <p>Ein echter Branchenbericht oder Leitfaden, geliefert als Document Ad, ist das beste Mid-Funnel-Asset, das LinkedIn je veröffentlicht hat. Einmal gebrieft, sechs Monate laufen, Leads kompoundieren beobachten.</p>
        <h2>Conversation Ads für hohe Intention</h2>
        <p>Für Events, Demos und ABM kosten Conversation Ads (in LinkedIn Messaging) routinemäßig 40–60 % weniger pro qualifiziertem Meeting als Form-Fills. Sie funktionieren am besten, wenn sie wie eine echte Person geschrieben sind — nicht wie eine Marketing-E-Mail.</p>
        <h2>CRM-gespeiste Offline-Conversions</h2>
        <p>Das größte Unlock. Verbinden Sie LinkedIns Offline-Conversion-API mit Ihrem CRM. Speisen Sie MQL, SQL, Opportunity Created und Closed-Won-Events mit ihren Werten zurück. LinkedIns Algorithmus beginnt, für tatsächliche Einnahmen zu optimieren.</p>
        <h2>Lead-Scoring vor der Plattform</h2>
        <p>Nutzen Sie ein Tool wie Clearbit / 6sense / Ihre eigene Anreicherung, um Leads zu bewerten, bevor sie als Conversions in LinkedIn feuern. Feuern Sie „qualifizierter Lead"-Conversions nur für Leads, die es wert sind. Der Algorithmus wird dramatisch genauer.</p>
        <p>Weiterführende Links: unsere <a href="/de/services/paid-social/">Paid Social Leistung</a> (LinkedIn, Meta, TikTok), unser <a href="/de/industries/hr/">HR &amp; Recruiting Marketing-Playbook</a> — und <a href="/de/blog/crm-conversion-imports/">CRM-Offline-Conversions für einen intelligenteren Algorithmus</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=b2b-linkedin-playbook">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'cookieless-tracking': {
      toc: ['Was sich wirklich geändert hat', 'Server-seitiges Tagging', 'Consent Mode v2', 'Conversion-APIs', 'First-Party-Datenstrategie', 'Modellierte Conversions'],
      prose: (<>
        <p>Third-Party-Cookies sind funktional tot. Apple hat sie auf iOS vor fünf Jahren eliminiert, Chrome beendet den Job jetzt. Hier ist, wie man Conversions im Jahr 2026 verfolgt, ohne gegen das Gesetz zu verstoßen oder alle Daten zu verlieren.</p>
        <h2>Was sich wirklich geändert hat</h2>
        <p>Apples ITP, Chromes Privacy Sandbox und der DSGVO-Durchsetzungsdruck haben die Lebensdauer eines Tracking-Cookies kollektiv von ~2 Jahren auf ~7 Tage auf den meisten Browsern reduziert. Jede Conversion, die mehr als eine Woche nach dem Klick stattfindet, ist für Standard-Tracking unsichtbar.</p>
        <h2>Server-seitiges Tagging</h2>
        <p>Verlagern Sie Ihren Tag Manager vom Browser des Nutzers auf Ihren eigenen Server. Dies stellt die Cookie-Lebensdauer auf alles wieder her, was Ihre Domain erlaubt (üblicherweise 30–90+ Tage), verbessert die Seitengeschwindigkeit und gibt Ihnen eine datenschutzkonforme Möglichkeit, First-Party-Daten zu übergeben.</p>
        <h2>Consent Mode v2</h2>
        <p>Googles Consent Mode v2 ermöglicht es Ihnen, Google mitzuteilen, ob der Nutzer in Anzeigen- und Analytics-Cookies eingewilligt hat. Falls nicht, erhält Google anonymisierte Signale zur Modellierung der Conversion. Korrekt implementiert, erholen Sie 30–50 % der Daten, die Sie sonst verlieren würden.</p>
        <h2>Conversion-APIs</h2>
        <p>Meta CAPI, TikTok Events API, LinkedIn Conversions API, <a href="/de/services/analytics/">Google Enhanced Conversions</a>. Alle ermöglichen es Ihnen, gehashte First-Party-Daten von Ihrem Server an die Plattform zu senden. Alle verbessern die Datenqualität. Alle werden zu wenig genutzt.</p>
        <h2>First-Party-Datenstrategie</h2>
        <p>Wenn Sie keine First-Party-Datenstrategie haben, bauen Sie eine. E-Mail-Captures, Kontoerstellung, Treueprogramme, Gated Content — was auch immer zu Ihrem Unternehmen passt. First-Party-Daten sind jetzt das Fundament, von dem alles andere abhängt.</p>
        <h2>Modellierte Conversions</h2>
        <p>Erwarten Sie, dass 20–40 % Ihrer Conversion-Daten 2026 modelliert statt direkt beobachtet werden. Das ist normal und kein Problem, wenn das Modell gut gespeist ist. Präzise tägliche Attribution ist aber vorbei — akzeptieren Sie das.</p>
        <p>Weiterführende Links: <a href="/de/blog/tracking-setup-guide/">Tracking richtig aufbauen</a> — und unsere <a href="/de/services/analytics/">Analytics &amp; Tracking Leistung</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=cookieless-tracking">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'real-estate-lead-gen': {
      seoTitle: 'Immobilien-Leads 2026: Warum Ihr Formular bremst | pmax',
      toc: ['Das Problem des kaufbereiten Käufers', 'Mehrschrittig schlägt einschrittig', 'Die einfachen Fragen zuerst stellen', 'Fortschritt anzeigen', 'Vorqualifizierung reduziert Rauschen', 'Mobile-Tastatur-Hygiene'],
      prose: (<>
        <p>Immobilien ist eine der kaufintentionsstärksten Suchkategorien im Internet. Warum konvertieren dann die meisten Makler-Websites unter 1 %? Normalerweise liegt es am Formular.</p>
        <h2>Das Problem des kaufbereiten Käufers</h2>
        <p>Ein Nutzer, der auf der „Kostenlose Bewertung"-Seite einer Immobilienagentur landet, hat hohe Absicht. Er hat bereits entschieden, dass er vielleicht verkaufen möchte. Das Formular ist das Einzige, was zwischen Ihnen und einem qualifizierten Lead steht — und die meisten Formulare sind so gestaltet, dass sie diese Menschen verlieren.</p>
        <h2>Mehrschrittig schlägt einschrittig</h2>
        <p>Ein 8-Felder-Formular auf einer einzelnen Seite konvertiert bei rund 1,5 %. Die gleichen 8 Felder auf 3 logische Schritte verteilt konvertieren bei 6–10 %. Jeder Schritt ist eine kleine Verpflichtung; sobald ein Nutzer die erste Frage beantwortet hat, ist er eher geneigt fertigzumachen.</p>
        <h2>Die einfachen Fragen zuerst stellen</h2>
        <p>„Was ist der Immobilientyp?" vor „Was ist Ihre E-Mail-Adresse?". Der Nutzer füllt seine persönlichen Daten zuletzt aus, nachdem er bereits Aufwand investiert hat. Drehen Sie das um und Sie werden Conversion-Rates einbrechen sehen.</p>
        <h2>Fortschritt anzeigen</h2>
        <p>Eine Fortschrittsleiste oben im Formular („Schritt 2 von 4") verbessert die Vervollständigung merklich. Menschen sind eher bereit, das zu beenden, was sie begonnen haben.</p>
        <h2>Vorqualifizierung reduziert Rauschen</h2>
        <p>Nutzen Sie das Formular zur Vorqualifizierung: Budgetbereich, Verkaufszeitplan, aktueller Immobilientyp. Der 30-%-Rückgang bei Leads lohnt sich — die 70 %, die fertigmachen, sind für Ihre Makler dramatisch nützlicher.</p>
        <h2>Mobile-Tastatur-Hygiene</h2>
        <p>E-Mail-Felder sollten E-Mail-Tastaturen auslösen. Telefonfelder sollten numerische Tastaturen auslösen. Machen Sie einem mobilen Nutzer nicht das dreifache Tastaturwechseln beim Ausfüllen Ihres Formulars.</p>
        <p>Das ist Kern unserer <a href="/de/services/conversion-design/">Conversion Design (CRO) Leistung</a>. Mehr in unserem <a href="/de/industries/real-estate/">Immobilien-Marketing-Playbook</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=real-estate-lead-gen">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'tiktok-organic-paid': {
      toc: ['Content-Muster die Impressionen verdienen', 'Spark Ads nicht geboostete Posts', 'Creator-geführt nicht markengeführt', 'Die Compounding-Schleife'],
      prose: (<>
        <p>TikTok ist für die meisten Marken kein „Sollten wir da sein?"-Kanal mehr. Es ist ein „Wie sind wir da effizient?"-Kanal. Hier ist, was 2026 funktioniert.</p>
        <h2>Die Content-Muster, die Impressionen verdienen</h2>
        <p>Drei Muster dominieren 2026 das Organic: <strong>Hinter-den-Kulissen-Prozess</strong> (Menschen beim Zusehen, wie Dinge gemacht werden), <strong>Gründer vor der Kamera</strong> (authentisch, ungeschrieben, geringe Produktion) und <strong>Produkt im Kontext</strong> (zeigen, wie das Produkt in ein echtes Leben passt, nicht ein perfektes). Fast alles andere liefert unterdurchschnittliche Ergebnisse.</p>
        <h2>Spark Ads, nicht geboostete Posts</h2>
        <p>Nutzen Sie Spark Ads, um organischen Content zu promoten, der bereits Engagement erzielt hat. Boosten Sie keine Posts — Spark Ads tragen den vollen Social Proof des ursprünglichen organischen Engagements, was sie deutlich besser funktionieren lässt.</p>
        <h2>Creator-geführt, nicht markengeführt</h2>
        <p>Die meisten Marken-Konto-Creatives auf TikTok sterben. Lassen Sie Creator Content für Sie erstellen, holen Sie sich Usage Rights und schalten Sie diese Creatives als Spark Ads. Der Lift gegenüber Marken-Konto-Creatives ist normalerweise 3–5x.</p>
        <h2>Die Compounding-Schleife</h2>
        <p>Identifizieren Sie jeden Monat Ihre Top-3-organischen Videos. Spark-Ad-schalten Sie sie. Nutzen Sie die Erkenntnisse, um den Creator-Content des nächsten Monats zu briefen. Wiederholen. Die Marken, die TikTok knacken, kompoundieren diese Schleife Monat für Monat.</p>
        <p>Weiterführende Links: unsere <a href="/de/services/paid-social/">Paid Social Leistung</a> und <a href="/de/services/creative/">Creative Production</a>, unser <a href="/de/industries/ecommerce/">E-Commerce-Marketing-Playbook</a> — und <a href="/de/blog/meta-creative-volume/">wie man eine Meta-Creative-Pipeline aufbaut</a> (die Prinzipien sind auf TikTok identisch).</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=tiktok-organic-paid">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'crm-conversion-imports': {
      title: 'CRM-Offline-Conversions: auf Umsatz optimieren',
      toc: ['Die Formulareinsendungs-Falle', 'Offline-Conversions erklärt', 'Implementierung', 'Was sich verändert', 'Häufige Fallstricke'],
      prose: (<>
        <p>B2B-Marketing-Teams optimieren für das, was sie messen können. Was sie messen können, sind normalerweise Formulareinsendungen. Deshalb produzieren so viele B2B-Werbekonten Hunderte von MQLs und keinen Umsatz.</p>
        <h2>Die Formulareinsendungs-Falle</h2>
        <p>Wenn Sie eine Anzeigenplattform für „Formulareinsendung"-Conversions optimieren, wird sie Ihnen die günstigstmöglichen Formulareinsendungen finden. Das bedeutet normalerweise: die niedrigst-intentionellen Nutzer, die kleinsten Unternehmen, die falschen Jobtitel. Die Plattform macht ihren Job richtig — Sie geben ihr den falschen Job.</p>
        <h2>Offline-Conversions erklärt</h2>
        <p>Jede große Anzeigenplattform ermöglicht jetzt den Import von Offline-Events: MQLs, SQLs, Opportunity Created, Closed-Won. Jedes Event kann einen angehängten Wert haben. Die Plattform hört auf, für Formulareinsendungen zu optimieren und beginnt, für Events zu optimieren, die tatsächlich mit Umsatz korrelieren.</p>
        <h2>Implementierung</h2>
        <p>Drei Teile: eine Click-ID, die bei der Formulareinsendung erfasst wird (gclid für Google, fbclid für Meta, li_fat_id für LinkedIn), ein CRM-Feld, das sie speichert, und ein täglicher Export vom CRM zur Anzeigenplattform mit Click-ID, Event-Name und Wert.</p>
        <h2>Was sich verändert</h2>
        <p>Innerhalb von 2–3 Wochen nach der ordentlichen Implementierung sehen die meisten B2B-Konten: 30–50 % geringeres MQL-Volumen, aber 2–3x mehr SQLs und dramatisch höhere Pipeline-Werte. Dasselbe Werbebudget, dramatisch besseres Geschäftsergebnis.</p>
        <h2>Häufige Fallstricke</h2>
        <p>Stellen Sie sicher, dass die Werte, die Sie zurückspeisen, wirtschaftlich bedeutsam sind. Ein „Closed-Won"-Event sollte den tatsächlichen Vertragswert tragen, nicht einen festen 100-€-Platzhalter. Die Plattform optimiert gegen die Werte, die Sie ihr geben.</p>
        <p>Weiterführende Links: <a href="/de/blog/tracking-setup-guide/">Tracking richtig aufbauen</a> und unsere <a href="/de/services/analytics/">Analytics &amp; Tracking Leistung</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=crm-conversion-imports">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'solar-marketing-spain': {
      title: 'Solar-Marketing Spanien — was wirklich funktioniert',
      toc: ['Das Meta-Problem', 'Vorqualifizierung auf der Landingpage', 'Regionsspezifische Förderungen', 'Langzyklus-Attribution', 'Google Ads ist meist der hochintentionelle Kanal'],
      prose: (<>
        <p>Spanien ist einer der besten Solarmärkte in Europa — und einer der wettbewerbsintensivsten. Hier ist, warum die meisten Solar-Installateure mit Paid Media zu kämpfen haben und was die erfolgreichen tun.</p>
        <h2>Das Meta-Problem</h2>
        <p>Solar-Leads von Meta kommen günstig. Sie kommen auch unqualifiziert. Der Standard-Solar-Meta-Funnel — „Kostenloses Solar-Angebot" → Formulareinsendung → Anruf vom Vertrieb — verschwendet 70–80 % der Zeit des Vertriebsteams mit Menschen, die nie kaufen werden.</p>
        <h2>Vorqualifizierung auf der Landingpage</h2>
        <p>Fügen Sie vor dem Formular ein 3-Fragen-Quiz hinzu: Dachtyp, monatliche Stromrechnung, Eigentümerstatus. Der Nutzer, der das abschließt, ist 4–5x wahrscheinlicher zu kaufen. Der Nutzer, der es nicht abschließt, spart Ihrem Vertriebsteam einen Anruf.</p>
        <h2>Regionsspezifische Förderungen</h2>
        <p>Spanische Solar-Förderungen unterscheiden sich nach Region — Andalucía, Cataluña, Madrid haben alle unterschiedliche Systeme. Generische nationale Landingpages verschwenden Budget. Bauen Sie regionale Landingpages, die mit der spezifischen Förderung führen, die anwendbar ist.</p>
        <h2>Langzyklus-Attribution</h2>
        <p>Die durchschnittliche spanische Solarinstallation dauert 4–6 Monate vom ersten Anzeigenklick bis zum unterzeichneten Vertrag. Wenn Sie für First-Touch-Attribution optimieren, optimieren Sie für die falschen Kunden. Verbinden Sie CRM-gespeiste Offline-Conversions und lassen Sie den Algorithmus von tatsächlichen Installationen lernen.</p>
        <h2>Google Ads ist meist der hochintentionelle Kanal</h2>
        <p>Für Solar erfasst <a href="/de/services/google-ads/">Google Ads</a> höhere Intention als <a href="/de/services/paid-social/">Meta</a>. Die Budgetgewichtung, die die meisten Installateure fahren (60 % Meta, 40 % Google), ist normalerweise umgekehrt. Testen Sie das Gegenteil.</p>
        <p>Mehr in unserem <a href="/de/industries/renewables/">Erneuerbare Energien &amp; Cleantech Marketing-Playbook</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=solar-marketing-spain">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'creative-testing-framework': {
      toc: ['Eine Variable auf einmal isolieren', 'Hooks sind die wirkungsstärkste Variable', 'Eine Gewinner-Vorlage aufbauen', 'Statistische Signifikanz ist real', 'Kanalübergreifende Erkenntnisse'],
      prose: (<>
        <p>Die meisten „Creative-Testing"-Frameworks sind nur „viel Zeug starten und schauen, was funktioniert". Das ist kein Framework — das ist Glücksspiel. Hier ist, wie man Creative testet, damit sich die Erkenntnisse kompoundieren.</p>
        <h2>Eine Variable auf einmal isolieren</h2>
        <p>Wenn Sie Hook, Visual und Angebot im selben Test ändern, haben Sie nichts darüber gelernt, was die Nadel bewegt hat. Halten Sie alles außer der einen Variable, die Sie testen, konstant. Langsamer, aber die Erkenntnisse sind real.</p>
        <h2>Hooks sind die wirkungsstärkste Variable</h2>
        <p>Die ersten drei Sekunden eines Videos oder die erste Überschrift eines Statics bestimmen 80 % der Performance. Testen Sie Hooks mehr als alles andere.</p>
        <h2>Eine Gewinner-Vorlage aufbauen</h2>
        <p>Wenn Sie eine gewinnende Hook + Format-Kombination gefunden haben, dokumentieren Sie sie. Bauen Sie das Creative des nächsten Monats um Variationen dieser Vorlage herum auf. Die Bibliothek der Gewinnmuster ist das eigentliche Asset.</p>
        <h2>Statistische Signifikanz ist real</h2>
        <p>Beenden Sie Creatives nicht nach einem Tag. Skalieren Sie Gewinner auch nicht nach einem Tag. Warten Sie auf mindestens 200 Conversions pro Variante, bevor Sie einen Gewinner erklären. Die meisten Creative-Tests werden zu früh beendet.</p>
        <h2>Kanalübergreifende Erkenntnisse</h2>
        <p>Ein Hook, der auf TikTok funktioniert, funktioniert normalerweise auf Meta. Ein Visual, das auf Meta funktioniert, funktioniert normalerweise auf Instagram. Testen Sie auf der günstigsten Plattform, deployen Sie auf den anderen.</p>
        <p>Unsere <a href="/de/services/creative/">Creative Production Leistung</a> liefert den wöchentlichen Rhythmus, der das möglich macht — und <a href="/de/blog/meta-creative-volume/">wie man eine nachhaltige Meta-Creative-Pipeline aufbaut</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=creative-testing-framework">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'gpt-shopping': {
      toc: ['Was ChatGPT-Shopping wirklich ist', 'Produktfeed-Qualität ist wichtiger denn je', 'Schema.org-Produkt-Markup', 'Bewertungen als Rankingsignal', 'Markenreputation zählt'],
      prose: (<>
        <p>OpenAI hat Ende 2025 Shopping in ChatGPT eingeführt. Für E-Commerce-Marken ist es ein neuer Akquisitionskanal — und einer, auf den sich die meisten nicht vorbereitet haben.</p>
        <h2>Was ChatGPT-Shopping wirklich ist</h2>
        <p>Wenn ein Nutzer ChatGPT fragt „Ich suche einen guten Wollpullover unter 200 €", generiert ChatGPT jetzt Produktempfehlungen mit Bildern, Preisen und direkten Händlerlinks. Es ist keine Werbung — es ist organisch. Und es wächst schnell.</p>
        <h2>Produktfeed-Qualität ist wichtiger denn je</h2>
        <p>ChatGPT zieht Produktdaten aus Google Shopping-Feeds, Bing Shopping-Feeds und Schema.org-Produkt-Markup auf Händlerseiten. Die Marken mit den saubersten Produktdaten tauchen auf. Die Marken mit unordentlichen Feeds nicht.</p>
        <h2>Schema.org-Produkt-Markup</h2>
        <p>Fügen Sie umfassendes Produkt-Schema zu jeder Produktseite hinzu: Name, Marke, Bild, Beschreibung, Angebote (Preis, Währung, Verfügbarkeit), aggregateRating, Review-Anzahl, GTIN. Das sind die Daten, die KI-Shopping-Interfaces verwenden, um Sie zu ranken.</p>
        <h2>Bewertungen als Rankingsignal</h2>
        <p>KI-Shopping-Interfaces scheinen aggregierte Review-Scores und Review-Anzahlen stark zu gewichten. Wenn Ihre Produkte keine Bewertungen haben, ranken sie nicht im KI-Shopping. Starten Sie ein Review-Sammlungsprogramm.</p>
        <h2>Markenreputation zählt</h2>
        <p>KI-Modelle zitieren Marken, denen ihre Trainingsdaten vertrauen. Echte Markenbekanntheit aufzubauen — durch PR, Content, Social Proof — zahlt sich in KI-Shopping-Sichtbarkeit aus, nicht nur in klassischen Markenmetriken.</p>
        <p>Weiterführende Links: unsere <a href="/de/services/ai-visibility/">KI-Sichtbarkeits-Leistung</a>, unser <a href="/de/industries/ecommerce/">E-Commerce-Marketing-Playbook</a> — und <a href="/de/blog/how-to-get-mentioned-by-chatgpt/">wie ChatGPT und Perplexity auf Sie aufmerksam werden</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=gpt-shopping">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'ga4-mistakes': {
      toc: ['Cross-Domain-Tracking', 'Interne Traffic-Filter', 'Custom Events für das Wesentliche', 'Conversion-Definitionen', 'Kanal-Gruppierung', 'Zielgruppen-Definitionen', 'Datenspeicherung'],
      prose: (<>
        <p>Google Analytics 4 gibt es seit Jahren und die meisten Setups machen noch immer dieselbe Handvoll Fehler. Hier sind die sieben, die wir bei jedem neuen Kunden korrigieren.</p>
        <h2>Cross-Domain-Tracking</h2>
        <p>Wenn Ihre Website mehrere Domains umfasst (z. B. Haupt-Website + Buchungssubsystem), bricht Cross-Domain-Tracking bei 70 % der GA4-Installationen. Der Fix sind zwei Einstellungen in Admin — aber er ist kritisch für korrekte Attribution.</p>
        <h2>Interne Traffic-Filter</h2>
        <p>Ihr Team, das die Website durchsucht, sollte nicht als Conversions zählen. Richten Sie interne Traffic-Filter ein. Ja, es erfordert die Konfiguration Ihrer Büro-IPs. Tun Sie es trotzdem.</p>
        <h2>Custom Events für das Wesentliche</h2>
        <p>Die Standard-Events, die GA4 feuert, verpassen die Events, die für Ihr Unternehmen tatsächlich wichtig sind. Richten Sie Custom Events ein für: Formularstarts, Formularabschlüsse, Video-Plays, Suchanfragen, Add-to-Cart, Checkout-Schritte. Nutzen Sie Google Tag Manager.</p>
        <h2>Conversion-Definitionen</h2>
        <p>Markieren Sie nur die Events als Conversions, die echten Geschäftswert signalisieren. „Seitenaufruf der Kontaktseite" ist keine Conversion. „Kontaktformular abgeschickt" ist eine. Loose Conversion-Definitionen korrumpieren jeden nachgelagerten Bericht.</p>
        <h2>Kanal-Gruppierung</h2>
        <p>GA4-Standard-Kanal-Gruppierung kategorisiert schlecht. Richten Sie eine Custom Channel Group ein, die widerspiegelt, wie Sie tatsächlich über Ihre Kanäle nachdenken.</p>
        <h2>Zielgruppen-Definitionen</h2>
        <p>Bauen Sie Remarketing-Zielgruppen in GA4 für die Kohorten auf, die wichtig sind — Warenkorbabbrecher, Blog-Leser, Lead-Formular-Starter. Diese können automatisch mit Google Ads geteilt werden.</p>
        <h2>Datenspeicherung</h2>
        <p>GA4 speichert Event-Level-Daten standardmäßig 2 Monate lang. Ändern Sie es in Admin auf 14 Monate. Sie werden sich in einem Jahr dafür bedanken.</p>
        <p>Weiterführende Links: unsere <a href="/de/services/analytics/">Analytics &amp; Tracking Leistung</a> — und <a href="/de/blog/tracking-setup-guide/">der vollständige Tracking-Leitfaden</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=ga4-mistakes">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'yachting-marketing': {
      title: 'Yachting-Charter vermarkten — 8 Sprachen, 12 Monate',
      toc: ['Der Vier-Phasen-Kalender', 'Acht Sprachen nicht eine', 'Langzyklus-Remarketing', 'Hochwertige Lead-Bearbeitung', 'Brand vs. Performance'],
      prose: (<>
        <p>Yacht-Charter-Marketing ist ungleich jeder anderen Kategorie, in der wir arbeiten. Das Buchungsfenster ist lang, der durchschnittliche Ticketpreis enorm, und der Kunde ist wirklich global. Hier ist, wie der Media-Plan tatsächlich funktioniert.</p>
        <h2>Der Vier-Phasen-Kalender</h2>
        <p>Eine Charter-Saison hat vier unterschiedliche Phasen: <strong>Frühbucher</strong> (Sep–Dez, nächstes Jahr einbuchen), <strong>Hauptbuchung</strong> (Jan–Apr, wenn die meisten entscheiden), <strong>Spätverfügbarkeit</strong> (Mai–Jul, Last-Minute), <strong>Schulter</strong> (Aug–Sep, Nebensaison-Wochen). Jede Phase braucht anderes Creative, andere Gebote, andere Zielgruppen. Die gesamte Saison als eine Kampagne zu behandeln kostet 30–40 % der Effizienz.</p>
        <h2>Acht Sprachen, nicht eine</h2>
        <p>Charter-Kunden googeln auf Englisch, Deutsch, Französisch, Italienisch, Spanisch, Russisch, Niederländisch und Polnisch. Eine englische Kampagne zu fahren und auf das Beste zu hoffen, kostet Sie die Mehrheit der europäischen Nachfrage. Bauen Sie separate, ordentlich lokalisierte Konten pro Sprache.</p>
        <h2>Langzyklus-Remarketing</h2>
        <p>Der typische Med-Charter wird 6–12 Wochen vor der Buchung recherchiert. Das Standard-30-Tage-Meta-Remarketing-Fenster verpasst das Herzstück der Journey. Bauen Sie 60–90-Tage-Remarketing-Fenster mit Frequency Caps.</p>
        <h2>Hochwertige Lead-Bearbeitung</h2>
        <p>Eine eingehende Charter-Anfrage ist im Durchschnitt 38.000 € + wert. Die Follow-up-Geschwindigkeit ist enorm wichtig. Wir verbinden Buchungssysteme (MMK, Booking Manager) normalerweise direkt mit Slack, damit das Vertriebsteam Anfragen in Sekunden sieht.</p>
        <h2>Brand vs. Performance</h2>
        <p>Die meisten Charter-Unternehmen geben zu viel für <a href="/de/services/google-ads/">Google Search</a> und zu wenig für Brand-Building-<a href="/de/services/paid-social/">Meta</a> aus. Charter ist ein Hochüberlegungskauf — der Kunde muss Ihre Marke Monate kennen, bevor er sucht. Das Budget sollte das widerspiegeln.</p>
        <p>Mehr in unserem <a href="/de/industries/boating/">Boating &amp; Yachting Marketing-Playbook</a>. Für Charter-Unternehmen auf Mallorca, die Paid Search, SEO und Paid Social in einem Retainer führen möchten, sehen Sie unsere <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=yachting-marketing">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'agency-pricing-honest': {
      toc: ['Das Anreizproblem', 'Wann das wichtig ist', 'Festpreise lösen das Problem', 'Was uns das kostet', 'Was uns das bringt'],
      prose: (<>
        <p>Die meisten Digitalagenturen berechnen einen Prozentsatz des Mediabudgets. Die meisten Digitalagenturen haben einen Anreiz, mehr Mediaausgaben zu empfehlen. Die Verbindung ist nicht kompliziert.</p>
        <h2>Das Anreizproblem</h2>
        <p>Wenn eine Agentur 10 % Ihrer Mediaausgaben berechnet, sind jede zusätzlichen 100.000 € Media, die Sie ausgeben, 10.000 € mehr in deren Tasche. Diese Gebühr wird gezahlt <em>unabhängig davon, ob die zusätzlichen Medien eine gute Idee waren</em>. Der strukturelle Anreiz ist, mehr Media zu empfehlen — selbst wenn mehr nicht die richtige Antwort ist.</p>
        <h2>Wann das wichtig ist</h2>
        <p>Oft ist das Richtige für einen Kunden, die Mediaausgaben zu <em>reduzieren</em>. Verschwenderisches PMax kürzen. Kampagnen mit niedrigen Margen pausieren. Von Paid zu SEO umverteilen. Jede dieser Empfehlungen kostet eine prozentualsbasierte Agentur echtes Geld. Wir haben Agenturen gesehen, die jahrelang auf Konten saßen, von denen sie wussten, dass sie zu viel ausgaben.</p>
        <h2>Festpreise lösen das Problem</h2>
        <p>Wenn wir eine monatliche Pauschale berechnen, ist unser Anreiz, den Kunden zu behalten. Unser Anreiz, den Kunden zu behalten, ist, Ergebnisse zu liefern. Die richtige Menge an Media ist alles, was das beste Geschäftsergebnis liefert — und wir haben kein finanzielles Interesse daran, dass das eine größere oder kleinere Zahl ist.</p>
        <h2>Was uns das kostet</h2>
        <p>Festpreise bedeuten, dass eine kleinere Agentur den Umsatz nicht so schnell skalieren kann wie eine prozentualsbasierte. Eine prozentualsbasierte Agentur, die einen Kunden von 100.000 € auf 1 Mio. € monatliche Ausgaben steigert, steigert ihren eigenen Umsatz 10-fach. Wir nicht. Das ist uns recht.</p>
        <h2>Was uns das bringt</h2>
        <p>Eine 93-%-Zwölf-Monats-Kundenbindungsrate und eine Inbound-Pipeline, die fast vollständig aus Empfehlungen besteht. Der langsame Weg funktioniert. Sehen Sie unsere <a href="/de/cases/">Referenzen</a> — oder unsere <a href="/de/marketing-agentur-mallorca/">Marketing Agentur Mallorca</a> Seite, wenn Sie verstehen möchten, wie wir Full-Service-Retainer strukturieren und abrechnen.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=agency-pricing-honest">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
    'google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026': {
      title: 'Google Ads vs. Meta Ads vs. TikTok Ads für E-Commerce 2026.',
      deck: 'Kein Marketing-Lehrbuch. Keine Hersteller-Folien. Ein brutal praktischer Side-by-Side-Vergleich, wo jede Plattform 2026 wirklich Geld einbringt — und wo sie still und leise Budget verbrennt.',
      toc: ['Kurzfassung', 'CPC & CPM', 'High vs. Low AOV', 'Attribution', 'Creative-Aufwand', 'Skalierung', 'Remarketing', 'Wann PMax gewinnt', 'Der ehrliche Mix', 'FAQs'],
      prose: (<>
        <p><strong>Wer 2026 online verkauft, fährt mindestens eines davon: Google Ads, Meta Ads, TikTok Ads.</strong> Die meisten E-Commerce-Marken fahren alle drei gleichzeitig &mdash; ohne ehrliches Framework, welcher Kanal den nächsten Euro verdient. Dieser Beitrag ist genau dieses Framework, auf Basis von rund &euro;2,1 Mio. pmax-gemanagtem E-Commerce-Spend in Q1 2026 über 14 aktive Retainer in EU und UK.</p>
        <p>Meinungsstark. Wenig schmeichelhaft. Sprung zur Vergleichstabelle für die 30-Sekunden-Version.</p>

        <h2 id="tldr">Kurzfassung &mdash; eine Zeile pro Plattform</h2>
        <ul>
          <li><strong>Google Ads</strong> ist der günstigste Ort, jemanden zu finden, der dein Produkt bereits will.</li>
          <li><strong>Meta Ads</strong> ist der günstigste Ort, Nachfrage zu erzeugen &mdash; wenn du das Creative-Volumen liefern kannst.</li>
          <li><strong>TikTok Ads</strong> hat den günstigsten CPM im Raum &mdash; und ist der einfachste Ort, Geld zu verlieren, wenn dein Creative-Tempo zu langsam ist.</li>
        </ul>

        <h2 id="cpc-cpm">CPC und CPM in der Realität &mdash; was wir 2026 wirklich zahlen</h2>
        <p>Veröffentlichte Benchmarks sind nutzlos, weil die Streuung gigantisch ist. Was folgt, ist die Median-Range über unsere aktiven EU-E-Commerce-Accounts in Q1 2026 &mdash; nicht theoretisch, nicht offiziell, einfach was die Spend-Reports ausgespuckt haben.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Metrik (EU-Median, Q1 2026)</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>CPM (&euro;)</th><td>&euro;15&ndash;&euro;55 Shopping &middot; &euro;30&ndash;&euro;120 Brand</td><td>&euro;8&ndash;&euro;18 Prospecting &middot; &euro;18&ndash;&euro;35 Retargeting</td><td>&euro;3&ndash;&euro;8 Prospecting</td></tr>
              <tr><th>CPC (&euro;)</th><td>&euro;0,40&ndash;&euro;2,20 Shopping &middot; &euro;1,20&ndash;&euro;6,50 Brand</td><td>&euro;0,35&ndash;&euro;1,10</td><td>&euro;0,18&ndash;&euro;0,55</td></tr>
              <tr><th>CTR</th><td>3,5&ndash;9% Shopping</td><td>0,9&ndash;2,2%</td><td>0,6&ndash;1,5%</td></tr>
              <tr><th>Median-Conversion-Rate (vom Klick)</th><td>2,4&ndash;5,8%</td><td>0,9&ndash;2,2%</td><td>0,4&ndash;1,4%</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Was das wirklich heißt:</strong> Ein Google-Shopping-Klick ist 4&ndash;8&times; teurer als ein TikTok-Klick &mdash; aber auch 4&ndash;10&times; wahrscheinlicher, in einen Kauf umzuschlagen. CPM ist die falsche Einheit für E-Commerce. CPA (oder besser: CAC-Payback) ist die einzig ehrliche.</p>

        <div className="cmp-takeaway">
          <span className="k">Die Lektion</span>
          <p><strong>Wer Channels nur nach CPM bewertet, gibt zu viel auf TikTok aus und zu wenig auf Google.</strong> Reichweite ist nicht das Ziel. Bezahlte Aufmerksamkeit von Menschen, die das Produkt wollen und sich leisten können, ist das Ziel.</p>
        </div>

        <h2 id="aov">High AOV vs. Low AOV &mdash; der unterschätzte Hebel</h2>
        <p>Welche Plattform gewinnt, hängt fast genauso stark vom Average Order Value ab wie von der Kategorie.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Average Order Value</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>&euro;20&ndash;&euro;60 (Impuls)</th><td><span className="pill pill-mid">Mittel</span> Margen vom CPC aufgefressen</td><td><span className="pill pill-good">Gut</span> Sweet Spot für Advantage+</td><td><span className="pill pill-good">Gut</span> Native viraler Pfad</td></tr>
              <tr><th>&euro;60&ndash;&euro;200 (überlegt)</th><td><span className="pill pill-good">Gut</span> Beste Gesamtpassung</td><td><span className="pill pill-good">Gut</span> Stark mit Creative</td><td><span className="pill pill-mid">Mittel</span> Hohe Iteration nötig</td></tr>
              <tr><th>&euro;200&ndash;&euro;800 (bewusst)</th><td><span className="pill pill-good">Exzellent</span> Brand Search dominiert</td><td><span className="pill pill-mid">Mittel</span> Lange Entscheidung</td><td><span className="pill pill-bad">Schwach</span> Falsche Intent</td></tr>
              <tr><th>&euro;800+ (Luxus / B2B-nah)</th><td><span className="pill pill-good">Exzellent</span> Microsoft Ads auch relevant</td><td><span className="pill pill-mid">Mittel</span> Lange Zyklen</td><td><span className="pill pill-bad">Schwach</span> Audience-Mismatch</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="attribution">Attribution &mdash; was jede Plattform überbewertet</h2>
        <p>Alle drei Plattformen schreiben sich Conversions zu, die nicht ihre sind. Sie unterscheiden sich darin, wie stark &mdash; und wie leicht man gegensteuern kann.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Attribution</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>Default-Klick-Fenster</th><td>30 Tage Klick, 1 Tag View</td><td>7 Tage Klick, 1 Tag View</td><td>7 Tage Klick, 1 Tag View</td></tr>
              <tr><th>Server-Side-Fix</th><td>Enhanced Conversions + Offline-Import</td><td>CAPI + Offline Events</td><td>Events API (noch jung)</td></tr>
              <tr><th>Über-Zuweisung (QoQ-Messung)</th><td>~15&ndash;25%</td><td>~25&ndash;40%</td><td>~35&ndash;55%</td></tr>
              <tr><th>Ehrlichkeits-Score (subjektiv)</th><td>6/10</td><td>4/10</td><td>3/10</td></tr>
            </tbody>
          </table>
        </div>

        <p className="cmp-quote">&bdquo;2026 ist Attribution kein Reporting-Problem mehr. Sie ist die gesamte Performance-Lücke.&ldquo;</p>

        <h2 id="creative">Creative-Anforderungen &mdash; was jede Plattform wirklich frisst</h2>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Creative-Anforderung</th><th>Google Ads</th><th>Meta Ads</th><th>TikTok Ads</th></tr></thead>
            <tbody>
              <tr><th>Produktionsfrequenz für stabile Performance</th><td>1&ndash;3 neue Assets pro Quartal</td><td>10&ndash;20 frische Assets pro <em>Woche</em></td><td>15&ndash;30 native Assets pro <em>Woche</em></td></tr>
              <tr><th>Best-Performing-Creative</th><td>Produkt-Feed + Responsive Text</td><td>UGC-Style-Video, gründergetrieben</td><td>Native UGC, hook-led</td></tr>
              <tr><th>Creative-Fatigue-Fenster</th><td>3&ndash;6 Monate</td><td>2&ndash;4 Wochen</td><td>5&ndash;14 Tage</td></tr>
            </tbody>
          </table>
        </div>

        <div className="cmp-takeaway">
          <span className="k">Die Lektion</span>
          <p><strong>Wer keine 10 frischen Meta-Format-Assets pro Woche liefern kann, sollte Meta Ads nicht starten.</strong> Wer keine 15 nativen TikTok-Assets pro Woche liefern kann, ebenso nicht. Wir sagen das Kunden höflich; sie hören selten beim ersten Mal zu. Dann führen wir das Gespräch in Monat drei erneut.</p>
        </div>

        <h2 id="pmax">Wann Performance Max gewinnt &mdash; und wann es verliert</h2>
        <h3>PMax gewinnt, wenn &hellip;</h3>
        <ul>
          <li>die Marke bereits <strong>starke organische und Brand-Search-Nachfrage</strong> hat;</li>
          <li>der Katalog <strong>konsistente Marge</strong> über SKUs zeigt und der Feed sauber ist;</li>
          <li>du <strong>tiefe Conversion-Daten</strong> hast &mdash; First-Party-Signale, Offline-Events, value-based Bidding;</li>
          <li>du bereit bist, <strong>Brand Search auszuschließen</strong> und separat manuell zu fahren.</li>
        </ul>
        <h3>PMax verliert, wenn &hellip;</h3>
        <ul>
          <li>der Katalog <strong>stark unterschiedliche Margen</strong> enthält;</li>
          <li>du <strong>chirurgische Keyword-Kontrolle</strong> brauchst &mdash; die liefert PMax nicht;</li>
          <li>Brand Search <strong>absorbiert und doppelt gezählt</strong> wird;</li>
          <li>die Conversion-Daten <strong>flach</strong> sind &mdash; nur Form-Fills, keine Offline-Events.</li>
        </ul>

        <figure className="cmp-screenshot">
          <Image
            src="/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/pmax-branded-search-absorbed-attribution-2026.webp"
            alt="Google Ads Suchanfragebericht: Performance-Max-Kampagne absorbiert Marken-Keywords und schreibt sich die Conversions gut — häufige Ursache für überhöhten ROAS in E-Commerce-Accounts 2026"
            title="Performance Max absorbiert Brand-Search — Google Ads Suchanfragebericht Q1 2026"
            width={1600}
            height={900}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            loading="lazy"
          />
          <figcaption>Abb. 1 — Echter Account: Marken-Suchanfragen, die von Performance Max absorbiert und als PMax-Conversions gewertet werden. Der ROAS sieht auf dem Papier stark aus &mdash; der Großteil davon ist eingefangene Brand-Nachfrage, keine durch Paid Media gewonnenen Neukunden.</figcaption>
        </figure>

        <p className="cmp-quote">&bdquo;PMax schlägt Meta meist dann, wenn bereits Brand-Search-Nachfrage existiert. Fehlt sie, gewinnt meist Meta &mdash; vorausgesetzt das Creative-Volumen stimmt.&ldquo;</p>

        <h2 id="the-honest-mix">Der ehrliche Mix &mdash; unsere Standardempfehlung</h2>
        <p>Wenn uns ein neuer E-Commerce-Kunde heute fragt, wie er &euro;30.000 Monatsbudget aufteilen soll, ohne weiteren Kontext:</p>
        <ul>
          <li><strong>~55% Google Ads</strong> &mdash; Performance Max + sauber strukturierte Search, Brand separat.</li>
          <li><strong>~35% Meta Ads</strong> &mdash; Advantage+ Shopping fürs Prospecting, DPA fürs Retargeting, 10+ neue Creatives/Woche.</li>
          <li><strong>~10% TikTok Ads</strong> &mdash; Spark Ads auf Creator-Content, nur mit funktionierender Creative-Pipeline.</li>
        </ul>

        <h2 id="closing">Abschluss &mdash; wähle, was zum Geschäft passt, nicht was am lautesten ist</h2>
        <p>Die meisten E-Commerce-Marken haben kein &bdquo;Meta-Problem&ldquo; oder &bdquo;TikTok-Problem&ldquo;. Sie haben ein <strong>Creative-Throughput-Problem</strong>, ein <strong>Attributionsproblem</strong> oder ein <strong>Katalogproblem</strong> &mdash; und beschuldigen die Plattform. Fixe die zugrundeliegende Einschränkung, und der Channel-Mix ordnet sich meist innerhalb eines Quartals von selbst.</p>
        <p>Wenn du eine einseitige Diagnose willst, wo dein Media-Budget über Google, Meta und TikTok leckt: <a href="/de/contact/?topic=channel-mix-audit">30 Minuten kostenlos buchen</a>. Keine Folien, kein Sales-Pitch.</p>
        <p>Verwandte Leistungen: unser <a href="/de/services/google-ads/">Google Ads &amp; Performance Max Service</a>, unser <a href="/de/services/paid-social/">Paid Social Service</a> (Meta &amp; TikTok), unser <a href="/de/services/analytics/">Analytics &amp; Attribution Setup</a>, unser <a href="/de/industries/ecommerce/">E-Commerce Marketing Playbook</a> &mdash; und <a href="/de/blog/pinterest-ads-home-interiors-local-2026/">für wen Pinterest Ads wirklich funktionieren</a>.</p>
        <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Zuletzt aktualisiert 26. Mai 2026 &middot; Monatlich geprüft &middot; Basis &euro;2,1 Mio. E-Com-Spend Q1 2026</p>
      </>),
    },
    'pinterest-ads-home-interiors-local-2026': {
      seoTitle: 'Pinterest Ads 2026: Für wen sie sich wirklich lohnen | pmax',
      toc: ["Kann jeder Pinterest Ads schalten?", "Für wen es funktioniert", "Rollos &amp; Sonnenschutz", "Retargeting", "Cross-Platform-Strategie", "Creative-Regeln", "Kosten", "Fazit", "FAQs"],
      faqs: [
        { q: 'Kann jeder Pinterest Ads schalten?', a: 'Fast. Sie benötigen ein kostenloses Pinterest-Business-Konto und eine verifizierbare Website. Ads Manager ist Self-Serve, sodass ein Solo-Inhaber ohne Agentur starten kann. Die einzige echte Hürde ist geografisch: Pinterest Ads sind nicht in jedem Land verfügbar, aber in den meisten europäischen Ländern, darunter Spanien, Deutschland, UK und die gesamte EU.' },
        { q: 'Für wen funktionieren Pinterest Ads wirklich?', a: 'Visuell geplante, durchdachte Käufe: Wohneinrichtung, Sonnenschutz und Möbel, Hochzeiten, Mode und Beauty, Food und DIY, Reisen. Der gemeinsame Nenner sind Menschen, die einen zukünftigen Kauf Wochen im Voraus planen. Impulskauf-, Commodity- und preisgetriebene Kategorien tendieren zur Underperformance.' },
        { q: 'Wie funktioniert Pinterest Retargeting?', a: 'Installieren Sie den Pinterest Tag (oder die Conversions API) und Sie können Website-Besucher retargetieren, eine gehashte Kundenliste hochladen (mindestens ~100 Matches), Personen retargetieren, die mit Ihren organischen Pins interagiert haben, Actalike-Zielgruppen erstellen und dynamisches Retargeting betreiben, das Personen die genauen Produkte aus einem Catalog-Feed zeigt.' },
        { q: 'Kann ein lokales Unternehmen mit einem Showroom Pinterest Ads nutzen?', a: 'Ja. Geo-targetieren Sie die Auslieferung auf die Stadt des Showrooms, Postleitzahlen oder einen Radius um das Geschäft, und verwenden Sie ortsspezifisches Creative — idealerweise mit der Geschäftsadresse. Für einen lokalen Showroom funktioniert Pinterest am besten als eine Schicht einer Cross-Platform-Retargeting-Strategie neben YouTube-Video und statischem Display.' },
        { q: 'Was kosten Pinterest Ads 2026?', a: 'Günstig auf Media-Basis: CPC typischerweise €0,10–€1,50, CPM etwa €2–€5. Der niedrige Preis ist ein zweischneidiges Schwert — es ist einfach, Geld für Reichweite auszugeben, die nie konvertiert, also sind Kosten pro Akquisition (oder pro qualifiziertem Showroom-Besuch) die einzige Zahl, die zählt.' },
      ],
      prose: (<>
        <p><strong>„Kann irgendjemand Pinterest Ads schalten?"</strong> ist die Frage, die wir bekommen. Die kurze Antwort: ja &mdash; und genau deshalb sollten die meisten, die sie schalten, es nicht tun. Die Plattform ist Self-Serve, das Media ist günstig, und die Einstiegshürde ist fast null. Das sagt nichts darüber aus, ob es für <em>Ihr</em> Unternehmen funktioniert. Dieser Beitrag beantwortet die eigentliche Frage: Für wen ist Pinterest wirklich gut &mdash; und wie betreibt man es, damit es sich rechnet?</p>

        <h2 id="can-anyone">Kann jeder Pinterest Ads schalten? Technisch: fast.</h2>
        <p>Drei Dinge trennen Sie von einer laufenden Pinterest-Kampagne &mdash; und nur eines davon ist eine echte Hürde.</p>
        <ul>
          <li><strong>Ein kostenloses Pinterest-Business-Konto.</strong> Fünf Minuten. Jeder kann eines erstellen.</li>
          <li><strong>Eine verifizierte Website.</strong> Ein kleiner DNS- oder Meta-Tag-Schritt. Keine Hürde.</li>
          <li><strong>Verfügbarkeit in Ihrem Land.</strong> Das ist die einzige echte Hürde. Pinterest Ads sind nicht in jeder Region aktiv &mdash; aber sie sind in den meisten europäischen Ländern verfügbar, darunter Spanien, Deutschland, Österreich, UK und die gesamte EU. Wenn Sie im Ads Manager eine Meldung „In Ihrer Region nicht verfügbar" sehen, haben Sie Ihren Blocker gefunden. Ansonsten sind Sie frei.</li>
        </ul>
        <p>Beachten Sie, was <em>nicht</em> auf dieser Liste steht: Mindestbudgets, Unternehmensgröße, eine Agentur. Ein Solo-Gründer mit &euro;300 im Monat und einer verifizierten Website kann heute Nachmittag eine Pinterest-Kampagne starten.</p>

        <div className="cmp-takeaway">
          <span className="k">Das Fazit</span>
          <p><strong>„Kann ich Pinterest Ads schalten?" ist die falsche Frage.</strong> Jeder kann. Die richtige Frage ist, ob die Menschen, die das kaufen, was Sie verkaufen, Pinterest nutzen, um diesen Kauf zu planen. Bei manchen Kategorien lautet die Antwort ein klares Ja. Bei anderen geben Sie günstiges Geld für Aufmerksamkeit aus, die nie konvertiert.</p>
        </div>

        <h2 id="who-its-for">Für wen Pinterest wirklich funktioniert</h2>
        <p>Pinterest ist eine visuelle Planungsmaschine. Menschen kommen hierher, um ein zukünftiges Projekt zu planen &mdash; eine Renovierung, eine Hochzeit, eine Garderobe, ein Abendessen, einen Urlaub &mdash; oft Wochen vor dem Kauf. Diese eine Verhaltenstatsache entscheidet, wer auf der Plattform gewinnt und wer Geld verschwendet.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Kategorie</th><th>Pinterest-Fit</th><th>Warum</th></tr></thead>
            <tbody>
              <tr><th>Wohnen &amp; Einrichten</th><td><span className="pill pill-good">Ausgezeichnet</span></td><td>Die native Pinterest-Kategorie. Sonnenschutz, Möbel, Beleuchtung, Farbe &mdash; alles visuell geplant, Wochen im Voraus.</td></tr>
              <tr><th>Hochzeiten &amp; Events</th><td><span className="pill pill-good">Ausgezeichnet</span></td><td>Das längste Planungsfenster jedes Verbraucherkaufs. Pinterest ist das Standard-Moodboard.</td></tr>
              <tr><th>Mode, Beauty &amp; Schmuck</th><td><span className="pill pill-good">Stark</span></td><td>Hochvisuell, aspirational, Speichern-und-zurückkehren-Verhalten.</td></tr>
              <tr><th>Food, Rezepte &amp; DIY</th><td><span className="pill pill-good">Stark</span></td><td>Speichern-für-später-Intent; gut für content-getriebene Marken.</td></tr>
              <tr><th>Reisen &amp; Hotellerie</th><td><span className="pill pill-mid">Gut</span></td><td>Stark für Inspiration, schwächer bei direkter Buchungsattribution.</td></tr>
              <tr><th>B2B &amp; SaaS</th><td><span className="pill pill-mid">Nische</span></td><td>Geringeres Volumen, aber die B2B-Nutzer, die dort sind, zeigen echte Absicht. Selten primärer Kanal.</td></tr>
              <tr><th>Impulskauf / Commodity / preisgetrieben</th><td><span className="pill pill-bad">Schwach</span></td><td>Falsche Denkweise. Pinterest-Nutzer planen &mdash; sie kaufen keine Impulse.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Wenn Sie etwas aus den oberen zwei Reihen verkaufen, verdient Pinterest ein Testbudget vor fast jedem anderen „sekundären" Kanal. Wenn Sie in der unteren Reihe sind, stecken Sie das Geld in Google und Meta.</p>

        <h2 id="window-coverings">Warum ein Sonnenschutz-Showroom näher am Sweet Spot ist als die meisten E-Commerce-Shops</h2>
        <p>Hier ist der Teil, den die meisten Guides übersehen. Pinterests stärkste Einzelkategorie &mdash; Inneneinrichtung &mdash; wird von genau der Art von durchdachtem, hochpreisigem, visuell geplantem Kauf dominiert, den ein Rollladen-, Markisen- oder Rollodepot verkauft. Jemand, der neue Beschattungslösungen plant, verbringt Wochen damit, Räume zu speichern, die ihm gefallen, bevor er je ein Fachgeschäft anruft.</p>
        <p>Was den lokalen Showroom zu einem ungewöhnlich guten Fit macht: Der Käufer ist bereits auf Pinterest, bereits im Planungsmodus, bereits dabei, die Ästhetik zu speichern, die Sie verkaufen. Die Aufgabe ist nicht, Nachfrage zu schaffen &mdash; sondern lokal präsent zu sein, während er plant, und ihn zurückzuholen, sobald er Ihre Website oder Ihren Showroom besucht hat.</p>

        <div className="cmp-quote">&bdquo;Für Inneneinrichtung und Sonnenschutz ist Pinterest kein Demand-Generation-Kanal. Es ist ein Demand-Capture-Kanal, der zufällig wie Inspiration aussieht.&ldquo;</div>

        <h2 id="retargeting">Wie Pinterest Retargeting wirklich funktioniert</h2>
        <p>Retargeting ist der Kern von Pinterest für durchdachte Kaufentscheidungen, weil das Planungsfenster so lang ist, dass ein einzelner Kontaktpunkt fast nie reicht. Es gibt fünf Mechanismen, und die meisten Marken nutzen einen und ignorieren den Rest.</p>

        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Zielgruppentyp</th><th>Was es tut</th><th>Setup-Anforderung</th></tr></thead>
            <tbody>
              <tr><th>Website-Besucher-Retargeting</th><td>Erreicht erneut Personen, die Ihre Website oder bestimmte Seiten besucht haben.</td><td>Pinterest Tag (oder Conversions API) auf der gesamten Website installiert.</td></tr>
              <tr><th>Kundenlisten-Targeting</th><td>Gehashte E-Mails oder Mobile-Ad-IDs hochladen, um bestehende Kunden zu targetieren oder auszuschließen.</td><td>CSV mit gehashten Kontakten; mindestens ~100 Matches zum Aktivieren.</td></tr>
              <tr><th>Engagement-Zielgruppen</th><td>Erreicht Personen, die Ihre organischen Pins oder Ads gespeichert, angeklickt oder angesehen haben.</td><td>Bestätigte Domain und organische Pin-Aktivität.</td></tr>
              <tr><th>Actalike-Zielgruppen</th><td>Pinterests Lookalike &mdash; neue Nutzer finden, die Ihren besten Kunden ähneln.</td><td>Eine Quellzielgruppe (Kunden, Website-Besucher oder Engager).</td></tr>
              <tr><th>Dynamisches Retargeting</th><td>Zeigt Personen die genauen Produkte, die sie angesehen haben, live aus einem Catalog-Feed.</td><td>Catalog-Feed + Pinterest Tag mit Checkout-, AddToCart- und PageVisit-Events. Catalog Sales Ziel. Nicht im Search-Placement verfügbar.</td></tr>
            </tbody>
          </table>
        </div>

        <p>Für ein Produktfeed-Unternehmen ist dynamisches Retargeting der ROI-stärkste der fünf &mdash; es zeigt Personen genau den Rollladen, das Sofa oder die Lampe, die sie sich bereits angesehen haben, mit Live-Preisen. Für einen lokalen Showroom ohne E-Commerce-Katalog übernehmen Website-Besucher-Retargeting plus Engagement-Zielgruppen die Hauptarbeit.</p>

        <div className="cmp-takeaway">
          <span className="k">Das Fazit</span>
          <p><strong>Installieren Sie den Pinterest Tag, bevor Sie einen Euro ausgeben.</strong> Ohne ihn haben Sie keine Website-Besucher-Zielgruppen, kein dynamisches Retargeting, keine Conversion-Daten und keine Möglichkeit zu wissen, ob irgendetwas davon funktioniert hat. Die Marken, die bei Pinterest scheitern, haben diesen Schritt fast immer übersprungen.</p>
        </div>

        <h2 id="cross-platform">Die Cross-Platform-Retargeting-Strategie &mdash; Pinterest, YouTube und Display, gemeinsam</h2>
        <p>Nehmen Sie einen lokalen Luxaflex-Händler mit einem Showroom. Er betreibt bereits statisches Display-Retargeting für Website-Besucher. Der nächste Schritt &mdash; ein guter &mdash; ist, <em>Video</em>-Retargeting auf YouTube mit neuem Showroom-Material hinzuzufügen, das die tatsächliche Adresse des Geschäfts trägt. Pinterest ist die dritte Schicht derselben Idee.</p>
        <p>Die Logik ist einfach: Das Retargeting einer Plattform ist ein Anstoß. Drei koordinierte Plattformen sind eine Präsenz. Eine Person, die die Showroom-Website einmal besucht hat, sieht in den folgenden Wochen:</p>
        <ul>
          <li><strong>Auf YouTube</strong> &mdash; kurzes Showroom-Videomaterial, die Produkte in einem echten Raum, die Adresse des Geschäfts auf dem Bildschirm.</li>
          <li><strong>Auf Pinterest</strong> &mdash; dieselben Räume als speicherbare, planungsfreundliche Pins, geo-targetiert auf das Einzugsgebiet des Showrooms.</li>
          <li><strong>Im statischen Display</strong> &mdash; die Always-on-Erinnerung, die die Marke zwischen den größeren Touchpoints präsent hält.</li>
        </ul>

        <div className="cmp-takeaway">
          <span className="k">Das lokale Detail, das zählt</span>
          <p><strong>Geo-targetieren Sie alles auf das Einzugsgebiet des Showrooms.</strong> Pinterest ermöglicht es, die Auslieferung auf Städte, Postleitzahlen oder einen Radius um das Geschäft einzugrenzen. Es hat keinen Sinn, jemanden 400&nbsp;km entfernt mit Footage eines Showrooms zu retargetieren, den er nie besuchen wird.</p>
        </div>

        <h2 id="creative">Creative &mdash; was Pinterest belohnt, und was abgelehnt wird</h2>
        <p>Pinterest ist die toleranteste Plattform nicht &mdash; wenn es um „werblich aussehende" Werbung geht. Es ist eine Discovery-Umgebung; Menschen sind dort zum Planen, nicht um verkauft zu werden.</p>
        <ul>
          <li><strong>Vertikal, 1000&times;1500px (2:3).</strong> Die Plattform ist dafür gebaut.</li>
          <li><strong>Minimaler Text-Overlay.</strong> Pinterest bevorzugt saubere Bilder. Nur kurze Phrasen.</li>
          <li><strong>Warmes, natürliches Licht; echte Räume.</strong> Lifestyle-Kontext schlägt Produkt-auf-weiß jedes Mal in Inneneinrichtung.</li>
          <li><strong>Logo vorhanden, aber dezent.</strong> Markenidentität, aber nicht aufdringlich.</li>
          <li><strong>Ideen-fokussiert, nicht aggressiv.</strong> „Hier ist ein Raum, den Sie haben könnten" übertrifft „50% Rabatt dieses Wochenende".</li>
          <li><strong>Eine Landing Page, die zum Pin passt.</strong> Pinterest prüft die gesamte Customer Journey. Eine Abweichung zwischen Anzeige und Seite ist der häufigste Ablehnungsgrund.</li>
        </ul>

        <h2 id="what-it-costs">Was es kostet &mdash; und die Falle, die damit verbunden ist</h2>
        <p>Pinterest ist günstig auf Media-Basis &mdash; CPC typischerweise etwa &euro;0,10&ndash;&euro;1,50, CPM etwa &euro;2&ndash;&euro;5. Das ist ein Bruchteil von Google Search und oft unter Meta.</p>
        <p>Das günstige Media ist genau die Falle. Niedriger Preis macht es gefährlich einfach, Geld für Reichweite auszugeben, die sich produktiv anfühlt und nichts konvertiert. <strong>Kosten pro Akquisition &mdash; oder für einen Showroom, Kosten pro qualifiziertem Besuch oder Anfrage &mdash; ist die einzige Zahl, die entscheidet, ob Pinterest im Mix bleibt.</strong></p>

        <h2 id="verdict">Das ehrliche Fazit</h2>
        <p>Pinterest Ads sind 2026 wirklich gut für eine spezifische, identifizierbare Gruppe von Unternehmen: Wohnen und Einrichten, Hochzeiten, Mode, Food, DIY &mdash; alles, was durch visuelle Planung über ein langes Zeitfenster gekauft wird. Für diese ist es einer der günstigsten Kanäle im Paid Media, und die Retargeting-Tools sind besser als der Ruf der „Inspirationsplattform" vermuten lässt. Für einen lokalen Einrichtungs- oder Sonnenschutz-Showroom ist es kein langer Schuss &mdash; es ist nah am Kernnutzen der Plattform.</p>
        <p>Für alle anderen &mdash; Commodity-E-Commerce, Impulskäufe, die meisten B2B-Fälle, alles Preisgetriebene &mdash; ist es ein „vielleicht später"-Kanal. Fahren Sie zuerst Google und Meta ordentlich.</p>

        <h2 id="closing">Möchten Sie wissen, ob Pinterest zu Ihrem Unternehmen passt?</h2>
        <p>Wir betreiben Paid Media &mdash; Google, Meta, Microsoft, TikTok und Pinterest &mdash; für Marken in ganz Europa und sagen Ihnen ehrlich, ob Pinterest in Ihren Mix gehört oder ob das Budget besser anderswo eingesetzt wird. <a href="/de/contact/?topic=pinterest-ads">Kostenloses 30-Minuten-Gespräch buchen</a>. Keine Folien, kein Sales-Pitch.</p>
        <p>Verwandte Lektüre: unser <a href="/de/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google Ads vs. Meta vs. TikTok Vergleich für E-Commerce</a> und unser <a href="/de/services/paid-social/">Paid Social Service</a>.</p>
        <p style={{ marginTop: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6a6a6a' }}>Zuletzt aktualisiert 1. Juni 2026 &middot; Monatlich geprüft &middot; pmax &middot; Calvi&agrave;, Mallorca</p>
      </>),
    },
    'free-website-design': {
      title: 'Wir bauen Ihre Website kostenlos neu. Das ist unser Deal.',
      deck: 'Wir gestalten und bauen Websites ohne Vorabkosten – im Gegenzug übernehmen wir Ihre Paid-Media-Kampagnen. Der vollständige Deal: wie er funktioniert, für wen er passt und wie ein echter Neuaufbau in der Praxis aussieht.',
      toc: [
        'Warum wir das anbieten',
        'Wie der Deal konkret aussieht',
        'Wer infrage kommt',
        'Ein echter Neuaufbau: Portals Properties',
        'Was Sie behalten',
        'So starten Sie',
      ],
      faqs: [
        {
          q: 'Was ist im kostenlosen Webdesign von pmax enthalten?',
          a: 'Alles vom Konzept bis zum Launch: UX-Design, Informationsarchitektur, Textkonzept, Entwicklung, Conversion-Optimierung und Livegang. Die Website wird auf einem modernen, schnellen Stack mit Core-Web-Vitals-Konformität von Anfang an gebaut. Sie sind uneingeschränkter Eigentümer der fertigen Website – keine proprietäre Plattform, keine laufende Lizenzgebühr, kein Lock-in.',
        },
        {
          q: 'Gibt es ein Mindestwerbebudget, um für den kostenlosen Website-Aufbau infrage zu kommen?',
          a: 'Das besprechen wir von Fall zu Fall. Der Deal funktioniert typischerweise für Unternehmen, die monatlich mindestens 1.500 € für bezahlte Werbung ausgeben – auf einer beliebigen Plattform: Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain oder anderen – oder für Unternehmen mit einem konkreten, budgetierten Plan dafür. Darunter rechnet sich der Deal für keine Seite.',
        },
        {
          q: 'Wem gehört die Website, nachdem pmax sie gebaut hat?',
          a: 'Ihnen – uneingeschränkt. Domain, Quellcode, Hosting-Anbieter und alle Assets gehören Ihnen ab dem ersten Tag nach dem Launch. Wenn Sie das Werbemanagement beenden, geht die Website mit Ihnen. Wir bauen nicht auf proprietären Plattformen und nutzen den Website-Besitz nicht als Bindungsinstrument.',
        },
        {
          q: 'Wie lange dauert ein kostenloser Website-Neuaufbau?',
          a: 'Typischerweise sechs bis zehn Wochen vom Strategie-Kick-off bis zum Launch. Die wichtigste Variable ist die Bereitschaft Ihrer Inhalte – je schneller Sie Fotos, Texte und Produkt- oder Dienstleistungsinformationen liefern, desto schneller kommen wir voran.',
        },
        {
          q: 'Funktioniert der Deal auch, wenn wir derzeit keine Werbung schalten?',
          a: 'Manchmal. Wenn Sie einen konkreten Plan haben, mit bezahlter Werbung zu starten, und das Budget dafür bereitstellen, lohnt sich das Gespräch. Was nicht funktioniert: Anfragen von Unternehmen ohne aktuelles oder geplantes Werbebudget – der Deal ist auf eine Paid-Media-Management-Beziehung ausgelegt, nicht auf einen reinen Website-Auftrag.',
        },
      ],
      prose: (
        <>
          <p>Die meisten Angebote f&uuml;r Webdesign beginnen bei 3.000 &euro;. Einen bestehenden Auftritt neu aufzubauen &mdash; Plattform wechseln, Struktur &uuml;berarbeiten, Texte neu schreiben &mdash; kostet in der Regel mehr. Wir machen das kostenlos.</p>
          <p>Das ist kein Lockangebot mit einem Haken im Kleingedruckten. Der Deal ist einfach, und die Erkl&auml;rung auch.</p>

          <h2 id="why-we-offer-this">Warum wir das anbieten</h2>
          <p>Wir betreiben Paid-Media-Kampagnen f&uuml;r Unternehmen in ganz Europa &mdash; Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain und mehr. Der gr&ouml;&szlig;te Engpass f&uuml;r die Kampagnenleistung ist meistens nicht die Werbung selbst. Es ist die Website.</p>
          <p>Eine sauber strukturierte Kampagne, die kaufbereiten Traffic auf eine langsame, un&uuml;bersichtliche oder schlecht konvertierende Seite schickt, verbrennt den Gro&szlig;teil des Budgets, bevor sie wirken kann. Wir haben genug dieser Situationen geerbt, um zu wissen, was sie kosten: typischerweise 40&ndash;70 % des m&ouml;glichen Conversion-Volumens &mdash; weg, bevor ein Formular abgeschickt oder ein Produkt in den Warenkorb gelegt wurde.</p>
          <p>Wir k&ouml;nnen die Ergebnisse eines Kunden nicht verbessern, ohne die Seite zu optimieren, auf der die Anzeigen landen. Und einen neuen Kunden zu bitten, 5.000 &euro; f&uuml;r einen Website-Neuaufbau auszugeben, bevor er einen einzigen Monat mit einer neuen Agentur erlebt hat, ist ein schwieriges Gespr&auml;ch &mdash; verst&auml;ndlicherweise.</p>
          <p>Also haben wir die Struktur ge&auml;ndert. Wir &uuml;bernehmen den Website-Aufbau. Sie beauftragen uns mit der Verwaltung Ihrer Werbung.</p>

          <h2 id="what-the-deal-looks-like">Wie der Deal konkret aussieht</h2>
          <p>Keine propriet&auml;re Plattform. Keine Lock-in-Klausel. Kein &bdquo;kostenlos&ldquo;, das sich nach sechs Monaten in eine monatliche Geb&uuml;hr verwandelt. Die Mechanik:</p>
          <p><strong>Wir gestalten und bauen Ihre Website.</strong> Das umfasst UX-Strategie, Informationsarchitektur, conversion-optimiertes Seitendesign, Textkonzept, Entwicklung und Launch. Gebaut auf einem modernen, schnellen Stack &mdash; Core-Web-Vitals-Konformit&auml;t vom ersten Commit an. Sie erhalten die fertige Website und sind ab Tag eins uneingeschr&auml;nkter Eigent&uuml;mer.</p>
          <p><strong>Sie beauftragen uns mit der Verwaltung Ihrer Paid-Media-Kampagnen.</strong> Die Mindestlaufzeit besprechen wir von Fall zu Fall. Der Deal ist sinnvoll f&uuml;r Unternehmen mit einem bestehenden Werbebudget &mdash; typischerweise ab 1.500 &euro;/Monat aktiver Ausgaben, oder mit einem konkreten, budgetierten Plan. Wir &uuml;bernehmen die Kan&auml;le, die f&uuml;r Ihr Unternehmen Sinn ergeben: Google Ads, Meta, TikTok, LinkedIn, Pinterest, Outbrain oder eine Kombination davon.</p>
          <p><strong>Wir arbeiten an beidem gemeinsam.</strong> Werbung und Website sind keine getrennten Projekte. Creative-Briefings beeinflussen Landing-Page-Entscheidungen. Seitenperformance-Daten flie&szlig;en in die Bidding-Strategie ein. Texte, die in Search Ads getestet wurden, verbessern die Seitenheadlines. Beide Seiten n&auml;hren sich gegenseitig auf eine Art, die eine Web-Agentur und eine Media-Agentur, die separat arbeiten, nie replizieren k&ouml;nnen.</p>

          <h2 id="who-qualifies">Wer infrage kommt</h2>
          <p>Sie passen wahrscheinlich, wenn:</p>
          <ul>
            <li>Sie Paid Advertising intern oder &uuml;ber eine bestehende Agentur schalten und bei Cost per Lead oder ROAS schlechter abschneiden als erwartet &mdash; auf einer beliebigen Plattform: Google, Meta, TikTok, LinkedIn, Pinterest, Outbrain oder anderen</li>
            <li>Sie 1.500&ndash;25.000 &euro;/Monat f&uuml;r bezahlte Werbung ausgeben</li>
            <li>Ihre Website &auml;lter als drei Jahre ist oder nicht mit Conversion-Fokus gebaut wurde</li>
            <li>Sie in einem Bereich mit realen Transaktionswerten t&auml;tig sind: Immobilien, Hotellerie, professionelle Dienstleistungen, E-Commerce, Erneuerbare Energien, Marine</li>
          </ul>
          <p>Weniger wahrscheinlich passen Sie, wenn kein aktuelles oder geplantes Werbebudget vorhanden ist, wenn Sie ausschlie&szlig;lich nach einer Web-Agentur suchen oder wenn Ihr Unternehmen noch keine Ums&auml;tze erzielt. Der Deal f&uuml;r den kostenlosen <a href="/de/services/conversion-design/">Website-Neuaufbau</a> ist auf eine Paid-Media-Management-Beziehung ausgelegt &mdash; ohne diese ergibt er f&uuml;r keine Seite Sinn.</p>
          <p>Wir arbeiten mit Unternehmen in Deutschland, &Ouml;sterreich, der Schweiz, Spanien, dem Vereinigten K&ouml;nigreich und der gesamten EU.</p>

          <h2 id="portals-properties">Ein echter Neuaufbau: Portals Properties</h2>
          <p>Portals Properties ist eine Boutique-Immobilienagentur in Puerto Portals, Mallorca, spezialisiert auf Immobilienverkauf und Langzeitvermietungen f&uuml;r britische K&auml;ufer. Als sie zu uns kamen &mdash; Q4 2025 &mdash; gaben sie 6.200 &pound;/Monat f&uuml;r Google Ads aus und generierten rund 28 qualifizierte Anfragen pro Monat. Cost per qualifiziertem Lead: 221 &pound;.</p>
          <p>Die Kampagnen waren ordentlich strukturiert. Das Problem war die Website.</p>
          <p>Gebaut 2019. Core-Web-Vitals-Score: 42 auf Mobilger&auml;ten. Die Immobiliensuche erforderte vier Klicks, bevor ein Kontaktformular erschien. Das Titelbild der Startseite war ein Stockfoto. Das Anfrage-Formular hatte elf Felder, darunter drei, die dieselbe Frage auf verschiedene Weisen stellten.</p>
          <p>Wir haben die Website in acht Wochen neu aufgebaut &mdash; parallel zur &Uuml;bernahme des Ad-Accounts. Die neue Website l&auml;dt in unter 1,5 Sekunden auf Mobilger&auml;ten (Core Web Vitals: 91), zeigt auf der Startseite direkt eine Immobiliensuche und ein zweifeldiges Anfrage-Formular, ersetzt Stockfotos durch eigene Team-Aufnahmen und ein 90-Sekunden-Property-Tour-Video und zeigt echte Verkaufspreise sowie Kundenstimmen auf jeder Objektseite &mdash; weil Mallorca-Immobilienk&auml;ufer ihre Agentur genauso bewusst w&auml;hlen wie die Immobilie selbst.</p>
          <p>Nach 14 Wochen mit der neuen Website und unserem Google-Ads-Management:</p>
          <div style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.5 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d2d2d' }}>
                  <th style={{ textAlign: 'left', padding: '8px 16px 8px 0', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Kennzahl</th>
                  <th style={{ textAlign: 'right', padding: '8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Vorher</th>
                  <th style={{ textAlign: 'right', padding: '8px 0 8px 16px', fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6b6b' }}>Nachher (14 Wochen)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'Qualifizierte Leads / Monat', before: '28', after: '71 (+154 %)' },
                  { metric: 'Cost per qualifiziertem Lead', before: '£221', after: '£94' },
                  { metric: 'Google Ads ROAS', before: '1,9×', after: '4,6×' },
                  { metric: 'Core Web Vitals – Mobil', before: '42 / 100', after: '91 / 100' },
                  { metric: 'Organische Formular-Einsendungen / Monat', before: '11', after: '21' },
                ].map(row => (
                  <tr key={row.metric} style={{ borderBottom: '1px solid #1a1a1a' }}>
                    <td style={{ padding: '10px 16px 10px 0', color: '#c8c8c8' }}>{row.metric}</td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#949494' }}>{row.before}</td>
                    <td style={{ padding: '10px 0 10px 16px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#3cffd0', fontWeight: 700 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Das Werbebudget blieb unver&auml;ndert. Was sich &auml;nderte, war, wo der Traffic ankam &mdash; und was er dort vorfand.</p>

          <h2 id="what-you-keep">Was Sie behalten</h2>
          <p>Die Website geh&ouml;rt Ihnen. Uneingeschr&auml;nkt. Domain, Quellcode, Hosting-Entscheidungen, alle Assets &mdash; alles Ihres ab Tag eins. Wenn Sie das Werbeverh&auml;ltnis beenden, geht die Website mit Ihnen, intakt.</p>
          <p>Dasselbe gilt f&uuml;r Ihre Werbekonten. Ihr Google-Ads-Konto verbleibt unter Ihrer E-Mail-Adresse. Ihr Meta Business Manager geh&ouml;rt Ihnen. Wir arbeiten in beiden als Manager, nicht als Kontoinhaber. Kampagnenhistorie, Zielgruppendaten und Creative-Bibliotheken geh&ouml;ren Ihrem Unternehmen, nicht uns.</p>
          <p>Wir sprechen das so direkt an, weil das Gegenteil &mdash; Agenturen, die Ihre Konten und Websites in Eigenregie halten &mdash; keine Ausnahme ist und f&uuml;r Unternehmen, die sp&auml;ter wechseln oder nachverhandeln m&ouml;chten, ernsthafte Konsequenzen hat. Wir haben genug solcher Situationen geerbt, um den Schaden zu kennen. Wir haben es zum Grundsatz gemacht, es genau anders zu halten.</p>

          <h2 id="how-to-start">So starten Sie</h2>
          <p>Erz&auml;hlen Sie uns von Ihrem aktuellen Werbebudget, Ihrer Website und dem Ergebnis, das Sie anstreben. Das erste Gespr&auml;ch dauert 30 Minuten und geht auf uns.</p>
          <p>Wir sagen Ihnen klar, ob Ihre Situation f&uuml;r den kostenlosen Website-Aufbau passt &mdash; und wenn nicht, wie die ehrliche Alternative aussieht. Wir nehmen nicht jede Anfrage an, und wir werden Ihnen auch nichts anderes erz&auml;hlen.</p>
          <h2>Bereit f&uuml;r das Gespr&auml;ch?</h2>
          <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=free-website-design">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespr&auml;ch: 30 Minuten, auf unsere Rechnung.</p>
        </>
      ),
    },
    'google-ads-agency-mallorca': {
      title: 'Google Ads Agentur Mallorca: Was Sie prüfen sollten, bevor Sie unterschreiben',
      toc: ['Was Mallorca wirklich anders macht', 'Was eine gute Agentur leisten muss', 'Zahlen aus echten Accounts', 'Die entscheidende Frage vor Vertragsschluss'],
      prose: (<>
        <p>Google-Ads-Agenturen, die Mallorca sagen, gibt es viele. Die meisten sitzen auf dem Festland und haben den Markt noch nie von innen erlebt. Andere sitzen direkt auf der Insel, verkaufen aber dasselbe Paket: Kampagnen aufsetzen, monatliches PDF, Feedback-Call. Gleiche Struktur wie für ein Unternehmen in München.</p>
        <p>Das Problem: Mallorca ist kein München. Der Markt hat echte Besonderheiten, die nur ein Team kennt, das täglich damit arbeitet.</p>
        <h2>Was Mallorca wirklich anders macht</h2>
        <p>Drei Faktoren bestimmen, ob eine Google-Ads-Kampagne hier funktioniert oder nur läuft:</p>
        <ol>
          <li><strong>Mehrsprachigkeit als Kernaufgabe.</strong> Ihre Kunden suchen auf Deutsch, Spanisch, Englisch — manchmal dieselbe Person in derselben Entscheidungsphase. Eine Kampagne, die nur auf Deutsch aufgesetzt ist, verliert 40&ndash;60&nbsp;% der kommerziellen Suchabsicht. Die meisten Agenturen haben weder die Kapazität noch die sprachliche Kompetenz, Kampagnen in allen relevanten Sprachen sauber aufzubauen.</li>
          <li><strong>Extreme Saisonalität.</strong> Zwischen Juni und September generieren die meisten Gastronomiebetriebe und Tourismusbetriebe auf Mallorca 50&ndash;70&nbsp;% ihres Jahresumsatzes. Eine Kampagne mit gleichmäßig verteiltem Jahresbudget vernichtet Rendite in der Nebensaison. Bidding-Strategien müssen an der echten Nachfragekurve ausgerichtet sein.</li>
          <li><strong>Falsche Standard-Geo-Einstellung.</strong> Google Ads liefert standardmäßig mit &bdquo;Präsenz oder Interesse&ldquo;. Das bedeutet: Anzeigen für jeden in Deutschland, der sich jemals für Mallorca interessiert hat. Für einen lokalen Dienstleister ist das herausgeworfenes Geld. Diese Einstellung muss in der ersten Woche geändert werden. Viele Agenturen haben das noch nicht getan.</li>
        </ol>
        <h2>Was eine gute Google Ads Agentur für Mallorca leisten muss</h2>
        <p>Drei Fragen, die eine kompetente Agentur von einer mittelmäßigen trennen:</p>
        <p><strong>Fragen Sie nach dem CPC-Aufschluss nach Sprache und Monat.</strong> Wer diese Zahl nicht parat hat, verwaltet den Account — steuert ihn aber nicht.</p>
        <p><strong>Fragen Sie nach der Vergütungsstruktur.</strong> Agenturen, die einen Prozentsatz der Werbeausgaben berechnen, haben ein wirtschaftliches Interesse an mehr Budget &mdash; nicht an effizienterer Nutzung. Festpreise bringen die Interessen beider Seiten in Deckung. Nicht jede Agentur arbeitet so. Es lohnt sich, direkt zu fragen.</p>
        <p><strong>Fragen Sie, was das Conversion-Tracking abdeckt.</strong> Eine vollständige Antwort nennt: Formulare, Anrufe, Ladenbesuche (Googles Store-Visits-Conversion ist kostenlos und wird selten genutzt) und &mdash; falls ein CRM vorhanden ist &mdash; Offline-Conversions. Eine vage Antwort ist ein Warnsignal.</p>
        <h2>Zahlen aus echten Accounts, die wir auf Mallorca betreuen</h2>
        <p>Diese Werte stammen aus realen Accounts, Q1&ndash;Q2 2026:</p>
        <ul>
          <li>Durchschnittlicher CPC im Gastgewerbe Mallorca (Deutsch&nbsp;+ Englisch): 0,67&ndash;1,40&nbsp;€ je nach Saison und Match-Type</li>
          <li>Durchschnittliche Conversion-Rate bei Immobilien-Lead-Formularen: 2,8&ndash;5,1&nbsp;%</li>
          <li>Rückgang des Streuverlusts nach Wechsel auf &bdquo;Nur Präsenz&ldquo;: typischerweise 35&ndash;45&nbsp;% weniger Impressionsvolumen, Cost per Conversion im Schnitt 28&nbsp;% niedriger</li>
          <li>Mindestzeit bis die Datenbasis belastbar ist: 6&ndash;8 Wochen in einem lokalen Markt mit niedrigem Suchvolumen</li>
        </ul>
        <h2>Die entscheidende Frage vor Vertragsschluss</h2>
        <p>Bitten Sie die Agentur, konkret zu erklären, wie sie eine Kampagne für Ihr Kundenprofil aufbauen würde. Nicht allgemein. Für Ihren spezifischen Kundentyp, in Ihrer Region, in Ihren Sprachen. Wie wir das für Unternehmen mit deutschsprachigen Kunden auf der Insel und in Deutschland angehen, steht auf der Seite unserer <a href="/de/marketing-agentur-mallorca/">Marketing-Agentur auf Mallorca</a>.</p>
        <p>Wenn die Antwort vage bleibt &mdash; &bdquo;wir richten Google Ads ein und optimieren laufend&ldquo; &mdash; dann haben Sie Ihre Antwort.</p>
        <p>Weiterführende Lektüre: unser <a href="/de/services/google-ads/">Google Ads Service</a>, unser <a href="/de/blog/google-ads-mallorca/">Targeting-Leitfaden für Mallorca</a> und die <a href="/de/blog/how-to-advertise-business-mallorca/">vollständige Anleitung zur digitalen Werbung auf Mallorca</a>.</p>
        <h2>Brauchen Sie dabei Unterstützung?</h2>
        <p>Falls Ihnen das oben Genannte bekannt vorkommt, <a href="/de/contact/?topic=google-ads-agency-mallorca">schildern Sie uns kurz Ihre Situation</a> und wir melden uns innerhalb eines Werktages. Das erste Gespräch: 30 Minuten, auf unsere Rechnung.</p>
      </>),
    },
  } as Record<string, LocalizedBlogDetail>,
}

export type DeTranslations = typeof de
