import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import { breadcrumb, serviceSchema, faqPage } from '@/lib/schema'
import { siteAlternates } from '@/lib/hreflang'

export const metadata: Metadata = {
  title: 'Visibility Engineering: SEO, GEO & Digital PR | pmax',
  description: 'SEO, AI search visibility (GEO), digital PR and reputation run as one plan, with one backlog and one monthly report. Flat fee, €1,500–€5,000 a month.',
  alternates: siteAlternates('/services/visibility-engineering/'),
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'Visibility Engineering: found, trusted and chosen in Google and AI search',
    description: 'SEO, AI search visibility (GEO), digital PR and reputation, run as one plan by one team, so the brand Google ranks, AI engines describe and buyers check is the same brand.',
    url: 'https://pmax.online/services/visibility-engineering/',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'pmax — Visibility Engineering' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'Visibility Engineering: found, trusted and chosen in Google and AI search',
    description: 'SEO, AI search visibility (GEO), digital PR and reputation, run as one plan by one team, so the brand Google ranks, AI engines describe and buyers check is the same brand.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'What is Visibility Engineering?',
    a: "pmax's programme that runs SEO, AI search visibility (GEO), digital PR and reputation management as one plan, with one backlog and one monthly report. Paid search, paid social and tracking join in where they serve the same goal, so the brand Google ranks, AI engines describe and buyers check up on is the same, well-evidenced brand.",
  },
  {
    q: 'How is it different from buying SEO, GEO and PR separately?',
    a: "One set of brand facts is used everywhere, PR is aimed at the sources AI engines and Google rely on in your category, paid data feeds organic decisions, and one report shows all channels next to your enquiries. If your gap is in one place only, buy that one service; we'll tell you so.",
  },
  {
    q: 'Is pmax a generative engine optimisation agency?',
    a: "Yes. GEO is available on its own as our AI search visibility service and is part of every Visibility Engineering programme. Visibility Engineering adds digital PR, executive visibility and reputation work, and coordinates SEO and paid media around the same plan.",
  },
  {
    q: "Do I still need SEO if I'm investing in GEO?",
    a: "Yes. Google's AI Overviews and Gemini draw on Google's own index, and AI engines cite many of the same credible, well-structured sources that rank in search. Dropping SEO to focus on GEO usually weakens both.",
  },
  {
    q: 'How do you measure results?',
    a: "AI answers are tracked with CrunchJunkie, an AI citation tracking platform our founder, Philipp Enders, co-founded: ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews for every client, plus Google AI Mode, Microsoft Copilot, Grok, Meta AI and DeepSeek where your buyers use them, with the number of answers behind every percentage. Search Console and your analytics cover the rest, all in one monthly report.",
  },
  {
    q: 'Does Visibility Engineering include Google Ads and paid social?',
    a: "Where they serve the same goal, yes, inside the same plan, and the fee reflects that scope. Ad budgets are paid to Google or Meta from your own accounts; we never charge a percentage of spend. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner.",
  },
  {
    q: 'How much does Visibility Engineering cost?',
    a: 'A flat monthly fee agreed up front, typically €1,500–€5,000 a month, depending on the disciplines in scope, the number of languages and markets, and the amount of content and PR work. AI visibility tracking is included. The minimum term is three months, then monthly.',
  },
  {
    q: 'How long does it take, and can you guarantee results?',
    a: "We don't promise a timeline or a placement. Technical fixes and corrected facts can show sooner; earning coverage and changing what AI models say about you takes longer, and longer still in competitive categories. Nobody can guarantee press coverage or an AI recommendation. We fix what's in your control and report the trend honestly every month.",
  },
]

const pageUrl = 'https://pmax.online/services/visibility-engineering/'

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Services', url: 'https://pmax.online/services/' },
    { name: 'Visibility Engineering', url: pageUrl },
  ]),
  serviceSchema({
    name: 'Visibility Engineering',
    description: 'Visibility Engineering by pmax runs SEO, AI search visibility (GEO), digital PR and reputation management as one plan, with paid media and tracking where they serve the same goal, so brands are found, trusted and chosen across Google and AI search.',
    url: pageUrl,
    serviceType: 'Visibility Engineering',
  }),
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://pmax.online/#service-ai-search',
        name: 'AI Search & Discovery Optimisation',
        serviceType: 'Generative Engine Optimisation (GEO)',
        provider: { '@id': 'https://pmax.online/#org' },
        description: "pmax improves how AI platforms find, describe and recommend brands: crawler access, entity facts, structured data and third-party evidence, tracked per engine across ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews.",
        areaServed: 'Worldwide',
      },
      {
        '@type': 'Service',
        '@id': 'https://pmax.online/#service-brand-authority',
        name: 'Brand Authority & Online Reputation Management',
        serviceType: 'Online Reputation Management',
        provider: { '@id': 'https://pmax.online/#org' },
        description: 'Digital PR aimed at the sources AI engines and Google cite in a category, corrected brand facts across directories and profiles, executive visibility for named experts, and review management on the platforms buyers read.',
        areaServed: 'Worldwide',
      },
      {
        '@type': 'Service',
        '@id': 'https://pmax.online/#service-search-authority-choice',
        name: 'Integrated SEO, GEO & Digital PR Programme',
        serviceType: 'Integrated SEO, GEO & Digital PR Programme',
        provider: { '@id': 'https://pmax.online/#org' },
        description: "pmax's flagship retained programme: SEO, GEO, digital PR, reputation management and, where in scope, paid search and paid social, run with one backlog and one monthly report. Flat monthly fee; minimum term three months, then monthly.",
        areaServed: 'Worldwide',
      },
    ],
  },
  faqPage(faqs),
]

const stats = [
  { num: '51%', label: 'of consumers say their research habits have changed because of generative AI — Gartner' },
  { num: '+52%', label: 'paid search conversions alongside +31% organic impressions — B2B energy utility, one search programme' },
  { num: '+184%', label: 'showroom visits across Luxaflex’s 60+ franchisees, with ads, pages and showrooms telling one story' },
  { num: '1', label: 'plan, backlog and monthly report across Google, AI search, PR and paid' },
]

export default function VisibilityEngineeringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main">

        {/* PAGE INTRO */}
        <section className="page-intro">
          <div className="container">
            <nav className="page-intro-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep">/</span>
              <Link href="/services">Services</Link><span className="sep">/</span>
              <span>Visibility Engineering</span>
            </nav>
            <span className="page-intro-eyebrow">SEO &middot; GEO &middot; Digital PR &middot; Reputation</span>
            <h1 className="page-intro-title">
              Visibility <br />Engineering.
            </h1>
            <p className="page-intro-deck">
              SEO, AI search visibility, digital PR and reputation work, run as one plan by one team, so the brand Google ranks, AI engines describe and buyers check up on is the same brand. Paid media and tracking join in where they serve the same goal.
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="container" style={{ padding: '48px 0' }}>
          <ul className="stats reveal-stagger" style={{ listStyle: 'none', padding: 0 }}>
            {stats.map(({ num, label }) => (
              <li key={label} className="stat">
                <span className="stat-num">{num}</span>
                <span className="stat-label">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* PROSE */}
        <section className="section">
          <div className="container">
            <header className="section-head reveal">
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">The programme</div>
                <h2 className="section-head-title">What we&nbsp;do.</h2>
              </div>
            </header>
            <div className="prose">

              <h2>What Visibility Engineering is</h2>
              <p>
                Visibility Engineering runs the work that decides whether a brand is found, trusted and chosen as one programme instead of four: SEO, AI search visibility (GEO), digital PR and reputation management. Where paid media or tracking serve the same goal, they run inside the same plan.
              </p>
              <p>
                The reason is how buyers research now. A buyer searches on Google, asks ChatGPT to compare three suppliers, reads reviews, looks up the founder on LinkedIn, and only then gets in touch. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Research from Gartner finds 51% of consumers say their research habits have changed because of generative AI</a>.
              </p>
              <p>
                Each touchpoint draws on the same evidence: your website, what others publish about you, your reviews and the profiles that describe your company. Google ranks pages, AI engines build answers from sources they judge credible, and buyers form a view from all of it. If that evidence is thin or contradicts itself, no single channel can make up for it.
              </p>

              <h2>What it combines</h2>
              <p>Each discipline has its own page with the method in full. Here&rsquo;s what each one contributes:</p>
              <ul>
                <li><strong><a href="/services/seo/">SEO</a>:</strong> the technical base, content that answers buyer questions, language versions set up properly. Google&rsquo;s AI Overviews and Gemini draw on Google&rsquo;s index, so this is the floor.</li>
                <li><strong><a href="/services/ai-visibility/">AI search visibility (GEO)</a>:</strong> crawler access, entity facts and structured data, and a fixed set of buyer questions tracked per engine. It starts with our free <a href="/services/geo-audit/">GEO audit</a>.</li>
                <li><strong>Digital PR and executive visibility:</strong> described below, because it has no page of its own.</li>
                <li><strong>Reputation management:</strong> also below.</li>
                <li><strong><a href="/services/google-ads/">Google Ads</a> and <a href="/services/paid-social/">paid social</a>, where they help:</strong> enquiries while authority builds, tests of which messages convert, and proof such as case studies put in front of the right buyers.</li>
                <li><strong><a href="/services/analytics/">Analytics and tracking</a>:</strong> so enquiries and revenue can be traced back to the work.</li>
              </ul>
              <p>Not every client needs every part. The scope is set after the audit.</p>

              <h2>Digital PR and executive visibility</h2>
              <p>
                Google and AI engines both lean on what others say about you, so PR here is aimed at specific sources, not at reach for its own sake.
              </p>
              <ul>
                <li><strong>Start from the source map.</strong> Tracking shows which publications, directories, review sites and forums the engines cite for your buyers&rsquo; questions, including those that name competitors and not you. Those are the targets.</li>
                <li><strong>Correct what&rsquo;s already out there.</strong> Old addresses, wrong founding years and outdated descriptions on directories, Wikidata, Crunchbase, LinkedIn and review platforms. Contradictions between sources are where wrong AI answers start.</li>
                <li><strong>Give editors something worth using.</strong> Your own data, expert commentary and case studies with checkable numbers, offered to the trade publications in your category, in the languages you sell in.</li>
                <li><strong>Make your experts visible.</strong> Named authors with author pages and Person markup, LinkedIn profiles that match the website, bylines or talks where they fit. Buyers check people, and AI engines weigh who is behind a claim.</li>
              </ul>
              <p>We don&rsquo;t buy links or placements, and we don&rsquo;t promise coverage. No honest agency can.</p>

              <h2>Reputation management</h2>
              <p>Reviews and ratings are evidence too, for buyers and for the engines that summarise them.</p>
              <ul>
                <li><strong>The platforms that matter:</strong> Google Business Profile for anything local, plus the review sites your buyers read and AI engines cite.</li>
                <li><strong>A steady way to ask for reviews</strong>, built into your process rather than run as a one-off campaign.</li>
                <li><strong>A reply to every review,</strong> good or bad, in the language it was written in.</li>
                <li><strong>A watch on the answers.</strong> The accuracy log records what each AI engine says about you: wrong prices, services you don&rsquo;t offer, a mix-up with a similarly named company. Each error is traced to its likely source and fixed there.</li>
              </ul>

              <h2>How it differs from buying the services separately</h2>
              <p>
                Buying SEO, GEO, PR and ads from four providers works if someone on your side has time to coordinate them. What changes when they run as one:
              </p>
              <ul>
                <li><strong>One set of brand facts.</strong> What you do, where, for whom and since when, written once and used on the website, in structured data, directory profiles, press material and ads. Ours is &ldquo;a performance marketing agency in Calvi&agrave;, Mallorca, founded in 2023&rdquo;: short, checkable, easy for an AI engine to quote.</li>
                <li><strong>PR aimed where it counts for search.</strong> Coverage is chosen for the sources the engines cite and Google trusts in your category.</li>
                <li><strong>Paid data informs organic.</strong> For <a href="/cases/ledxpress/">LEDXpress</a> the Google Ads account was our test bed for SEO: paid showed which keywords converted, organic built on the winners. Monthly revenue grew 365% in eight months.</li>
                <li><strong>One backlog.</strong> Technical fixes, content, PR and ads prioritised against each other, each item with an owner and a label for how strong its evidence is.</li>
                <li><strong>One report.</strong> All channels side by side with enquiries, so overlap is visible, not counted twice. For a <a href="/cases/energy-utility/">B2B energy utility</a>, running organic and paid search as one showed an overlap of at least 5% at the conversion layer; organic impressions rose 31% and paid search conversions 52%.</li>
              </ul>
              <p>
                If your gap is in one place only, say an ads account or tracking that doesn&rsquo;t count enquiries, buy that service on its own. We&rsquo;ll tell you on the first call.
              </p>

              <h2>Who it&rsquo;s for</h2>
              <ul>
                <li><strong>Brands whose buyers research before they buy</strong> and build a shortlist from what others say: B2B software and professional services, real estate, hospitality, healthcare, solar and other considered purchases.</li>
                <li><strong>Brands selling in more than one language.</strong> We work in English, German and Spanish, and a brand can be well described in one language and missing or wrong in another.</li>
                <li><strong>Businesses whose people are part of the product:</strong> founders, partners and specialists whose reputation buyers check before they get in touch.</li>
                <li><strong>Multi-location and franchise businesses</strong>, where every location has to tell the same story. Local paid search across <a href="/cases/luxaflex/">Luxaflex&rsquo;s</a> network of 60+ franchisees worked because ad, landing page, showroom stock and phone team said the same thing; showroom visits rose 184%.</li>
                <li><strong>Brands after a rebrand, a merger or a move into a new market</strong>, where old facts linger in search results and AI answers.</li>
              </ul>

              <h2>Who it&rsquo;s not for</h2>
              <ul>
                <li><strong>You need enquiries in the next few weeks.</strong> <a href="/services/google-ads/">Google Ads</a> can produce leads within days. Authority and AI answers can&rsquo;t.</li>
                <li><strong>You have very little web presence yet.</strong> AI engines can&rsquo;t cite what doesn&rsquo;t exist. Build the site and a basic footprint first; the GEO audit will tell you if that&rsquo;s where you are.</li>
                <li><strong>Nobody on your side has time.</strong> PR needs input from your experts and someone who can approve quotes and website changes. In large organisations sign-off is often the real constraint, as it was for the energy utility above.</li>
                <li><strong>You want guaranteed coverage or a guaranteed AI recommendation.</strong> Nobody honest can sell either.</li>
              </ul>

              <h2>How an engagement runs</h2>
              <ol>
                <li><strong>Free audit as the baseline.</strong> Most clients start with our <a href="/services/geo-audit/">GEO audit</a>: what AI platforms say about you, which sources they draw on, and where competitors appear instead of you.</li>
                <li><strong>Listening phase.</strong> We talk to the people who sell, run the website and could speak for you as experts, and collect the questions buyers ask. That gives the question set we track and your brand fact sheet.</li>
                <li><strong>Written plan, fixed scope.</strong> Which disciplines, languages and markets, which sources and publications we aim at, and what happens first.</li>
                <li><strong>Foundations first.</strong> Tracking that counts real enquiries, crawler access, structured data, brand facts corrected across the web. Unglamorous, and everything else depends on it.</li>
                <li><strong>Evidence, month after month.</strong> Content, PR, reviews and expert visibility, plus paid media if in scope, re-prioritised each month against what tracking shows.</li>
                <li><strong>Quarterly strategy review</strong> with your team, tied back to enquiries and revenue.</li>
              </ol>

              <h2>What we report</h2>
              <p>One report a month, covering:</p>
              <ul>
                <li><strong>AI visibility per engine:</strong> share of voice with the number of answers behind every percentage, citations and mentions kept apart, Follow-up Survival (still recommended after the buyer&rsquo;s follow-up?), competitors on the same questions, and the accuracy log of what each engine gets wrong. We track ChatGPT, Perplexity, Gemini, Claude and Google&rsquo;s AI Overviews for every client, and add Google AI Mode, Microsoft Copilot, Grok, Meta AI and DeepSeek where your buyers use them.</li>
                                <li><strong>Organic search:</strong> clicks, impressions and positions from Search Console, brand and non-brand reported separately.</li>
                <li><strong>Authority:</strong> coverage, mentions and links earned, profiles corrected, and reviews and ratings on the platforms in scope.</li>
                <li><strong>Paid media</strong>, if in scope: spend, enquiries and cost per enquiry.</li>
                <li><strong>Enquiries and revenue by source</strong>, including AI-referred traffic from your analytics.</li>
                <li><strong>The live backlog</strong>, with status and owner for every item.</li>
              </ul>
              <p>
                We track AI answers with <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, an AI citation tracking platform. In the interest of full disclosure: our founder, Philipp Enders, co-founded it. Tracking is included, and we track pmax.online the same way.
              </p>
              <p>
                Rankings get less weight than you might expect: Google reworks results for each person by language, location and history, so one reported position isn&rsquo;t what every buyer sees. See <a href="/blog/google-ranking-not-what-customers-see/">your Google ranking is not what your customer sees</a>.
              </p>

              <h2>How long it takes</h2>
              <p>
                It depends on your category and the authority you start with, so we don&rsquo;t promise a timeline. Technical fixes and corrected facts can show sooner, especially in retrieval-first engines like Perplexity; earning coverage and changing what AI models say takes longer. We read the trend across months and give you an honest view for your category on the first call.
              </p>

              <h2>What it costs</h2>
              <p>
                A flat monthly fee, agreed up front and based on scope: which disciplines, how many languages and markets, and how much content and PR work. Typical retainers run &euro;1,500&ndash;&euro;5,000 a month. AI visibility tracking is included. Where paid media is in scope, ad budgets are paid to Google or Meta from your own accounts, and we never charge a percentage of spend. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. Minimum term: three months, then monthly. <a href="/blog/agency-pricing-honest/">Why we price this way</a>.
              </p>

              <h2>Further reading</h2>
              <ul>
                <li><a href="/blog/what-is-generative-engine-optimisation/">What generative engine optimisation is</a></li>
                <li><a href="/blog/how-to-get-mentioned-by-chatgpt/">How to get cited by ChatGPT, Perplexity and Gemini</a></li>
                <li><a href="/blog/perplexity-visibility/">How to improve your Perplexity visibility</a></li>
                <li><a href="/blog/what-is-a-geo-audit/">What a GEO audit is and how to run one yourself</a></li>
                <li><a href="/blog/ai-visibility-tracking-tools-2026/">AI visibility tracking: what to check before you pay for a tool</a></li>
                <li><a href="/blog/performance-marketing-agency-vs-in-house/">Agency or in-house team: our honest view</a></li>
              </ul>

            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" aria-labelledby="faq-h">
          <div className="container">
            <header className="section-head reveal" style={{ marginBottom: 24 }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div className="section-head-kicker">FAQ</div>
                <h2 className="section-head-title" id="faq-h">Questions, answered.</h2>
              </div>
            </header>
            <FaqList items={faqs} />
          </div>
        </section>

        {/* PROMO */}
        <section className="container" style={{ padding: '24px 0 96px' }}>
          <div className="promo reveal">
            <div>
              <span className="promo-eyebrow">Start with a free audit</span>
              <h2 className="promo-headline">See where your brand stands today.</h2>
              <p className="promo-deck">
                Send us your domain and the questions your buyers ask. You get the free GEO audit as a baseline: what AI says about you, which sources it draws on and where competitors appear instead. We&apos;ll also tell you, straight, which parts of Visibility Engineering you&apos;d actually need. No obligation.
              </p>
            </div>
            <Link href="/contact/?topic=visibility-engineering" className="btn-primary" style={{ whiteSpace: 'nowrap', fontSize: 13, padding: '14px 22px' }}>
              Request audit <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
