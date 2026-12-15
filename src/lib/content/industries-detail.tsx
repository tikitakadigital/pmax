import type { ReactNode } from 'react'

export interface IndustryDetail {
  slug: string
  metaTitle: string
  metaDesc: string
  eyebrow: string
  pageTitle: ReactNode
  deck: string
  stats: { num: ReactNode; label: string }[]
  sectionKicker: string
  sectionTitle: string
  sectionAside?: string
  prose: ReactNode
  faqs?: { q: string; a: string }[]
  relatedCase?: { slug: string; variant: string; title: string }
  promoTopic: string
}

export const industryDetails: IndustryDetail[] = [
  {
    slug: 'ecommerce',
    metaTitle: 'E-commerce marketing: Shopping, PMax & SEO, flat fee | pmax',
    metaDesc: 'Google Shopping, Performance Max, Meta and SEO for online shops. Tracking and feed fixed first, bids set on margin. Flat monthly fee, never a % of spend.',
    eyebrow: 'Industry · E-commerce',
    pageTitle: <>E-commerce marketing<br />that counts <em>margin</em>.</>,
    deck: 'We run Google Shopping, Performance Max, paid social and SEO for online shops selling in one or several European markets. The order rarely changes: make sure the ad platforms see real orders with real values, fix the product feed, separate brand from new demand, and only then scale. A flat monthly fee, never a percentage of your ad spend.',
    stats: [
      { num: '+27%', label: 'Google Ads revenue at the same budget: Gabiona, five European markets' },
      { num: '+33%', label: 'Average order value in the same account, year on year' },
      { num: '+365%', label: 'Monthly revenue in eight months from SEO: LEDXpress' },
      { num: '0%', label: 'Of your ad spend charged as our fee' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we run an e-commerce account.',
    sectionAside: 'What we check first, how we build the account, what usually goes wrong, and when we\'d tell you not to bother.',
    prose: (
      <>
        <h2>Who this is for</h2>
        <p>Online shops selling their own products or a curated range, usually with Google as the main paid channel and often in more than one country. Two of our published cases are online shops. <a href="/cases/gabionas/">Gabiona</a>, a German manufacturer of gabions, sells across Europe; we ran Google Shopping and dynamic remarketing for the five markets outside Germany. <a href="/cases/ledxpress/">LEDXpress</a>, a European shop for LED lighting, grew monthly revenue by 365% in eight months from an SEO programme. If you sell mainly through physical stores or a dealer network, our <a href="/industries/retail/">retail page</a> is the better place to start. How we run Shopping and Performance Max for shops selling in Spain and across Europe is on our page on <a href="/google-ads-agency-ecommerce-spain/">Google Ads for e-commerce in Spain</a>.</p>
        <p>The shop system matters less than what it sends. We need a purchase event with the order value, a product feed with current prices and stock, and category and product templates we&apos;re allowed to edit for SEO. Philipp Enders, who founded pmax, still runs accounts himself. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner.</p>
        <h2>What we check first</h2>
        <p>Every engagement starts with a listening phase: we look at the data and talk to your team before we suggest anything. In an online shop, four questions decide most of what follows.</p>
        <ol>
          <li><strong>Does Google see real orders with real values?</strong> We check that the purchase event fires once per order, carries the basket value, and that the value arriving in Google Ads is the real one. If every conversion shows the same value, or none, the bidding has been optimising for the number of orders, not revenue. On Meta and TikTok we check whether the Conversions API and Events API are connected, because browser-only tracking misses orders. Our <a href="/blog/tracking-setup-guide/">tracking guide</a> explains the setup.</li>
          <li><strong>What is an order worth after costs?</strong> We ask for gross margin by product group, and the return rate where returns are common. Break-even ROAS is 1 divided by your gross margin: at a 35% margin, ads have to bring in 2.86 times their cost before they make any money. Targets are set above that line, not copied from a benchmark.</li>
          <li><strong>Is the feed telling the truth?</strong> In Merchant Center we look at disapprovals, prices or stock that don&apos;t match the landing page (a common reason for suspensions), missing GTINs, and titles that name the product but leave out colour, size or material.</li>
          <li><strong>How much of the result is your own brand?</strong> We separate brand searches from everything else. A Performance Max campaign without brand exclusions will take credit for people who typed your shop&apos;s name and would have bought anyway.</li>
        </ol>
        <h2>How we build the account</h2>
        <p>The structure follows margin and stock, not the shop menu.</p>
        <ul>
          <li><strong>Standard Shopping or Performance Max.</strong> Standard Shopping gives control at product level and shows the search terms. Performance Max covers more placements but needs good conversion data and a clean feed. A young account with few orders, a feed that is still being fixed, or very different margins across the range usually starts with Standard Shopping. The trade-offs are in our <a href="/blog/google-shopping-kampagne-leitfaden/">Google Shopping guide</a>.</li>
          <li><strong>Groups by margin tier or category,</strong> each with its own target, so a high-margin line doesn&apos;t end up paying for a loss-maker inside one average. Custom labels in the feed carry margin, season and stock status.</li>
          <li><strong>Brand in its own Search campaign</strong> and excluded from Performance Max, so you can see how non-brand traffic performs.</li>
          <li><strong>Remarketing that follows the decision cycle.</strong> For considered purchases, the second and third visit decide the sale. For Gabiona, dynamic remarketing showed returning visitors the exact products they had looked at, using audiences built in Google Analytics around where each visitor was in the decision. Average order value rose 33% year on year, Google Ads revenue 27% and clicks 79%, on the same budget as the year before.</li>
          <li><strong>Paid social when there is creative to run.</strong> Meta can create demand that search can&apos;t capture yet, but its ads wear out quickly. We run <a href="/services/paid-social/">Meta and TikTok</a> for shops that can supply new ads every week, through us or in-house, and we say so when they can&apos;t. How the three platforms compare for online shops is in <a href="/blog/google-ads-vs-meta-ads-vs-tiktok-ads-ecommerce-2026/">Google vs Meta vs TikTok for e-commerce</a>.</li>
          <li><strong>SEO on category and product templates.</strong> Cleaning up crawling and indexing (filter URLs, canonicals), linking categories to products, complete Product schema, and category copy written for buyers. For LEDXpress, we used the search terms already converting in Google Ads to decide which organic keywords to go after first. Organic clicks rose from 1,030 to 3,430 a month and the conversion rate from 1.45% to 2.30%. The same product data is what AI shopping answers draw on: see <a href="/blog/gpt-shopping/">what ChatGPT shopping means for online shops</a> and our <a href="/services/seo/">SEO service</a>.</li>
        </ul>
        <h2>What usually goes wrong</h2>
        <p>The same problems come up in most e-commerce audits:</p>
        <ul>
          <li><strong>Targets set without a break-even.</strong> The account hits its ROAS target and still loses money.</li>
          <li><strong>The whole catalogue in one Performance Max group.</strong> Bestsellers take the budget and the rest of the range never gets a fair test.</li>
          <li><strong>Brand demand counted as new customers,</strong> which makes Performance Max look better than it is.</li>
          <li><strong>Feed out of sync during a sale.</strong> Prices change on the site but not in the feed, and products get disapproved on the days that matter most.</li>
          <li><strong>Too many changes before peak season.</strong> Changing the target or budget of a running campaign doesn&apos;t restart learning, but a new campaign or a new conversion goal does, and any change needs one to two conversion cycles before you can read it. Our <a href="/blog/google-ads-learning-phase-black-friday-2026/">Black Friday post</a> has the details.</li>
          <li><strong>Settings Google changes for you.</strong> Since 17 August 2026, budget-limited campaigns that beat their target are pulled back towards it (<a href="/blog/performance-max-bidding-change-august-2026/">what changed</a>). Since 4 December 2026, new Performance Max campaigns use images from your landing pages by default. Both need a decision per campaign.</li>
        </ul>
        <h2>How we measure success</h2>
        <ul>
          <li><strong>Revenue and gross profit after ad costs,</strong> against the break-even line, not platform ROAS on its own. Each platform gives itself credit, so once a month we compare what the platforms report with the orders in your shop.</li>
          <li><strong>Brand and non-brand reported separately.</strong></li>
          <li><strong>Average order value, and new versus returning customers</strong> where the shop data allows it.</li>
          <li><strong>The same months year on year,</strong> because e-commerce is seasonal.</li>
          <li><strong>Each change judged after two conversion cycles or two weeks,</strong> whichever is longer. New Google features such as AI Max get a proper test with the success criterion written down first (<a href="/blog/how-to-test-ai-max/">how we test AI Max</a>).</li>
        </ul>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>If the purchase tracking or the feed can&apos;t be fixed,</strong> more budget makes the problem bigger. We fix those first, or we don&apos;t start.</li>
          <li><strong>Performance Max on an account with very few orders</strong> has too little to learn from. Standard Shopping first.</li>
          <li><strong>Meta or TikTok without a steady supply of new ads.</strong> Put the money into Google until the creative exists.</li>
          <li><strong>SEO when you need sales next month.</strong> LEDXpress took eight months, and that was with a paid account already showing which keywords converted.</li>
          <li><strong>Ads can&apos;t fix an offer that doesn&apos;t compete.</strong> For Gabiona, shipping costs, Trusted Shops and promotions outside Germany were not ours to change, so the brief was to do better with Google Ads alone, at the same budget. Know which of those limits apply to you before you raise the budget.</li>
        </ul>
        <h2>What it costs</h2>
        <p>A flat monthly fee, typically €1,500 to €5,000 depending on how many channels we run, never a percentage of your ad spend (<a href="/blog/agency-pricing-honest/">why we charge this way</a>). You pay the ad spend directly to Google and Meta. The minimum term is three months, then monthly. Each channel is described on its own page: <a href="/services/google-ads/">Google Ads</a>, <a href="/services/seo/">SEO</a> and <a href="/services/paid-social/">paid social</a>.</p>
      </>
    ),
    faqs: [
      { q: 'What does pmax check first in an online shop\'s ad accounts?', a: 'Four things. Whether Google receives each purchase once, with the real order value. What an order is worth after gross margin and returns, which sets the break-even ROAS. Whether the Merchant Center feed matches the shop on price, stock and attributes. And how much of the reported result comes from people searching for your brand. Most of what we change in the first months follows from those answers.' },
      { q: 'What is a good ROAS for an online shop?', a: 'There is no universal number. Break-even ROAS is 1 divided by your gross margin: at a 35% margin, ads must return 2.86 times their cost before they make money. We set targets above your break-even, allow for returns, and report brand and non-brand separately so the figure isn\'t flattered by people who would have bought anyway.' },
      { q: 'Should an online shop use Performance Max or Standard Shopping?', a: 'It depends on the account. Standard Shopping gives product-level control and shows search terms, which suits young accounts with few orders, feeds that are still being fixed, or ranges with very different margins. Performance Max reaches more placements but needs good conversion data and a clean feed. Where we use it, brand is excluded and run in a separate Search campaign, and products are grouped by margin or category.' },
      { q: 'Does an online shop need Meta and TikTok as well as Google?', a: 'Not always. Google captures people who are already searching for what you sell. Meta and TikTok can create demand, but their ads wear out quickly, so they only pay back if you can supply new creative every week, from us or in-house. If you can\'t, we recommend putting the budget into Google until you can.' },
      { q: 'Which shop systems do you work with?', a: 'Most of the work happens in Merchant Center, the ad platforms and your analytics, so the shop system matters less than what it sends. We need a purchase event with the order value, a product feed with current prices and stock, and category and product templates we can edit for SEO.' },
      { q: 'What does pmax cost for an online shop, and how long is the commitment?', a: 'A flat monthly fee, typically €1,500 to €5,000 depending on how many channels we run, never a percentage of your ad spend. You pay the media directly to Google and Meta. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'gabionas', variant: 'is-mint', title: 'See similar work — Gabiona: +27% Google Ads revenue and +33% average order value at the same budget' },
    promoTopic: 'ecom-audit',
  },

  {
    slug: 'real-estate',
    metaTitle: 'Real estate marketing for agencies & villa brands | pmax',
    metaDesc: 'How we run Google Ads, SEO and Meta for estate agencies and villa brands: calls and enquiries tracked into the CRM, search in each buyer\'s own language.',
    eyebrow: 'Industry · Real estate',
    pageTitle: <>Real estate marketing<br />measured in <em>real</em> enquiries.</>,
    deck: 'For estate agencies, developers and villa brands whose buyers often live in another country and search in another language. We track calls and enquiries through to your CRM, run search in each buyer\'s language, and build the pages on your own site that the portals can\'t. A flat monthly fee, never a percentage of your ad spend.',
    stats: [
      { num: '+183%', label: 'Phone-number clicks year on year, Unisono Luxury Homes' },
      { num: '0.8% → 1.9%', label: 'Organic click-through rate, same programme' },
      { num: '34.9 → 20.2', label: 'Average Google position, same programme' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we run real estate accounts.',
    sectionAside: 'Philipp Enders, who founded pmax, still runs accounts himself. Below is what we check first, how we split the work, and what we report.',
    prose: (
      <>
        <h2>Two audiences, two set-ups</h2>
        <p>Most property marketing has to serve two people at once. The buyer often lives abroad, researches for a long time and searches in their own language. The owner thinking of selling lives locally and wants to know what the house is worth. They use different keywords, need different location settings and different forms, and want a different follow-up. A German couple looking for a holiday home and a local investor looking for a rental return are different conversations. Put them in one campaign and the differences average out, and both get served badly. So we build them separately and report them separately.</p>
        <h2>What we check first</h2>
        <ul>
          <li><strong>What counts as a lead.</strong> Calls, clicks on the phone number, forms and emails, per language. In property the phone is often the conversion. At <a href="/cases/unisono/">Unisono Luxury Homes</a>, a Mallorca villa brand with sales and high-end seasonal rentals, the phone-number click turned out to be the event that best predicted a booking, so it became the event the campaigns were built around.</li>
          <li><strong>Whether the lead reaches the CRM with its click ID.</strong> If the Google or Meta click ID is stored with the contact, later outcomes (a viewing, an offer, a signed mandate, a sale) can be sent back to the platforms as offline conversions, with a real value attached. Without that, the platforms optimise for the cheapest form fills. How it works is in our post on <a href="/blog/crm-conversion-imports/">optimising for revenue, not form fills</a>.</li>
          <li><strong>Location settings.</strong> Google Ads defaults to &ldquo;Presence or interest&rdquo;. For a local valuation campaign that wastes money on people elsewhere in Spain who once looked at your area. We switch it to &ldquo;Presence&rdquo; on day one.</li>
          <li><strong>The website under load.</strong> At Unisono the old platform was the biggest brake: slow property pages, forms that failed under load without anyone noticing, and language switching that fought the user. We kept the design, replaced the technology, put the phone number above the fold on every page and rebuilt the enquiry form.</li>
          <li><strong>Your own name in search.</strong> If you don&apos;t advertise on your brand, someone else can.</li>
        </ul>
        <h2>Buyers abroad: their language, from where they live</h2>
        <p>International buyers search from home, in their own language, long before they fly out. We target the countries they live in by presence and let the keyword carry the destination: German searches such as &ldquo;Immobilien Mallorca kaufen&rdquo; or &ldquo;Finca kaufen Mallorca&rdquo; face less competition than the English equivalents, and few agencies run them properly. Each language gets its own campaign, ads and landing pages, with hreflang set up so Google shows the right version. At Unisono that meant English, German and Spanish.</p>
        <p>Two channels are worth more here than most agencies assume:</p>
        <ul>
          <li><strong>Microsoft Ads.</strong> Bing&apos;s audience leans towards the older, higher-income searcher who buys luxury property. On Unisono&apos;s account the conversion economics on Microsoft Ads were 30–40% better than on Google for several rental segments.</li>
          <li><strong>LinkedIn</strong>, for reaching senior professionals in Germany, Austria and Switzerland who buy in the Mediterranean luxury market. It&apos;s expensive, so it only makes sense with the budget to show the same small audience repeatedly. Our <a href="/blog/how-to-advertise-business-mallorca/">guide to advertising in Mallorca</a> covers when.</li>
        </ul>
        <p>Meta keeps listings in front of people who&apos;ve already visited the site. TikTok we usually advise against for high-ticket property: wrong format, wrong audience.</p>
        <h2>Owners at home: the valuation page</h2>
        <p>For sellers, the valuation or enquiry page does most of the work, and most of them lose people at the form. The rules we work to, set out in our post on <a href="/blog/real-estate-lead-gen/">why your form is the problem</a>:</p>
        <ul>
          <li>Split the form into short steps rather than one long page.</li>
          <li>Ask the easy questions first (property type, area) and contact details last.</li>
          <li>Show progress, so people finish what they&apos;ve started.</li>
          <li>Use the form to qualify: timeline to sell, property type, price range. You&apos;ll get fewer leads, and your agents will thank you for the ones you get.</li>
          <li>Make phones bring up the right keyboard for email and number fields.</li>
        </ul>
        <p>These campaigns are local and run year-round in Spanish, plus German or English where your owners are foreign residents.</p>
        <h2>Competing with the portals</h2>
        <p>Generic property searches are dominated by big portals with budgets no agency can match. We don&apos;t manage your portal listings. We build the channel you own beside them, the way we did for Unisono: pages built around specific intent (&ldquo;rent a villa in Pollensa with a chef&rdquo;, not &ldquo;Mallorca villa&rdquo;), property pages with proper schema, real photography and copy that answers the buyer&apos;s actual questions, and thin pages pruned. It&apos;s a 12-month game, and the results reflect that. Over the year Unisono&apos;s organic click-through rate went from 0.8% to 1.9% and its average position from 34.9 to 20.2. Total clicks rose only modestly, from 354 to 381; the gain is in what each appearance in Google now earns. The same work makes you easier for AI search to cite, which our <a href="/services/ai-visibility/">AI visibility service</a> covers.</p>
        <h2>Budget and timing</h2>
        <p>Property sales advertise year-round, with a far flatter season than tourism. Rentals follow the tourist calendar and start early in the year. Paid search can bring enquiries within weeks of a clean set-up; SEO builds over a year. Because sales take a long time, we judge the first months on qualified enquiries and viewings, and sales later.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>Optimising for form fills.</strong> The platform finds the cheapest form-fillers. The fix is offline conversions with real values, not a fixed placeholder value.</li>
          <li><strong>Slow follow-up, or follow-up in the wrong language.</strong> A good enquiry goes cold fast. Ads can&apos;t fix that, and we&apos;ll tell you if it&apos;s the bottleneck.</li>
          <li><strong>Spain-wide targeting</strong> that pays for clicks from people with no intention of buying in your area.</li>
          <li><strong>Reports that mislead after a change.</strong> When Unisono&apos;s enquiry forms were merged into one, the old English contact form showed −100%. That was a tracking artefact of the merge, not lost leads, and the report said so. We note every change like that, so nobody draws the wrong conclusion.</li>
        </ul>
        <h2>How we measure it</h2>
        <p>Every week: calls, phone clicks and enquiries by language and source. Every month: qualified leads and viewings from your CRM, mandates and sales sent back to the platforms, cost per qualified lead, and organic click-through rate and position from Search Console. We compare what the platforms report with what your CRM shows. If they drift apart, the tracking is fixed first. At Unisono, SEO, Google Ads, Microsoft Ads and the website ran on one calendar and were audited weekly, not as four separate projects.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li>Nobody answers the phone in the buyer&apos;s language, or enquiries wait days for a reply.</li>
          <li>Your listings live only on portals and the website can&apos;t be changed. Then the site comes first: at Unisono, no amount of advertising would have fixed a site that lost form submissions.</li>
          <li>Lead outcomes aren&apos;t recorded anywhere. We can run ads, but not optimise them for sales; setting up that minimum is where we&apos;d start.</li>
          <li>The budget is too small to produce enough enquiries to learn from. Our <a href="/blog/google-ads-agency-mallorca/">guide to choosing a Google Ads agency in Mallorca</a> gives the minimum ad spend we work to.</li>
        </ul>
        <h2>Cost and how we work</h2>
        <p>A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of your ad spend. The minimum term is three months, then monthly. We&apos;re a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. For agencies across mainland Spain, our <a href="/google-ads-agency-spain/">Google Ads in Spain</a> page covers regional search; for property businesses on the island that want everything under one retainer, see <a href="/marketing-agency-mallorca/">marketing agency in Mallorca</a>.</p>
      </>
    ),
    faqs: [
      { q: 'How do you generate leads for an estate agency?', a: 'We separate the two audiences. For sellers, a local valuation page with a short multi-step form that qualifies timeline, property type and price, and “Presence” location targeting. For buyers, search campaigns in each buyer\'s language, aimed at the countries they live in. Calls and phone clicks count as leads, and leads go into your CRM with their click ID, so the platforms can learn which ones become viewings and sales.' },
      { q: 'How do you reach German and other foreign buyers?', a: 'From where they live, in their language. We target their home countries and let the keyword carry the destination (“Immobilien Mallorca kaufen”, “Finca kaufen Mallorca”), with German ads leading to German pages. We also test Microsoft Ads, which reaches older, higher-income searchers, and LinkedIn for senior professionals in Germany, Austria and Switzerland when the budget allows.' },
      { q: 'Can a small agency or villa brand compete with the big portals in Google?', a: 'Not on the generic terms, and it doesn\'t need to. You win on specific searches the portals answer badly, with property pages that have proper schema, real photography and copy that answers buyers\' questions, on a fast site. For Unisono, organic click-through rate rose from 0.8% to 1.9% and average position from 34.9 to 20.2 over a year. It\'s a 12-month game.' },
      { q: 'How do you know which leads turn into sales?', a: 'We store the Google or Meta click ID with each enquiry in your CRM. When a lead becomes a viewing, a mandate or a sale, that event goes back to the platforms as an offline conversion with its real value. Each month we compare the platform figures with your CRM.' },
      { q: 'Do you have real estate experience in Mallorca?', a: 'Yes. Unisono Luxury Homes, a Mallorca villa brand with sales and high-end seasonal rentals, is a client. We run SEO, Google Ads and Microsoft Ads and rebuilt its website. Phone-number clicks rose 183% year on year and organic click-through rate 138%. The full case is on our site.' },
      { q: 'What does it cost and how long is the contract?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of ad spend. Ad spend is paid separately, straight to the platforms. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: +183% phone-number clicks, +138% organic CTR — SEO, paid search and a site rebuild' },
    promoTopic: 'real-estate-audit',
  },

  {
    slug: 'healthcare',
    metaTitle: 'Healthcare marketing for clinics & care providers | pmax',
    metaDesc: 'SEO, Google Ads and consent-aware tracking for clinics and care providers. Written for the person who searches, measured on real patient enquiries.',
    eyebrow: 'Industry · Healthcare',
    pageTitle: <>Marketing for clinics<br />and <em>care providers</em>.</>,
    deck: 'SEO, Google Ads and tracking for private clinics, practices and care providers in Germany and Spain. It\'s built around the person who actually searches, the rules on what you may claim, and enquiries you can count.',
    stats: [
      { num: '+535%', label: 'Organic impressions for PRIMUNDUS, last six months vs the six before' },
      { num: '+182%', label: 'Organic clicks for PRIMUNDUS, same period' },
      { num: '193', label: 'PRIMUNDUS keywords on page one of Google' },
      { num: 'Consent first', label: 'Server-side tagging and Consent Mode v2 before any campaign spends' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we work with healthcare clients.',
    sectionAside: 'What we check first, which channels we use, and when we\'d advise you not to spend.',
    prose: (
      <>
        <p>Healthcare marketing fails in a few predictable ways. Pages are written for the patient when someone else is doing the searching. Ad copy promises more than the rules allow. Tracking sends more to the ad platforms than it should, or counts page views as enquiries. This page explains how we avoid each of those. Our published healthcare case is a German 24-hour home-care provider, <a href="/cases/primundus/">PRIMUNDUS</a>. The rest of the page is the method we apply to clinics, practices and care services.</p>
        <h2>The person searching is often not the patient</h2>
        <p>The most useful thing we learned on PRIMUNDUS changed the whole project. In 24-hour care, the person searching is almost never the person who needs care. It&apos;s the adult child, the spouse, or the relative who handles the family&apos;s logistics. They use different words and search at different moments, and they have different objections. The old site was written for the patient. We rewrote it for the buyer.</p>
        <p>The same question comes first on every healthcare account: who types the search, and what are they afraid of? For a private clinic it may be the patient. For elderly care, children&apos;s health or a second opinion, it often isn&apos;t. The answer decides the page structure, the ad copy and the enquiry form.</p>
        <h2>What we check before anything runs</h2>
        <ul>
          <li><strong>What counts as an enquiry.</strong> Phone calls, contact forms, booking-tool appointments, WhatsApp. We list them and make sure each one is tracked. A <a href="/cases/training-school-google-ads/">multi-location training school</a> we took over was counting page views as conversions while missing real enquiries. That happens in healthcare accounts too, and bidding on it only buys more page views.</li>
          <li><strong>What you&apos;re allowed to say.</strong> Health advertising is regulated, in Germany and in Spain, and claims about outcomes, before-and-after images, prices and named treatments are where the rules bite. They differ by country, region and treatment. We work within them and ask who on your side signs off copy: nothing runs without your legal or compliance sign-off.</li>
          <li><strong>What the platforms allow.</strong> Google and Meta both have their own healthcare policies, which restrict some health and medicines advertising and limit targeting and remarketing based on health. We check this before planning a channel, not after the first disapproval.</li>
          <li><strong>What your tracking sends today.</strong> Which tags fire on which pages, and whether a condition or treatment name ends up in a URL or event that goes to an ad platform.</li>
          <li><strong>Who answers.</strong> An enquiry that sits unanswered over a weekend is wasted media. We ask how fast you respond and who picks up.</li>
        </ul>
        <h2>Which channels, and why</h2>
        <p><strong>SEO is usually where we start.</strong> People research health decisions before they act, and they trust organic results and reviews more than ads. For PRIMUNDUS that meant one page per town or catchment with real search demand, instead of one national page. We researched demand at town level first so the regional pages wouldn&apos;t compete with each other. Underneath sat the technical work (crawling, indexing, internal links, structured data, page speed) and slow, careful link-building from German healthcare and senior-care sources. Trust signals did the rest: real authors, real reviews, dated content. Google applies stricter standards to health pages, and it needs those signals before it will recommend one. More on the approach on our <a href="/services/seo/">SEO service page</a>.</p>
        <p><strong>Google Ads for treatments and services with clear intent,</strong> where the platform allows them. Someone searching for a specific treatment in a specific town is ready to enquire. We split brand and non-brand campaigns so you can see which one brings new patients. If you have several locations, we give each one its own campaigns. See our <a href="/services/google-ads/">Google Ads service</a>.</p>
        <p><strong>Social is rarely our first channel in healthcare.</strong> Health-based targeting is restricted, and an audience that guesses at a sensitive condition is not one we want to build. Social can work for awareness of a clinic, for recruiting staff, or for services that aren&apos;t about a condition. We say so when it fits.</p>
        <p><strong>AI answers.</strong> Patients and relatives now ask ChatGPT, Perplexity and Gemini about care options and providers. The groundwork is the same as for SEO: a factual About page, structured data, and being cited by sources the models trust. See <a href="/blog/how-to-get-mentioned-by-chatgpt/">how to get mentioned by ChatGPT</a> and our <a href="/services/ai-visibility/">AI visibility service</a>.</p>
        <p><strong>International patients.</strong> For clinics on Mallorca, Google shows each searcher a different result depending on their language and location. A German-speaking patient on the island sees a different list from a Spanish one. We plan pages and campaigns per language. The background is in <a href="/blog/google-ranking-not-what-customers-see/">your Google ranking is not what your customer sees</a>.</p>
        <h2>Tracking and consent</h2>
        <p>We set up tracking the way our <a href="/services/analytics/">analytics service</a> describes it: server-side Google Tag Manager on your own subdomain, Consent Mode v2 with a proper consent banner, and conversion APIs only on the platforms you actually run. In a healthcare account we add a few rules:</p>
        <ul>
          <li>Conversions get neutral names. The platform learns &ldquo;enquiry&rdquo;, not the treatment.</li>
          <li>No condition or treatment names in the URLs, event names or parameters that reach an ad platform.</li>
          <li>Whether to send hashed contact details (enhanced conversions) is decided with your data protection officer. It&apos;s never switched on by default.</li>
          <li>The new setup runs alongside the old one before we switch, and we document every data flow.</li>
        </ul>
        <p>Once a month we compare what the platforms report with your appointment book or CRM. The reasoning is in our <a href="/blog/tracking-setup-guide/">tracking setup guide</a> and the piece on <a href="/blog/cookieless-tracking/">cookieless tracking</a>.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>Ads disapproved or limited</strong> because the copy names a restricted treatment or promises a result.</li>
          <li><strong>A site written for the wrong reader:</strong> the patient, when the relative is the one searching.</li>
          <li><strong>One national page</strong> where local demand needs local pages.</li>
          <li><strong>Page views counted as enquiries,</strong> so the bidding learns the wrong thing.</li>
          <li><strong>Remarketing set up by default</strong> on pages about specific conditions.</li>
          <li><strong>Enquiries answered slowly,</strong> so the marketing gets blamed for leads that were never called back.</li>
        </ul>
        <h2>How we measure success</h2>
        <p>We measure qualified enquiries by source: calls, forms and bookings that your team confirms as real. With SEO, the leading indicators come first. For PRIMUNDUS, over six months against the six before, organic impressions rose 535% and clicks rose 182%. The average ranking position improved by 9.95 places, and 193 keywords reached page one, 22 of them in position one. Those numbers matter because they come before the enquiries, not instead of them. In paid search we report brand and non-brand separately. A rising total built on brand searches is mostly people who would have found you anyway.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>Your diary is full from referrals</strong> and you can&apos;t take more patients.</li>
          <li><strong>The treatment can&apos;t be advertised</strong> on the platform you had in mind. Then we look at SEO, or tell you there&apos;s no good channel.</li>
          <li><strong>Nobody can review medical content.</strong> Without a clinician&apos;s check we won&apos;t publish health claims.</li>
          <li><strong>Your budget is too small for paid search</strong> in a competitive area. Then a strong Google Business Profile and a handful of good local pages come first.</li>
        </ul>
        <h2>Working with us</h2>
        <p>We charge a flat monthly fee, typically €1,500–€5,000 depending on channels and scope, and never a percentage of your media spend (<a href="/blog/agency-pricing-honest/">why</a>). The minimum term is three months, then it runs monthly. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner, and our founder Philipp Enders still runs accounts himself. To start, share read access to Search Console, Analytics or Google Ads and we&apos;ll send back a one-page diagnosis with three things to fix this quarter.</p>
      </>
    ),
    faqs: [
      { q: 'Can you guarantee our healthcare ads will be approved?', a: 'No. Google and Meta both restrict health advertising, and some treatments can\'t be advertised at all or need certification first. We check the platform rules before planning a channel and write copy that avoids promising outcomes. Your compliance contact signs it off before anything runs. If a channel isn\'t allowed for your treatment, we tell you before you spend.' },
      { q: 'How do you handle GDPR and patient data in tracking?', a: 'We use server-side tagging on your own subdomain and Consent Mode v2 with a proper consent banner. Conversion names are neutral, and no condition or treatment names go to the ad platforms. Whether hashed contact details are sent at all is decided with your data protection officer. We document every data flow. We\'re not lawyers, so legal sign-off stays with you.' },
      { q: 'Which channel should a private clinic start with?', a: 'Usually SEO and a strong Google Business Profile, because people research health decisions and trust organic results and reviews. Next comes Google Ads for treatments with clear search intent, where the platform allows them. Social media is rarely first, because health-based targeting is restricted.' },
      { q: 'Who writes and checks medical content?', a: 'We plan and write the pages around what your patients or their relatives actually search for. A clinician on your side reviews every medical statement before it goes live, and pages carry a real author and a date. Without that review we don\'t publish health claims.' },
      { q: 'How do you measure success in healthcare marketing?', a: 'We count qualified enquiries by source: calls, forms and bookings your team confirms as real. We report brand and non-brand separately. For SEO we also track impressions, clicks and rankings as leading indicators, as on the PRIMUNDUS case. Once a month we compare platform figures with your appointment book or CRM.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of media spend. The minimum term is three months, then monthly. Media is paid on top, directly to Google or Meta.' },
    ],
    relatedCase: { slug: 'primundus', variant: 'is-pink', title: 'PRIMUNDUS: regional SEO, +535% impressions and +182% clicks for a 24-hour care provider' },
    promoTopic: 'healthcare-audit',
  },

  {
    slug: 'renewables',
    metaTitle: 'Solar, heat pump & EV charger marketing | pmax',
    metaDesc: 'Lead generation for solar, heat-pump and EV-charging installers: search first, pre-qualified forms, regional pages, CRM-fed tracking. Flat monthly fee.',
    eyebrow: 'Industry · Renewables',
    pageTitle: <>Renewables leads<br />your installers <em>can close</em>.</>,
    deck: 'For installers and brands selling solar, batteries, heat pumps and EV charging to homeowners and small businesses. The buyer takes months, collects several quotes and asks about subsidies first. We set up search, social and tracking so you pay for site surveys and signed contracts, not cheap form fills.',
    stats: [],
    sectionKicker: 'How we work in renewables',
    sectionTitle: 'What we set up for installers, and in what order.',
    sectionAside: 'We don\'t have a published renewables case yet. Where a point comes from another case, we say which.',
    prose: (
      <>
        <h2>Who this page is for</h2>
        <p>This page is for installers, distributors and regional brands that sell solar panels, home batteries, heat pumps and EV wallboxes to homeowners and small businesses. Every sale needs a site survey, a quote and usually a subsidy or tax rebate. If you sell energy supply or services to industrial and commercial buyers through procurement, the work is different, and it&apos;s on our <a href="/industries/energy/">energy page</a>.</p>
        <p>To be clear about the evidence: we don&apos;t have a published renewables case study yet. This page describes how we set up lead generation for this kind of business. It draws on our post <a href="/blog/solar-marketing-spain/">Solar marketing in Spain</a> and on two cases with the same mechanics: a dealer network selling blinds, awnings and shutters to homeowners through local search (<a href="/cases/luxaflex/">Luxaflex</a>), and a multi-location provider whose tracking counted page views as leads (<a href="/cases/training-school-google-ads/">training school</a>).</p>
        <h2>What&apos;s different about marketing renewables</h2>
        <ul>
          <li><strong>It&apos;s a big, considered purchase.</strong> Homeowners compare several quotes, read up on payback and ask the neighbours.</li>
          <li><strong>Subsidies set the timing.</strong> Incentives differ by region, and local tax rebates can differ by town. When a scheme opens, closes or changes, demand jumps or stalls, and your pages have to say the right thing that week.</li>
          <li><strong>Not everyone who clicks can buy.</strong> A tenant can&apos;t put panels on the roof. A flat without its own parking space can&apos;t simply get a wallbox. Qualifying on ownership, roof and energy bill is half the job.</li>
          <li><strong>Your capacity is the ceiling.</strong> Survey slots and installation crews are finite. A homeowner who waits weeks for a visit often signs with someone else.</li>
          <li><strong>Seasons differ by product.</strong> Heat-pump enquiries tend to follow the heating season and broken boilers. Solar enquiries follow electricity bills and sunny spells. Budgets should move with them.</li>
          <li><strong>You bid against lead sellers.</strong> Comparison and lead-generation sites buy the same keywords and sell the same homeowner to several installers.</li>
        </ul>
        <h2>What we check and set up first</h2>
        <ol>
          <li><strong>What happens after the form.</strong> How fast a lead gets a call, who qualifies it, and which stages your CRM records: qualified, survey booked, quote sent, signed, installed. If there&apos;s no CRM, a shared pipeline with those stages is the minimum.</li>
          <li><strong>What the accounts count as a conversion.</strong> In the training school account, page views counted as leads, so Smart Bidding bought page views. In renewables the usual version is every form fill counting the same, renters and the merely curious included.</li>
          <li><strong>Where leads come from versus where you install.</strong> We check that location targeting reaches people <em>in</em> your service area, not people who are only interested in it, and that the area matches where your crews actually go.</li>
          <li><strong>What the landing page asks.</strong> One national &ldquo;free quote&rdquo; page, or regional pages that lead with the incentive that applies? Is there any pre-qualification before the form?</li>
          <li><strong>Calls.</strong> Many homeowners phone rather than fill in a form. Calls are tracked as leads, with outcomes, not left out of the numbers.</li>
        </ol>
        <h2>Channels, and why each one is there</h2>
        <p><strong>Google Search first.</strong> Someone typing &ldquo;solar installer&rdquo; plus a town, or &ldquo;heat pump cost&rdquo;, is further along than someone scrolling a feed. Our solar post argues that most installers weight their budget towards Meta and should test the reverse. We split campaigns by region and product and put the relevant incentive in the ad where the rules allow. More on our <a href="/services/google-ads/">Google Ads service</a>; for Spain specifically, <a href="/google-ads-agency-spain/">Google Ads in Spain</a>.</p>
        <p><strong>Local search and Google Business Profile.</strong> Installers get found &ldquo;near me&rdquo;. At Luxaflex the turning point was a hyper-local keyword layer mapped to the nearest dealer, with ads, landing pages and dealer stock kept in step. The same logic applies to installers with several depots or partner fitters.</p>
        <p><strong>Meta, with a filter.</strong> Meta brings cheap solar leads and plenty of unqualified ones. It earns its place for reach, for remarketing during a long decision and for video that explains how the system works, but only with a short quiz before the form: roof type, monthly electricity bill, ownership. Those who finish are worth a call. Those who don&apos;t save your sales team one. See <a href="/services/paid-social/">paid social</a>.</p>
        <p><strong>Performance Max, later.</strong> On a lead-generation account PMax finds whatever the conversion signal rewards. Fed raw form fills, it finds the cheapest form fills. We bring it in only once the signal is a qualified lead or a booked survey.</p>
        <p><strong>AI answers and reviews.</strong> &ldquo;Who&apos;s a reliable solar installer near me?&rdquo; is now a question people put to ChatGPT and Gemini. Reviews, consistent listings and clear pages on what you install and where decide whether you get named. We check what the engines say with crunchjunkie, the AI citation tracker Philipp co-founded. See <a href="/services/ai-visibility/">AI visibility</a>.</p>
        <h2>Tracking a decision that takes months</h2>
        <ul>
          <li>We capture the click ID when the form is sent or the call comes in, and store it with the lead.</li>
          <li>We send stages back to Google and Meta as offline conversions: qualified, survey booked, signed. A signed contract carries the expected margin of the job, not a placeholder value.</li>
          <li>Google only accepts imported conversions within a limited window after the click. With decisions taking months, we bid on &ldquo;survey booked&rdquo; or &ldquo;qualified&rdquo;, which happen within weeks, and import signed contracts for reporting.</li>
          <li>Server-side tagging and Consent Mode make sure the data you&apos;re allowed to collect actually arrives.</li>
        </ul>
        <p>The full method is in <a href="/blog/crm-conversion-imports/">Stop optimising for form fills</a> and on our <a href="/services/analytics/">analytics service</a> page.</p>
        <h2>What goes wrong, and how we handle it</h2>
        <ul>
          <li><strong>Cheap leads flood the sales team.</strong> The standard &ldquo;free solar quote&rdquo; funnel sends your sales team after people who were never going to buy. The quiz, bidding on qualified leads and an honest conversation about lead numbers falling before quality rises fix most of it.</li>
          <li><strong>A subsidy changes overnight.</strong> Pages go on promising an incentive that has ended. We keep incentive wording in one place per region and check it whenever a scheme is announced or changed.</li>
          <li><strong>Leads from outside your area.</strong> Fixed through location settings and a postcode question early in the form.</li>
          <li><strong>The calendar fills up.</strong> We pace budget to survey capacity and pause regions when crews are booked out, instead of buying leads that go cold. At Luxaflex, keeping offers in step with what each dealer could deliver &ldquo;closed more sales than any bidding tweak&rdquo;.</li>
          <li><strong>Reviews lag behind.</strong> A thin review profile hurts both the local map results and AI answers. Asking every customer after installation is the cheapest fix there is.</li>
        </ul>
        <h2>How we measure success</h2>
        <p>Cost per qualified lead, per survey and per signed contract, by region and channel. The share of leads that pass qualification. Time from lead to first call. Close rate by source, so you can compare our leads with bought leads and referrals on the same terms. We report monthly and go through the numbers with your sales lead.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>You&apos;re booked out for months.</strong> Don&apos;t buy more leads. Save the budget, or raise your prices.</li>
          <li><strong>Nobody can call a new lead back within a day or two.</strong> Fix that first. It costs nothing and beats any campaign change.</li>
          <li><strong>Your ad budget is small next to our fee.</strong> A clean account you run yourself may be better value, and we&apos;ll tell you so.</li>
          <li><strong>Bought leads already give you a cost per signed contract you&apos;re happy with.</strong> Keep them. We&apos;d only add channels that beat that number.</li>
        </ul>
        <h2>Working with us</h2>
        <p>A flat monthly fee, typically €1,500–€5,000 depending on how many channels we run, never a percentage of your media spend. Three months minimum, then monthly. Philipp Enders, our founder, still runs accounts himself, so the person on your calls is the person changing the campaigns. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner, works in English, German and Spanish, and is based in Calvià, Mallorca.</p>
      </>
    ),
    faqs: [
      { q: 'Google Ads or Meta: which works better for solar leads?', a: 'Usually Google Search, because someone searching for an installer in their town is further along than someone scrolling a feed. Meta still has a role for reach, remarketing and explainer video during a long decision, but only with a short quiz before the form (roof type, electricity bill, ownership). Our solar marketing post argues most installers should test shifting budget from Meta to Google.' },
      { q: 'How do you stop low-quality solar and heat-pump leads?', a: 'Three things: a short qualifying quiz before the form, location targeting limited to people in your service area, and bidding on qualified leads or booked surveys instead of raw form fills. Lead numbers usually fall before quality rises, and we say so up front.' },
      { q: 'How do you measure marketing when a homeowner takes months to decide?', a: 'We store the click ID with each lead and send CRM stages back to Google and Meta as offline conversions: qualified, survey booked, signed, with the expected margin of the job as its value. Because Google only accepts imports within a limited window after the click, we bid on the earlier stages and import signed contracts for reporting.' },
      { q: 'Have you worked with renewables companies before?', a: 'Our published energy case is a B2B utility, described on our energy page. For installers selling to homeowners we don\'t have a published case yet. The method on this page comes from our solar marketing post and from cases with the same mechanics: Luxaflex, local search for a home-improvement dealer network, and a multi-location training school whose tracking we rebuilt around real enquiries.' },
      { q: 'Do you also work with energy suppliers that sell to businesses?', a: 'Yes. That\'s a different job, built around procurement, contract windows and regulated wording, and it\'s described on our energy page.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on how many channels we run, never a percentage of your media spend. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'Same mechanics — Luxaflex dealer network: local search for home improvement, −93% cost per lead' },
    promoTopic: 'renewables-audit',
  },

  {
    slug: 'boating',
    metaTitle: 'Yacht charter & boat rental marketing, by season | pmax',
    metaDesc: 'How we run Google, Meta and TikTok for charter, boat rental and brokerage firms: budgets planned by season, one campaign per language, enquiries tracked.',
    eyebrow: 'Industry · Boating & yachting',
    pageTitle: <>Boat charter marketing,<br />planned around the <em>season</em>.</>,
    deck: 'For yacht charter, day-trip and boat rental companies and brokers in the Mediterranean. Week-long charters are decided months before anyone steps on board, guests come from several countries, and many bookings close by phone or email. We plan the budget around your season, run a campaign for each language and track enquiries through to confirmed bookings.',
    stats: [
      { num: '4', label: 'Phases of the charter year we plan for: early-bird, peak booking, late availability, shoulder' },
      { num: 'ES · DE · EN · CA', label: 'Languages we write, run and report in' },
      { num: '0%', label: 'Of your ad spend charged as our fee' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we run charter and boating accounts.',
    sectionAside: 'Philipp Enders, who founded pmax, still runs accounts himself. This is how the year is planned, and where we see charter budgets go wrong.',
    prose: (
      <>
        <h2>Three different businesses</h2>
        <p>&ldquo;Boating&rdquo; covers businesses that behave very differently online, and we treat them that way.</p>
        <ul>
          <li><strong>Day trips and boat rental.</strong> Short decisions. Some guests book before the trip, many once they&apos;re on the island. Visual, impulse-friendly, strong on short video and on searches made close to the date and close to the harbour.</li>
          <li><strong>Week-long charter, crewed or bareboat.</strong> Long lead times, high value per booking, guests abroad. The path is usually enquiry, offer, then booking by email or phone, so the ad platforms only see the first step unless we send them the rest.</li>
          <li><strong>Brokerage.</strong> Very few leads, each worth a lot, over a long cycle. Closer to real estate than to tourism, and run like our <a href="/industries/real-estate/">real estate accounts</a>: CRM first, offline conversions, search in the buyer&apos;s language.</li>
        </ul>
        <p>Marinas and boat services are closer to a local service business; our <a href="/blog/google-ads-mallorca/">Google Ads guide for Mallorca</a> covers that set-up.</p>
        <h2>What we check first</h2>
        <ul>
          <li><strong>What counts as a conversion.</strong> An enquiry form, a call, a click on the email address, a confirmed booking with its value. A half-day boat trip and a week on a crewed yacht are not the same conversion, and the account has to know the difference.</li>
          <li><strong>Whether confirmed bookings come back.</strong> If you run a charter booking system or a CRM, we check what it can pass back to Google and Meta, and whether the click ID is stored with each enquiry so the booking can be matched later. The method is in our post on <a href="/blog/crm-conversion-imports/">optimising for revenue, not form fills</a>.</li>
          <li><strong>How fast an enquiry reaches a person.</strong> High-value enquiries go cold quickly. If a new enquiry sits in an inbox for a day, that&apos;s the first thing to fix, before any budget goes up.</li>
          <li><strong>Location settings.</strong> Google&apos;s default &ldquo;Presence or interest&rdquo; shows ads to anyone who has ever shown interest in your area. Day-trip campaigns aimed at people on the island get &ldquo;Presence&rdquo;; pre-trip campaigns target the guests&apos; home countries.</li>
          <li><strong>Your own name.</strong> Guests who find you on a portal often search your name next. If you don&apos;t advertise on it, someone else can.</li>
        </ul>
        <h2>The charter year has four phases</h2>
        <p>A charter season isn&apos;t one campaign. It has four phases, each with its own audience, creative and bidding, as set out in our post on <a href="/blog/yachting-marketing/">marketing a yacht charter business</a>:</p>
        <ul>
          <li><strong>Early-bird</strong>, in the autumn: guests locking in next year, often returning ones.</li>
          <li><strong>Peak booking</strong>, through winter into spring: when most guests decide.</li>
          <li><strong>Late availability</strong>, in early summer: last-minute weeks, sold on dates and price.</li>
          <li><strong>Shoulder weeks</strong> at the edges of the season: the gaps you need to fill.</li>
        </ul>
        <p>Day trips and rentals run on a shorter version. Awareness starts in February, aimed at people planning a trip, and creative is planned in January. In season the ads follow availability: budget comes off dates that are full, and the creative says when the last free days are. Ad prices rise across platforms in high season, which is one more reason to build audiences early.</p>
        <h2>Language and markets</h2>
        <p>Charter guests come from all over Europe and beyond. One English campaign misses most of them. We build one campaign per language, with keywords, ads and landing pages in that language, and report cost per enquiry by language and month.</p>
        <p>We work in Spanish, German, English and Catalan. The account structure isn&apos;t the limit: for <a href="/cases/imero/">IMERO</a>, a SaaS client, we run 11 languages in parallel. The copy is the limit. If a large share of your guests are French, Italian or Dutch, we&apos;ll agree with you who writes for that market natively before we spend money on it. Machine-translated ads are where multilingual budgets leak.</p>
        <h2>Remarketing for a long decision</h2>
        <p>A charter guest looks at your boats, leaves, compares, and comes back weeks later. Platform default remarketing windows are shorter than that decision, so we set longer ones, with frequency caps so nobody sees the same ad every day. Audiences are split by how far a guest got: viewed a boat, started an enquiry, received an offer, sailed with you before. Past guests get email and their own Meta audience, so rebooking comes direct.</p>
        <h2>Brand before search</h2>
        <p>Most charter businesses overspend on Google search and underspend on building the brand. Charter is a considered purchase: guests need to know you exist before they search, so part of the budget goes to Meta and video early in the year.</p>
        <p>For day trips, short video is often the strongest channel. With <a href="/blog/tiktok-ads-mallorca-tourism/">Boat Escape Mallorca</a>, a charter company in Palma offering day trips, sunset trips and private hire, we started with organic TikTok showing real departures, real passengers and real coastline, waited until a few videos had earned real watch time, and only then put Spark Ads behind those, from February to October. TikTok needs a steady supply of video and a presence that doesn&apos;t stop in winter. Without those, we&apos;d put the money elsewhere.</p>
        <h2>Portals and agents</h2>
        <p>We don&apos;t manage your listings on charter portals. Portals and agents bring volume; your own site and brand search are where you keep the margin. Our job is to make the direct route as easy as the portal: availability and prices (or &ldquo;from&rdquo; prices) on the page, a short enquiry form, and a phone number visible on every page, in the guest&apos;s language.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>One campaign for the whole year.</strong> The budget is spent in the wrong phase.</li>
          <li><strong>English only.</strong> Most European demand is in other languages.</li>
          <li><strong>Every enquiry counted the same.</strong> The platform finds cheap half-day enquiries and ignores the weekly charters. Values per enquiry type, and confirmed bookings fed back, fix that.</li>
          <li><strong>Spending on sold-out weeks.</strong></li>
          <li><strong>Slow replies.</strong> No campaign survives an enquiry that waits a day.</li>
          <li><strong>TikTok in summer only.</strong> The algorithm has no memory; each season starts from zero.</li>
        </ul>
        <h2>How we measure it</h2>
        <p>Confirmed bookings and booking revenue from your booking system or CRM, not from the ad platforms. Alongside that: enquiries by language, boat type and phase, cost per confirmed booking, the share of bookings that came direct rather than via portals, and how long enquiries wait for a reply if you share it. Each month we compare platform figures with your own records; if they drift apart, the tracking is fixed first.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li>The fleet is fully booked through portals and agents, with no weeks left to sell direct.</li>
          <li>There are no real photos or video of your boats and trips.</li>
          <li>Nobody can answer enquiries quickly in the guest&apos;s language.</li>
          <li>The budget only covers a few summer weeks, or is too small to produce enough enquiries to learn from. Our <a href="/blog/google-ads-agency-mallorca/">guide to choosing a Google Ads agency in Mallorca</a> gives the minimum ad spend we work to.</li>
        </ul>
        <h2>Cost and how we work</h2>
        <p>A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of your ad spend, so we have no reason to push spend up in July unless the bookings justify it. The minimum term is three months, then monthly. We&apos;re a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. For charter and boating businesses based in Mallorca that want paid search, social and SEO under one retainer, see our <a href="/marketing-agency-mallorca/">marketing agency in Mallorca</a> page.</p>
      </>
    ),
    faqs: [
      { q: 'When should a charter company start advertising for the summer?', a: 'Earlier than most do. Week-long charters run on four phases: early-bird in the autumn, peak booking through winter into spring, late availability in early summer, and shoulder weeks at the edges of the season. Day trips start awareness in February, with creative planned in January. In season, budget follows availability.' },
      { q: 'Which languages and countries should a yacht charter business target?', a: 'The ones your guests come from, each in its own language, with its own campaign and landing pages. We work in Spanish, German, English and Catalan; for other markets we agree native copy with you before spending there. Pre-trip campaigns target the guests\' home countries; day-trip campaigns for people on the island use “Presence” targeting.' },
      { q: 'Is Google Ads or Meta better for yacht charter?', a: 'Both, for different jobs. Google Search catches guests who are already looking, including searches for your own name. Meta and short video build the brand months before guests search, and most charter businesses underspend there. For day trips, TikTok can be the strongest channel if you can produce video regularly.' },
      { q: 'How do you track enquiries that turn into bookings by email or phone?', a: 'We count calls, email clicks and enquiry forms as conversions, store the click ID with each enquiry, and send confirmed bookings back to Google and Meta with their value, from your booking system or CRM. Each month we compare platform figures with your own records.' },
      { q: 'Should we keep using charter portals?', a: 'Yes, for the volume they bring. We don\'t manage portal listings. We make the direct route as easy as the portal, with availability, prices, a short enquiry form and a visible phone number, and we protect searches for your own name so guests who find you on a portal can book direct.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of ad spend. Ad spend is paid separately, straight to the platforms. The minimum term is three months, then monthly.' },
    ],
    promoTopic: 'boating-audit',
  },

  {
    slug: 'hr',
    metaTitle: 'HR tech & recruitment marketing: LinkedIn & CRM | pmax',
    metaDesc: 'LinkedIn, Google and Meta for HR software, recruitment agencies and employers hiring at volume. Tracked through your CRM or ATS to deals and hires.',
    eyebrow: 'Industry · HR & recruiting',
    pageTitle: <>HR &amp; recruiting,<br />measured in <em>deals and hires</em>.</>,
    deck: 'For HR software companies, recruitment agencies and employers hiring at volume. We put LinkedIn where the buyer or candidate is and Google where they search, and track each lead into your CRM or applicant tracking system.',
    stats: [
      { num: 'SAL, not MQL', label: 'What a B2B campaign learns from, fed back from your CRM' },
      { num: 'Click ID → CRM', label: 'Stored with every lead or application, so results can be traced' },
      { num: 'Flat fee', label: 'Never a percentage of your media spend' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we work with HR and recruiting clients.',
    sectionAside: 'Two different jobs under one label. Here\'s how we handle each, and when we\'d tell you not to spend.',
    prose: (
      <>
        <p>&ldquo;HR marketing&rdquo; covers two jobs that have little in common. One is <strong>selling to HR</strong>: HR software, payroll and time-tracking tools, or recruitment agencies winning employer clients. That&apos;s B2B lead generation with a buying committee and a sales cycle. The other is <strong>hiring</strong>: an employer filling roles. That&apos;s recruitment marketing aimed at candidates, measured in applications and hires. We run them differently, so this page treats them separately.</p>
        <p>We don&apos;t have a published HR case yet. What follows is the B2B and LinkedIn method behind the work we have published, applied to HR.</p>
        <h2>What we check first</h2>
        <p><strong>If you sell to HR:</strong></p>
        <ul>
          <li><strong>Who buys, in terms LinkedIn can target.</strong> &ldquo;HR decision-makers&rdquo; isn&apos;t an audience. &ldquo;Heads of People at mid-sized companies in Germany and Spain&rdquo; is. We need job titles, seniority, company size, industry and geography before a campaign is built. Our <a href="/blog/linkedin-ads-b2b-spain/">LinkedIn Ads guide for Spain</a> has the full checklist.</li>
          <li><strong>What happens after the form.</strong> Who calls the lead, how fast, and what counts as accepted by sales.</li>
          <li><strong>Whether your CRM can store the click ID.</strong> Without it, you can&apos;t tell the platforms which leads became deals.</li>
        </ul>
        <p><strong>If you&apos;re hiring:</strong></p>
        <ul>
          <li><strong>Which roles, and how many hires a year.</strong> One senior hire is a job for a recruiter or a job board, not an ad programme.</li>
          <li><strong>Where applications land.</strong> Most applicant tracking systems run on a separate domain. If the careers page and the ATS aren&apos;t set up for cross-domain tracking, every application looks like it came from your own website. See <a href="/blog/ga4-mistakes/">the GA4 setups we fix on every new client</a>.</li>
          <li><strong>What a qualified application is.</strong> Passed screening, invited to interview or hired. We agree the definition with whoever does the screening.</li>
        </ul>
        <h2>Which channels, and why</h2>
        <p><strong>Selling to HR: LinkedIn first, with Google alongside.</strong> LinkedIn targeting uses what members declare about themselves: job title, seniority, company size, industry. That is why it reaches HR buyers more accurately than other platforms. We run separate campaigns for awareness, consideration and conversion, with different audiences and formats for each. If a founder or senior leader posts on LinkedIn, Thought Leader Ads (promoted personal posts) are worth testing. The structure is in our <a href="/blog/b2b-linkedin-playbook/">B2B LinkedIn playbook</a>.</p>
        <p>Google Search runs alongside for anyone actively looking: &ldquo;payroll software&rdquo;, &ldquo;Zeiterfassung&rdquo;, &ldquo;software de nóminas&rdquo;. For a <a href="/cases/energy-utility/">B2B energy supplier</a> we ran Google Ads, Bing, LinkedIn and Xing as one programme. The client&apos;s marketing lead singled out the audience analysis behind it.</p>
        <p><strong>Hiring: it depends on where the candidates are.</strong> For office and specialist roles, LinkedIn and Google searches for the job title and city work well. For roles whose candidates don&apos;t spend time on LinkedIn (care, hospitality, logistics, trades), Meta is often the better place to find them. Employment ads come with their own rules: the platforms limit how job ads can be targeted, and job ads have to follow anti-discrimination law in each country. We check both before launch and work within them, with sign-off from your HR or legal team.</p>
        <p><strong>Employer brand</strong> supports both and is measured on the quality of applications, not on followers.</p>
        <h2>An example of LinkedIn method: phased campaigns</h2>
        <p>In a LinkedIn campaign for a <a href="/cases/vc-investor/">German VC investor</a>, work our founder led in 2020, before pmax, the goal was sign-ups for invitation-only events. It ran in three phases over six weeks. Phase one reached founders, CTOs and CEOs plus the client&apos;s own lists. Phase two retargeted people who had watched half or three-quarters of the video. Phase three went only to the most engaged viewers. Conversion-phase click-through rate ended up 250% higher than in the awareness phase. HR software and recruiting campaigns need the same structure, because the buyer rarely acts on the first ad. Narrowing the audience step by step stops the second half of the budget going to people who have already said no.</p>
        <h2>Tracking leads to deals and hires</h2>
        <p>The click ID (gclid for Google, li_fat_id for LinkedIn, fbclid for Meta) is captured when the form is sent and stored in your CRM or ATS. Then the stages that matter go back to the platforms with real values: for B2B, MQL, SAL, opportunity and closed-won; for hiring, qualified application, interview and hire. The platform stops chasing cheap form fills and starts finding people who resemble your best leads. How it works is in <a href="/blog/crm-conversion-imports/">stop optimising for form fills</a>.</p>
        <p>Underneath sits the usual foundation: server-side tagging, Consent Mode v2, and the LinkedIn Conversions API where you run LinkedIn (see our <a href="/services/analytics/">analytics service</a>). Candidates&apos; application data stays in your ATS. Only the event and the click ID go to the platform.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>The wrong LinkedIn objective.</strong> Website Visits trains the platform to find people who click, not people who enquire.</li>
          <li><strong>Audiences that are too broad.</strong> &ldquo;HR professionals in Spain&rdquo; includes students, assistants and recruiters at agencies you compete with.</li>
          <li><strong>One ad for everyone.</strong> A cold audience needs context. A warm one needs a clear, low-effort next step.</li>
          <li><strong>Optimising on form fills.</strong> Volume goes up while the leads get smaller, more junior and less likely to buy.</li>
          <li><strong>Job seekers landing in product campaigns.</strong> A search campaign for HR software also catches &ldquo;HR jobs&rdquo;. Careers terms need to be negative keywords.</li>
          <li><strong>ATS tracking breaks at the domain change,</strong> so nobody can say which channel produced the hire.</li>
        </ul>
        <h2>How we measure success</h2>
        <p><strong>Selling to HR:</strong> we measure sales-accepted leads, opportunities and pipeline value by channel, and cost per opportunity rather than cost per lead. An MQL is a lead that meets marketing&apos;s criteria, such as a completed form. A SAL is one your sales team has checked and accepted. We optimise towards SALs or later stages, because that changes which campaigns deserve more budget.</p>
        <p><strong>Hiring:</strong> we measure qualified applications, interviews and hires by channel and role, taken from your ATS. Once a month we compare platform figures with what your CRM or ATS shows.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>You hire a few people a year.</strong> A job board or a recruiter costs less than building a campaign.</li>
          <li><strong>Your deal value is too low for LinkedIn.</strong> LinkedIn costs more per lead than most platforms. Our <a href="/blog/linkedin-ads-b2b-spain/">LinkedIn guide</a> explains when the numbers work. If they don&apos;t, we start with Google Search.</li>
          <li><strong>Nobody follows up within a day.</strong> Paid leads go cold quickly.</li>
          <li><strong>Your CRM or ATS can&apos;t give data back.</strong> We can still run campaigns, but they&apos;ll optimise on form fills, and we&apos;ll tell you that&apos;s the limit.</li>
        </ul>
        <h2>Working with us</h2>
        <p>We charge a flat monthly fee, typically €1,500–€5,000 depending on channels and scope, and never a percentage of your media spend (<a href="/blog/agency-pricing-honest/">why</a>). The minimum term is three months, then it runs monthly. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner, and our founder Philipp Enders still runs accounts himself. To start, share read access to your ad accounts and we&apos;ll send back a one-page diagnosis with three things to fix this quarter.</p>
      </>
    ),
    faqs: [
      { q: 'Is LinkedIn the right channel for HR tech marketing?', a: 'Usually yes, as the lead channel. Its targeting uses self-declared job title, seniority, company size and industry, so it reaches heads of HR and people leaders accurately. We run it alongside Google Search for buyers already looking for a tool. If your deal value is low, LinkedIn\'s cost per lead may not pay back, and we\'d start with Google.' },
      { q: 'What is the difference between an MQL and a SAL, and why does it matter?', a: 'An MQL (marketing qualified lead) meets marketing\'s criteria, such as a completed form. A SAL (sales accepted lead) is one your sales team has checked and accepted. Optimising towards SALs or later stages changes which campaigns get more budget, because cheap form fills often never become deals.' },
      { q: 'Can you run recruitment ads for our open roles?', a: 'Yes, when the volume justifies it. LinkedIn and Google work for office and specialist roles. Meta can reach candidates for roles whose people aren\'t on LinkedIn. Employment ads have their own platform and legal rules, which we check before launch and work within, with your HR or legal team\'s sign-off. For one or two hires a year, a job board or recruiter is usually cheaper.' },
      { q: 'How do you track leads or candidates through to a deal or a hire?', a: 'We capture the click ID when the form is sent and store it in your CRM or ATS. The stages that matter (SAL, opportunity, closed-won, or qualified application, interview, hire) go back to the platforms with real values. We fix cross-domain tracking between your careers page and the ATS so applications keep their source.' },
      { q: 'When is paid recruitment or HR marketing not worth it?', a: 'When you only hire a few people a year, when your deal value is too low for LinkedIn\'s costs, when nobody follows up leads within a day, or when your CRM or ATS can\'t pass data back. In those cases we\'ll say so and suggest something cheaper.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of media spend. The minimum term is three months, then monthly. Media is paid on top, directly to LinkedIn, Google or Meta.' },
    ],
    promoTopic: 'hr-audit',
  },

  {
    slug: 'retail',
    metaTitle: 'Retail & franchise marketing: local Google Ads | pmax',
    metaDesc: 'Local Google Ads for retailers, showrooms and franchise networks: calls and forms tracked as leads, campaigns per location, offers in step with each store.',
    eyebrow: 'Industry · Retail',
    pageTitle: <>Retail and franchise networks,<br />marketed <em>locally</em>.</>,
    deck: 'For retailers, showroom businesses and franchise networks whose customers search nearby, then call, send an enquiry or walk in. We build the account around locations, count the leads that actually reach a store, and keep ads, landing pages and what each location can deliver in step. A flat monthly fee, never a percentage of your ad spend.',
    stats: [
      { num: '−93%', label: 'Cost per lead, forms and calls combined: Luxaflex® franchise network, over three years' },
      { num: '+3,191%', label: 'Monthly contact requests in the same network over the same period' },
      { num: '+184%', label: 'Showroom visits across the dealer network' },
      { num: '0%', label: 'Of your ad spend charged as our fee' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we run a multi-location account.',
    sectionAside: 'Built on a franchise network we ran for three years and a multi-location account we rebuilt in 2026.',
    prose: (
      <>
        <h2>Who this is for</h2>
        <p>Businesses with several physical locations where the sale closes in the store, in a showroom or on the phone: retail chains, dealer and franchise networks, and showroom businesses selling made-to-measure products. Our retail case is the <a href="/cases/luxaflex/">Luxaflex® franchise network</a> (blinds, awnings and shutters), with more than 60 franchisees. They had tried paid search before and it hadn&apos;t paid back. Three years after we rebuilt it, cost per lead was down 93%, monthly contact requests were up 3,191% and showroom visits across the network were up 184%. We use the same location-first structure for other multi-location businesses, such as a <a href="/cases/training-school-google-ads/">training school with three locations</a> that got 2.2 times the leads on the same budget.</p>
        <p>If you sell mainly online, start with our <a href="/industries/ecommerce/">e-commerce page</a>. Philipp Enders, who founded pmax, still runs accounts himself. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner.</p>
        <h2>What we ask before touching the ads</h2>
        <p>With Luxaflex, the first weeks produced nothing you could see in the account. We sat with each franchisee and learned how they worked: production and lead times, gross margin per product family, their promotions, and what a typical customer wants when they pick up the phone. Only then did we choose channels, and the answer wasn&apos;t more channels. It was paid search done properly, aimed at leads the dealers could actually fulfil.</p>
        <p>For any multi-location business, we want answers to four questions first:</p>
        <ul>
          <li>Which locations can take more customers, and which are already at capacity?</li>
          <li>What does a lead or a visit at each location need to be worth to pay back?</li>
          <li>What counts as a real lead: a form, a call, a booked appointment, a visit? Page views don&apos;t.</li>
          <li>Who answers the phone and follows up enquiries, and how quickly?</li>
        </ul>
        <h2>How the account is structured</h2>
        <ul>
          <li><strong>Four keyword layers.</strong> Brand, defended with a capped budget. Generic product terms. Hyper-local terms with a town name or &ldquo;near me&rdquo;, mapped to the nearest location. And offer campaigns tied to what each location has in stock and can deliver. That was the structure of the Luxaflex account.</li>
          <li><strong>Campaigns per location.</strong> For the training school, one brand and one generic campaign per location, so budget, bids and ad copy follow local demand instead of an average across three cities. A national campaign with no location logic, which had spent roughly a quarter of the year&apos;s budget at about €570 per conversion, was switched off, as was a location outside the core catchment.</li>
          <li><strong>Budget by potential, not habit.</strong> Locations with more demand and spare capacity get more budget. An even split funds the weakest catchments.</li>
          <li><strong>One account for the network.</strong> The Luxaflex network ran through the same Google Ads account for the full three years, which keeps budgets and offers coordinated across locations.</li>
          <li><strong>Seasonality per product and territory.</strong> Awnings sell in spring, shutters in autumn, blinds all year with regional peaks. We planned budget pacing and ads around that per product family and per franchise territory, in advance.</li>
          <li><strong>A page and a Business Profile per location.</strong> Local results depend on where and in which language people search, so each location needs its own landing page and a maintained Google Business Profile. Why your ranking report differs from what customers see is in <a href="/blog/google-ranking-not-what-customers-see/">this post</a>.</li>
        </ul>
        <h2>Measuring what happens in the store</h2>
        <p>The hard part of retail marketing is that the sale often happens where the ad platforms can&apos;t see it. We use these, in order of reliability:</p>
        <ol>
          <li><strong>Calls and forms as conversions, with a value.</strong> Luxaflex&apos;s cost per lead counts both together. At the training school, the old setup counted page views as conversions and missed some real enquiries; fixing that came before any bidding change.</li>
          <li><strong>Offline imports.</strong> Where a CRM, booking system or till records which enquiries became sales, we send that back to Google with the sale value, so bidding learns which leads turn into customers. How it works: <a href="/blog/crm-conversion-imports/">optimising for revenue, not form fills</a>.</li>
          <li><strong>Google&apos;s store visits conversions,</strong> where Google makes them available for the account. They are modelled, so we read them as a trend, not a count.</li>
          <li><strong>Offers or codes redeemable only in store,</strong> where the till can record them.</li>
        </ol>
        <p>Server-side tagging keeps the online part of this data intact through consent banners and ad blockers. Our <a href="/services/analytics/">analytics service</a> covers the setup.</p>
        <h2>Local Inventory Ads: when they&apos;re worth it</h2>
        <p>Local Inventory Ads show products that are in stock at a nearby store. They need a product feed per store and stock data updated often enough that the ad never promises something the shelf doesn&apos;t have. For retailers with standard products and a reliable stock system, they are worth testing. For made-to-measure products like Luxaflex&apos;s, there is no shelf stock to show, and enquiries and showroom appointments are the right goal.</p>
        <h2>Other channels, when they fit</h2>
        <p>For interiors and other purchases planned over weeks, retargeting on YouTube, Pinterest and display, limited to each showroom&apos;s catchment and with the store address on the creative, keeps a location in view while people plan (<a href="/blog/pinterest-ads-home-interiors-local-2026/">who Pinterest Ads work for</a>). Meta can target the area around each location from one creative library. Both come after search is working, and only if there is creative to run. More on our <a href="/services/paid-social/">paid social</a> page.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>Offers that don&apos;t match reality.</strong> When an ad promises 20% off external shutters this weekend, the landing page has to say the same, the dealer has to have the product, and whoever answers the phone has to know about it. With Luxaflex, weekly check-ins with franchisees kept those in sync, and that closed more sales than any bidding change.</li>
          <li><strong>Page views counted as conversions,</strong> so the algorithm buys more page views.</li>
          <li><strong>National campaigns with no location logic,</strong> spending on people who can&apos;t reach any store.</li>
          <li><strong>The same budget for every location,</strong> whatever its potential.</li>
        </ul>
        <h2>How we measure success</h2>
        <p>Cost per lead and lead volume per location, with forms and calls counted together. Conversion value where the sale value is known. The same months year on year, because local demand is seasonal: the training school results compare March to July 2026 with the same months of 2025, at almost identical spend. Each month the question is the same: did each location get customers it could serve, at a cost it can afford?</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>If calls go unanswered or enquiries wait for days,</strong> more leads cost more and sell nothing. Fix follow-up first.</li>
          <li><strong>If locations can&apos;t honour the offers in the ads,</strong> central campaigns create complaints, not sales.</li>
          <li><strong>For a single shop with a small catchment,</strong> a well-kept Business Profile and a good location page may do more than paid search.</li>
        </ul>
        <h2>What it costs</h2>
        <p>A flat monthly fee, typically €1,500 to €5,000 depending on how many channels we run, never a percentage of your ad spend (<a href="/blog/agency-pricing-honest/">why we charge this way</a>). You pay the ad spend directly to Google and Meta. The minimum term is three months, then monthly. Each channel has its own page: <a href="/services/google-ads/">Google Ads</a>, <a href="/services/seo/">SEO</a> and <a href="/services/paid-social/">paid social</a>.</p>
      </>
    ),
    faqs: [
      { q: 'What does pmax set up first for a franchise or multi-location business?', a: 'Before changing the ads, we learn how each location works: capacity, lead times, margin per product family, promotions, and who follows up enquiries. Then we define what counts as a real lead (forms and calls, not page views), track it with a value, and build campaigns around locations and four keyword layers: brand, generic, hyper-local and offer-based.' },
      { q: 'How do you measure whether online ads bring people into the store?', a: 'In order of reliability: calls and forms tracked as conversions with a value; offline imports, where a CRM, booking system or till records which enquiries bought; Google\'s store visits conversions where Google makes them available, read as a trend because they are modelled; and offers or codes that can only be redeemed in store.' },
      { q: 'Are Local Inventory Ads worth it for a retailer?', a: 'For retailers with standard products and stock data that is updated reliably per store, they are worth testing. They show products in stock nearby, so a wrong stock figure sends people to an empty shelf. For made-to-measure products there is no shelf stock to show, and enquiries and showroom appointments are the better goal.' },
      { q: 'How do you split the budget across locations?', a: 'By potential, not habit. Locations with more demand and spare capacity get more; an even split funds the weakest catchments. Each location gets its own brand and generic campaigns, and campaigns without location logic, or locations outside the core catchment, are switched off when they don\'t pay back.' },
      { q: 'How do you keep franchisees and head office aligned on offers?', a: 'With regular check-ins. For the Luxaflex network they were weekly, so every offer said the same thing in the ad, on the landing page and on the phone, and the dealer had the product available. That kind of coordination closed more sales than any bidding change.' },
      { q: 'What does pmax cost for a multi-location business, and how long is the commitment?', a: 'A flat monthly fee, typically €1,500 to €5,000 depending on how many channels we run, never a percentage of your ad spend. You pay the media directly to Google and Meta. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'luxaflex', variant: 'is-orange', title: 'See similar work — Luxaflex franchise network: −93% cost per lead, +3,191% monthly contact requests' },
    promoTopic: 'retail-audit',
  },

  {
    slug: 'automotive',
    metaTitle: 'Car dealer & automotive marketing: Google, Meta | pmax',
    metaDesc: 'Google Ads, Meta and local SEO for dealer groups and car brands. Campaigns per location, ads that follow your stock, and enquiries traced to the sale.',
    eyebrow: 'Industry · Automotive',
    pageTitle: <>Automotive marketing<br />for <em>dealers and brands</em>.</>,
    deck: 'For dealer groups, independent and used-car dealers, and brands running awareness campaigns. Local search for every showroom, ads that follow your stock, and enquiries you can trace to a test drive or a sale.',
    stats: [
      { num: '+9.4%', label: 'Estimated ad recall lift, Meta brand campaign for Jaguar Land Rover, led by our founder in 2020, before pmax' },
      { num: '−68%', label: 'Cost per landing page view, same campaign' },
      { num: 'Per location', label: 'Brand and generic campaigns for each showroom, not one national catch-all' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we work with automotive clients.',
    sectionAside: 'Brand and dealer marketing are different jobs. Here\'s how we handle each.',
    prose: (
      <>
        <p>Automotive marketing is two jobs. <strong>Brand marketing</strong> for manufacturers and importers aims to keep a model in the minds of people who&apos;ll buy a car in the next year or two, and it&apos;s measured on recall and consideration. <strong>Dealer marketing</strong> aims to fill a showroom and a diary: enquiries, test drives, trade-in valuations and sales, location by location. Many dealers also have a third job, <strong>moving used stock</strong> that changes every week.</p>
        <p>Our only automotive case is the brand campaign below, work our founder led in 2020, before pmax. The dealer side of this page comes from multi-location work in other sectors: a franchise dealer network and a school with several sites. Both have the same structure as a dealer group: one brand, several locations, local demand and stock that differs by site.</p>
        <h2>What we check first</h2>
        <ul>
          <li><strong>What counts as a lead.</strong> Calls, contact forms, test-drive bookings, trade-in requests, WhatsApp messages. We list them all and check that each one is tracked, not just the form. On a luxury rental account we run, phone-number clicks turned out to predict bookings better than anything else. In car sales, the phone is often the main channel too.</li>
          <li><strong>Where leads go.</strong> Into a CRM or dealer management system, and whether the lead keeps its source when it gets there.</li>
          <li><strong>How locations are set up.</strong> One account or several, shared or separate budgets, and whether your locations bid against each other, or against the manufacturer, on the same brand terms.</li>
          <li><strong>What you already pay the portals.</strong> Dealers already pay portals such as mobile.de, AutoScout24 or coches.net for enquiries. Your own ads have to beat that cost per enquiry, or there&apos;s no point running them.</li>
        </ul>
        <h2>Which channels, and why</h2>
        <p><strong>Google Search, set up per location.</strong> People search for a model, a dealer or a service near them. For the <a href="/cases/luxaflex/">Luxaflex dealer network</a> we built four keyword layers: brand (protected, with a capped budget), generic product, hyper-local terms mapped to the nearest dealer, and offers tied to dealer stock. For a <a href="/cases/training-school-google-ads/">multi-location training school</a> we replaced a national catch-all campaign with one brand and one generic campaign per location, so budget and bids could follow local demand. A dealer group needs the same structure. More on our <a href="/services/google-ads/">Google Ads service</a>.</p>
        <p><strong>A Google Business Profile for every showroom,</strong> with correct opening hours for sales and service, and real reviews. That&apos;s what shows in local results and on Maps.</p>
        <p><strong>Meta for stock, offers and the catchment area.</strong> It works for used cars, for new-model arrivals and for time-limited offers, aimed at the area each showroom can serve.</p>
        <p><strong>Brand campaigns at manufacturer scale.</strong> Meta and YouTube reach people long before they search. They&apos;re only worth running if you measure them properly (see below).</p>
        <h2>Keeping ads, stock and showroom in step</h2>
        <p>The most useful thing in the Luxaflex work wasn&apos;t a bidding change. It was weekly coordination with the dealers. When an ad promised an offer, the landing page said the same thing, the product was in stock and the person answering the phone knew about it. The case page says this closed more sales than any bidding tweak.</p>
        <p>For dealers that means three things: sold cars leave the ads quickly, expired offers come down the day they end, and the sales team knows what&apos;s running before the phones ring.</p>
        <h2>Tracking test drives and sales</h2>
        <p>We set up tracking as our <a href="/services/analytics/">analytics service</a> describes: server-side tagging, Consent Mode v2, and conversion APIs on the platforms you run. On top of that:</p>
        <ul>
          <li><strong>Every lead type is its own conversion,</strong> each with a value. A test-drive booking isn&apos;t worth the same as a brochure download.</li>
          <li><strong>The click ID is stored with the lead</strong> in your CRM or dealer management system. Test drives that happened and cars that sold then go back to Google and Meta, so bidding learns from sales, not form fills. How much of that is possible depends on what your system can export. See <a href="/blog/crm-conversion-imports/">stop optimising for form fills</a>.</li>
          <li><strong>Once a month we compare</strong> what the platforms report with your sales figures.</li>
        </ul>
        <h2>Measuring brand campaigns properly</h2>
        <p>The campaign in our archive is a Meta brand campaign for <a href="/cases/automotive/">Jaguar Land Rover</a>, run on Facebook and Instagram from April to November 2020. Our founder, Philipp Enders, led it before pmax was founded. The primary measure was ad recall, how many people remember the ad, with cost per landing-page view as an efficiency check. Every audience and format was tested against a hold-out group, so the lift could be defended. Formats, bidding options and audiences were all tested, and spend followed cheap recall. It settled at about 60/40 in favour of Facebook. Over the eight months, estimated ad recall rose 9.4%, cost per estimated recall lift fell 8.5% and cost per landing-page view fell 68%.</p>
        <p>The lesson for any brand budget: decide what you&apos;ll measure before the campaign starts, and measure it against a control group. Reach and impressions show the money was spent, not that anyone remembers the ad.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>One national campaign for every location,</strong> averaging away the differences between sites. At the training school, the national campaign took about a quarter of the budget at roughly €570 per conversion.</li>
          <li><strong>Dealers bidding against each other</strong> on the same brand and model terms.</li>
          <li><strong>Service, parts and job searches landing in sales campaigns.</strong> Those intents need negative keywords or their own pages.</li>
          <li><strong>Ads for cars that have already sold,</strong> and offers that have ended.</li>
          <li><strong>Form fills counted as success</strong> while nobody checks which of them bought a car.</li>
          <li><strong>Brand budgets judged on clicks.</strong> Brand campaigns aren&apos;t built to produce clicks.</li>
        </ul>
        <h2>How we measure success</h2>
        <p><strong>Dealers:</strong> we measure qualified enquiries and test drives per location and per channel, with cost per test drive and, where sales are fed back, cost per sale. We report brand and generic searches separately, because a dealer&apos;s own brand searches would mostly happen anyway.</p>
        <p><strong>Brands:</strong> we measure ad recall and consideration against a control group, alongside efficiency measures such as cost per landing-page view.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>A brand-lift study for a single dealer.</strong> The budget is usually too small for a readable result. Measure enquiries instead.</li>
          <li><strong>Your stock is thin</strong> or turns over faster than ads can be updated.</li>
          <li><strong>The portals already deliver enough enquiries</strong> at a lower cost than your own ads would.</li>
          <li><strong>Nobody follows up leads the same day.</strong> Paid enquiries go cold fast.</li>
        </ul>
        <h2>Working with us</h2>
        <p>We charge a flat monthly fee, typically €1,500–€5,000 depending on channels, locations and scope, and never a percentage of your media spend (<a href="/blog/agency-pricing-honest/">why</a>). The minimum term is three months, then it runs monthly. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner, and our founder Philipp Enders still runs accounts himself. To start, share read access to your ad accounts and we&apos;ll send back a one-page diagnosis with three things to fix this quarter.</p>
      </>
    ),
    faqs: [
      { q: 'How do you run Google Ads for a dealer group with several locations?', a: 'With brand and generic campaigns for each showroom rather than one national campaign, so budgets and bids follow local demand. Brand terms are protected with a capped budget, local searches are mapped to the nearest showroom, and offers are tied to what each location actually has in stock. Each location gets its own Google Business Profile.' },
      { q: 'How do you measure test drives and sales from online ads?', a: 'Every lead type (call, form, test-drive booking, trade-in request) is tracked as its own conversion with a value. The click ID is stored with the lead in your CRM or dealer management system. Test drives that happened and cars that sold then go back to Google and Meta, so bidding learns from sales. How far this goes depends on what your system can export.' },
      { q: 'What is a brand lift study, and when is it worth it?', a: 'It compares people who saw your campaign with a control group who didn\'t and measures differences in ad recall, awareness or consideration. It\'s worth it for manufacturer and importer budgets. For a single dealer, the budget is usually too small for a readable result, so we measure enquiries and test drives instead.' },
      { q: 'Should car dealers advertise on Meta?', a: 'Yes, for used stock, new-model arrivals and time-limited offers, aimed at the area each showroom serves. Meta reaches people before they search. Ads have to follow the stock, though: sold cars and expired offers come down quickly.' },
      { q: 'Do you have automotive clients?', a: 'Our automotive case is a Meta brand campaign for Jaguar Land Rover, with an estimated 9.4% lift in ad recall: work our founder led in 2020, before pmax. Our dealer method comes from multi-location work in other sectors, including a franchise dealer network where we kept ads, landing pages and dealer stock in step every week. We\'ll tell you on the first call how that applies to your group.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels, locations and scope, never a percentage of media spend. The minimum term is three months, then monthly. Media is paid on top, directly to Google or Meta.' },
    ],
    relatedCase: { slug: 'automotive', variant: 'is-slate', title: 'Jaguar Land Rover: +9.4% estimated ad recall lift on Meta (led by our founder in 2020, before pmax)' },
    promoTopic: 'automotive-audit',
  },

  {
    slug: 'energy',
    metaTitle: 'B2B energy marketing for suppliers & utilities | pmax',
    metaDesc: 'Search, LinkedIn and SEO for energy suppliers selling to businesses. CRM-fed tracking for long procurement cycles. Flat fee, never a % of your spend.',
    eyebrow: 'Industry · Energy',
    pageTitle: <>Energy marketing<br />for <em>business</em> buyers.</>,
    deck: 'For suppliers, utilities and energy-service companies that sell to businesses. Long deliberation, procurement at the table, regulated wording and contract-heavy buying. We run search, LinkedIn and SEO as one programme, and judge it by the contracts your sales team signs, not by whitepaper downloads.',
    stats: [
      { num: '+52%', label: 'Paid search conversions for a B2B energy utility' },
      { num: '+31%', label: 'Organic impressions year on year, same programme' },
      { num: '+24.4%', label: 'Average ranking position, same programme' },
    ],
    sectionKicker: 'How we work in energy',
    sectionTitle: 'What we set up for energy suppliers, and in what order.',
    sectionAside: 'No package. This is the order we work in and what we check at each step.',
    prose: (
      <>
        <h2>Who this page is for</h2>
        <p>This page is for companies that sell electricity, gas or energy services to other businesses: suppliers with industrial and commercial customers, utilities with a business arm, and energy-service companies selling efficiency, flexibility or on-site generation to operations teams. If you sell solar panels, heat pumps or wallboxes to homeowners and small firms, the work looks quite different, and it&apos;s on our <a href="/industries/renewables/">renewables page</a>.</p>
        <p>Our published energy work is for a publicly listed German utility that supplies electricity and gas to industrial customers. We ran Google Ads, Microsoft Ads, LinkedIn and Xing alongside a long SEO programme. Most of what follows comes from that account, and from the way we set up lead tracking for every B2B client.</p>
        <h2>What&apos;s different about selling energy to businesses</h2>
        <ul>
          <li><strong>The buyer is a group.</strong> Procurement, finance, the operations or energy manager, sometimes an outside consultant or broker. They search for different things and rarely fill in the same form.</li>
          <li><strong>Timing is set by contracts, not campaigns.</strong> A business can usually only switch when its current contract ends or a tender opens. For most of the year, most of your market can&apos;t buy from you, however good the ad.</li>
          <li><strong>The wording is regulated.</strong> Claims about price, savings or green sourcing go through legal or compliance. On the utility account, &ldquo;even the right kind of customer communication can sometimes be considered wrong&rdquo;, and every change waited for sign-off.</li>
          <li><strong>The product looks the same from outside.</strong> Electricity is electricity. What differs is contract structure, service, sourcing and how clearly you explain them.</li>
          <li><strong>Search volume is small and valuable.</strong> A few dozen queries from the right companies matter more than thousands of clicks from households looking for a cheaper tariff.</li>
        </ul>
        <h2>What we check and set up first</h2>
        <ol>
          <li><strong>What a good lead is.</strong> We sit down with sales and agree the stages in your CRM, for example enquiry, qualified, offer sent, contract signed, and who sets each one. If those stages don&apos;t exist yet, we define them before we touch the ads.</li>
          <li><strong>What the accounts count today.</strong> Whitepaper downloads, newsletter sign-ups and page views often sit next to real enquiries as &ldquo;conversions&rdquo;. In our <a href="/cases/training-school-google-ads/">training school case</a> the account was counting page views, and Smart Bidding happily bought more of them. We cut the count back to actions that mean business.</li>
          <li><strong>Who you&apos;re paying for.</strong> We read the search terms. Generic energy queries pull in households, students and job seekers. Business buyers search differently. Negative keywords and tighter match types come before any budget increase.</li>
          <li><strong>How changes get approved.</strong> We map who signs off copy, landing pages and tracking, and how long that takes. The plan then runs at the speed your organisation can actually move, not the speed of our recommendations.</li>
        </ol>
        <h2>Channels, and why each one is there</h2>
        <p><strong>Google Ads and Microsoft Ads</strong> catch the buyer who is already looking: business electricity contracts, tender support, a specific contract type. We ran both for the utility. A lot of office PCs search through Edge, where Bing is the default, so Microsoft Ads earns its place in B2B more often than in consumer accounts. More on our <a href="/services/google-ads/">Google Ads service</a>.</p>
        <p><strong>LinkedIn</strong> reaches the buying group before the contract window opens; for the utility we also ran Xing. Targeting by job function, seniority, industry and company size is how you reach the energy manager instead of everyone at the company. The client&apos;s marketing lead described it like this: &ldquo;Philipp ran a very deliberate audience analysis and we were able to generate some very interesting leads.&rdquo; Our <a href="/blog/b2b-linkedin-playbook/">B2B LinkedIn playbook</a> covers formats. <a href="/blog/linkedin-ads-b2b-spain/">LinkedIn Ads for B2B in Spain</a> covers whether the cost per lead fits your contract values.</p>
        <p><strong>SEO and content</strong> answer what buyers research before they talk to anyone: how fixed, indexed and structured purchasing contracts differ, what a tender needs, how guarantees of origin work. On the utility we started with technical fixes and brought content into scope as trust grew, issue by issue. <a href="/cases/preo/">PREO</a> shows the same idea in another niche B2B market: content that explains the category before it sells. See our <a href="/services/seo/">SEO service</a>.</p>
        <p><strong>Paid and organic as one budget.</strong> On the utility account, at least 5% of conversions overlapped between paid and organic search. We report the two together, so you can see where ads add buyers and where they pay for clicks you&apos;d have had anyway.</p>
        <p>Meta and display rarely earn a place with business energy buyers. We use them for retargeting at most.</p>
        <h2>Tracking a decision that outlasts the cookie</h2>
        <p>A tracking cookie set in the browser often lives only days (our <a href="/blog/cookieless-tracking/">cookieless tracking post</a> explains why). A contract signed months after the first click is invisible to default tracking. So we:</p>
        <ul>
          <li>capture the click ID from Google, Microsoft or LinkedIn when the form is sent, and store it in your CRM;</li>
          <li>send CRM stages back to the ad platforms as offline conversions, with values based on the expected margin of the contract, not on consumption volume;</li>
          <li>run server-side tagging and Consent Mode, so the data you&apos;re allowed to collect actually arrives.</li>
        </ul>
        <p>There&apos;s a catch most guides skip. Google only accepts an imported conversion within a limited window after the click, far shorter than an energy sales cycle. So we bid on an earlier stage that happens inside that window, usually &ldquo;qualified by sales&rdquo;, and import signed contracts for reporting. The full method is in <a href="/blog/crm-conversion-imports/">Stop optimising for form fills</a> and on our <a href="/services/analytics/">analytics service</a> page. New tracking runs alongside the old setup for a few weeks before anything switches over.</p>
        <h2>What goes wrong, and how we handle it</h2>
        <ul>
          <li><strong>Lead numbers fall when you stop counting downloads.</strong> That&apos;s expected, and the leads that remain are worth more. We tell management before the switch, not after.</li>
          <li><strong>Changes sit in approval.</strong> We hand over changes ready to approve, with the compliance wording already drafted, in batches. We also agree a few pre-approved ad variants for weeks when wholesale prices move and the message has to change quickly.</li>
          <li><strong>Sales doesn&apos;t update the CRM.</strong> No stage, no signal. One named owner on your side and a short weekly look at open leads fixes most of it.</li>
          <li><strong>Too few contracts to learn from.</strong> With a handful of deals a quarter, Smart Bidding has nothing to work with. We keep the account simple, bid on the qualified stage and build volume before adding automation.</li>
        </ul>
        <h2>How we measure success</h2>
        <p>The main numbers are sales-qualified leads, pipeline value and cost per qualified lead, by channel. Signed contracts count too, with the lag stated, because they arrive long after the spend. Early signs are visibility on the queries that matter, cleaner search terms and the paid–organic overlap. We report monthly and go through the numbers with your sales lead.</p>
        <p>For the utility, over the programme: organic impressions +31% year on year, average ranking position +24.4%, bounce rate −15% and paid search conversions +52%. The chart moved &ldquo;slowly, then steadily&rdquo;. <a href="/cases/energy-utility/">Read the energy utility case</a>.</p>
        <h2>AI answers</h2>
        <p>Technical buyers can now ask ChatGPT, Perplexity or Gemini for a shortlist of suppliers. We check what they say about you and which pages they cite, using crunchjunkie, the AI citation tracker Philipp co-founded. The fix is usually the same content work as above: clear, citable pages on the contract types and sectors you serve. See <a href="/services/ai-visibility/">AI visibility</a>.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li><strong>Most new business comes through brokers or tenders you&apos;re invited to.</strong> Put the effort into those relationships and keep search small, aimed at being findable when a buyer checks you out.</li>
          <li><strong>No CRM outcome can be linked to the ads.</strong> Fix that first, or paid media will optimise for downloads.</li>
          <li><strong>You need signed contracts within one quarter.</strong> Paid search can show lead quality early. SEO in a regulated company takes longer.</li>
          <li><strong>A single contract isn&apos;t worth much.</strong> Then LinkedIn&apos;s cost per lead won&apos;t pay back. The LinkedIn post works through the maths.</li>
        </ul>
        <h2>Working with us</h2>
        <p>A flat monthly fee, typically €1,500–€5,000 depending on how many channels we run, never a percentage of your media spend. Three months minimum, then monthly. Philipp Enders, our founder, still runs accounts himself, so the person on your calls is the person changing the campaigns. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner, works in English, German and Spanish, and is based in Calvià, Mallorca.</p>
      </>
    ),
    faqs: [
      { q: 'Which channels work best for an energy supplier selling to businesses?', a: 'Search on Google and Microsoft Ads for buyers already looking, LinkedIn to reach the buying group before a contract window opens, and SEO for the research buyers do on their own. For the German utility in our case study we ran Google Ads, Microsoft Ads, LinkedIn and Xing alongside SEO as one programme and reported paid and organic together. Meta and display rarely earn a place with business buyers.' },
      { q: 'How do you track leads when the sales cycle runs for many months?', a: 'We capture the click ID when the form is sent, store it in your CRM and send stages such as “qualified” and “contract signed” back to the ad platforms with a value. Google only accepts imported conversions within a limited window after the click, so we bid on an earlier stage, usually “qualified by sales”, and import signed contracts for reporting.' },
      { q: 'Is LinkedIn worth it for B2B energy marketing?', a: 'When a contract is worth a lot and you can name the roles that decide, yes: targeting by job function, seniority and company size reaches the energy manager, not the whole company. When single contracts are small, the cost per lead usually doesn\'t pay back. Our LinkedIn Ads post for B2B in Spain works through that maths.' },
      { q: 'How long before we see results?', a: 'Paid search shows lead quality within the first months, once tracking counts real enquiries. SEO in a regulated, listed company is slower: changes wait for approval. For the utility in our case study the chart moved “slowly, then steadily”, reaching +31% organic impressions and +52% paid search conversions year on year.' },
      { q: 'Do you also work with solar, heat-pump and EV-charging companies?', a: 'Yes, but that\'s a different job. Installers selling to homeowners and small firms need local search, pre-qualified forms and subsidy-led landing pages, not procurement marketing. That work is described on our renewables page.' },
      { q: 'What does it cost?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on how many channels we run, never a percentage of your media spend. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'energy-utility', variant: 'is-blue', title: 'See the work — B2B energy utility: +52% paid search conversions, +31% organic impressions' },
    promoTopic: 'energy-audit',
  },

  {
    slug: 'hospitality',
    metaTitle: 'Hotel & holiday rental marketing: direct bookings | pmax',
    metaDesc: 'How we run Google, Meta and TikTok for hotels, villas and restaurants: bookings tracked first, budgets set on your season, ads in your guests\' language.',
    eyebrow: 'Industry · Hospitality',
    pageTitle: <>Hospitality marketing<br />for <em>direct</em> bookings.</>,
    deck: 'For hotels, holiday rentals, restaurants and experience businesses that want more bookings on their own website and phone line, not only through the OTAs. We start with the booking data, plan the budget around your season and run campaigns in the languages your guests search in. A flat monthly fee, never a percentage of your ad spend.',
    stats: [
      { num: '+183%', label: 'Phone-number clicks year on year for Unisono Luxury Homes, a Mallorca villa brand' },
      { num: '+25%', label: 'German contact-page submissions, same programme' },
      { num: '4', label: 'Languages we work in: Spanish, German, English and Catalan' },
      { num: '0%', label: 'Of your ad spend charged as our fee' },
    ],
    sectionKicker: 'The method',
    sectionTitle: 'How we run hospitality accounts.',
    sectionAside: 'Philipp Enders, who founded pmax, still runs accounts himself. This is the order we work in, and the mistakes we see most often when we take an account over.',
    prose: (
      <>
        <h2>Who this is for</h2>
        <p>Independent hotels and rural fincas, villa and holiday-rental brands, restaurants and beach clubs, and experience businesses. Most of our hospitality work is in Mallorca, where we&apos;re based, and the approach carries to the rest of the Mediterranean: guests come from several countries, decide weeks before they travel, and the year has a sharp peak. What changes from business to business is the channel mix.</p>
        <h2>First: can you see your own bookings?</h2>
        <p>Before we touch a campaign, we check what the ad platforms are counting. In hospitality the booking usually happens in a separate booking engine, often on another domain, and that&apos;s where tracking breaks. The platforms see the click, lose the guest at the booking engine and either miss the booking or count it twice.</p>
        <p>The first weeks cover four questions:</p>
        <ul>
          <li>Does a confirmed booking, with its value, reach Google Ads, Meta and GA4? Or only &ldquo;clicked Book now&rdquo;?</li>
          <li>Are phone calls and email enquiries counted? For villas and higher-priced stays, the phone is often where the booking actually happens.</li>
          <li>Is Consent Mode v2 in place, and are enhanced conversions sending hashed emails (with consent)?</li>
          <li>Are bookings that an OTA brought or helped being credited to your ads?</li>
        </ul>
        <p>The last one is common. When <a href="/blog/meta-ads-agency-vs-in-house/">Finca Es Pinar</a>, a boutique rural hotel in Calvià, moved its Meta Ads from an in-house setup to us, a misconfigured pixel was double-counting OTA-assisted conversions, so the dashboard looked better than the business did. We connected Meta&apos;s Conversions API to the property management system so the platform learned from real bookings. The full checklist is in our <a href="/blog/tracking-setup-guide/">tracking setup guide</a>.</p>
        <h2>Direct bookings next to the OTAs, not instead of them</h2>
        <p>We don&apos;t tell anyone to leave Booking.com or Expedia. The OTAs bring guests you wouldn&apos;t otherwise reach. The aim is to stop paying commission on guests who were already looking for you, and to win more of the ones who compare.</p>
        <ul>
          <li><strong>Your own name.</strong> Guests who find you on an OTA often search for your name next. If you don&apos;t advertise on it, someone else can take that click. A brand campaign with a real reason to book direct (a better rate, breakfast, flexible cancellation, whatever you can honestly offer) is usually the cheapest booking in the account.</li>
          <li><strong>Rate parity.</strong> If your website is dearer than the OTA for the same night, no ad fixes that. We check before we spend.</li>
          <li><strong>Google&apos;s hotel results.</strong> We check whether your booking engine can send prices and availability to Google&apos;s Hotel Center. If it can, your own rate can appear next to the OTAs&apos; as a free booking link and as a paid Hotel Ad. If it can&apos;t, we work with Search and Performance Max instead.</li>
          <li><strong>The booking flow.</strong> Count the taps from &ldquo;Book now&rdquo; to confirmation on a phone. Every extra step and slow page loses bookings the ads already paid for. When the flow is the problem, <a href="/services/conversion-design/">conversion design</a> is part of the work.</li>
        </ul>
        <h2>The budget follows your season, and the season starts early</h2>
        <p>Guests decide before they travel. A tourism business that starts advertising in June has missed most of the decision. The calendar we usually start from, set out in full in our <a href="/blog/how-to-advertise-business-mallorca/">guide to advertising in Mallorca</a>:</p>
        <ul>
          <li><strong>February to April, awareness:</strong> Meta and TikTok in German and English, shown to people in their home countries before they book.</li>
          <li><strong>March to June, consideration:</strong> Google Search for people already looking, and retargeting of website visitors and video viewers.</li>
          <li><strong>May to August, conversion:</strong> Search and Performance Max, with real bookings fed back as conversions. Awareness spend comes down.</li>
          <li><strong>October and November, retention:</strong> email to past guests, and Meta audiences built from your guest list, so repeat stays come direct.</li>
        </ul>
        <p>Then we fit it to your own occupancy. Finca Es Pinar&apos;s peaks, for example, are May–June and September–October, not August. Ad prices rise in high season, so audiences are cheaper to build before it. Where a week is sold out, we take budget off it. Where you have gaps, the ads say so. Businesses that live off residents, like a restaurant open all winter, run a flatter local budget instead.</p>
        <h2>Language and location: reach guests where they live</h2>
        <p>Two settings matter more than any bid strategy.</p>
        <p><strong>Location.</strong> Google Ads defaults to &ldquo;Presence or interest&rdquo;, which shows your ads to anyone, anywhere, who has shown interest in your area. For a restaurant or anything aimed at people already on the island, we switch to &ldquo;Presence&rdquo; on day one. For pre-trip bookings we do the opposite: target the guests&apos; home countries and let the keyword and the ad carry the destination. These are separate campaigns with separate budgets. More in our <a href="/blog/google-ads-mallorca/">Google Ads guide for Mallorca</a>.</p>
        <p><strong>Language.</strong> One campaign per language, with keywords, ads and landing pages written in that language, not machine-translated copies. German is the gap we see most often: German-speaking guests are one of the island&apos;s biggest markets, yet most of Mallorca&apos;s advertising runs in Spanish or English. We work in Spanish, German, English and Catalan. If a large share of your guests speak another language, we&apos;ll tell you what doing that market properly takes before we spend on it. Reports split cost per booking by language and by month.</p>
        <h2>Which channels, for which business</h2>
        <ul>
          <li><strong>Hotels and fincas:</strong> Google Search on your name and on what guests search for, Google&apos;s hotel results if the booking engine supports them, Meta for the pre-trip window, then retargeting and past guests.</li>
          <li><strong>Villas and holiday rentals:</strong> search in each guest language, with the phone treated as a conversion. That&apos;s how we run <a href="/cases/unisono/">Unisono Luxury Homes</a>, a Mallorca villa brand with sales and high-end seasonal rentals: phone-number clicks rose 183% year on year and German contact-page submissions 25%. The case also explains why Microsoft Ads was worth running for that audience.</li>
          <li><strong>Restaurants and beach clubs:</strong> Google Business Profile and Maps first. Nobody searches for a nice restaurant weeks ahead; they choose on the day, on Instagram or Maps. Search ads only for specific demand such as events, groups or private hire.</li>
          <li><strong>Experiences and boat trips:</strong> short video on TikTok and Instagram, if you can produce it regularly and keep a small budget running from February; TikTok has no memory of last summer. Our <a href="/blog/tiktok-ads-mallorca-tourism/">TikTok guide for Mallorca tourism</a> covers it; charter specifics are on our <a href="/industries/boating/">boating page</a>.</li>
        </ul>
        <p>Creative shows your real rooms, views, food and guests; reused Instagram posts rarely work as booking ads. At Finca Es Pinar, creative was rebuilt for each stage of the booking journey, with frequency caps and a retargeting sequence that matched where the guest was.</p>
        <h2>What usually goes wrong</h2>
        <ul>
          <li><strong>A flat budget all year.</strong> Money is spent in months nobody books and missing in the months they decide.</li>
          <li><strong>One campaign for every country and language.</strong> The differences average out and both audiences are served badly.</li>
          <li><strong>Optimising for clicks on &ldquo;Book now&rdquo;.</strong> The platform finds people who click, not people who stay.</li>
        </ul>
        <h2>How we measure it</h2>
        <p>The number that matters is direct bookings and direct revenue, read from your booking engine or property management system, not from the ad platforms. Each month we compare direct bookings and revenue with the same month last year, the direct share of all bookings, cost per direct booking against what the same booking would have cost in OTA commission, and calls and enquiries by language. We also compare what the ad platforms report with what the PMS shows. If the two drift apart, something in the tracking chain is broken, and that gets fixed before anything else.</p>
        <p>Expect the first weeks to go into tracking and structure; a small local account takes weeks to produce data worth acting on.</p>
        <h2>When it isn&apos;t worth it</h2>
        <ul>
          <li>You&apos;re full through the season via OTAs and tour operators, with nothing left to sell direct. Then the work is pricing and channel mix, not more ads.</li>
          <li>The booking engine can&apos;t report bookings and can&apos;t be changed. We can still run ads, but you&apos;ll be judging them on clicks, and we&apos;ll say so up front.</li>
          <li>There are no photos or video of the real place. Hospitality ads sell what the guest will see.</li>
          <li>The budget is too small to produce enough bookings to learn from. Our <a href="/blog/google-ads-agency-mallorca/">guide to choosing a Google Ads agency in Mallorca</a> gives the minimum ad spend we work to.</li>
        </ul>
        <h2>Cost and how we work</h2>
        <p>A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, and never a percentage of your ad spend. That way we gain nothing from pushing your budget up in peak season unless the bookings justify it (<a href="/blog/agency-pricing-honest/">why we charge flat fees</a>). The minimum term is three months, then monthly. We&apos;re a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. If you run a hospitality business in Mallorca and want Google, Meta and SEO under one retainer, see our <a href="/marketing-agency-mallorca/">marketing agency in Mallorca</a> page.</p>
      </>
    ),
    faqs: [
      { q: 'How can a hotel get more direct bookings without leaving Booking.com?', a: 'Keep the OTAs for the guests they bring, and stop paying commission on guests who were already looking for you. In practice: advertise on your own hotel name with a real reason to book direct, keep your website rate at parity or better, get your own rate into Google\'s hotel results if your booking engine supports it, cut the steps in your booking flow, and bring past guests back by email and Meta audiences.' },
      { q: 'When should a seasonal hotel or holiday rental start advertising?', a: 'Plan in January and start awareness in February. Guests decide before they travel, and audiences are cheaper to build before the peak. From there the budget moves from awareness to search and retargeting to conversion, and finally to past guests in the autumn. We fit that calendar to your own occupancy and take budget off weeks that are already full.' },
      { q: 'Which countries and languages should a hotel target?', a: 'The ones your guests come from, in their language. We run one campaign per language with its own ads and landing pages, target the guests\' home countries for pre-trip bookings, and use “Presence” targeting for anything aimed at people already on the island. In Mallorca, German is the most underused language in advertising, even though German-speaking guests are one of the biggest markets.' },
      { q: 'How do you track bookings made in an external booking engine or by phone?', a: 'We make sure the confirmed booking and its value reach Google Ads, Meta and GA4, not just the click on “Book now”. Calls and email enquiries are counted as conversions. Consent Mode v2 and enhanced conversions are set up, and where possible Meta\'s Conversions API is connected to your property management system. Each month we compare platform figures with the PMS.' },
      { q: 'Do Google Hotel Ads make sense for a small hotel?', a: 'It depends on your booking engine. We check whether it can send prices and availability to Google\'s Hotel Center. If it can, your own rate can appear next to the OTAs\' as a free booking link and as a paid Hotel Ad, which is worth having. If it can\'t, we use Search on your name and on what guests search for, plus Performance Max.' },
      { q: 'What does pmax cost for a hotel or holiday rental?', a: 'A flat monthly fee, typically €1,500–€5,000 depending on channels and scope, never a percentage of ad spend. Ad spend is paid separately, straight to the platforms. The minimum term is three months, then monthly.' },
    ],
    relatedCase: { slug: 'unisono', variant: 'is-pink', title: 'Unisono Luxury Homes: villa rentals booked by phone in three languages — +183% phone-number clicks' },
    promoTopic: 'hospitality-audit',
  },
]

export function getIndustryDetail(slug: string) {
  return industryDetails.find(i => i.slug === slug)
}
