import type { ReactNode } from 'react'

/**
 * Data shape for the /industries/ hub, shared by EN (below) and DE/ES
 * (`t.industries` in src/lib/i18n/de.tsx and es.tsx).
 *
 * `intro`, `more`, `faqs` and per-card `links` are optional so a locale that
 * hasn't been rewritten yet renders the old card grid unchanged. A card with
 * `links` renders as an <article> (the title is the main link, the extra links
 * sit below it); a card without them renders as one link wrapping the card.
 */
export interface IndustryCardLink {
  href: string
  label: string
}

export interface IndustryCard {
  slug: string
  num: string
  title: string
  deck: string
  variant: string
  links?: IndustryCardLink[]
  badge?: string
  featured?: boolean
}

export interface IndustriesOverview {
  metaTitle: string
  metaDesc: string
  eyebrow: string
  title: ReactNode
  deck: string
  /** Rendered between the page intro and the grid. */
  intro?: ReactNode
  items: IndustryCard[]
  /** Rendered after the grid. */
  more?: ReactNode
  /** Rendered with FaqList, and as FAQPage JSON-LD. */
  faqs?: { q: string; a: string; link?: { href: string; label: string }; links?: { href: string; label: string }[] }[]
}

export const industriesOverviewEn: IndustriesOverview = {
  metaTitle: 'Industries we work in, and how the method changes | pmax',
  metaDesc: 'What changes in tracking, channels and measurement for e-commerce, real estate, healthcare, energy, renewables, hospitality and four more industries.',
  eyebrow: 'Industries we work with',
  title: <>One method.<br />Ten <em>industries</em>.</>,
  deck: 'The method stays the same: find out what a real customer is worth, make sure the ad platforms count the right thing, then spend where the intent is. What changes from one industry to the next is what counts as a real customer, how long they take to decide, which channel they use and what the rules allow.',
  intro: (
    <>
      <h2>How the method changes by industry</h2>
      <p>Before any campaign goes live, we answer four questions. The answers are different in every industry, and they decide most of what follows.</p>
      <ol>
        <li><strong>What counts as a conversion?</strong> A sale at its margin for a shop. A seller asking for a valuation for an estate agency. A direct booking for a hotel. A sales-qualified lead for an energy supplier selling to businesses. Get this wrong and Smart Bidding buys more of the wrong thing: in our <a href="/cases/training-school-google-ads/">training school case</a> the account was counting page views as leads.</li>
        <li><strong>How long does the decision take?</strong> Days in most e-commerce, months in real estate, renewables and B2B energy. Long decisions need CRM stages sent back to the ad platforms as offline conversions, or the platforms learn from form fills instead of customers. The method is in <a href="/blog/crm-conversion-imports/">Stop optimising for form fills</a>.</li>
        <li><strong>Where is the intent?</strong> Search where people already look for a provider. LinkedIn where the buyer is defined by their job. Meta where the product has to be seen, and with a filter where it&apos;s used for leads.</li>
        <li><strong>What do the rules allow?</strong> Health advertising policies, regulated wording in energy, and consent rules for tracking across the EU.</li>
      </ol>
      <p>Philipp Enders, our founder, still runs accounts himself. We work in English, German and Spanish from Calvià, Mallorca, for a flat monthly fee that doesn&apos;t change with your industry or your media spend.</p>
    </>
  ),
  items: [
    {
      slug: 'ecommerce', num: '01', title: 'E-commerce', variant: 'is-mint',
      deck: 'Revenue isn\'t the goal, margin is. We send product margins back as conversion values, treat the product feed as the shop window, and stop Performance Max spending on brand searches you\'d win anyway.',
      links: [
        { href: '/industries/ecommerce/', label: 'E-commerce marketing' },
        { href: '/cases/ledxpress/', label: 'LEDXpress: +365% monthly revenue in eight months from SEO' },
        { href: '/cases/gabionas/', label: 'Gabiona: +27% Google Ads revenue at the same budget' },
        { href: '/google-ads-agency-ecommerce-spain/', label: 'Google Ads for online shops in Spain' },
      ],
    },
    {
      slug: 'real-estate', num: '02', title: 'Real estate', variant: 'is-slate',
      deck: 'The leads that matter are the seller asking for a valuation and the buyer who picks up the phone. The mandate or booking comes months later. Form design, call tracking and CRM feedback matter more than bids, and in Mallorca buyers search in several languages.',
      links: [
        { href: '/industries/real-estate/', label: 'Real estate marketing' },
        { href: '/cases/unisono/', label: 'Unisono Luxury Homes: +183% phone-number clicks year on year' },
        { href: '/blog/real-estate-lead-gen/', label: 'Why your form is the problem' },
      ],
    },
    {
      slug: 'healthcare', num: '03', title: 'Healthcare', variant: 'is-outlined',
      deck: 'Ad policies differ by country and treatment, trust is the product, and no health data may reach an ad platform. We write to the rules, build content that shows who stands behind it, and run consent-aware, server-side tracking.',
      links: [
        { href: '/industries/healthcare/', label: 'Healthcare marketing' },
        { href: '/cases/primundus/', label: 'PRIMUNDUS: regional SEO for a German care provider, +182% clicks in six months' },
      ],
    },
    {
      slug: 'renewables', num: '04', title: 'Renewables', variant: 'is-violet',
      deck: 'Solar, heat pumps and EV charging sold to homeowners and small businesses. Buyers take months, compare quotes and ask about subsidies first. Search usually beats Meta, regional pages beat one national page, and the account should learn from surveys booked, not form fills.',
      links: [
        { href: '/industries/renewables/', label: 'Renewables marketing' },
        { href: '/blog/solar-marketing-spain/', label: 'Solar marketing in Spain' },
      ],
    },
    {
      slug: 'boating', num: '05', title: 'Boating & yachting', variant: 'is-yellow',
      deck: 'A charter season has distinct phases with different audiences and prices, guests book well ahead, and they search in their own language. Separate accounts per language, remarketing windows that match the booking cycle, and booking-system data fed back to the platforms.',
      links: [
        { href: '/industries/boating/', label: 'Boating & yachting marketing' },
        { href: '/blog/yachting-marketing/', label: 'Marketing a yacht charter business' },
      ],
    },
    {
      slug: 'hr', num: '06', title: 'HR & recruiting', variant: 'is-pink',
      deck: 'Two audiences: companies buying HR software or recruitment services, and candidates. For the first, LinkedIn is usually the lead channel, with CRM stages fed back. For the second, employer-brand content by role.',
      links: [
        { href: '/industries/hr/', label: 'HR & recruiting marketing' },
        { href: '/blog/b2b-linkedin-playbook/', label: 'The B2B LinkedIn playbook' },
        { href: '/cases/vc-investor/', label: 'LinkedIn in another sector: VC investor, +50% view-through rate above LinkedIn\'s benchmark (our founder\'s work in 2020, before pmax)' },
      ],
    },
    {
      slug: 'retail', num: '07', title: 'Retail', variant: 'is-blue',
      deck: 'The sale happens in the store, so measurement has to reach it: calls and contact requests by location. Local search done properly, and offers kept in step with what each store can actually deliver.',
      links: [
        { href: '/industries/retail/', label: 'Retail marketing' },
        { href: '/cases/luxaflex/', label: 'Luxaflex dealer network: −93% cost per lead over three years' },
      ],
    },
    {
      slug: 'automotive', num: '08', title: 'Automotive', variant: 'is-orange',
      deck: 'Two jobs at once: brand campaigns for the manufacturer and local leads for dealers. Brand spend needs proof beyond reach, which is what a brand-lift study gives you. Dealer leads need to end up in the showroom diary, not a spreadsheet.',
      links: [
        { href: '/industries/automotive/', label: 'Automotive marketing' },
        { href: '/cases/automotive/', label: 'Jaguar Land Rover: +9.4% estimated ad recall lift on Meta (our founder\'s work in 2020, before pmax)' },
      ],
    },
    {
      slug: 'energy', num: '09', title: 'Energy', variant: 'is-slate',
      deck: 'Suppliers and utilities selling to businesses: procurement at the table, contract windows, regulated wording, slow approvals. Search, LinkedIn and SEO run as one programme and are judged by sales-qualified leads.',
      links: [
        { href: '/industries/energy/', label: 'B2B energy marketing' },
        { href: '/cases/energy-utility/', label: 'B2B energy utility: +52% paid search conversions, +31% organic impressions' },
      ],
    },
    {
      slug: 'hospitality', num: '10', title: 'Hospitality', variant: 'is-outlined',
      deck: 'Every OTA booking costs commission, so the goal is direct bookings: a short booking flow, ads that give a reason to book direct, and booking-engine tracking that reports the actual stay sold.',
      links: [
        { href: '/industries/hospitality/', label: 'Hospitality marketing' },
        { href: '/blog/hotel-direct-bookings/', label: 'How a Mallorca hotel grew direct bookings' },
      ],
    },
  ],
  more: (
    <>
      <h2>Not on the list?</h2>
      <p>The same method works outside these ten. A regulated SaaS product: <a href="/cases/imero/">IMERO</a>, −60% cost per click and +307% sign-ups across 11 languages. A niche B2B software market: <a href="/cases/preo/">PREO</a>, +72% organic clicks from content-led SEO. A course provider with three locations: <a href="/cases/training-school-google-ads/">training school</a>, 2.2× the leads at the same budget. All results, with what was measured and over which period, are in our <a href="/cases/">case studies</a>.</p>
    </>
  ),
  faqs: [
    { q: 'Do you only work with these ten industries?', a: 'No. These are the industries we\'ve written up in detail. The same method runs for SaaS, B2B software and education: see IMERO, PREO and the training school in our case studies.' },
    { q: 'My business fits two pages. Which one applies?', a: 'Go by who buys. A company selling solar or heat pumps to homeowners belongs on the renewables page; a supplier selling energy contracts to businesses belongs on the energy page. Retail is about selling through physical stores; e-commerce is about selling online.' },
    { q: 'Do you charge differently by industry?', a: 'No. A flat monthly fee, typically €1,500–€5,000 depending on how many channels we run, never a percentage of your media spend. Three months minimum, then monthly. Our day rate is €700.', link: { href: '/pricing/', label: 'Pricing in detail →' } },
    { q: 'Are you a Google Partner?', a: 'Yes. pmax is a Google Partner, a Meta Business Partner and a Microsoft Advertising Partner. What clients say about working with us, criticism included, is on our reviews page.', link: { href: '/reviews/', label: 'Read the reviews →' } },
    { q: 'Does an industry page mean you run a fixed playbook?', a: 'No. The first weeks are checks, not campaigns: what the accounts count as a conversion, whether CRM stages can be sent back, where the intent is and what the rules allow. The industry pages show what those checks usually turn up.' },
  ],
}
