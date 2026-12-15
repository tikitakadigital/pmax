export interface Service {
  slug: string
  num: string
  badge?: string
  title: string
  deck: string
  longDeck?: string
  tags: string[]
  variant: string
  featured?: boolean
  metaTitle?: string
  metaDesc?: string
}

export const services: Service[] = [
  {
    slug: 'ai-visibility',
    num: '01',
    badge: 'New for 2026',
    title: 'AI search visibility (GEO)',
    deck: 'When buyers ask ChatGPT, Perplexity, Gemini, Claude or Google\'s AI Overviews for a recommendation, we work to make your brand part of the answer. Crawler access, entity facts and evidence AI engines trust, measured per engine.',
    longDeck: 'Generative Engine Optimisation (GEO) is the practice of making your brand appear in AI-generated answers. We audit your entity graph, build out your schema, create citation-worthy content, and track how often AI tools recommend you.',
    tags: ['Entities', 'Schema', 'llms.txt', 'Citation tracking'],
    variant: 'is-mint',
    featured: true,
    metaTitle: 'AI Search Visibility & GEO | pmax Mallorca',
    metaDesc: 'Get your brand cited by ChatGPT, Perplexity and Google AI Overviews. pmax builds the technical and content foundations that make AI tools recommend you.',
  },
  {
    slug: 'google-ads',
    num: '02',
    title: 'Google Ads & Performance Max',
    deck: 'Search, Shopping, Performance Max, Demand Gen and YouTube. First we make sure Google counts real customers, then we rebuild the structure, then Smart Bidding scales what works. The account stays in your name.',
    longDeck: 'We rebuild your Google Ads account from the signal up — feed optimisation, Smart Bidding architecture, Performance Max asset groups and audience lists fed by real CRM data. No guesswork.',
    tags: ['Search', 'PMax', 'Shopping', 'YouTube'],
    variant: 'is-slate',
    metaTitle: 'Google Ads & Performance Max Agency | pmax Mallorca',
    metaDesc: 'Google Ads management focused on profitable growth. Search, Shopping, Performance Max and YouTube — engineered, not boosted.',
  },
  {
    slug: 'paid-social',
    num: '03',
    title: 'Paid social',
    deck: 'Meta, LinkedIn, TikTok and Pinterest, chosen by how your customers buy. Wired to your CRM so each platform learns from real sales, fed new creative every week, measured on leads, bookings or margin.',
    longDeck: 'We run Meta and TikTok for e-commerce and LinkedIn for B2B. Creative is built to test, audiences are built from data, and every euro is measured against actual revenue — not impressions.',
    tags: ['Meta', 'LinkedIn', 'TikTok', 'Pinterest'],
    variant: 'is-outlined',
    metaTitle: 'Paid Social Agency — Meta, TikTok & LinkedIn | pmax',
    metaDesc: 'Performance-led paid social management. Meta, TikTok and LinkedIn campaigns built around your CRM data and creative that tests fast.',
  },
  {
    slug: 'seo',
    num: '04',
    title: 'SEO',
    deck: 'Technical, content and multilingual SEO in English, German and Spanish. A prioritised backlog instead of a 90-page PDF, links earned rather than bought, and work that also feeds AI search.',
    longDeck: 'Technical audits, content strategy informed by paid-search conversion data, link building that earns real coverage. SEO that works in Google today and compounds into AI citations tomorrow.',
    tags: ['Technical', 'Content', 'Multilingual', 'Local SEO'],
    variant: 'is-violet',
    metaTitle: 'SEO Agency Mallorca & Europe | pmax',
    metaDesc: 'Technical SEO, content engineering and digital PR for brands that want lasting organic growth across search and AI.',
  },
  {
    slug: 'conversion-design',
    num: '05',
    title: 'Conversion design (CRO)',
    deck: 'Landing pages, booking flows, forms and checkouts. We find where motivated buyers drop out, fix that before you spend more on traffic, and A/B test where your traffic is large enough to show a result.',
    longDeck: 'We run A/B tests with proper statistical rigour, redesign landing pages around actual user behaviour, and build experimentation programmes that answer real business questions.',
    tags: ['Landing pages', 'Forms', 'A/B testing'],
    variant: 'is-yellow',
    metaTitle: 'CRO & Conversion Design Agency | pmax',
    metaDesc: 'More revenue from existing traffic. A/B testing, UX research and funnel design that moves the metric that matters.',
  },
  {
    slug: 'analytics',
    num: '06',
    title: 'Analytics & tracking',
    deck: 'Server-side tagging, Consent Mode v2, conversion APIs, CRM-fed offline conversions and GA4 set up properly, so the ad platforms learn from real customers. The foundation everything else stands on.',
    longDeck: 'We build the measurement infrastructure that makes every other channel work better — server-side tagging, Consent Mode v2, offline conversion imports, attribution modelling, and dashboards that show the truth.',
    tags: ['GA4', 'Server-side', 'Consent Mode', 'BI dashboards'],
    variant: 'is-outlined',
    metaTitle: 'Analytics & Tracking Engineering | pmax',
    metaDesc: 'Server-side GTM, GA4, Consent Mode v2 and CRM integration. The measurement infrastructure that makes your marketing data trustworthy.',
  },
  {
    slug: 'creative',
    num: '07',
    title: 'Creative production',
    deck: 'Video, static and UGC ads built for paid media, briefed by the people who buy the media and produced every week, so there is always something new to test.',
    longDeck: 'Static ads, motion graphics, UGC-style video and landing pages — all briefed by media data and produced on a weekly cadence. Winning creatives get scaled, losing ones get retired fast.',
    tags: ['Video', 'Static', 'UGC', 'Templates'],
    variant: 'is-pink',
    metaTitle: 'Performance Creative Production | pmax',
    metaDesc: 'Static, motion and UGC video production built for paid media testing. Weekly creative cycles wired to your media performance data.',
  },
  {
    slug: 'visibility-engineering',
    num: '08',
    badge: 'Flagship',
    title: 'Visibility Engineering',
    deck: 'SEO, AI search visibility (GEO), digital PR and reputation run as one plan, with one backlog and one monthly report.',
    longDeck: 'Visibility Engineering is our integrated approach to modern brand discoverability — combining Generative Engine Optimisation (GEO), SEO, digital PR and online reputation management so your brand is found, trusted and chosen across Google and AI search.',
    tags: ['GEO', 'SEO', 'Digital PR', 'Reputation'],
    variant: 'is-mint',
    featured: false,
    metaTitle: 'Visibility Engineering: SEO, GEO & Digital PR',
    metaDesc: 'SEO, AI search visibility (GEO), digital PR and reputation run as one plan, with one backlog and one monthly report. Flat fee, €1,500–€5,000 a month.',
  },
  {
    slug: 'geo-audit',
    num: '09',
    badge: 'Free audit',
    title: 'GEO Audit',
    deck: 'Free: what ChatGPT, Perplexity, Gemini and Google\'s AI Overviews say about your brand, which sources they draw on and where competitors appear instead. A written report and a prioritised list of what to fix first.',
    longDeck: 'A GEO audit reveals how AI platforms represent your brand: what they say about you, which sources they draw on, where competitors beat you, and what to fix in order of impact. The initial audit is free.',
    tags: ['GEO', 'AI search', 'Audit'],
    variant: 'is-outlined',
    metaTitle: 'GEO Audit Services | AI Search Visibility Audit | pmax',
    metaDesc: 'pmax runs GEO audits to show you exactly how AI platforms represent your brand — and what to fix first. Free initial audit available. Based in Mallorca, working worldwide.',
  },
]

export function getService(slug: string) {
  return services.find(s => s.slug === slug)
}
