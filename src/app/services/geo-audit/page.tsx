import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import FaqList from '@/components/FaqList'
import { breadcrumb, serviceSchema, faqPage } from '@/lib/schema'
import { siteAlternates } from '@/lib/hreflang'

export const metadata: Metadata = {
  title: 'GEO Audit — Free AI Search Visibility Audit | pmax',
  description: 'Free GEO audit: what ChatGPT, Perplexity, Gemini and Google AI Overviews say about your brand. Five layers, a written report and a 30-minute results call.',
  alternates: siteAlternates('/services/geo-audit/'),
  openGraph: {
    type: 'website',
    siteName: 'pmax',
    title: 'GEO Audit Services | pmax',
    description: 'Find out what ChatGPT, Perplexity, Gemini and Google’s AI Overviews say about your brand, whether it’s accurate, and what to fix first.',
    url: 'https://pmax.online/services/geo-audit/',
    images: [{ url: '/og/geo-audit.webp', width: 1200, height: 630, alt: 'pmax GEO Audit — crunchjunkie AI visibility report showing score 93 for pmax.online across crawler access, content accessibility, structured data and technical SEO' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@pmaxonline',
    title: 'GEO Audit Services | pmax',
    description: 'Find out what ChatGPT, Perplexity, Gemini and Google’s AI Overviews say about your brand, whether it’s accurate, and what to fix first.',
    images: ['/og/geo-audit.webp'],
  },
}

const faqs = [
  {
    q: 'What is included in a pmax GEO audit?',
    a: "Five layers: AI crawlability (can AI bots reach your pages), content citability (are your key facts quotable), entity coverage (are you described consistently across the web), AI representation (what ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews say about you) and competitive positioning (who gets named where you don't). You get a written report with an accuracy log, a source map and a prioritised fix list, plus a 30-minute results call.",
  },
  {
    q: 'How is a GEO audit different from an SEO audit?',
    a: "An SEO audit checks whether search engines can find, understand and rank your pages. A GEO audit checks what AI platforms believe about your brand, where they got it and whether it is true. The foundations overlap, but a technically clean site can still be described wrongly or not at all, because AI models build answers from sources they find credible, not from rankings.",
  },
  {
    q: 'How long does a GEO audit take?',
    a: 'Five to seven working days from the point we have your domain and your list of customer questions. The written report and the 30-minute results call follow within the same week.',
  },
  {
    q: 'Is the initial GEO audit really free?',
    a: "Yes. The initial audit, including the written report and the results call, costs nothing and comes with no obligation and no sales pitch. We run it with CrunchJunkie, the AI citation tracking platform we use for all AI visibility work. Our founder, Philipp Enders, co-founded it.",
  },
  {
    q: 'What do you need from us to run the audit?',
    a: "Your domain and the five to ten questions you think your customers ask before they buy. Everything else we source ourselves. Competitors you lose deals to and the languages you sell in are useful too.",
  },
  {
    q: 'Which AI engines does the audit cover?',
    a: "ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews, the same engines we track for every AI visibility client. CrunchJunkie also covers Google AI Mode, Microsoft Copilot, Grok, Meta AI and DeepSeek, and we add those where your buyers use them.",
  },
  {
    q: 'What happens after the audit? Do I need a retainer?',
    a: "No. You can take the report in-house; it is written so your team can work through it without us. If you want us to do the work, that is our AI search visibility programme: a flat monthly fee agreed up front, typically €1,500–€5,000 a month, with tracking included and the audit as the baseline. The minimum term is three months, then monthly.",
  },
  {
    q: 'Is a GEO audit right for an early-stage brand?',
    a: "It depends. With very little web presence, the audit will only confirm that AI says nothing about you; build the site and a basic third-party footprint first. With an established presence you've never checked, it's usually revealing. We'll tell you honestly at the outset.",
  },
]

const pageUrl = 'https://pmax.online/services/geo-audit/'

const jsonLd = [
  breadcrumb([
    { name: 'Home', url: 'https://pmax.online/' },
    { name: 'Services', url: 'https://pmax.online/services/' },
    { name: 'GEO Audit', url: pageUrl },
  ]),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'GEO Audit',
    description: 'pmax GEO audits show how AI platforms represent your brand: what ChatGPT, Perplexity, Gemini, Claude and Google’s AI Overviews say about you, which sources they draw on, where competitors appear instead of you, and what to fix first.',
    url: pageUrl,
    serviceType: 'Generative Engine Optimisation Audit',
    provider: { '@id': 'https://pmax.online/#org' },
    image: 'https://pmax.online/og/geo-audit.webp',
    areaServed: [
      { '@type': 'Place', name: 'Mallorca' },
      { '@type': 'Country', name: 'Spain' },
      { '@type': 'AdministrativeArea', name: 'European Union' },
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://pmax.online/contact/?topic=geo-audit',
      servicePhone: '+34871242160',
    },
    offers: {
      '@type': 'Offer',
      name: 'Free initial GEO audit',
      price: '0',
      priceCurrency: 'EUR',
      description: 'Free initial GEO audit across five layers, with a written report and a 30-minute results call. No obligation.',
    },
  },
  faqPage(faqs),
]

const stats = [
  { num: '51%', label: 'of consumers say their research habits have changed because of generative AI — Gartner' },
  { num: '5', label: 'layers checked, from crawler access to competitor positioning' },
  { num: '5–7', label: 'working days, from your question list to the written report' },
  { num: '€0', label: 'for the initial audit, including a 30-minute results call' },
]

export default function GeoAuditPage() {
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
              <span>GEO Audit</span>
            </nav>
            <span className="page-intro-eyebrow">GEO &middot; SEO &middot; AI Search</span>
            <h1 className="page-intro-title">
              GEO Audit.
            </h1>
            <p className="page-intro-deck">
              Find out what ChatGPT, Perplexity, Gemini and Google&rsquo;s AI Overviews say about your brand, whether any of it is accurate, and what to fix first.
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
                <div className="section-head-kicker">The audit</div>
                <h2 className="section-head-title">What we&nbsp;do.</h2>
              </div>
            </header>
            <div className="prose">

              <h2>What a GEO audit is</h2>
              <p>
                A GEO audit is a structured review of how AI platforms represent your brand. Not what your website says about you, but what <em>ChatGPT, Perplexity, Gemini, Claude and Google&rsquo;s AI Overviews</em> say when a buyer asks about you or your category. The two are often further apart than brands expect, and the most common surprise isn&rsquo;t that AI gets something wrong. It&rsquo;s that AI says nothing at all.
              </p>
              <p>
                An SEO audit asks whether search engines can find and rank your pages. A GEO audit asks what AI platforms believe about your brand, where they got it, and whether it&rsquo;s true. AI models don&rsquo;t rank pages; they build answers from sources they judge credible. If too few of those describe you, a technically clean site still won&rsquo;t be in the answer.
              </p>
              <p>
                This matters because buyers have started asking. <a href="https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search" target="_blank" rel="noopener noreferrer">Research from Gartner finds 51% of consumers say their research habits have changed because of generative AI</a>. The audit shows what they hear when they ask about you.
              </p>

              <h2>Who it&rsquo;s for</h2>
              <p>
                The audit is most useful where buyers research before they buy: B2B software and professional services, real estate, hospitality, healthcare, solar and other considered purchases. Good moments to run one:
              </p>
              <ul>
                <li><strong>Before you spend money on AI visibility work</strong>, so the plan starts from a baseline rather than a guess.</li>
                <li><strong>After a rebrand, a move into a new market or a major new service.</strong> AI answers reflect the web as it was, and old facts linger.</li>
                <li><strong>When you sell in more than one language.</strong> We work in English, German and Spanish, and a brand can be well described in one language and missing in another.</li>
              </ul>

              <h2>How it starts</h2>
              <p>
                We need two things from you: your domain, and the five to ten questions you think your customers ask before they buy. Everything else we source ourselves. If you know which competitors you lose deals to, tell us; if not, the audit will show who the AI names instead.
              </p>
              <p>
                The audit takes five to seven working days from the point we have both. The written report and the results call follow within the same week.
              </p>

              <h2>What we check: five layers</h2>

              <h3>1. AI crawlability</h3>
              <p>
                Can AI bots actually reach your content? We check <code>robots.txt</code> for the retrieval bots that fetch pages for live answers (<code>OAI-SearchBot</code>, <code>PerplexityBot</code>, <code>Claude-SearchBot</code>), the fetchers triggered when a user asks about a page (<code>ChatGPT-User</code>, <code>Claude-User</code>) and the training crawlers (<code>GPTBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>). Then we check what <code>robots.txt</code> doesn&rsquo;t show: firewall and bot-management rules, which can block AI crawlers without the marketing team knowing. So we request your key pages with each bot&rsquo;s user agent instead of only reading the file.
              </p>

              <h3>2. Content citability</h3>
              <p>
                AI models quote what is quotable. &ldquo;A leading agency for innovative solutions&rdquo; never makes it into an answer; &ldquo;a performance marketing agency in Calvi&agrave;, Mallorca, founded in 2023&rdquo; can. We look for a clear definitional paragraph on each core service page, specific claims that can be checked, FAQ content that answers real questions, and brand facts that read the same on every page. We also check whether critical content only appears after JavaScript runs; many AI crawlers don&rsquo;t execute it, so that content doesn&rsquo;t exist for them.
              </p>

              <h3>3. Entity coverage</h3>
              <p>
                An entity is something AI models can identify and reason about: your company, your founder, your products. We check your schema.org markup (Organization or LocalBusiness, Service, FAQPage, Person), whether your name, address and phone number match across Google Business Profile and directories, and how you appear in the third-party sources AI engines cite in your category: LinkedIn, Wikidata, Crunchbase, review platforms and trade publications. Contradictions between them, such as two founding years, are where wrong answers start. We list each one and where it lives.
              </p>

              <h3>4. AI representation</h3>
              <p>
                The layer most brands skip. From your questions we build a structured prompt set and run it across ChatGPT, Perplexity, Gemini, Claude and Google&rsquo;s AI Overviews: your brand name on its own, category queries (&ldquo;best [service] in [location]&rdquo;), comparisons with named competitors, and the problem-first questions buyers ask before they know any brand names. For every answer we record whether you appear, how you&rsquo;re described, which facts are stated, which sources are cited, and what&rsquo;s wrong.
              </p>
              <p>
                The usual findings: a wrong founding date or location, a description that mixes you up with a similarly named company, capabilities attributed to you that belong to someone else, or no mention at all.
              </p>

              <h3>5. Competitive positioning</h3>
              <p>
                Who gets named where you don&rsquo;t, in what context and with what tone? Which third-party sources carry the most weight in your category? This shows how AI engines see your market, and where building evidence will pay off first. It&rsquo;s usually the finding that lands hardest.
              </p>

              <h2>How we measure</h2>
              <p>
                We use <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, an AI citation tracking platform, for both the site check and the AI answers. In the interest of full disclosure: our founder, Philipp Enders, co-founded it.
              </p>
              <p>
                The site check runs through CrunchJunkie&rsquo;s GEO audit. It scores a site from 0 to 100 across five categories, weighted by how strong the evidence is that each affects citations: AI crawler access (30), content accessibility (30), structured data (20), technical SEO hygiene (15) and <code>llms.txt</code> (5). We run the same audit on pmax.online. A score is a starting point, not a verdict, so we check each finding by hand before it goes into your report.
              </p>
              <p>
                The AI answers need more care, because they are non-deterministic: ask the same question twice and you can get different brands. So:
              </p>
              <ul>
                <li><strong>Repeated runs, with the sample size shown.</strong> Every percentage comes with the number of answers behind it. A figure from a handful of answers is a hint, not a result.</li>
                <li><strong>Mentions and citations kept apart.</strong> Being named in the answer and being linked as a source have different causes and different fixes.</li>
                <li><strong>Dated and repeatable.</strong> Every prompt, engine and date is recorded, so the audit can be run again later against the same baseline.</li>
              </ul>

              <h2>What you get</h2>
              <ul>
                <li><strong>A written report</strong> with findings for each of the five layers, in plain language your developers and marketers can both act on.</li>
                <li><strong>An accuracy log:</strong> what each engine says about you, which facts are wrong, and where the wrong version most likely comes from.</li>
                <li><strong>A source map:</strong> the pages and platforms AI engines draw on for your brand and your category, including the ones that cite competitors and not you.</li>
                <li><strong>A prioritised fix list.</strong> Each item has an owner (developer, content team or PR) and an evidence label: backed by published research, documented by the platform itself, an emerging convention, or a sensible heuristic. You decide where to spend effort knowing which is which.</li>
                <li><strong>An honest view of timing.</strong> A blocked crawler or missing markup can be fixed quickly. Changing what models say about you through third-party evidence takes much longer, and how long depends on your current authority base.</li>
                <li><strong>A 30-minute results call</strong> to walk through the findings and answer questions.</li>
              </ul>

              <h2>What happens after the audit</h2>
              <p>The baseline is yours whatever you decide. There are three sensible next steps:</p>
              <ul>
                <li><strong>Take it in-house.</strong> The report is written so your team can work through it without us.</li>
                <li><strong>Work with us on the fixes.</strong> That&rsquo;s our <a href="/services/ai-visibility/">AI search visibility</a> programme: foundations, evidence AI engines trust, and monthly tracking against the audit baseline. A flat monthly fee agreed up front, typically &euro;1,500&ndash;&euro;5,000 a month depending on languages, prompts, engines and the amount of content and PR work. Tracking is included. Minimum term three months, then monthly.</li>
                <li><strong>Go wider.</strong> If the gap is reputation and authority more than anything technical, the PR, executive visibility and reputation work sits in <a href="/services/visibility-engineering/">Visibility Engineering</a>.</li>
              </ul>
              <p>
                Models update and citation behaviour shifts, so one audit is a snapshot. As a rule of thumb: a thorough audit quarterly, a lighter check of AI answers monthly.
              </p>

              <h2>When a GEO audit isn&rsquo;t the right step</h2>
              <ul>
                <li><strong>You have very little web presence yet.</strong> The audit would only confirm that AI says nothing about you. Build the site and a basic third-party footprint first. We&rsquo;ll tell you at the outset if that&rsquo;s where you are.</li>
                <li><strong>Your buyers don&rsquo;t research.</strong> For impulse or low-price purchases, paid channels usually do more for the same money.</li>
                <li><strong>You need enquiries in the next few weeks.</strong> <a href="/services/google-ads/">Google Ads</a> can produce leads within days. Neither the audit nor the fixes after it can.</li>
                <li><strong>You want a guaranteed placement.</strong> No audit and no agency can make ChatGPT recommend you. What the audit shows is what&rsquo;s in your control.</li>
              </ul>

              <h2>Want to check for yourself first?</h2>
              <p>
                Our guide <a href="/blog/what-is-a-geo-audit/">what a GEO audit is and how to run one</a> has the full checklist. For engine-specific fixes, see <a href="/blog/perplexity-visibility/">how to improve your Perplexity visibility</a> and <a href="/blog/how-to-get-mentioned-by-chatgpt/">how to get cited by ChatGPT, Perplexity and Gemini</a>. For the discipline as a whole, read <a href="/blog/what-is-generative-engine-optimisation/">what generative engine optimisation is</a>, and before paying for any tracking tool, ours included, <a href="/blog/ai-visibility-tracking-tools-2026/">what to check before you sign up</a>.
              </p>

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
              <h2 className="promo-headline">Find out where you stand.</h2>
              <p className="promo-deck">
                Send us your domain and the questions your buyers ask. Within five to seven working days you get a written report and a 30-minute call: what AI says about you, which sources it draws on, and where competitors are named instead of you. No obligation.
              </p>
            </div>
            <Link href="/contact/?topic=geo-audit" className="btn-primary" style={{ whiteSpace: 'nowrap', fontSize: 13, padding: '14px 22px' }}>
              Request free audit <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
