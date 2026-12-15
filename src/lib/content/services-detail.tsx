import type { ReactNode } from 'react'

export interface ServiceDetail {
  slug: string
  num: string
  metaTitle: string
  metaDesc: string
  pageTitle: ReactNode
  deck: string
  stats: { num: string; label: string }[]
  sectionKicker: string
  prose: ReactNode
  faqs: { q: string; a: string }[]
  relatedCase?: { slug: string; variant: string; title: string }
  promoEyebrow: string
  promoHeadline: string
  promoDeck: string
  promoCtaLabel: string
  promoTopic: string
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'ai-visibility',
    num: '01',
    metaTitle: 'AI search visibility (GEO) — ChatGPT & Perplexity | pmax',
    metaDesc: 'Get cited by ChatGPT, Perplexity, Gemini and Google AI Overviews. Crawl access, entity facts and evidence AI trusts, measured per engine. Flat monthly fee.',
    pageTitle: <>AI search<br />visibility <em>(GEO)</em>.</>,
    deck: 'When someone asks ChatGPT, Perplexity, Gemini, Claude or Google\'s AI Overviews for a recommendation in your category, we work to make your brand part of the answer. With evidence, not tricks, and measured per engine so you can see what actually changed.',
    stats: [
      { num: 'Per engine', label: 'baselines and scorecards, because each AI engine cites different sources' },
      { num: 'Turn 2', label: 'we check whether your brand survives the buyer\'s follow-up question, not just the first answer' },
      { num: '0', label: 'shortcuts. AI visibility is earned, not gamed.' },
    ],
    sectionKicker: 'The shift',
    prose: (
      <>
        <p>For twenty years, &ldquo;doing SEO&rdquo; meant getting links and ranking on Google. That still matters. But it&apos;s no longer the whole game. People ask ChatGPT for a B2B software recommendation, ask Perplexity to compare three solar installers, and get an answer from Gemini without opening a results page. Each of those moments is a sale your old SEO setup may not be winning.</p>
        <p><strong>The new question isn&apos;t &ldquo;do we rank?&rdquo; It&apos;s &ldquo;do we get cited, and is what the AI says about us true?&rdquo;</strong></p>
        <p>Generative Engine Optimisation (GEO, AI visibility, AI search optimisation) is the work of making sure large language models can find your brand, understand what you do, and recommend you with confidence. It shares its foundations with SEO and adds a layer of work on entity facts, structured data and the third-party evidence AI models weigh. This page explains how we run that work, how we measure it, and when we&apos;d tell you not to buy it.</p>

        <h2>Who this is for</h2>
        <p>AI visibility pays off fastest where buyers research before they buy:</p>
        <ul>
          <li><strong>B2B software and professional services</strong>, where a shortlist is increasingly built in a chat window.</li>
          <li><strong>Considered consumer purchases</strong>: real estate, solar, healthcare, hospitality, automotive.</li>
          <li><strong>Brands selling in more than one language.</strong> We work in English, German and Spanish, and a brand can be well described in one language and missing in another.</li>
        </ul>
        <p>If you sell something people Google before they buy, they&apos;re now asking AI too.</p>

        <h2>How an engagement starts</h2>
        <p>Most clients start with our free <a href="/services/geo-audit/">GEO audit</a>: a snapshot of what AI platforms say about you today, which sources they draw on, and where competitors appear and you don&apos;t. If we then work together, we start with a listening phase: the people who sell, the people who run the website, and the questions your buyers actually ask.</p>
        <p>From that we build the prompt set, the fixed list of questions we will track for the whole engagement. It covers each stage of the buying journey, in each language you sell in, and each prompt gets its own follow-up question. Then you get a written plan and a fixed scope.</p>

        <h2>How we measure: method before results</h2>
        <p>We track AI visibility with <a href="https://crunchjunkie.io/" target="_blank" rel="noopener noreferrer">CrunchJunkie</a>, an AI citation tracking platform. In the interest of full disclosure: our founder, Philipp Enders, co-founded it. Tracking is included in every AI visibility retainer, and we track pmax.online the same way we track clients.</p>
        <p><strong>The engines we measure:</strong> ChatGPT, Perplexity, Gemini, Claude and Google&apos;s AI Overviews, for every client. CrunchJunkie also covers Google AI Mode, Microsoft Copilot, Grok, Meta AI and DeepSeek, and we add those where your buyers use them.</p>
        <p>AI answers are non-deterministic: ask the same question twice and you can get different brands. So the method matters more than any single reading:</p>
        <ul>
          <li><strong>Repeated runs, with the sample size shown.</strong> Every percentage in our reports comes with the number of answers behind it. A share of voice from a handful of answers is a hint, not a result.</li>
          <li><strong>Citations and mentions kept apart.</strong> Being named in the answer and being linked as a source are different things, with different fixes.</li>
          <li><strong>Accuracy, not just presence.</strong> We record what each engine says about you (services, prices, locations, founding facts) and log every error. A confident wrong answer can cost more than no answer.</li>
          <li><strong>Follow-up Survival.</strong> Buyers narrow their question in the same conversation. We send each prompt&apos;s follow-up and check whether your brand is still recommended in turn two, which predicts more than appearing in turn one.</li>
          <li><strong>Owned off-site citations.</strong> You declare your channels (YouTube, LinkedIn, newsletter) and we see which of them AI engines pull from, for which topics.</li>
          <li><strong>Competitors on the same prompts.</strong> Who gets named instead of you, in what context and with what sentiment.</li>
        </ul>
        <p>What to look for in any tracking tool, ours included: <a href="/blog/ai-visibility-tracking-tools-2026/">AI visibility tracking: what to check before you sign up</a> and <a href="/blog/ai-visibility-tool-free-trial/">how to test a tool in a free trial</a>.</p>

        <h2>Fix the foundations</h2>
        <p>Most sites fail AI visibility before they fail SEO. We fix the unglamorous things first:</p>
        <ul>
          <li><strong>Crawler access.</strong> Robots.txt and firewall rules checked for GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot. AI crawlers announce themselves, and a security rule that blocks them makes your content invisible however good it is.</li>
          <li><strong>Readable pages.</strong> Server-rendered content, clean 200 responses, sensible canonicals. If the facts only appear after JavaScript runs, many AI crawlers never see them.</li>
          <li><strong>Structured data.</strong> Organization, Service, Product, FAQ and Person markup where it is true, so each page says what it is.</li>
          <li><strong>A machine-readable About page</strong> with verified facts an AI can quote: what you do, where, for whom, since when.</li>
          <li><strong>llms.txt</strong>, where it&apos;s cheap to add. We tell you plainly that it&apos;s an emerging convention, not a proven ranking signal.</li>
        </ul>
        <p>That last point is a rule, not an exception. Every recommendation we make is labelled by its evidence: backed by published research, documented by the platform itself, an emerging convention, or a sensible heuristic. You decide where to spend effort knowing which is which. The full checklist is in <a href="/blog/what-is-a-geo-audit/">what a GEO audit is and how to run one</a>.</p>

        <h2>Build evidence AI trusts</h2>
        <p>Large language models cite sources that look credible to them. That means a consistent identity across the web (Wikidata, LinkedIn, Crunchbase and the directories in your industry), established review platforms in your category, trade publications, and, for Perplexity in particular, relevant Reddit threads. On your own site it means answer-first content that&apos;s easy to quote, case studies with numbers that can be checked, and named authors with real expertise.</p>
        <p>We build that evidence through content and digital PR aimed at the sources the engines already cite for your prompts. If you need the wider programme of PR, executive visibility and reputation management, that sits in <a href="/services/visibility-engineering/">Visibility Engineering</a>.</p>

        <h2>Each engine is its own surface</h2>
        <p>The domains each engine cites overlap surprisingly little, so showing up in one doesn&apos;t carry over to another. We keep separate baselines and, often, separate tactics:</p>
        <ul>
          <li><strong>Perplexity is retrieval-first.</strong> It searches the live web for almost every question and cites what it finds, so crawlability and quotable pages matter most. See <a href="/blog/perplexity-visibility/">how to improve your Perplexity visibility</a>.</li>
          <li><strong>ChatGPT</strong> leans more on what its sources already say about you, which makes third-party evidence and entity consistency the main levers. See <a href="/blog/how-to-get-mentioned-by-chatgpt/">how to get cited by ChatGPT, Perplexity and Gemini</a>.</li>
          <li><strong>Google&apos;s AI Overviews and Gemini</strong> draw on Google&apos;s own index, so classical <a href="/services/seo/">SEO</a> is the floor they stand on.</li>
        </ul>

        <h2>What you get each month</h2>
        <ul>
          <li><strong>A monthly AI visibility report</strong> per engine: share of voice with sample sizes, citations and mentions, Follow-up Survival, sentiment, and competitors on the same prompts.</li>
          <li><strong>An accuracy log</strong> of what AI engines get wrong about you, and what we&apos;re doing about each error.</li>
          <li><strong>A live backlog</strong> of technical fixes, content and PR, with status and owner, each labelled by its evidence basis.</li>
          <li><strong>AI-referred traffic</strong> from your analytics, so the work is tied to visits and enquiries, not only to answers.</li>
          <li><strong>A quarterly strategy review</strong> with your team, so the work stays tied to revenue.</li>
        </ul>

        <h2>How long it takes</h2>
        <p>It depends on your category and on how much authority your domain already has. Technical fixes, especially crawler access, can show in retrieval-first engines like Perplexity sooner. Changing what models say about you through third-party evidence takes longer, and competitive categories (financial services, healthcare, enterprise software) take longer than niche ones. We read the trend across months, never a single reading, and we&apos;ll give you an honest view for your category on the first call.</p>
        <div className="prose-callout">
          <span className="prose-callout-kicker">A note on honesty</span>
          <p>AI visibility is not a hack and there&apos;s no overnight win. Agencies promising &ldquo;first-page ChatGPT results in 30 days&rdquo; are either lying or doing something that will hurt you later. Nobody can guarantee what a model says. What we can do is fix what&apos;s in your control, measure honestly, and show you the evidence.</p>
        </div>

        <h2>When AI visibility work is the wrong investment</h2>
        <ul>
          <li><strong>You have very little web presence yet.</strong> AI engines can&apos;t cite what doesn&apos;t exist. Build the site and the basic third-party footprint first; the GEO audit will tell you if that&apos;s where you are.</li>
          <li><strong>Your buyers don&apos;t research.</strong> For impulse or low-price purchases, paid channels usually do more for the same money.</li>
          <li><strong>You need enquiries in the next few weeks.</strong> <a href="/services/google-ads/">Google Ads</a> can produce leads within days. AI visibility can&apos;t.</li>
          <li><strong>Your site can&apos;t be crawled or changed.</strong> If nobody can fix crawler access or publish new pages, fix that process first.</li>
          <li><strong>You want a guaranteed placement.</strong> We can&apos;t sell that, and nobody honest can.</li>
        </ul>

        <h2>What it costs</h2>
        <p>A flat monthly fee, agreed up front and based on scope: how many languages, how many prompts and engines, and how much content and PR work. Typical retainers run €1,500–€5,000 a month. Tracking is included. Minimum term: three months, then monthly. <a href="/blog/agency-pricing-honest/">Why we price this way</a>.</p>
      </>
    ),
    faqs: [
      { q: 'What is Generative Engine Optimisation (GEO)?', a: 'Generative Engine Optimisation is the practice of making your brand, products and content discoverable inside AI search engines when buyers ask questions related to your category. It shares its foundations with SEO and adds work on entity facts, structured data and the third-party evidence AI models weigh, so that they can find your brand, understand what you do and recommend you with confidence.' },
      { q: 'How long does it take to get cited by ChatGPT or Perplexity?', a: 'It depends on your category and on how much authority your domain already has. Technical fixes such as crawler access can show sooner in retrieval-first engines like Perplexity. Changing what models say about you through third-party evidence takes longer, and competitive categories take longer than niche ones. We read the trend across months, never a single reading.' },
      { q: 'Is AI search visibility different from SEO?', a: 'Yes, but they share a foundation. SEO optimises for ranking in Google\'s results. GEO optimises for being cited and described correctly in the answer an AI engine generates. Google\'s AI Overviews and Gemini draw on Google\'s own index, so SEO is the floor, and we run both together because the work compounds.' },
      { q: 'Which AI engines do you measure?', a: 'ChatGPT, Perplexity, Gemini, Claude and Google\'s AI Overviews, for every client. CrunchJunkie, the tracking platform we use, also covers Google AI Mode, Microsoft Copilot, Grok, Meta AI and DeepSeek, and we add those where your buyers use them. Each engine gets its own baseline, because the sources they cite overlap surprisingly little.' },
      { q: 'How do you measure success?', a: 'With CrunchJunkie, which our founder co-founded. We run a fixed prompt set repeatedly and report per engine: share of voice with the number of answers behind every percentage, citations and mentions kept apart, the accuracy of what each engine says about you, whether you survive the buyer\'s follow-up question, and competitors on the same prompts. AI-referred traffic from your analytics ties it to visits and enquiries.' },
      { q: 'Can you guarantee that ChatGPT will recommend us?', a: 'No, and nobody honest can. AI answers are non-deterministic and the models change. What we can do is fix what is in your control, from crawler access and structured data to the third-party evidence AI engines cite, and measure the result honestly every month.' },
      { q: 'How much does AI visibility work cost?', a: 'A flat monthly fee agreed up front, based on the number of languages, prompts and engines and the amount of content and PR work. Typical retainers run €1,500–€5,000 a month, with tracking included. The minimum term is three months, then monthly.' },
      { q: 'When is AI visibility work the wrong investment?', a: 'When you have very little web presence yet, when your buyers don\'t research before they buy, when you need enquiries within weeks, or when nobody can change your website. In those cases we\'ll recommend building the basics, paid search or fixing the site first, and say so on the first call.' },
    ],
    promoEyebrow: 'Get a free AI visibility audit',
    promoHeadline: 'See where your brand stands today.',
    promoDeck: 'We\'ll run the questions your buyers ask through ChatGPT, Perplexity and Gemini, and send you a one-page report on where you show up, and where you don\'t. Free, no strings.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'ai-audit',
  },

  {
    slug: 'google-ads',
    num: '02',
    metaTitle: 'Google Ads Agency: Search, Shopping & PMax, Flat Fee | pmax',
    metaDesc: 'We run Search, Shopping and Performance Max for brands across Europe. Tracking fixed first, bids set on margin. Flat fee, never a % of your spend.',
    pageTitle: <>Google Ads agency.</>,
    deck: 'We run Search, Shopping, Performance Max, Demand Gen and YouTube for brands across Europe, in English, German and Spanish. The order never changes: first make sure Google is counting real customers, then rebuild the structure, then let Smart Bidding scale what works. A flat monthly fee, never a percentage of your spend, and the account stays in your name.',
    stats: [
      { num: '2.2×', label: 'leads at the same budget — multi-location training school, Mar–Jul 2026 vs 2025' },
      { num: '+27%', label: 'Google Ads revenue at the same budget — Gabiona, five European markets' },
      { num: '−60%', label: 'cost per click — IMERO, 11 languages' },
      { num: '0%', label: 'of your media spend charged as our fee' },
    ],
    sectionKicker: 'the channel',
    prose: (
      <>
        <h2>Who this is for</h2>
        <p>We manage Google Ads for three kinds of business, most of them selling in more than one country or language:</p>
        <ul>
          <li><strong>Online shops</strong> running Shopping and Performance Max, where the feed and the margins decide more than the bids. <a href="/cases/gabionas/">Gabiona</a> sells in five European markets.</li>
          <li><strong>Lead-generation businesses</strong>, from training providers to B2B services and franchise networks, where the hard part is telling Google which enquiries are worth something.</li>
          <li><strong>SaaS and regulated products</strong> with a long road from click to customer. <a href="/cases/imero/">IMERO</a> runs campaigns in 11 languages.</li>
        </ul>
        <p>We work in English, German and Spanish, from Calvià in Mallorca. If your campaigns target Spain specifically (regional CPCs, Catalan, Spanish Merchant Center settings), see our page on <a href="/google-ads-agency-spain/">Google Ads in Spain</a>. For online shops, <a href="/google-ads-agency-ecommerce-spain/">Google Ads for e-commerce</a> covers Shopping, Performance Max and the feed in more detail. This page is about how we run an account wherever it sells.</p>

        <h2>What we usually find when we take over an account</h2>
        <ul>
          <li><strong>Conversions that aren&apos;t customers.</strong> Page views are counted as conversions while some real enquiries aren&apos;t tracked at all, so Smart Bidding gets very good at buying the wrong thing. In one <a href="/cases/training-school-google-ads/">training school account</a>, a national campaign spent about a quarter of the year&apos;s budget at roughly €570 per conversion. That was on the old, flattering definition.</li>
          <li><strong>Performance Max picking up brand searches.</strong> Without a brand exclusion, PMax buys clicks from people already searching for your name and claims sales that would have happened anyway. The ROAS looks great. It isn&apos;t finding many new customers.</li>
          <li><strong>One budget for very different products.</strong> High-margin and low-margin products share an asset group and one revenue-based target.</li>
          <li><strong>Targets nobody has revisited.</strong> Since Google&apos;s <a href="/blog/performance-max-bidding-change-august-2026/">bidding change of 17 August 2026</a>, budget-limited campaigns deliver close to the target you set instead of beating it. A target nobody has looked at in months is probably costing money now.</li>
        </ul>
        <p>None of this is hard to fix. It needs someone who opens the account every week and does the unglamorous work.</p>

        <h2>The first 90 days</h2>
        <p>The order matters more than any single tactic. Change the bids before the tracking is right and the account only gets better at the wrong thing.</p>
        <h3>Days 1–14: access and diagnosis</h3>
        <p>You give us read access to Google Ads, Merchant Center, GA4 and your CRM if you have one. We start by listening: reading the account, and talking to whoever knows your margins and how a sale actually closes. Within five working days you get a one-page diagnosis with the three biggest leaks and the rough size of each. No deck.</p>
        <h3>Days 15–45: measurement before bids</h3>
        <p>We agree with you what counts as a conversion (a purchase, a qualified enquiry, a booked call, a sign-up) and take everything else out of the bidding goals. Then we fix how it&apos;s measured (details below). New tracking runs in parallel with the old for four to six weeks and is reconciled before anything switches over. Changing what a campaign optimises for is one of the few changes that <a href="/blog/google-ads-learning-phase-black-friday-2026/">restarts Google&apos;s learning period</a>, so we make that switch once, deliberately.</p>
        <h3>Days 15–60: structure</h3>
        <p>Brand and non-brand are separated, Performance Max gets guardrails, and campaigns that only spend are switched off. Old campaigns keep running alongside until the new structure has enough conversion history to bid properly. In the training school account they ran on Maximise Clicks until April, so lead flow never dropped.</p>
        <h3>Days 60–90: real targets, then the first tests</h3>
        <p>Targets come from what a customer is worth to you: target ROAS on gross margin rather than revenue, or a target CPA derived from close rate and order value. One target change per campaign per conversion cycle. Each change is judged after two conversion cycles or two weeks, whichever is longer. Only then do we plan tests of PMax features or AI Max. Around day 90 comes the first quarterly review with your team.</p>

        <h2>How we structure an account</h2>
        <ul>
          <li><strong>Brand on its own.</strong> Brand searches run in their own Search campaign with a capped budget and are excluded from Performance Max. We report brand and non-brand separately, because brand hides how the rest of the account is doing. In the training school account, non-brand leads grew 114%.</li>
          <li><strong>Performance Max with guardrails.</strong> A brand exclusion list from day one. Asset groups split by margin tier or product category, each with its own creative, audience signal and target. Customer lists as signals. Search themes only for queries your Search campaigns provably miss. These are the <a href="/blog/performance-max-2026/">settings we change first</a>.</li>
          <li><strong>New campaigns checked before launch.</strong> Since 4 December 2026, new PMax campaigns pull images from your landing pages by default, even if dynamic images are off at account level. We check that on every new campaign, along with <a href="/blog/google-ads-ai-disclosure-label/">Google&apos;s AI disclosure label</a>.</li>
          <li><strong>Search where you need control.</strong> Tight match types on the highest-intent terms, weekly search-term reviews and a growing negative list.</li>
          <li><strong>The feed is the ad.</strong> For Shopping and PMax, Merchant Center data quality and splitting the catalogue into profitable segments decide what bidding can do. For Gabiona, budget went to the product lines where research showed real cross-border demand, not evenly across the catalogue.</li>
          <li><strong>Structure follows the customer.</strong> For the training school: one brand and one generic campaign per location. For the Luxaflex dealer network: brand, generic product, local terms mapped to the nearest dealer, and offers kept in step with dealer stock.</li>
        </ul>

        <h2>How we check the conversion data</h2>
        <ol>
          <li><strong>What is Google counting?</strong> Every conversion action, what fires it, and whether it means money. A submitted form counts. A visit to the contact page doesn&apos;t.</li>
          <li><strong>Does it survive consent and browsers?</strong> Server-side tagging, Consent Mode v2 and enhanced conversions. The <a href="/blog/tracking-setup-guide/">tracking setup guide</a> covers each step.</li>
          <li><strong>Does every conversion carry a value?</strong> Without values, Smart Bidding counts leads instead of weighing them.</li>
          <li><strong>Does Google learn what happened after the form?</strong> For longer sales cycles we store the click ID in your CRM and send qualified leads and closed deals back to Google daily, with the real contract value. We&apos;ve wired this into HubSpot, Salesforce, Pipedrive, Zoho and Dynamics. <a href="/blog/crm-conversion-imports/">Why it changes what the algorithm buys</a>. For <a href="/cases/unisono/">Unisono</a>, it meant Google optimised for booked stays, not form fills.</li>
          <li><strong>Do Google&apos;s numbers match your books?</strong> Monthly, we compare platform-reported revenue with your actual sales and aim for less than 15% difference. More than that means something in the chain is broken.</li>
        </ol>
        <p>When tracking changes, we say what it does to year-on-year comparisons. The training school&apos;s 2025 figures still counted page views, so we call the percentages directional and show the absolute numbers beside them.</p>

        <h2>How we test Performance Max and AI Max</h2>
        <p>Google says AI Max for Search typically brings 14% more conversions or conversion value at a similar CPA. That&apos;s an average across advertisers who chose to switch it on, not a forecast for your account. So we test first:</p>
        <ol>
          <li><strong>Is there anything to find?</strong> We check the brand share of your conversions, your match types, new converting search terms from the last 90 days, and whether your landing pages can answer neighbouring questions. If there&apos;s nothing to find, we say so, and you&apos;ve saved six weeks.</li>
          <li><strong>Criteria in writing, then everything frozen.</strong> Primary metric and win threshold agreed up front. Budget, target, bid strategy, keywords and landing pages stay unchanged.</li>
          <li><strong>Ramp-up excluded.</strong> About two weeks that never enter the evaluation, then at least four weeks of measurement.</li>
          <li><strong>One feature, one campaign.</strong> Google&apos;s AI Max experiment splits traffic inside a single campaign, which is cleaner than duplicate campaigns bidding against each other. Where it isn&apos;t available, a frozen before/after comparison is the fallback, and the report says it&apos;s weaker evidence.</li>
          <li><strong>The most valuable query, reported on its own.</strong> In a brand-campaign test in spring 2026, campaign-level conversions fell 9% while the single most valuable query lost 29%, and that one line accounted for the whole drop. About 60% of the AI Max traffic showed only as &ldquo;other search terms&rdquo;, so query analysis is a sample, and we say so.</li>
          <li><strong>Keep what it found.</strong> Converting new search terms become keywords, whatever the verdict.</li>
        </ol>
        <p>Smart Bidding Exploration in PMax gets the same treatment: one or two campaigns, incremental conversions measured, never switched on account-wide because of a reported lift. Full method: <a href="/blog/how-to-test-ai-max/">how to test AI Max without fooling yourself</a>.</p>

        <h2>What you get</h2>
        <ul>
          <li><strong>Weekly:</strong> budget pacing, targets, negatives and asset performance on Monday. On Friday we pause what&apos;s below threshold and brief next week&apos;s creative, to your team or ours.</li>
          <li><strong>Monthly:</strong> a written report covering what changed and why, what we learned and what&apos;s next. It&apos;s measured against gross profit, not platform ROAS, with brand and non-brand shown separately.</li>
          <li><strong>Quarterly:</strong> a strategy review with your commercial team.</li>
          <li><strong>A senior person on the account.</strong> Founder Philipp Enders still runs accounts personally. pmax is a Google Partner and a Microsoft Advertising Partner.</li>
          <li><strong>Full transparency.</strong> You own the account and we&apos;re added as a manager. Every change is in the change history, and if you leave, everything stays with you.</li>
        </ul>

        <h2>When we&apos;d advise against Google Ads</h2>
        <ul>
          <li><strong>Nobody is searching for what you sell yet.</strong> Google is the cheapest place to find people who already want your product. It&apos;s poor at creating demand. That&apos;s why IMERO&apos;s account added Display and YouTube for buyers who didn&apos;t yet know they had the problem. For some brands, Meta does the job better. See <a href="/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs Meta vs TikTok</a>.</li>
          <li><strong>Your tracking can&apos;t tell a lead from a page view.</strong> Fix that first. Our <a href="/services/analytics/">analytics service</a> does it on its own if you want.</li>
          <li><strong>The budget is too thin for the algorithm.</strong> In a low-volume local market we put the floor at about €800 a month in ad spend. At €500, budget-limited campaigns rarely produce enough conversion data for Smart Bidding. The <a href="/blog/was-kostet-google-ads/">cost guide</a> shows what different budgets buy.</li>
          <li><strong>The landing page can&apos;t convert the click.</strong> Sometimes <a href="/services/conversion-design/">conversion design</a> has to come before more media.</li>
          <li><strong>PMax doesn&apos;t suit the catalogue.</strong> If margins vary wildly, you need tight keyword control, or form fills are your only conversion data, we run Search and Shopping with more control instead.</li>
          <li><strong>The right move is to spend less.</strong> Cutting wasted PMax spend, pausing low-margin campaigns or moving budget to SEO costs a percentage-of-spend agency money. It costs us nothing, so we say it.</li>
        </ul>

        <h2>Results from accounts we run</h2>
        <ul>
          <li><strong><a href="/cases/training-school-google-ads/">Multi-location training school, Germany</a>:</strong> 250 leads from March to July 2026, against 115 a year earlier, at almost the same spend (€10,272 vs €10,552). Cost per lead fell from €92 to €41 (−55%).</li>
          <li><strong><a href="/cases/gabionas/">Gabiona, garden and outdoor e-commerce</a>:</strong> +27% Google Ads revenue, +33% average order value and +79% clicks year on year, at the same budget, across five European markets.</li>
          <li><strong><a href="/cases/imero/">IMERO e-label, SaaS</a>:</strong> −60% cost per click and +307% sign-ups year on year, across 11 languages.</li>
          <li><strong><a href="/cases/luxaflex/">Luxaflex dealer network</a>:</strong> over three years, cost per lead down 93% and monthly contact requests up 3,191%, with showroom visits up 184% across a network of 60+ franchisees.</li>
        </ul>
        <p>More in our <a href="/cases/">case studies</a>.</p>

        <h2>How we charge</h2>
        <p>A flat monthly fee, agreed before we start, never a percentage of your media spend. Typical retainers run €1,500–€5,000 a month depending on scope and number of channels. You pay Google directly; we never handle your media budget. Because our fee doesn&apos;t grow with your spend, we have no reason to push a bigger budget, and sometimes we recommend a smaller one. <a href="/blog/agency-pricing-honest/">Why we price this way</a>. Our day rate, published market prices and how to compare offers: <a href="/pricing/">Pricing</a>.</p>
        <p>Minimum term: three months, then monthly.</p>
      </>
    ),
    faqs: [
      { q: 'How much does pmax charge for Google Ads management?', a: 'A flat monthly fee, agreed before we start. Typical retainers run €1,500–€5,000 a month depending on scope and the number of channels. We never charge a percentage of your media spend, and you pay Google directly. Because our fee doesn\'t rise with your budget, we have no reason to recommend spending more.' },
      { q: 'Do we keep ownership of our Google Ads account?', a: 'Always. You own the account from day one and we\'re added as a manager. Every change shows in the change history. If you leave, you keep everything: the structure, the data and what we learned.' },
      { q: 'How long until we see results?', a: 'You get a one-page diagnosis within five working days. The structural fixes (tracking, brand exclusions, budget split by margin) come first and are usually the biggest unlock. We judge each change after two conversion cycles or two weeks, whichever is longer. Compounding growth takes longer, and we\'ll tell you on the first call what is realistic for your account.' },
      { q: 'Do you use Performance Max, and how do you stop it taking credit for brand searches?', a: 'Yes, with guardrails. Every PMax campaign gets a brand exclusion list from day one, and brand searches run in their own Search campaign. Asset groups are split by margin tier or product category, each with its own target, and targets are calculated on gross margin rather than revenue. We report brand and non-brand separately so brand traffic can\'t flatter the numbers.' },
      { q: 'Should we switch on AI Max for our Search campaigns?', a: 'Only after a test. We first check whether there is undiscovered demand outside your keyword list. If most conversions come from brand terms, there usually isn\'t. If there is, we write the success criteria down, freeze budget and targets, exclude about two weeks of ramp-up, measure for at least four weeks, and report your most valuable query separately. Converting search terms it finds become keywords either way.' },
      { q: 'Is there a minimum budget or contract term?', a: 'The minimum term is three months; after that you can leave any month. On budget, in a low-volume local market we put the floor at about €800 a month in ad spend, because below that Smart Bidding doesn\'t get enough conversion data. We\'ll tell you on the first call if your budget is too thin for what you want to achieve.' },
      { q: 'When would you advise us not to run Google Ads?', a: 'When nobody is searching for what you sell yet, because Google captures demand better than it creates it. When your tracking can\'t tell a real lead from a page view. When the budget is too thin for Smart Bidding, or the landing page can\'t convert the click. In those cases we\'ll say so, and tell you what to fix or which channel to try first.' },
    ],
    relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Training school — 2.2× the leads at the same budget' },
    promoEyebrow: 'Free 30-min audit',
    promoHeadline: 'Want a second opinion on your account?',
    promoDeck: 'Share read access, and we\'ll send back a one-page diagnosis with the three biggest leaks and the rough size of each. No deck, no pitch.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'google-ads-audit',
  },

  {
    slug: 'paid-social',
    num: '03',
    metaTitle: 'Paid social agency — Meta, LinkedIn & TikTok | pmax',
    metaDesc: 'Paid social agency for Meta, LinkedIn, TikTok and Pinterest. Platform chosen by how you sell, CRM-fed tracking, weekly creative tests and a flat fee.',
    pageTitle: <>Paid social agency.</>,
    deck: 'Meta, LinkedIn, TikTok and Pinterest, chosen by how your customers buy. We wire each platform to your CRM so it learns from real sales, and feed it new creative every week. We measure on leads, bookings or margin, not reach.',
    stats: [
      { num: 'Flat fee', label: 'never a percentage of your media spend' },
      { num: '+9.4%', label: 'estimated ad recall lift, Meta brand campaign for Jaguar Land Rover (2020, led by our founder before pmax)' },
      { num: '−48%', label: 'CPM below LinkedIn\'s global benchmark, VC investor event campaign (2020, led by our founder before pmax)' },
      { num: '3', label: 'conversion APIs we wire on the platforms we run: Meta, LinkedIn, TikTok' },
    ],
    sectionKicker: 'the channel',
    prose: (
      <>
        <p>Most paid social accounts we&apos;re asked to review aren&apos;t short of budget. They fail on structure: a platform that doesn&apos;t match how the customer buys, tracking that tells the algorithm a form fill is a sale, and too little new creative for the platform to find new buyers with. This page explains how we handle each, and when we&apos;d advise you not to run paid social at all.</p>
        <p>We&apos;re based in Calvià, Mallorca. Our founder, Philipp Enders, still runs accounts himself and writes most of our journal. The posts linked below go deeper on each platform than a service page can.</p>

        <h2>Which platform, for which business</h2>
        <p>We start from how your customer buys, not from where last year&apos;s budget went. Google captures demand that already exists. Meta, TikTok and Pinterest create it. LinkedIn is the only one where you target by job title and know you&apos;re reaching that person.</p>
        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Your business</th><th>Where we usually start</th><th>Usually not</th></tr></thead>
            <tbody>
              <tr><th>Online shop, impulse or low-price products</th><td>Meta and TikTok, alongside Google</td><td>Pinterest</td></tr>
              <tr><th>Online shop, average order above ~€200</th><td>Google first, Meta for remarketing</td><td>TikTok</td></tr>
              <tr><th>Hotel, charter or experience on Mallorca</th><td>Meta before the season; TikTok if you can film</td><td>—</td></tr>
              <tr><th>B2B service where one client is worth €5,000+</th><td>LinkedIn, alongside Google Search</td><td>TikTok</td></tr>
              <tr><th>Interiors, window coverings, weddings</th><td>Pinterest, as one layer of retargeting</td><td>—</td></tr>
              <tr><th>Local service for residents (dentist, gym, law practice)</th><td>Meta, local radius, all year</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Meta (Facebook and Instagram)</h3>
        <p>Meta is where consumer brands create demand at scale, provided they can keep supplying creative. It is also still the strongest remarketing channel e-commerce has: Dynamic Product Ads, fed with first-party data through the Conversions API.</p>
        <p>For tourism on Mallorca, timing matters more than targeting. German-speaking travellers are active on Instagram four to eight weeks before departure, so tourist-facing campaigns ramp up in February and March, peak in May and June, and run through October. Businesses that serve residents need local radius targeting and a steady budget all year instead.</p>
        <h3>LinkedIn</h3>
        <p>LinkedIn targets by what members declare about themselves: job title, seniority, company size, industry. Target managing partners at law firms in Spain and that&apos;s who you reach. The precision costs money. CPMs in Spain run around €25–65, against €8–15 for a similar B2B audience on Meta, so what decides is cost per <em>qualified</em> lead. Our rule of thumb: if one new client is worth €5,000 or more, LinkedIn usually pays. Below about €2,000 per deal it rarely does, and Google Search is the better start. More in <a href="/blog/linkedin-ads-b2b-spain/">LinkedIn Ads for B2B in Spain</a>.</p>
        <h3>TikTok</h3>
        <p>TikTok shows video based on what people have watched before, not on who they follow. That makes it strong for discovery: a 20-second clip of a catamaran at anchor can put a trip into the head of someone who wasn&apos;t looking. It has the cheapest CPM of the main platforms, and it&apos;s the easiest place to lose money if you can&apos;t produce video at pace. For online shops with an average order above roughly €200, it is rarely profitable; our <a href="/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs Meta vs TikTok comparison</a> has the figures. See also <a href="/blog/tiktok-ads-mallorca-tourism/">TikTok Ads for Mallorca tourism</a> and <a href="/blog/tiktok-organic-paid/">why Spark Ads beat boosted posts</a>.</p>
        <h3>Pinterest</h3>
        <p>Pinterest works for purchases people plan visually over weeks: interiors and window coverings, furniture, weddings, fashion, food and DIY. The media is cheap, with CPCs of roughly €0.10–1.50, and that&apos;s the trap: it&apos;s easy to buy reach that never converts. We judge Pinterest on cost per acquisition, or per qualified showroom visit, and nothing else. Read <a href="/blog/pinterest-ads-home-interiors-local-2026/">who Pinterest Ads actually work for</a>.</p>

        <h2>When paid social is the wrong channel</h2>
        <p>We&apos;d rather lose the brief than run a channel that can&apos;t pay back. We advise against paid social when:</p>
        <ul>
          <li><strong>Your buyers already search for what you sell.</strong> <a href="/services/google-ads/">Google Ads</a> captures that intent more cheaply. A search for &ldquo;commercial property lawyer Palma&rdquo; is a stronger buying signal than any LinkedIn impression.</li>
          <li><strong>Nobody can supply creative.</strong> Meta ads tire in weeks, TikTok ads in days. If no one (you, us or your agency) can produce new assets every week, don&apos;t start.</li>
          <li><strong>The budget is too small for the platform to learn.</strong> LinkedIn in particular needs enough media budget to produce usable data. Below that, it&apos;s a learning exercise, not a performance channel, and we&apos;ll tell you so on the first call.</li>
          <li><strong>You want a summer-only burst on TikTok.</strong> The algorithm keeps no memory between seasons. A small always-on budget from February works. Eight weeks in July doesn&apos;t.</li>
          <li><strong>You&apos;re B2B and someone suggests TikTok.</strong> Decision-makers are there, but not in buying mode.</li>
          <li><strong>Your tracking can&apos;t tell a lead from a sale.</strong> Fix that first. Until then, any verdict on a channel is a guess.</li>
        </ul>
        <p>The same honesty applies to hiring us. With a small ad budget, an agency retainer rarely makes sense for either side, so run it yourself. With a very large Meta budget, a dedicated in-house team usually iterates faster. In between, an agency is usually better value, because running Meta well takes 8–12 hours a week per account. We&apos;ll tell you on the first call which of these applies.</p>

        <h2>How we build the accounts</h2>
        <h3>Meta</h3>
        <p>We separate prospecting from retargeting, each with its own audiences, creative and frequency cap. For online shops that usually means Advantage+ Shopping for prospecting and Dynamic Product Ads for retargeting. Audiences are split by lead source, geography and language. German-speaking audiences get creative written in German, not translated. Retargeting runs as a sequence, so the message matches where someone is in their booking or buying journey.</p>
        <p>When a boutique hotel in Calvià moved its Meta account to us from in-house, we found audiences that had never been refreshed, creative recycled from Instagram posts, a pixel double-counting OTA-assisted bookings and no frequency caps. Part of the fix was the Conversions API, connected to the hotel&apos;s property management system. <a href="/blog/meta-ads-agency-vs-in-house/">The full write-up</a>.</p>
        <h3>LinkedIn</h3>
        <ul>
          <li><strong>Objective: Lead Generation</strong>, with LinkedIn&apos;s pre-filled Lead Gen Forms. Not &ldquo;Website Visits&rdquo;, the setting we most often find in accounts we inherit.</li>
          <li><strong>Audiences of roughly 80,000–400,000 members for Spain.</strong> Above a million almost always costs too much per lead. Below 50,000, frequency becomes a problem quickly.</li>
          <li><strong>Three to five precise job titles to start.</strong> Directors and above run separately from managers, because the creative and the call to action differ.</li>
          <li><strong>Exclusions:</strong> your customer list as a suppression audience, plus students and entry-level roles.</li>
          <li><strong>Job-title targeting and a Matched Audience</strong> (website visitors or a CRM list) run side by side. The winner sets the direction for scaling.</li>
          <li><strong>Separate awareness, consideration and conversion campaigns</strong>, each with its own audience and format.</li>
        </ul>
        <p>Mallorca alone is a small senior audience, so we pair the island with Spain-wide reach and use profile language to reach German- and English-speaking executives separately.</p>
        <h3>TikTok</h3>
        <p>We don&apos;t spend on TikTok until organic posting has shown what works: four weeks, three videos a week. Then we pick the top three by average watch time and completion rate, not likes, and run them as Spark Ads at around €50 a day across the three. A four-week test at that level comes to roughly €1,400. We leave the campaign untouched for the first three weeks while it learns. Creator videos, with usage rights agreed, run the same way. Once the pixel records bookings or purchases, we optimise towards that event, not traffic.</p>
        <h3>Pinterest</h3>
        <p>The Pinterest tag (or Conversions API) goes in before the first euro is spent. Without it there are no site-visitor audiences and no way to tell whether anything worked. For a showroom, delivery is limited to its catchment area and the address goes on the creative. Pins are vertical (2:3), light on text, and land on a page that matches them.</p>

        <h2>Tracking: teaching the platform what a sale is</h2>
        <p>Tell a platform that a form fill is the goal and it will find you the cheapest form fills: the lowest intent, the smallest companies, the wrong job titles. So tracking comes before scaling:</p>
        <ul>
          <li><strong>Server-side tagging</strong> on a subdomain of yours (typically track.yourdomain.com), so data reaches the platforms from your server, not from a browser that blocks it.</li>
          <li><strong>Conversion APIs</strong> (Meta&apos;s Conversions API, LinkedIn&apos;s Conversions API, TikTok&apos;s Events API) sending hashed first-party data, with consent.</li>
          <li><strong>Conversions from your CRM.</strong> The click ID (fbclid for Meta, li_fat_id for LinkedIn) is saved with the lead. When the lead qualifies or closes, that event goes back to the platform with its real value, so the algorithm looks for buyers, not form-fillers.</li>
          <li><strong>A monthly reconciliation</strong> of platform-reported revenue against your ledger. We aim for less than 15% difference. More than that means something in the chain is broken.</li>
        </ul>
        <p>Every platform over-claims. In our own quarter-on-quarter measurements, Meta over-attributes by roughly 25–40% and TikTok by 35–55%. So we report on your CRM numbers and use platform figures to steer, not to judge. The engineering sits in our <a href="/services/analytics/">analytics and tracking service</a>. The method is in <a href="/blog/crm-conversion-imports/">CRM offline conversions</a>.</p>

        <h2>Creative: what we test, and how often</h2>
        <ul>
          <li><strong>Media briefs creative, not the other way round.</strong> The brief names the ad set, the hook to test, the proof point to lead with and what the call to action must achieve. Brand input comes after.</li>
          <li><strong>One variable per test.</strong> Change the hook, the visual and the offer at once and you learn nothing. Hooks come first, because the opening seconds decide most of the result, so we often run the same body with several openings.</li>
          <li><strong>Every Friday</strong> we switch off anything below threshold. <strong>Once a month</strong> we pick the three strongest patterns and brief the next month&apos;s creative around them. The library of what works for your brand gets more useful with every round.</li>
          <li><strong>Fatigue sets the pace.</strong> Meta ads typically tire within two to four weeks and TikTok ads within five to fourteen days, so new creative has to arrive every week.</li>
          <li><strong>We test where it&apos;s cheapest.</strong> A hook that wins on TikTok usually works on Meta.</li>
        </ul>
        <p>We can produce the creative through our <a href="/services/creative/">creative production service</a> (brand templates, creators with usage rights agreed, editing), or brief your team or agency. On the Jaguar Land Rover campaign our founder ran in 2020, before pmax, the brand&apos;s own agency shot the footage and he turned it into an ad library for the Facebook and Instagram feeds and Stories. More on method: <a href="/blog/creative-testing-framework/">creative tests that build on each other</a> and <a href="/blog/meta-creative-volume/">building a Meta creative pipeline</a>.</p>

        <h2>Two campaigns our founder led before pmax</h2>
        <p>Both campaigns below were run in 2020 by our founder, Philipp Enders, before he founded pmax in 2023. We show them because the method is the one we still use.</p>
        <p><strong><a href="/cases/automotive/">Jaguar Land Rover: Meta brand campaign</a>.</strong> Eight months of awareness campaigns on Facebook and Instagram, April to November 2020. The measure was agreed before launch: ad recall, with every audience and format tested against a hold-out. Meta&apos;s automatic placements ran, and spend then followed where recall was cheapest, which ended up roughly 60/40 in favour of Facebook. Results: <strong>+9.4%</strong> estimated ad recall lift, <strong>−8.5%</strong> cost per estimated ad recall lift per person, and <strong>−68%</strong> cost per landing page view.</p>
        <p><strong><a href="/cases/vc-investor/">Early-stage VC investor: LinkedIn event sign-ups</a>.</strong> Six weeks in three phases: awareness among CTOs, CEOs and founders plus the fund&apos;s own lists, then retargeting people who had watched 50% or 75% of the first video, then the tightest group of all. Video view-through rate ran <strong>50% above</strong> LinkedIn&apos;s global benchmark and CPM <strong>48% below</strong> it. Conversion-phase CTR was <strong>250% higher</strong> than in the awareness phase. One result is still unexplained: people who had watched 75% of the video outperformed those who had watched 97%. The case reports it anyway.</p>

        <h2>What you get each month</h2>
        <ul>
          <li><strong>A weekly working session</strong> where you see what changed in the account and why.</li>
          <li><strong>The Friday creative review:</strong> what was switched off, what&apos;s winning, what&apos;s being briefed next.</li>
          <li><strong>A monthly written report</strong> on leads, bookings or revenue from your CRM, reconciled against the platforms: what changed, what we learned, what we&apos;re testing next.</li>
          <li><strong>A quarterly review</strong> with your commercial team.</li>
          <li><strong>A flat monthly fee</strong> agreed before we start, typically €1,500–€5,000 depending on the number of channels and the scope. It&apos;s never a percentage of media spend, so we gain nothing from recommending a bigger budget. You pay for media directly to the platforms; we never handle it.</li>
          <li><strong>Your Meta Business Manager stays yours.</strong> We work inside it as a manager, not as the account owner.</li>
          <li><strong>Minimum term:</strong> three months, then monthly.</li>
          <li><strong>Meta Business Partner.</strong> pmax is a Meta Business Partner.</li>
        </ul>

        <h2>How it starts</h2>
        <p>Share read access to your ad accounts and we&apos;ll send back a one-page diagnosis with three concrete things to fix. It&apos;s free, with no deck. If we then work together, we start by listening (the business first, then the data, then the platforms) before writing a plan with a fixed scope. Tracking usually gets fixed first. Most accounts produce meaningful data within two to four weeks of launch. A full picture of cost per acquisition and audience saturation takes six to twelve weeks, and longer where the sales cycle is long.</p>
      </>
    ),
    faqs: [
      { q: 'Which platform should we start with?', a: 'It depends on how your customers buy. Consumer brands and Mallorca hospitality businesses usually start on Meta. B2B services where one client is worth €5,000 or more start on LinkedIn. TikTok only makes sense if you can produce video at pace. Pinterest suits purchases people plan visually, such as interiors, window coverings and weddings. If people already search for what you sell, Google Ads often comes first.' },
      { q: 'What ad budget do we need?', a: 'It depends on the platform and the goal. A meaningful TikTok test is around €50 a day for four weeks, roughly €1,400. For Meta and LinkedIn we size the budget against what you want to achieve, and we\'ll tell you on the first call if it\'s too thin to produce usable data. You pay the media directly to the platforms, separately from our fee.' },
      { q: 'How much does your paid social management cost?', a: 'A flat monthly fee agreed up front, typically €1,500–€5,000 depending on the number of channels and the scope. We never charge a percentage of your media spend, so we have no reason to push a bigger budget. The minimum term is three months, then monthly.' },
      { q: 'Do you produce the creative, or only run the ads?', a: 'Both are possible. We can produce it through our creative production service (brand templates, creators with usage rights agreed, editing), or brief your in-house team or agency. Either way the brief comes from the media data: which hook to test, which proof point to lead with, what the call to action must achieve.' },
      { q: 'How do you know the results are real when every platform over-reports?', a: 'We send conversions server-side through Meta\'s Conversions API, LinkedIn\'s Conversions API and TikTok\'s Events API, and feed qualified leads and sales back from your CRM with their real values. Once a month we reconcile platform-reported revenue against your ledger and aim for less than 15% difference. In our own measurements Meta over-claims by roughly 25–40% and TikTok by 35–55%, so we report on your CRM numbers.' },
      { q: 'How long before we see results?', a: 'Most accounts produce meaningful data within two to four weeks. A full picture of cost per acquisition and audience saturation takes six to twelve weeks, and longer for long sales cycles. On TikTok we post organically for four weeks before spending, then leave the first Spark Ads untouched for three weeks.' },
      { q: 'Should we hire in-house instead of an agency?', a: 'Sometimes. With a small ad budget, running it yourself usually makes more sense than paying a retainer. With a very large Meta budget, a dedicated in-house team usually iterates faster. In between, an agency is usually better value, because running Meta well takes 8–12 hours a week per account across creative testing, frequency, audiences and attribution.' },
    ],
    relatedCase: { slug: 'automotive', variant: 'is-mint', title: 'Jaguar Land Rover — +9.4% ad recall lift via Meta (2020, led by our founder before pmax)' },
    promoEyebrow: 'Free 30-min audit',
    promoHeadline: 'Want a second opinion on your account?',
    promoDeck: 'Share read access — we will send back a one-page diagnosis with three concrete things to fix this quarter. No sales pressure, no deck.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'paid-social-audit',
  },

  {
    slug: 'seo',
    num: '04',
    metaTitle: 'SEO agency — technical, multilingual & content SEO | pmax',
    metaDesc: 'SEO for brands across Europe: technical audits, content written with your experts, hreflang done properly in EN, DE and ES. Flat monthly fee, no shortcuts.',
    pageTitle: <>SEO agency.</>,
    deck: 'Technical SEO, content and multilingual SEO for brands across Europe, run from Calvià in Mallorca. Below: what we check, what you get each month, how long it takes, and when SEO is the wrong channel for you.',
    stats: [
      { num: '+365%', label: 'monthly revenue in eight months for LEDXpress (e-commerce, DACH)' },
      { num: '193', label: 'keywords on page one for PRIMUNDUS after a regional SEO rebuild' },
      { num: '0.8% → 1.9%', label: 'organic click-through rate for Unisono Luxury Homes, year on year' },
      { num: 'EN · DE · ES', label: 'languages we write, build and track SEO in (plus Catalan in Mallorca)' },
    ],
    sectionKicker: 'the channel',
    prose: (
      <>
        <p>Most SEO agency pages list the same four things: technical, content, links, local. So does this one. The difference is what sits under each heading, and the cases where we&apos;d tell you to spend the money elsewhere.</p>
        <p>We&apos;re based in Calvià, Mallorca, and work for brands across Europe. Most of our SEO clients sell into German-, English- or Spanish-speaking markets, often all three. Every result quoted here comes from a case study you can read in full.</p>

        <h2>How an engagement starts</h2>
        <p>Every engagement starts with a listening phase. We get read access to Google Search Console and Analytics (and Google Ads, if you run it). We talk to the people who sell and the people who maintain the website. Then you get a written plan and a fixed scope.</p>

        <h2>The technical audit: what we check and how</h2>
        <p>We crawl the site the way a search engine does. Then we compare what we find with what Search Console says Google has actually indexed. The gaps between the two are usually where the problems are. On a typical site we work through:</p>
        <ul>
          <li><strong>Crawling and indexation.</strong> Parameter URLs, faceted navigation that produces thousands of near-duplicate pages, canonical chains, and pages that use up crawl budget without ever converting.</li>
          <li><strong>Speed, template by template.</strong> Core Web Vitals checked per page type (category, product, article), because one slow template drags down hundreds of pages. The usual culprits are the image pipeline and third-party tags.</li>
          <li><strong>Internal linking.</strong> Whether authority flows from the pages that earn links to the pages that make money. In e-commerce that usually means the path from category to product.</li>
          <li><strong>Structured data.</strong> Product, Offer, BreadcrumbList, Organization and Review markup where it is true and useful, checked in Google&apos;s Rich Results Test.</li>
          <li><strong>Language versions.</strong> Hreflang tags, a separate URL per language, and whether a script that redirects visitors by location hides some versions from Google.</li>
          <li><strong>Forms and tracking.</strong> If an enquiry form fails without anyone noticing, no ranking gain will ever show up as revenue. We check that the events we&apos;ll report on actually fire.</li>
        </ul>
        <p>The output is a prioritised backlog, not a 90-page PDF. Each item has an owner, an expected impact and a status, and your developers work from the same list.</p>
        <p>Sometimes the honest finding is that the platform itself is the brake. For <a href="/cases/unisono/">Unisono Luxury Homes</a>, a Mallorca villa brand, the old stack had slow Core Web Vitals, form handling that broke under load, and hreflang fighting the site&apos;s own language detection. We kept the design pixel-identical, moved it to a faster stack, and only then optimised.</p>

        <h2>Keyword research: revenue first, volume second</h2>
        <p>A keyword tool tells you how many people search, not whether they buy. So we score every target on commercial intent, traffic potential and the margin on what the page would sell. Then we group queries by intent, so that one strong page covers a whole cluster instead of five thin pages competing with each other.</p>
        <p>If you run Google Ads, we use it as a permanent test bed for SEO. The search terms that already convert there show us within weeks which organic targets are worth months of work. That is how we ordered the roadmap for <a href="/cases/ledxpress/">LEDXpress</a>.</p>
        <p>Two more lessons from client work:</p>
        <ul>
          <li><strong>The person searching isn&apos;t always the customer.</strong> For <a href="/cases/primundus/">PRIMUNDUS</a>, a German 24-hour care provider, the searcher is almost never the person who needs care. It&apos;s the adult child or the spouse, searching in different words, with different worries. The old site was written for the patient, so we rewrote it for the family.</li>
          <li><strong>Some categories have no search demand yet.</strong> <a href="/cases/preo/">PREO Software AG</a> trades used software licences, a category most procurement teams don&apos;t know exists. Nobody searches for the product, so the content starts with the problems it solves and leads step by step to the commercial queries.</li>
        </ul>

        <h2>Content written with the people who know the subject</h2>
        <p>We map the questions buyers ask at each stage, decide which page answers each one, and brief the people in your business who actually know the answers. We handle the SEO, the briefs, the editing and the publishing. Your team brings the knowledge. Every piece carries a real author and a date.</p>
        <p>Content isn&apos;t only new articles:</p>
        <ul>
          <li>For LEDXpress, it meant rewriting category pages around what someone buying that product needs to see, and adding categories where whole commercial clusters were missing.</li>
          <li>For PRIMUNDUS, it meant a network of regional pages. These were built only for towns with real search demand, because a page for every town would have competed with itself.</li>
          <li>For Unisono, it meant pruning thin, off-intent pages. Impressions went down on purpose, and the pages that remained ranked higher.</li>
        </ul>
        <p>We don&apos;t change the date on pages that haven&apos;t changed. Google&apos;s guidance on helpful content lists that as a warning sign. When something real changes (prices, rules, the season), we update the page and show a &ldquo;Last updated&rdquo; date.</p>

        <h2>International and multilingual SEO</h2>
        <p>This is where we have the most hands-on experience. Our own site runs in English, German and Spanish, and so did Unisono&apos;s.</p>
        <p>The basics:</p>
        <ul>
          <li>one URL per language</li>
          <li>hreflang tags that tell Google which pages are versions of each other</li>
          <li>a visible language switch on every page</li>
          <li>no automatic redirects by IP address (Google calls IP location analysis &ldquo;difficult and generally not reliable&rdquo;)</li>
          <li>every language version written or edited by a native speaker, never auto-translated</li>
        </ul>
        <p>The part most agencies skip is checking what Google actually does with all that, because hreflang is a hint, not a command. We ran our own weekly rank check on 9 November 2026 from Spain, with Google set to English. pmax.online appeared eight times for English keywords, and six of those results were our Spanish pages. Our hreflang tags were correct. A standard ranking report would have shown eight reasonable positions and hidden the fact that most were in the wrong language.</p>
        <p>So we track each language market separately, and we check which page ranks, not only where it ranks. The full write-up is in <a href="/blog/google-ranking-not-what-customers-see/">Your Google ranking is not what your customer sees</a>. On Shopify, Markets can handle hreflang, but the defaults are usually wrong (more in <a href="/blog/shopify-seo-2026/">our Shopify SEO checklist</a>).</p>

        <h2>Local SEO</h2>
        <p>For businesses with premises or service areas, the Google Business Profile does a lot of the work. We keep categories, opening hours and service areas accurate. We keep your name, address and phone number consistent across directories, and we answer reviews in the language they were written in. For several locations, we build location pages only where there is real demand, as we did for PRIMUNDUS. If your business is on the island, our <a href="/seo-company-mallorca/">SEO company in Mallorca</a> page covers the four-language local market.</p>

        <h2>Links and authority: earned, not bought</h2>
        <p>We earn links through digital PR, partnerships and content worth citing, from sources that matter in your sector. For PRIMUNDUS that meant German healthcare and senior-care sources. For PREO it meant the German B2B software landscape. No private blog networks, no paid links: they are the fastest way to lose months of work to the next core update.</p>
        <p>Authority also comes from your own site: named authors with real expertise, genuine reviews, and dates you can trust. Google says E-E-A-T isn&apos;t a ranking factor in itself, so we treat it as a description of a trustworthy page, not a checklist to game.</p>

        <h2>What you get each month</h2>
        <ul>
          <li><strong>A senior SEO lead</strong> running your programme, with weekly working sessions where you see what&apos;s being built.</li>
          <li><strong>A live backlog</strong> your team can see: every fix and every piece of content, with its status and owner.</li>
          <li><strong>Content production</strong>, by us or together with your in-house team. Your choice.</li>
          <li><strong>A monthly written report</strong>: what shipped, what moved, what we&apos;re doing next.</li>
          <li><strong>A quarterly business review</strong> that ties organic growth to revenue, not just rankings.</li>
        </ul>

        <h2>How we report results</h2>
        <p>We report three layers every month, and we&apos;re clear about which one matters:</p>
        <ol>
          <li><strong>Rankings: a leading indicator.</strong> Tracked per language market and read as a weekly trend, with the ranking URL next to the position.</li>
          <li><strong>Traffic and its quality:</strong> clicks, click-through rate and what those visitors do, from Search Console and Analytics, filtered by country and query. Where Search Console and the rank tracker disagree, Search Console is closer to what your customers saw.</li>
          <li><strong>Enquiries, pipeline and revenue from organic: the actual goal.</strong> This only works if the tracking is right, which is why the audit checks it. Our <a href="/services/analytics/">analytics and tracking</a> work covers the deeper setup.</li>
        </ol>
        <p>We compare like with like: the same period a year earlier, or the last six months against the six before. And we say when a number is small. Unisono&apos;s organic clicks only went from 354 to 381. The real change was in click-through rate and position (below), in a luxury category where every click is worth four figures.</p>

        <h2>Results from our SEO programmes</h2>
        <ul>
          <li><strong><a href="/cases/ledxpress/">LEDXpress</a></strong>, LED lighting e-commerce: +365% monthly revenue in eight months. Organic clicks went from 1,030 to 3,430 a month, conversion rate from 1.45% to 2.30%, and average position from 41.6 to 22.3.</li>
          <li><strong><a href="/cases/primundus/">PRIMUNDUS</a></strong>, 24-hour care in Germany: +535% impressions and +182% clicks in the last six months against the six before. 193 keywords on page one, 79 in the top three, 22 in position one.</li>
          <li><strong><a href="/cases/preo/">PREO Software AG</a></strong>, B2B software: +72.2% organic clicks year on year and +143% page-one keywords. 132 keywords on page one, 41 in the top five, 25 in the top three.</li>
          <li><strong><a href="/cases/energy-utility/">B2B energy utility</a></strong>, Germany: +31% organic impressions year on year and a 24.4% improvement in average ranking position.</li>
          <li><strong><a href="/cases/unisono/">Unisono Luxury Homes</a></strong>, Mallorca: organic click-through rate from 0.8% to 1.9% and average position from 34.9 to 20.2, year on year, with hreflang across English, German and Spanish.</li>
        </ul>

        <h2>How long it takes</h2>
        <p>Technical fixes can move things within weeks. Content programmes take months to compound, and stable, defensible organic growth takes longer still.</p>
        <p>The cases above fit that pattern: LEDXpress&apos;s numbers are eight months in, PRIMUNDUS&apos;s cover six months, and PREO&apos;s and the energy utility&apos;s are year on year.</p>
        <p>What slows SEO down most is changes that can&apos;t be shipped. With the energy utility, the technical fixes were the easy part. Getting them approved in a listed, regulated company was the real constraint, and the pace followed the slowest sign-off. Anyone promising page one in a few weeks is either fibbing or doing something risky.</p>

        <h2>When SEO is the wrong channel</h2>
        <p>We&apos;d rather tell you this before you sign than six months in. SEO is probably not the right first investment if:</p>
        <ul>
          <li><strong>You need enquiries in the next few weeks.</strong> Paid search can produce leads within days of launch if the account is set up properly. SEO can&apos;t. Start with <a href="/services/google-ads/">Google Ads</a> and build organic alongside it.</li>
          <li><strong>Your season starts before the content can rank.</strong> Rankings need to be in place before demand peaks. If peak season is two months away, SEO is for next year&apos;s peak.</li>
          <li><strong>Nobody searches for what you sell yet, and you can&apos;t commit to a year of content.</strong> In that case the content has to teach the market first. That is how PREO&apos;s category was opened, and its results are measured year on year.</li>
          <li><strong>Nobody can change the website.</strong> If every edit takes a quarter to approve, plan for that pace, or fix the process first.</li>
          <li><strong>The site itself is broken.</strong> If forms fail or pages crawl under load, fix the platform before paying for SEO on top of it.</li>
        </ul>
        <p>Often the answer is both: paid for the demand that exists today, organic for the margin over the next two years. We&apos;ll tell you which applies to you on the first call.</p>

        <h2>SEO and AI search</h2>
        <p>ChatGPT, Perplexity, Gemini and Google&apos;s AI Overviews rely on much of the same groundwork: crawlable pages, clear facts, structured data, and a consistent identity across the web. The technical audit above helps there too. What SEO doesn&apos;t cover is checking what those AI systems actually say about your brand, and correcting it. That is a separate programme: see <a href="/services/ai-visibility/">AI search visibility</a> and <a href="/blog/what-is-generative-engine-optimisation/">what generative engine optimisation is</a>.</p>

        <h2>What it costs</h2>
        <p>A flat monthly fee, agreed up front and based on scope: how many languages, how large the site is, and how much content we produce. Typical retainers run €1,500–€5,000 a month. Never a percentage of your media spend. Minimum term: three months, then monthly. Why we price this way: <a href="/blog/agency-pricing-honest/">why we charge flat fees</a>.</p>
      </>
    ),
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Technical fixes can move things within weeks. Content programmes take months to compound, and stable organic growth takes longer still. Our case results were measured at eight months (LEDXpress), over a six-month window (PRIMUNDUS) and year on year (PREO). Anyone promising page one in a few weeks is either fibbing or doing something risky.' },
      { q: 'What does an SEO agency actually do each month?', a: 'With us, a senior SEO lead runs the programme and works with your team every week. Technical fixes and content move through a backlog you can see. Every month you get a written report on what shipped, what moved and what\'s next. Every quarter there\'s a review that ties organic results to revenue.' },
      { q: 'How much does SEO cost with pmax?', a: 'A flat monthly fee agreed up front, based on scope: the number of languages, the size of the site and how much content we produce. Typical retainers run €1,500–€5,000 a month, and we never charge a percentage of media spend. The minimum term is three months; after that it runs month to month.' },
      { q: 'Can you do SEO in German, Spanish and English?', a: 'Yes. Our own site runs in all three. We build a separate page per language with correct hreflang, and each version is written or edited by a native speaker. We also track rankings per language market, because Google doesn\'t always show the language version you\'d expect. In our own check from Spain, English searches mostly returned our Spanish pages.' },
      { q: 'Do you buy links?', a: 'No. We earn links through digital PR, partnerships and content worth citing. Paid links and private blog networks are the fastest way to lose months of work to a core update.' },
      { q: 'How do you measure SEO success?', a: 'Three layers, every month. Rankings are a leading indicator, tracked per language market. Traffic and its quality come from Search Console and Analytics. Enquiries, pipeline and revenue from organic are the actual goal.' },
      { q: 'When is SEO the wrong investment?', a: 'When you need enquiries within weeks, when your season starts before content can rank, or when nobody can change the website. In those cases we\'ll recommend paid search first, or fixing the site first, and we\'ll say so on the first call.' },
    ],
    relatedCase: { slug: 'ledxpress', variant: 'is-mint', title: 'LEDXpress — +365% revenue from SEO in eight months' },
    promoEyebrow: 'Free 30-min SEO audit',
    promoHeadline: 'Want a second opinion on your SEO?',
    promoDeck: 'Share read access to Search Console and Analytics. We\'ll send back a one-page diagnosis with three concrete things to fix this quarter. No deck, no pitch.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'seo-audit',
  },

  {
    slug: 'conversion-design',
    num: '05',
    metaTitle: 'CRO agency: landing pages, forms and checkouts | pmax',
    metaDesc: 'Landing pages, booking flows, forms and checkouts. We find where buyers drop out, fix it before you buy more traffic, and A/B test where traffic allows.',
    pageTitle: <>Conversion design <em>(CRO)</em>.</>,
    deck: 'Landing pages, booking flows, forms and checkouts. We find where motivated buyers drop out, fix that before you spend more on traffic, and A/B test only where your traffic is large enough to show a result. Built in WordPress, Shopify or custom HTML, documented and handed over so your team can keep editing.',
    stats: [
      { num: '+183%', label: 'phone-number clicks year on year for Unisono Luxury Homes, after a site rebuild run alongside SEO and paid search' },
      { num: '+59%', label: 'conversion rate (1.45% → 2.30%) for LEDXpress, where an SEO programme rewrote every category and key landing page' },
      { num: 'Tested', label: 'only where your traffic can reach a result. Otherwise we fix what is clearly broken and tell you so' },
      { num: 'Yours', label: 'pages built in your CMS, in your name, with documentation handed over' },
    ],
    sectionKicker: 'the conversion path',
    prose: (
      <>
        <p>Most ad accounts we&apos;re asked to review aren&apos;t short of traffic. They lose the visitor after the click: a landing page that doesn&apos;t match the ad, a form that asks for too much too early, a booking flow that breaks on a phone, a checkout that adds costs at the last step. Every euro you spend on media runs through those pages, so fixing them often does more than raising the budget.</p>
        <p>Conversion design is our name for that work: finding where motivated buyers drop out, fixing it, and testing changes where there&apos;s enough traffic to tell a real difference from noise. This page explains how we do it, what we build it in, what you get, and when we&apos;d tell you to spend the money elsewhere.</p>

        <h2>Who this is for</h2>
        <ul>
          <li><strong>Businesses already paying for traffic</strong> through <a href="/services/google-ads/">Google Ads</a>, Microsoft Ads or <a href="/services/paid-social/">paid social</a>, where the landing page decides what each click is worth.</li>
          <li><strong>Lead-generation businesses</strong> with enquiry, quote or valuation forms, where the job is to get the right people to finish the form and let the wrong ones drop out early.</li>
          <li><strong>Hotels, rentals, charters and experiences</strong> with booking flows, where a guest who gives up on your site often books the same stay through a portal. See <a href="/blog/hotel-direct-bookings/">how hotels win more direct bookings</a>.</li>
          <li><strong>Online shops</strong> with product pages and checkouts, especially those selling in more than one country or language.</li>
          <li><strong>Call-first businesses</strong>, where the conversion that matters is a phone call, not a form.</li>
        </ul>
        <p>We work in English, German and Spanish, from Calvià in Mallorca, for clients across Europe and beyond.</p>

        <h2>What we usually find</h2>
        <ul>
          <li><strong>The ad promises one thing, the page talks about another.</strong> A search for a specific service lands on the home page, or the offer in the ad isn&apos;t on the page at all.</li>
          <li><strong>Forms that ask for everything at once.</strong> Fields the sales team never uses, a mandatory phone number, a CAPTCHA that fails on mobile, an error message that clears everything the visitor typed.</li>
          <li><strong>Phone numbers nobody can tap.</strong> For service businesses the call is often the conversion, yet the number sits in the footer, sometimes as an image, and nobody tracks the tap.</li>
          <li><strong>Mobile as an afterthought.</strong> Pages designed on a desktop screen push the call to action below several screens of text on a phone, which is where most paid social traffic arrives.</li>
          <li><strong>Slow pages.</strong> Large images, sliders, chat widgets and a stack of tracking scripts loading before the content. Core Web Vitals from real visitors usually point straight at the cause.</li>
          <li><strong>Checkouts with surprises.</strong> Shipping costs that appear only at the last step, forced account creation, or a payment method that buyers in one of your markets expect and can&apos;t find.</li>
          <li><strong>Forms that fail silently.</strong> On <a href="/cases/unisono/">Unisono&apos;s</a> old site, form handling broke under load and enquiries were lost without anyone noticing. No redesign or test fixes that. Finding it does.</li>
          <li><strong>No measurement of the steps in between.</strong> The account knows how many people converted, but not where the others left.</li>
        </ul>
        <p>Most of these are cheap to fix once someone looks. The hard part is looking at the pages the way a buyer does, on a phone, in their language, with the ad they just clicked still in mind.</p>

        <h2>How we work</h2>
        <h3>1. Listen, and check the measurement</h3>
        <p>We start with the people who sell: which enquiries turn into customers, which questions come up on every call, which objections come up again and again. Then we check whether each step of the funnel is measured. If the tracking can&apos;t see where people leave, we fix that first, either within this work or through our <a href="/services/analytics/">analytics and tracking service</a>. Without it, every later decision is a guess.</p>
        <h3>2. Diagnose</h3>
        <p>We look at funnel steps in GA4, form analytics (the field where people give up), session recordings and heatmaps in Microsoft Clarity or Hotjar, Core Web Vitals from real-user data, and the search terms and ads that send traffic to each page. We watch recordings of real sessions on phones and in every language you sell in. Where it helps, we ask your customers directly: a short survey after a purchase or enquiry, or a few conversations with recent buyers about what nearly stopped them.</p>
        <p>You get a written diagnosis: where buyers drop out, the evidence for why, and a list of fixes ranked by how much traffic and revenue runs through each page. Every fix is labelled as a clear defect, established good practice, or a hypothesis that needs a test, so you know which recommendations rest on what.</p>
        <h3>3. Fix what&apos;s clearly broken</h3>
        <p>Broken forms, missing tap-to-call, untracked steps, slow templates, error messages that wipe the input. These don&apos;t need an A/B test. They need fixing, and we fix them first.</p>
        <h3>4. Design and build</h3>
        <p>Landing pages, multi-step forms, enquiry and booking flows, product pages and checkout improvements. We build in your CMS so your team can edit the pages after launch. Most of our builds are in WordPress, some are in Shopify, and some are custom HTML builds where speed and control matter more than a page builder. If your site runs on another system, we work with your developers and hand over designs, copy and a written specification.</p>
        <h3>5. Test where traffic allows</h3>
        <p>An A/B test needs enough conversions on each variant to separate a real difference from chance. Before a test starts, we work out whether your traffic can reach a result in a reasonable time. If it can, we write down the hypothesis, the primary metric, the smallest effect worth detecting and the sample size needed, and we don&apos;t stop a test early because one variant looks good after a few days. The testing tool is chosen per site, for example VWO, AB Tasty or a server-side setup.</p>
        <p>If your traffic is too small for a valid test, we say so. Then we work from qualitative evidence and before/after comparisons, and the report says plainly that this is weaker evidence than a controlled test.</p>
        <h3>6. Document and hand over</h3>
        <p>Every test goes into a test log, including the ones that lost, with what we expected and what happened. Templates and components are documented so your team can build the next page without us.</p>

        <h2>Landing pages for paid traffic</h2>
        <ul>
          <li><strong>One page per intent.</strong> Someone searching for an emergency repair and someone comparing annual service contracts need different pages, even if they buy from the same company.</li>
          <li><strong>Message match.</strong> The headline repeats the promise of the ad or the search term that brought the visitor. If the ad mentions an offer, the page shows it above the fold.</li>
          <li><strong>One main action.</strong> Call, enquire, book or buy. Secondary links stay out of the way.</li>
          <li><strong>Proof next to the decision.</strong> Reviews, guarantees, delivery and returns, prices if you publish them, and answers to the objections your sales team hears most.</li>
          <li><strong>Written natively per language.</strong> A German and a Spanish visitor get pages written in their language, not machine translations of the English page.</li>
          <li><strong>Indexing decided per page.</strong> Some campaign pages should rank, others duplicate your SEO pages and are better kept out of the index. We decide that with your <a href="/services/seo/">SEO</a> in mind.</li>
        </ul>
        <p>For Google Ads, landing page experience is one of the components of Quality Score, so a better page can also lower what you pay per click. For paid social, the page has to continue the story the ad started, in the same tone and with the same offer.</p>

        <h2>Forms and booking flows</h2>
        <ul>
          <li><strong>Only the fields sales actually uses.</strong> Every extra field costs completions. Qualification questions stay only where they save your team time.</li>
          <li><strong>Multi-step where it helps.</strong> For longer forms, easy questions come first and contact details last. It often works better than one long form, though not always, which is why we test it where traffic allows.</li>
          <li><strong>Mobile details.</strong> The right keyboard for phone and email fields, autofill, large tap targets, inline validation, and error messages that keep what the visitor typed.</li>
          <li><strong>Spam protection that doesn&apos;t block people.</strong> Invisible checks and server-side filtering first, a visible challenge only if needed.</li>
          <li><strong>Every step measured.</strong> Each step and the final submission are tracked with a value, and the lead goes to your CRM with its click ID, so Google, Meta and Microsoft can learn which enquiries became customers. More in <a href="/blog/crm-conversion-imports/">CRM offline conversions</a>.</li>
          <li><strong>A confirmation that answers &ldquo;what now?&rdquo;</strong> Who will get in touch and how, or what the guest should expect next.</li>
        </ul>

        <h2>Checkouts and product pages</h2>
        <p>For online shops, the questions are simpler and the money is closer. Can the buyer see the total cost before the last step? Can they check out as a guest? Are the payment methods people expect in each market available? Do delivery and returns sit next to the buy button? Do the price and availability on the page match what Google Shopping showed them, so the ad, the product page and the checkout tell the same story?</p>
        <p>The product data matters as much as the design. If titles, images and attributes in your Merchant Center feed are thin, the ads are weak before anyone reaches the page. That work overlaps with <a href="/google-ads-agency-ecommerce-spain/">Google Ads for e-commerce</a>, and we treat page and feed as one job.</p>

        <h2>Speed and accessibility</h2>
        <p>We check Core Web Vitals with data from real visitors, not just a lab test on a fast laptop, then remove what slows the page down: oversized images, unused scripts, third-party widgets nobody needs, tracking tags that load before the content. Moving tags to <a href="/blog/tracking-setup-guide/">server-side tagging</a> often helps, because fewer scripts run in the browser.</p>
        <p>We build to WCAG 2.1 AA as a target: sufficient contrast, keyboard navigation, labelled form fields, error messages that screen readers can announce, and alt text that describes what matters. The European Accessibility Act has applied since June 2025 to many e-commerce sites and services sold to consumers in the EU. We build with it in mind and show you where your current pages fall short. Whether and how the Act applies to your business is a question for your legal adviser; we don&apos;t give legal advice.</p>

        <h2>Recent builds</h2>
        <p>Two sites we built went live in December 2026. Both clients agreed to be named, and both are too new for results, so we don&apos;t quote any. You can look at them.</p>
        <ul>
          <li><strong>Mobile Tyre World</strong> (<a href="https://mobiletyreworld.com/" target="_blank" rel="noopener noreferrer">mobiletyreworld.com</a>), a 24/7 mobile tyre service in Sydney. We moved the site from Duda to a custom HTML build. It is built call-first: the phone number is the main action on every page, and Google Ads traffic lands on pages written for the searches it comes from.</li>
          <li><strong>Nielsen House</strong> (<a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">nielsenhouse.co.uk/shop</a>), a Certified QLOCKTWO Expert in Windermere. We custom-built the shop next to its existing WordPress site, with a Stripe checkout and 38 products, a Google Merchant Center feed and tracking in place from launch day. The tracking set-up is described on our <a href="/services/analytics/">analytics page</a>.</li>
        </ul>

        <h2>Results where conversion work was part of the programme</h2>
        <p>In these cases the pages were one part of wider work, so we don&apos;t claim the numbers for conversion design alone.</p>
        <ul>
          <li><strong><a href="/cases/unisono/">Unisono Luxury Homes</a></strong>, a Mallorca villa brand: we rebuilt the site on a faster stack while keeping the design, put the phone number above the fold on every page, rebuilt the enquiry forms as multi-step forms that post reliably, and fixed language switching. Alongside SEO, Google Ads and Microsoft Ads, phone-number clicks rose 183% year on year.</li>
          <li><strong><a href="/cases/ledxpress/">LEDXpress</a></strong>, an online shop for LED lighting: as part of an SEO programme, every category and key landing page was rewritten around buying intent and the templates were sped up. Conversion rate went from 1.45% to 2.30% (+59%) within eight months.</li>
          <li><strong><a href="/cases/imero/">IMERO e-label</a></strong>, a SaaS product: landing pages were rebuilt mobile-first, with clear calls to action, as part of a Google Ads rebuild that lifted sign-ups 307% year on year.</li>
        </ul>

        <h2>When we&apos;d advise against it</h2>
        <ul>
          <li><strong>The offer is the problem.</strong> If the price, the product or the availability doesn&apos;t work for buyers, a better page won&apos;t change that. We&apos;ll say so.</li>
          <li><strong>The traffic is wrong.</strong> If the campaigns bring people who were never going to buy, fix the targeting first. A page can&apos;t convert a mismatch.</li>
          <li><strong>The tracking can&apos;t see conversions.</strong> Then nobody can tell whether a change helped. That comes first.</li>
          <li><strong>You have too little traffic for an experimentation programme.</strong> Fixing defects still pays. Paying for months of A/B tests that can&apos;t reach a result doesn&apos;t.</li>
          <li><strong>Nobody can ship changes.</strong> If every edit needs a quarter of approvals, plan for that pace, or fix the process first.</li>
          <li><strong>You want a new look for its own sake.</strong> A redesign isn&apos;t a conversion strategy. For Unisono we kept the design and replaced what was underneath.</li>
        </ul>

        <h2>What you get</h2>
        <ul>
          <li><strong>A written diagnosis</strong> with fixes ranked by revenue at stake, each labelled by the evidence behind it.</li>
          <li><strong>Pages, forms and checkouts designed and built</strong> in your CMS, checked on real phones and in each language you sell in.</li>
          <li><strong>A test plan and a test log</strong> where your traffic allows testing, with losing tests recorded as carefully as winners.</li>
          <li><strong>A written note the same working day</strong> for every significant change (a page launched, a test started or stopped), all kept in one shared change log you can open at any time, plus a short status note every two weeks on top of the monthly report. <a href="/reviews/">Why we work this way</a>.</li>
          <li><strong>Everything in your name.</strong> Your CMS, your testing tool account, your analytics. Templates and documentation are handed over, so nothing depends on us.</li>
          <li><strong>One team for the page and the traffic.</strong> pmax is a Google Partner, Meta Business Partner and Microsoft Advertising Partner, so the people who build the page also see what the ads promise and what the clicks cost.</li>
        </ul>

        <h2>How we charge</h2>
        <p>A flat monthly fee, agreed before we start, between €1,500 and €5,000 a month depending on scope. It&apos;s never a percentage of your ad spend. Many clients combine conversion design with Google Ads or paid social in one retainer, because the page and the traffic work best when one team owns both. Our proposals are worked out from a day rate of €700, so you can see how much time a fee buys. Minimum term: three months, then monthly. Details and how to compare offers: <a href="/pricing/">Pricing</a>.</p>

        <h2>How it starts</h2>
        <p>Send us the page that gets the most paid traffic and read access to your analytics. We&apos;ll send back a one-page diagnosis with the three biggest leaks we can see. It&apos;s free, with no deck. If we then work together, we start by listening to your sales team before we touch a single page. For a self-check first, try our <a href="/blog/conversion-rate-optimisation-checklist/">conversion rate optimisation checklist</a>.</p>
      </>
    ),
    faqs: [
      { q: 'What does conversion design include?', a: 'Finding where buyers drop out between the click and the sale, and fixing it: landing pages, enquiry and booking forms, product pages and checkouts. It starts with a written diagnosis, continues with fixes and new pages built in your CMS, and includes A/B testing where your traffic is large enough to reach a result.' },
      { q: 'How much traffic do we need for A/B testing?', a: 'Enough conversions on each variant to tell a real difference from chance. Before any test we calculate the sample size the test needs and whether your traffic can reach it in a reasonable time. If it can\'t, we tell you, fix the clear defects without a test, and label any before/after comparison as weaker evidence.' },
      { q: 'Which tools do you use?', a: 'GA4 for funnel steps, Microsoft Clarity or Hotjar for session recordings and heatmaps, and real-user Core Web Vitals data for speed. For A/B tests we choose per site, for example VWO, AB Tasty or a server-side setup. We build mostly in WordPress, some in Shopify, and custom HTML where speed and control matter. On other systems we work with your developers.' },
      { q: 'Do we need a new website?', a: 'Usually not. Most of the gain comes from fixing specific pages, forms and steps on the site you already have. We recommend a rebuild only when the platform itself is the brake, as it was for Unisono, where we kept the design and replaced the technology underneath.' },
      { q: 'Do you handle accessibility?', a: 'Yes. We build to WCAG 2.1 AA as a target: contrast, keyboard navigation, labelled form fields and readable error messages. The European Accessibility Act has applied since June 2025 to many e-commerce sites and consumer services in the EU, and we build with it in mind. Whether it applies to your business is a question for your legal adviser; we don\'t give legal advice.' },
      { q: 'How do you decide whether a test won?', a: 'We write down the hypothesis, the primary metric and the sample size before the test starts, and we don\'t stop it early because one variant looks ahead. The result is reported with its uncertainty. Tests that lose go into the test log too, because knowing what doesn\'t work for your buyers is worth almost as much.' },
      { q: 'How much does conversion design cost?', a: 'A flat monthly fee agreed before we start, between €1,500 and €5,000 a month depending on scope, never a percentage of ad spend. It is often combined with Google Ads or paid social in one retainer. Proposals are worked out from our €700 day rate. The minimum term is three months, then monthly.' },
      { q: 'Do you also run the ads that send traffic to the pages?', a: 'We can. pmax is a Google Partner, Meta Business Partner and Microsoft Advertising Partner, and running the page and the traffic together is usually where the biggest gains are. If your media is run by another agency, we work with them and share what we find.' },
      { q: 'Who owns the pages and the data?', a: 'You do. Pages are built in your CMS, testing tools and analytics run in your accounts, and templates and documentation are handed over. If we stop working together, everything stays with you.' },
    ],
    relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes — site rebuild with SEO and paid search, +183% phone-number clicks' },
    promoEyebrow: 'Free audit',
    promoHeadline: 'Want a second opinion on your landing pages?',
    promoDeck: 'Send us the page that gets the most paid traffic. We\'ll send back a one-page diagnosis with the three biggest leaks we can see. No deck, no pitch.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'conversion-design-audit',
  },

  {
    slug: 'analytics',
    num: '06',
    metaTitle: 'Analytics & tracking: GA4, server-side, Consent Mode | pmax',
    metaDesc: 'GA4, server-side tagging, Consent Mode v2, conversion APIs and CRM imports, set up so ad platforms learn from real customers. In your name, documented.',
    pageTitle: <>Analytics &amp; tracking.</>,
    deck: 'Server-side tagging, Consent Mode v2, conversion APIs, CRM-fed offline conversions and GA4 set up properly, so Google, Meta and Microsoft learn from real customers instead of page views. Everything stays in your name and is documented, so it doesn\'t depend on us.',
    stats: [
      { num: '2.2×', label: 'leads at the same budget once tracking was rebuilt around real enquiries, then the account restructured — training school, Mar–Jul 2026 vs 2025' },
      { num: 'Server-side', label: 'tagging on your own subdomain, with Consent Mode v2 and enhanced conversions' },
      { num: 'Your name', label: 'every container, property and ad account stays yours, with documentation handed over' },
      { num: 'Partner', label: 'Google Partner, Meta Business Partner and Microsoft Advertising Partner' },
    ],
    sectionKicker: 'the foundation',
    prose: (
      <>
        <p>Google, Meta and Microsoft optimise towards whatever you tell them a conversion is. Tell them a page view counts and they will find you more page views. In a <a href="/cases/training-school-google-ads/">training school account</a> we took over, page views were counted as conversions while some real enquiries weren&apos;t tracked at all, and a national campaign spent about a quarter of the year&apos;s budget at roughly €570 per conversion, on the flattering definition. Fixing the measurement came before touching a single bid.</p>
        <p>That is what this service does: make sure the numbers your ad platforms learn from, and the numbers you make decisions with, describe real customers. This page explains what we check, what we build, how consent fits in, what you get, and where tracking has limits.</p>

        <h2>Who this is for</h2>
        <ul>
          <li><strong>Advertisers on Google Ads, Meta, Microsoft Ads, LinkedIn or TikTok</strong> whose bidding depends on conversion data they don&apos;t fully trust.</li>
          <li><strong>Lead-generation businesses</strong> where the form fill is only the start, and the platforms should learn which leads became customers.</li>
          <li><strong>Online shops</strong> that need GA4 e-commerce events, purchase conversions and remarketing to line up with the product feed and the actual orders.</li>
          <li><strong>Businesses selling in the EU</strong> that need consent handled properly without losing every signal from people who decline.</li>
          <li><strong>Teams who inherited a tag set-up</strong> from a former agency or developer and don&apos;t know what fires, where, or who owns it.</li>
        </ul>

        <h2>What we usually find</h2>
        <ul>
          <li><strong>Conversions that aren&apos;t customers.</strong> Page views, button clicks or visits to a contact page counted as conversions, so Smart Bidding gets very good at buying the wrong thing.</li>
          <li><strong>Double counting.</strong> The same purchase counted by the Google Ads tag and again by a GA4 import, or a thank-you page that fires again every time it&apos;s reloaded.</li>
          <li><strong>Consent that doesn&apos;t work as intended.</strong> Tags firing before the visitor has chosen, or a banner that blocks everything, including the consent signals Google needs to model conversions.</li>
          <li><strong>Conversions without values.</strong> Every lead counts the same, so the algorithm can&apos;t tell a valuable enquiry from a cheap one.</li>
          <li><strong>Payment and booking steps that break attribution.</strong> The visitor leaves for a payment provider or an external booking engine, comes back, and the sale is credited to the payment provider instead of the campaign.</li>
          <li><strong>Nothing flows back from the CRM.</strong> The click ID is never stored with the lead, so the platforms never learn which enquiries turned into revenue.</li>
          <li><strong>Nobody owns the container.</strong> Google Tag Manager, GA4 or the Meta pixel sits in a former agency&apos;s account, without documentation.</li>
        </ul>

        <h2>How we work</h2>
        <h3>1. Audit</h3>
        <p>We map every tag, trigger and conversion action across Google Tag Manager, GA4, Google Ads, Meta, Microsoft Advertising and any other platform you run, and compare what they report with what your shop system, booking engine or CRM recorded. You get a written list of what is broken, what is counted twice, what is missing, and what each problem does to your bidding, ranked by money at stake.</p>
        <h3>2. Agree what counts</h3>
        <p>Before building anything, we agree with you what a conversion is (a purchase, a qualified enquiry, a booked call, a sign-up) and what each one is worth. That becomes a written measurement plan: every event, its name, its value, which platform receives it and whether it is used for bidding or only for reporting.</p>
        <h3>3. Build</h3>
        <p>A clean Google Tag Manager web container, a server-side container on a subdomain of yours (typically <code>track.yourdomain.com</code>), consent handled through your consent management platform, GA4 configured around the measurement plan, and conversion actions in each ad platform that match it. Step by step in our <a href="/blog/tracking-setup-guide/">tracking setup guide</a>.</p>
        <h3>4. Run in parallel, then switch</h3>
        <p>The new set-up runs alongside the old one until the two have been reconciled against your actual orders or leads. Only then do we switch the bidding goals over. Changing what a campaign optimises for restarts Google&apos;s learning period, so we make that switch once, deliberately, and tell you beforehand what it does to year-on-year comparisons.</p>
        <h3>5. Connect the CRM</h3>
        <p>For longer sales cycles, the click ID is stored with every lead and qualified leads and closed deals go back to the platforms with their real value (details below).</p>
        <h3>6. Document and hand over</h3>
        <p>A data dictionary of every event and parameter, a diagram of what data goes where, and access to everything in your name. Your team, or the next agency, can maintain it without us.</p>

        <h2>Consent and GDPR</h2>
        <p>Consent comes first, and server-side tagging doesn&apos;t change that. We set up your consent management platform (for example Cookiebot, Usercentrics or OneTrust, or the one you already use) so that tags wait for the visitor&apos;s choice, and we pass that choice to Google through Consent Mode v2 and to Microsoft through its own consent mode for the UET tag.</p>
        <ul>
          <li><strong>Basic or advanced Consent Mode.</strong> In basic mode, Google tags don&apos;t load at all until consent is given. In advanced mode, they load and send cookieless pings without identifiers when consent is declined, which lets Google model some of the missing conversions. We explain the trade-off and you decide with your data protection adviser.</li>
          <li><strong>Server-side doesn&apos;t bypass consent.</strong> The server container respects the same consent state as the browser. Its benefit is control: you decide exactly which fields go to which platform, and can remove what they don&apos;t need.</li>
          <li><strong>Every data flow documented.</strong> Which platform receives what, hashed or not, under which consent. That gives your data protection officer or legal adviser something concrete to review.</li>
        </ul>
        <p>We are not lawyers and don&apos;t give legal advice. Your privacy policy, legal basis and any data processing agreements are for your legal adviser; we make sure the technical set-up does what they decided.</p>

        <h2>Server-side tagging</h2>
        <p>Instead of every platform&apos;s script running in the visitor&apos;s browser, the browser sends events to a server container on your own subdomain, and that server forwards them to Google, Meta, Microsoft and the others. Fewer scripts in the browser help page speed. Data sent in a first-party context survives browser restrictions better. And because everything passes through one place you control, you can strip personal data a platform doesn&apos;t need before it leaves.</p>
        <p>The server container runs on a cloud host in your name, typically Google Cloud or a managed server-side tagging host. Hosting is billed to you directly by the provider and depends on your traffic; we estimate it with you before setting it up. Not every site needs it. For a small site with few conversions and one ad platform, a clean browser-side set-up with Consent Mode and enhanced conversions may be enough, and we&apos;ll tell you so.</p>

        <h2>Conversion APIs and enhanced conversions</h2>
        <ul>
          <li><strong>Google:</strong> enhanced conversions, sending hashed email or phone number with consent, so Google can match conversions it would otherwise lose.</li>
          <li><strong>Meta:</strong> the Conversions API alongside the pixel, with event IDs so each event is counted once, not twice.</li>
          <li><strong>Microsoft Advertising:</strong> the UET tag with consent mode, enhanced conversions and offline conversion imports.</li>
          <li><strong>LinkedIn and TikTok:</strong> LinkedIn&apos;s Conversions API and TikTok&apos;s Events API where you run those platforms.</li>
        </ul>
        <p>pmax is a Google Partner, Meta Business Partner and Microsoft Advertising Partner, and we set these up in the accounts we run every day, so the tracking is built by people who use it to bid. For how this works on <a href="/services/paid-social/">paid social</a>, see that page.</p>

        <h2>Conversions from your CRM</h2>
        <p>Tell a platform that a form fill is the goal and it will find you the cheapest form fills. For longer sales cycles, we close the loop:</p>
        <ol>
          <li>The click ID (gclid, gbraid or wbraid for Google, fbclid for Meta, msclkid for Microsoft, li_fat_id for LinkedIn) is captured with the enquiry and saved to the lead in your CRM.</li>
          <li>When the lead qualifies or the deal closes, that event goes back to the platform with its real value, either through a scheduled upload or a direct integration.</li>
          <li>The bidding goals move from &ldquo;form submitted&rdquo; to &ldquo;qualified lead&rdquo; or &ldquo;customer&rdquo; once enough of those events have arrived.</li>
        </ol>
        <p>We&apos;ve wired this into HubSpot, Salesforce, Pipedrive, Zoho and Microsoft Dynamics, and into custom systems via webhooks or an API. For <a href="/cases/unisono/">Unisono</a>, it meant Google optimised for booked stays, not form fills. The method in detail: <a href="/blog/crm-conversion-imports/">CRM offline conversions</a>.</p>

        <h2>An e-commerce example: Nielsen House</h2>
        <p><a href="https://nielsenhouse.co.uk/shop/" target="_blank" rel="noopener noreferrer">Nielsen House</a>, a Certified QLOCKTWO Expert in Windermere, launched its new shop in December 2026. We built the shop next to its WordPress site, with a Stripe checkout, and set up the measurement from day one:</p>
        <ul>
          <li>Google Tag Manager with Consent Mode v2.</li>
          <li>GA4 e-commerce events through the funnel, from product view to purchase.</li>
          <li>Google Ads purchase conversions with enhanced conversions.</li>
          <li>A Google Merchant Center feed for all 38 products, with product IDs that match the tracking, so dynamic remarketing shows people the products they actually viewed.</li>
        </ul>
        <p>The shop is too new for results and we don&apos;t quote any. We show it because it&apos;s a complete set-up you can look at, built before the first euro of ad spend.</p>

        <h2>Reporting you can act on</h2>
        <p>GA4 configured around your business: events named to the measurement plan, key events that match what you bid on, internal traffic and payment providers excluded, cross-domain tracking where a booking engine or shop sits on another domain. Common mistakes are in <a href="/blog/ga4-mistakes/">GA4 mistakes we fix most often</a>.</p>
        <p>On top of that, a dashboard (often Looker Studio) built on the agreed definitions, with brand and non-brand shown separately and platform-reported numbers next to your own. Once a month we compare what the platforms claim with what your shop system or CRM recorded. When the gap grows, something in the chain has broken, and we find it.</p>

        <h2>What tracking can&apos;t do</h2>
        <ul>
          <li><strong>It can&apos;t recover people who declined consent.</strong> Modelled conversions are estimates, not counts, and we label them as such.</li>
          <li><strong>Every platform over-claims.</strong> Each one takes credit for sales others also touched. That&apos;s why we report on your own systems and use platform figures to steer, not to judge.</li>
          <li><strong>A dashboard doesn&apos;t make a decision.</strong> We&apos;d rather build three numbers your team acts on than thirty nobody reads.</li>
          <li><strong>Cookieless measurement has limits.</strong> Our <a href="/blog/cookieless-tracking/">piece on cookieless tracking</a> sets out what still works and what doesn&apos;t.</li>
        </ul>

        <h2>What you get</h2>
        <ul>
          <li><strong>An audit</strong> of your current set-up, ranked by money at stake.</li>
          <li><strong>A written measurement plan</strong> agreed with you before anything is built.</li>
          <li><strong>A working set-up:</strong> consent, GTM web and server containers, GA4, conversion APIs and enhanced conversions on every platform you run, CRM imports where your sales cycle needs them.</li>
          <li><strong>A written note the same working day</strong> for every significant change, kept in one shared change log you can open at any time, and a short status note every two weeks on top of the monthly report. <a href="/reviews/">Why we work this way</a>.</li>
          <li><strong>Everything in your name.</strong> Containers, GA4 property, cloud project and ad accounts belong to you. Documentation and a data dictionary are handed over, so the set-up doesn&apos;t depend on us.</li>
        </ul>

        <h2>How we charge</h2>
        <p>A flat monthly fee, agreed before we start, between €1,500 and €5,000 a month depending on scope: how many platforms, how many domains and whether a CRM is involved. It&apos;s never a percentage of your ad spend. Tracking is often part of a Google Ads or paid social retainer; it can also be booked on its own. Our proposals are worked out from a day rate of €700. Minimum term: three months, then monthly. More on <a href="/pricing/">Pricing</a>.</p>

        <h2>How it starts</h2>
        <p>Give us read access to Google Tag Manager, GA4 and your ad accounts. We&apos;ll send back a one-page diagnosis: what is being counted, what is missing and the three fixes that matter most. It&apos;s free, with no deck.</p>
      </>
    ),
    faqs: [
      { q: 'Is this GDPR compliant?', a: 'We set up your consent management platform so tags wait for the visitor\'s choice, pass that choice to Google through Consent Mode v2 and to Microsoft through its consent mode, and document every data flow. Server-side tagging respects the same consent. Whether your set-up is lawful overall is for your data protection adviser to confirm; we don\'t give legal advice, but we give them everything they need to check it.' },
      { q: 'Will this break our existing reports?', a: 'Not without warning. The new set-up runs alongside the old one until both have been reconciled against your real orders or leads, and only then do we switch. Because the new numbers count differently, year-on-year comparisons change; we tell you how before the switch and show absolute numbers next to percentages.' },
      { q: 'Do we need server-side tagging?', a: 'Not always. It helps most when you run several ad platforms, rely on bidding, or care about page speed and control over what data leaves your site. For a small site with one platform, a clean browser-side set-up with Consent Mode and enhanced conversions can be enough, and we\'ll say so.' },
      { q: 'What does server-side hosting cost?', a: 'The container runs on a cloud host in your name, typically Google Cloud or a managed server-side tagging host, and the provider bills you directly. The cost depends on your traffic, so we estimate it with you before setting it up.' },
      { q: 'Which CRMs do you connect?', a: 'We\'ve connected HubSpot, Salesforce, Pipedrive, Zoho and Microsoft Dynamics, and custom systems via webhooks or an API. What we need is a field to store the click ID with each lead and a status that marks a lead as qualified or won.' },
      { q: 'Does server-side tracking get around ad blockers or consent?', a: 'It doesn\'t get around consent, and we don\'t build it to. It does make data more reliable for people who have consented, because events are sent in a first-party context from your own subdomain rather than by third-party scripts in the browser.' },
      { q: 'Who owns the set-up?', a: 'You do. The Tag Manager containers, the GA4 property, the cloud project and the ad accounts are in your name, and we work in them with our own access. Documentation and a data dictionary are handed over. If we stop working together, everything stays with you and keeps running.' },
      { q: 'How much does it cost?', a: 'A flat monthly fee agreed before we start, between €1,500 and €5,000 a month depending on the number of platforms, domains and whether a CRM is involved, never a percentage of ad spend. Proposals are worked out from our €700 day rate. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'training-school-google-ads', variant: 'is-violet', title: 'Training school — tracking rebuilt first, then 2.2× the leads at the same budget' },
    promoEyebrow: 'Free audit',
    promoHeadline: 'Not sure what your ad platforms are counting?',
    promoDeck: 'Share read access to Tag Manager, GA4 and your ad accounts. We\'ll send back a one-page diagnosis of what is counted, what is missing and what to fix first. No deck, no pitch.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'analytics-audit',
  },

  {
    slug: 'creative',
    num: '07',
    metaTitle: 'Ad creative production: video, UGC and static | pmax',
    metaDesc: 'Video, static and UGC ads briefed by the people who buy the media, cut for each platform, tested one variable at a time and written natively in EN, DE, ES.',
    pageTitle: <>Creative production.</>,
    deck: 'Video, static and UGC ads built for paid media. Briefed by the people who buy the media, cut for each platform, tested one variable at a time, and written natively in English, German and Spanish. Produced every week, so your accounts always have something new to test.',
    stats: [
      { num: 'Media-led', label: 'briefs come from the account data: which hook to test, which proof point to lead with' },
      { num: 'EN · DE · ES', label: 'copy and voice-over written natively, not translated' },
      { num: '+50%', label: 'video view-through rate above LinkedIn\'s global benchmark, with a fresh cut per campaign phase — VC investor (2020, led by our founder before pmax)' },
      { num: 'Rights', label: 'usage rights agreed in writing before anything goes live' },
    ],
    sectionKicker: 'the work',
    prose: (
      <>
        <p>On Meta and TikTok, and increasingly in Google&apos;s Performance Max, Demand Gen and YouTube campaigns, targeting is largely automated. The ad itself now does much of the targeting: who stops, who watches and who clicks tells the algorithm whom to show it to next. That makes creative the lever you still control, and most advertisers don&apos;t produce enough of it, or produce it for the wrong reasons.</p>
        <p>Most agency creative is made to win approval in a meeting. Performance creative has a different job: stop the scroll, make one point, and give the platform something new to test every week. We produce it from the media side, which is why it lives next to our <a href="/services/paid-social/">paid social</a> and <a href="/services/google-ads/">Google Ads</a> work.</p>

        <h2>Who this is for</h2>
        <ul>
          <li><strong>Brands running Meta, TikTok, LinkedIn, Pinterest, Performance Max or Demand Gen</strong> without enough new ads to keep the accounts learning.</li>
          <li><strong>Teams with a brand agency</strong> whose footage and photography are good but not cut for feeds, Reels or Shorts.</li>
          <li><strong>Brands selling in several languages</strong> that need German, Spanish and English versions that read as if they were written there, because they were.</li>
          <li><strong>Advertisers whose media is run elsewhere</strong> and who want creative briefed from performance data. We can work with your media agency.</li>
        </ul>

        <h2>The brief comes from the media</h2>
        <p>Every asset starts with a brief written by the people who run the account, not the other way round. The brief names:</p>
        <ul>
          <li>the campaign and audience it is for, and where that audience is in the buying journey;</li>
          <li>the hook to test, and the single point the ad has to make;</li>
          <li>the proof to lead with: a review, a demonstration, a number from your own data, a guarantee;</li>
          <li>the objection it should answer, taken from what your sales team hears;</li>
          <li>what the call to action has to achieve, and the landing page it leads to;</li>
          <li>the formats and placements it will run in;</li>
          <li>what we learned from the last round.</li>
        </ul>
        <p>Brand guidelines come after that, through the templates, so the ads look like you without every idea needing a separate approval round.</p>

        <h2>Hooks first</h2>
        <p>In a feed, the opening seconds decide whether anyone sees the rest. So we test hooks before anything else: the same body with several different openings, a question against a claim, a face against a product, a problem against a result. Once a hook wins, we build new bodies and offers around it. Changing the hook, the visual and the offer all at once teaches you nothing, so we change one thing at a time.</p>

        <h2>Formats, cut per platform</h2>
        <ul>
          <li><strong>Meta (Facebook and Instagram).</strong> Vertical video for Reels and Stories with text kept inside the safe zones, a feed version, captions because many people watch without sound, and statics for offers and retargeting. Dynamic product ads for shops need clean product images in the feed.</li>
          <li><strong>TikTok.</strong> Video that looks like TikTok, usually filmed on a phone by a person rather than a studio, often run as Spark Ads from a creator&apos;s or your own account. See <a href="/blog/tiktok-organic-paid/">why Spark Ads beat boosted posts</a>.</li>
          <li><strong>YouTube and Google.</strong> Skippable in-stream ads that name the brand early, Shorts in vertical format, and full asset sets for Performance Max and Demand Gen: images in each aspect ratio, headlines, descriptions and video. Without your own video, Google may generate one from your images, and the result rarely shows your brand at its best.</li>
          <li><strong>LinkedIn.</strong> Single images, short video and document ads that make one B2B point with proof a buyer can take to a colleague.</li>
          <li><strong>Pinterest.</strong> Vertical pins, light on text, landing on a page that matches them.</li>
          <li><strong>Statics, carousels and animations.</strong> Product, comparison, testimonial and offer formats that can be produced quickly from templates.</li>
        </ul>
        <p>Every ad leads to a landing page that continues the same story. Where the page is the weak link, our <a href="/services/conversion-design/">conversion design</a> work fixes it.</p>

        <h2>UGC and creators</h2>
        <p>Where a brand needs content from real people, we book creators per project. We look for people your buyers would believe, brief them with the points to cover rather than a script to read, and review the raw footage before editing. Usage rights are agreed in writing before filming: which channels, which markets, how long, and whether the content may run as Spark Ads or partnership ads from the creator&apos;s account. Paid partnerships are labelled as the platforms require.</p>
        <p>Creator fees, shoots, voice-over and licensed music are quoted to you before anything is booked, and you approve them. If you already have customers who are happy to film, that is often the most convincing material of all.</p>

        <h2>Templates that keep the brand consistent</h2>
        <p>We build a template system for your brand: typography, colours, logo placement, end cards, caption style and layouts for the main formats, in editable files. Variations can then be produced quickly and stay on brand, and your own team can use the templates too. They are handed over with documentation.</p>

        <h2>How we test and what we keep</h2>
        <ul>
          <li><strong>One variable per test.</strong> Hook, visual, offer or format, one at a time, so every result teaches something.</li>
          <li><strong>A naming convention</strong> that records the concept, the hook and the format in each ad&apos;s name, so results can be read across campaigns and platforms.</li>
          <li><strong>A weekly review.</strong> What fell below threshold is switched off, and the next round is briefed around what is winning.</li>
          <li><strong>Real variety.</strong> Meta&apos;s delivery treats near-identical ads largely as the same ad, so ten colour versions of one image add little. New concepts and new angles add more.</li>
          <li><strong>A library of learnings.</strong> Which hooks, proof points and formats work for your buyers, written down and updated every month, so each round starts further ahead.</li>
        </ul>
        <h2>What a round looks like</h2>
        <ol>
          <li><strong>Read the data.</strong> Which ads are tiring, which hooks hold attention, where the cost per result is rising.</li>
          <li><strong>Brief.</strong> One brief per idea, written from that data, with the hook, the proof and the format.</li>
          <li><strong>Produce.</strong> From templates, your existing footage, a new shoot or creator content, depending on what the brief needs.</li>
          <li><strong>Review.</strong> You see every asset before it goes live. Claims, prices and legal lines are checked.</li>
          <li><strong>Launch.</strong> Named to the convention and set live in the right campaign, with a written change note the same working day.</li>
          <li><strong>Learn.</strong> Results go into the library, and the next brief starts from them.</li>
        </ol>
        <p>More on the method: <a href="/blog/creative-testing-framework/">creative tests that build on each other</a> and <a href="/blog/meta-creative-volume/">building a Meta creative pipeline</a>.</p>

        <h2>Localisation in English, German and Spanish</h2>
        <p>We write in English, German and Spanish, and each version is written or edited by a native speaker. That goes beyond words: German buyers often want more detail and proof, Spanish ads can be warmer and more direct, and examples, prices, dates and holidays change by market. On-screen text, captions and voice-over are produced per language. Where a concept doesn&apos;t travel, we say so and brief a different one rather than translate it.</p>

        <h2>AI tools, used with care</h2>
        <p>We use AI tools where they save time without misleading anyone: resizing, background extensions, transcripts and captions, first drafts of copy variations. We don&apos;t present AI-generated people as real customers, and we label AI-generated content where a platform requires it. Google&apos;s rules are in <a href="/blog/google-ads-ai-disclosure-label/">Google&apos;s AI disclosure label</a>.</p>

        <h2>Regulated categories</h2>
        <p>Healthcare, finance, alcohol and similar categories have rules on what an ad may claim. The constraints go into the brief before anything is written, every asset is checked against the platform&apos;s ad policies, and you approve claims before anything runs. Final responsibility for regulatory claims stays with you and your compliance team.</p>

        <h2>Work our founder led before pmax</h2>
        <p>Both campaigns below were run in 2020 by our founder, Philipp Enders, before he founded pmax in 2023. We show them because the creative method is the one we still use.</p>
        <ul>
          <li><strong><a href="/cases/vc-investor/">Early-stage VC investor, LinkedIn</a>.</strong> A six-week event campaign in three phases, with a fresh cut of the video for each phase and shorter cuts after the first. Video view-through rate ran 50% above LinkedIn&apos;s global benchmark, and completion rates rose from 7.92% in awareness to 25.2% in the conversion phase. One result is still unexplained: people who had watched 75% of a video responded better than those who had watched 97%. The case reports it anyway.</li>
          <li><strong><a href="/cases/automotive/">Jaguar Land Rover, Meta</a>.</strong> The brand&apos;s own agency shot the footage; it was turned into an ad library for Facebook and Instagram feeds and Stories, with formats tested against a hold-out. Over eight months, estimated ad recall lift was +9.4%.</li>
        </ul>

        <h2>When we&apos;d advise against it</h2>
        <ul>
          <li><strong>The media budget is too small to test.</strong> If a platform can only show a couple of ads enough times to learn, weekly production is wasted. We&apos;d produce a smaller set and test it properly.</li>
          <li><strong>Nobody can approve quickly.</strong> If every ad needs weeks of sign-off, weekly production can&apos;t work. We&apos;ll help you agree rules that let templated ads go out without a full review.</li>
          <li><strong>You need a brand film or a TV spot.</strong> That is a different craft, and a brand agency is the better choice. We can cut its footage for paid media afterwards.</li>
          <li><strong>Nobody can see the results.</strong> If your media is run elsewhere and we get no data back, the briefs get weaker every round. We ask for read access before we start.</li>
        </ul>

        <h2>What you get</h2>
        <ul>
          <li><strong>A regular delivery of new ads</strong>, cut for each platform you run, in each language you sell in.</li>
          <li><strong>The briefs and the test log</strong>, so you can see why each ad exists and what it taught us.</li>
          <li><strong>A template system</strong> for your brand, documented and handed over.</li>
          <li><strong>All files in your storage</strong>: finished ads, project files, raw footage where licensed, and the written usage-rights agreements.</li>
          <li><strong>A written note the same working day</strong> for every significant change in the accounts we run, kept in one shared change log, and a short status note every two weeks on top of the monthly report. <a href="/reviews/">Why we work this way</a>.</li>
        </ul>

        <h2>How we charge</h2>
        <p>A flat monthly fee, agreed before we start, between €1,500 and €5,000 a month depending on scope: how many platforms, formats and languages. It&apos;s never a percentage of your ad spend. Creative production is often combined with paid social or Google Ads in one retainer; it also works on its own. Our proposals are worked out from a day rate of €700. Third-party costs such as creator fees, shoots, voice-over and music licences are quoted separately and approved by you before booking. Minimum term: three months, then monthly. More on <a href="/pricing/">Pricing</a>.</p>

        <h2>How it starts</h2>
        <p>Share read access to your ad accounts. We&apos;ll look at what is running, what has tired and which hooks are working, and send back a one-page diagnosis with three creative ideas worth testing first. It&apos;s free, with no deck.</p>
      </>
    ),
    faqs: [
      { q: 'Do you only produce creative, or can you run the media too?', a: 'Both. Most clients combine creative production with our paid social or Google Ads work, because the brief comes from the account data. We also produce for brands whose media is run elsewhere, as long as we get read access to see how the ads perform.' },
      { q: 'How much creative do we need?', a: 'It depends on your budget, the platforms and how quickly your ads tire. The aim is that every campaign always has new candidates to test while the current winners run. We size it on the first call against what your budget can actually test, and we\'d rather produce fewer ads that get a fair test than many that never get shown.' },
      { q: 'Do you work with creators for UGC?', a: 'Yes, booked per project where a brand needs content from real people. We brief them with the points to cover rather than a script, and agree usage rights in writing before filming: channels, markets, duration and whether the content can run from the creator\'s account. Their fees are quoted to you and approved before booking.' },
      { q: 'Can we use the creative outside paid media?', a: 'For assets we make ourselves, yes. For creator content and licensed music it depends on the rights agreed, so we ask up front where you want to use it, including your website, email or organic social, and agree the rights to match.' },
      { q: 'How do you handle German, Spanish and English versions?', a: 'Each version is written or edited by a native speaker and adapted to the market, including examples, prices and tone. On-screen text, captions and voice-over are produced per language. If a concept doesn\'t work in one market, we brief a different one rather than translate it.' },
      { q: 'Can you work with our designers or our brand agency?', a: 'Yes. We can write the briefs and cut your agency\'s footage for each platform, build templates your designers use, or produce everything ourselves. Many brands use a mix: brand footage from their agency, performance cuts and variations from us.' },
      { q: 'Do you use AI to make ads?', a: 'For some tasks: resizing, extending backgrounds, captions and first drafts of copy variations. We don\'t present AI-generated people as real customers, and we label AI-generated content where a platform requires it. A person reviews every asset before it runs.' },
      { q: 'What does creative production cost?', a: 'A flat monthly fee agreed before we start, between €1,500 and €5,000 a month depending on platforms, formats and languages, never a percentage of ad spend. Proposals are worked out from our €700 day rate. Creator fees, shoots, voice-over and music licences are quoted separately and approved by you. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'vc-investor', variant: 'is-mint', title: 'VC investor — a fresh video cut per phase, view-through rate 50% above LinkedIn\'s benchmark (2020, led by our founder before pmax)' },
    promoEyebrow: 'Free audit',
    promoHeadline: 'Want a second opinion on your ads?',
    promoDeck: 'Share read access to your ad accounts. We\'ll send back a one-page diagnosis of what has tired, what is working and three ideas worth testing first. No deck, no pitch.',
    promoCtaLabel: 'Request audit',
    promoTopic: 'creative-audit',
  },
]

export function getServiceDetail(slug: string) {
  return serviceDetails.find(s => s.slug === slug)
}
