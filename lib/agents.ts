export type Agent = {
  slug: string
  name: string
  role: string
  tagline: string
  avatar: string
  color: string
  description: string
  longDescription: string
  whatItDoes: string[]
  metrics: { label: string; value: string }[]
  integrations: string[]
  idealFor: string[]
  faqs: { question: string; answer: string }[]
  /** Optional: question-format H3 sections that replace longDescription rendering when present */
  sections?: { heading: string; body: string }[]
  /** Optional: short bullet TL;DR shown right under the hero */
  tldr?: string[]
  /** Optional: ISO date string of last meaningful content update */
  updated?: string
}

export const agents: Agent[] = [
  {
    slug: 'seo-agent',
    name: 'Michael',
    role: 'SEO & GEO Agent',
    tagline: 'Rank Higher, Rank Faster.',
    avatar: '/Frank.png',
    color: '#248A3D',
    description: 'Meet Michael. Michael combines the expertise of working on a large number of products in a number of niches. He brings all of that objective experience to your product, dealing only in data. Michael connects directly to your website and your data. He runs a complete technical, on-page, and off-page audit, identifies every keyword gap your competitors are exploiting, and gets to work. He does not sleep. He does not stop.',
    longDescription: `Search has changed. Your customers are no longer just typing into Google. They are asking ChatGPT to recommend a vendor. They are asking Gemini to compare two products. They are asking Claude to shortlist three options. They are reading Google's AI Overviews and Perplexity answers before a single blue link gets clicked. The brands cited in those AI answers are winning the customer before a competitor even shows up. Michael's first job is to make sure that brand is yours.

Generative Engine Optimization is what Michael was built for. He structures your content so large language models can actually parse, understand, and cite it. Clear answer-format paragraphs, proper schema markup, factual authority signals, and topical depth that LLMs reward. He tracks where you appear across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews, identifies the prompts where competitors are being cited and you are not, and rebuilds your content so you start showing up. Most businesses have zero presence in AI search today. Michael builds it from scratch and compounds it.

Google still matters. The blue links are not dead, they are just sharing the page with AI. Michael runs your traditional SEO in parallel because the technical foundations that make a site rank on Google are the same ones that make it citeable by an LLM. Crawlable structure, fast load times, clean schema, authoritative backlinks. Win one and you tend to win the other.

Michael connects directly to your Google Search Console, Google Analytics, and your website whether it runs on Shopify, WordPress, or any other platform. Once connected, you can ask him questions about your own data. Which pages are losing traffic? Which keywords are ranking on page two and just need a push? Where are users dropping off? He surfaces answers from your actual site data, not generic advice.

His technical audit covers everything that slows a site down or confuses a search engine, human or AI. Core Web Vitals, crawl errors, indexing issues, broken internal links, duplicate content, slow page speed, missing metadata and structured data. Every issue is identified, prioritized, and addressed. What he can fix directly, he fixes. What needs a developer, he documents clearly so nothing falls through the cracks.

On-page optimization means your existing content is working as hard as it possibly can. Title tags, header structure, keyword placement, internal linking architecture, image optimization, and content gaps within pages that already rank but have not reached their ceiling. Michael strengthens what you already have before building anything new.

Off-page authority is where most businesses fall short. Michael analyses your backlink profile against your top competitors, identifies the gap, and builds a link acquisition strategy targeting the exact domains that will move your rankings and reinforce the authority signals LLMs use to decide who to cite.

The gap analysis is where businesses consistently find the most immediate value. Michael maps every keyword and every AI prompt your competitors are winning that you are not. He segments them by volume, commercial intent, and difficulty so the highest value opportunities are acted on first. You know exactly what to target and why.

He does not wait for a weekly check-in. He does not take weekends. He is monitoring your rankings, your AI citations, your competitors, and your opportunities at all times and acting on what he finds.`,
    whatItDoes: [
      'Connects directly to your site and surfaces insights from your own data',
      'Full technical SEO audit covering Core Web Vitals, crawl errors, indexing, page speed and site structure',
      'On-page optimization across titles, metadata, headers, content and internal linking',
      'Off-page authority building through competitor backlink analysis and targeted link acquisition',
      'Keyword gap analysis identifying high-value opportunities your competitors are winning that you are not',
      'Content creation targeting commercial and informational search queries with real ranking potential',
      'GEO optimization to appear in ChatGPT, Perplexity, and Google AI Overview answers',
      'Schema markup and structured data implementation for AI and traditional search',
      'Continuous ranking monitoring with proactive adjustments whenever movement is detected',
    ],
    metrics: [
      { label: 'AI engines monitored', value: '5' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    updated: '2026-04-22',
    tldr: [
      'AI-powered SEO and Generative Engine Optimization (GEO) in one agent',
      'Connects directly to Google Search Console, GA4, and Google Business Profile',
      'Wins citations in ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews',
      'Continuous technical, on-page, off-page, and gap analysis. No sleep, no weekends',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    sections: [
      {
        heading: 'How does Generative Engine Optimization (GEO) actually work?',
        body: `Large language models like ChatGPT, Gemini, Claude, and Perplexity choose what to cite based on content structure as much as content quality. They reward clear answer-format paragraphs, factual claims with sources, comprehensive topical coverage, and proper schema markup. Michael rebuilds your highest-intent pages around the prompts buyers actually send to AI engines, then tracks where you appear and where competitors are being cited instead of you. The work compounds. Once you are cited, you tend to keep getting cited.`,
      },
      {
        heading: 'Why does traditional Google SEO still matter alongside GEO?',
        body: `The blue links are not dead. Google still drives the majority of discovery for most categories, and the technical foundations that make a site rank on Google are the same ones that make it citeable by an LLM. Crawlable structure, fast load times, clean schema, authoritative backlinks. Win one and you tend to win the other. Michael runs SEO and GEO in parallel because they reinforce each other.`,
      },
      {
        heading: 'How does Michael connect to your website and data?',
        body: `Michael integrates with Google Search Console, Google Analytics 4, Google Business Profile, and your website whether it runs on Shopify, WordPress, or any other platform. Once connected, you can ask him questions about your own data. Which pages are losing traffic? Which keywords are ranking on page two and just need a push? Where are users dropping off? He surfaces answers from your actual site data, not generic advice.`,
      },
      {
        heading: 'What does the technical SEO audit cover?',
        body: `Everything that slows a site down or confuses a search engine, human or AI. Core Web Vitals, crawl errors, indexing issues, broken internal links, duplicate content, slow page speed, missing metadata, and structured data. Every issue is identified, prioritized, and addressed. What Michael can fix directly, he fixes. What needs a developer, he documents clearly so nothing falls through the cracks.`,
      },
      {
        heading: 'How does on-page SEO optimization work?',
        body: `On-page optimization means your existing content is working as hard as it possibly can. Title tags, header structure, keyword placement, internal linking architecture, image optimization, and content gaps within pages that already rank but have not reached their ceiling. Michael strengthens what you already have before building anything new.`,
      },
      {
        heading: 'How does Michael build backlinks and off-page authority?',
        body: `Off-page authority is where most businesses fall short. Michael analyses your backlink profile against your top competitors, identifies the gap, and builds a link acquisition strategy targeting the exact domains that will move your rankings and reinforce the authority signals LLMs use to decide who to cite. Editorial placements, resource links, brand mentions that convert into authority signals.`,
      },
      {
        heading: 'What does keyword and AI prompt gap analysis include?',
        body: `Michael maps every keyword and every AI prompt your competitors are winning that you are not. He segments them by volume, commercial intent, and difficulty so the highest value opportunities are acted on first. You know exactly what to target and why. Pair this with the work our content agent does and the cumulative output is significantly higher than any traditional team can match.`,
      },
      {
        heading: 'Why does Michael work 24/7?',
        body: `He does not wait for a weekly check-in. He does not take weekends. He is monitoring your rankings, your AI citations, your competitors, and your opportunities at all times and acting on what he finds. That is the structural advantage of an AI employee over a human team. The work never stops.`,
      },
    ],
    integrations: ['Google Search Console', 'Google Analytics 4', 'Google Business Profile', 'Shopify', 'WordPress', 'Semrush', 'Ahrefs'],
    idealFor: [
      'Shopify and WordPress DTC brands doing $1M to $20M in revenue',
      'B2B SaaS companies with under 50 employees competing on category keywords',
      'Local service businesses fighting for map pack and AI Overview visibility',
      'Brands paying an SEO agency $5K or more per month with stagnant rankings',
      'Companies whose competitors are being cited in ChatGPT and Perplexity answers',
    ],
    faqs: [
      {
        question: 'How do I rank in ChatGPT, Gemini, and Claude?',
        answer: 'Large language models cite content that is structured for them to parse. That means clear answer-format paragraphs, factual claims with sources, comprehensive topical coverage, and proper schema markup. Michael rebuilds your highest-intent pages around question and answer structures the LLMs actually pull from, then tracks where you appear across ChatGPT, Gemini, Claude, and Perplexity so the work compounds.',
      },
      {
        question: 'How do I appear in Google AI Overviews?',
        answer: 'Google AI Overviews pull from pages that already rank in the top ten for the underlying query, then favour content with clear definitions, lists, and direct answers near the top. Michael identifies which of your pages are eligible, restructures the on-page content to match what AI Overviews extract, and adds the schema markup that improves your odds of being the cited source.',
      },
      {
        question: 'What is the difference between SEO, AEO, and GEO?',
        answer: 'SEO is optimizing to rank in traditional Google and Bing search results. AEO, Answer Engine Optimization, is optimizing to be the answer in featured snippets and voice search. GEO, Generative Engine Optimization, is optimizing to be cited inside AI-generated answers from ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews. They overlap heavily on the technical foundation but differ in content structure. Michael handles all three.',
      },
      {
        question: 'How long does SEO take to work?',
        answer: 'Michael does not sell timelines. The honest answer is that technical fixes can move rankings within days, on-page optimization usually shows in weeks, and authority building compounds over months. Because Michael does not sleep and does not stop, the cumulative output in any given period is significantly higher than a human team. The free AI plan shows you exactly where your fastest wins are.',
      },
      {
        question: 'How much does an AI SEO agent cost?',
        answer: 'Michael starts at $1,200 per month, fully managed by the Frank Media team. No setup fees. No contracts. Bundle pricing is available if you want to run Michael alongside other agents like our content or paid search agents. For comparison, a traditional SEO agency at the same monthly cost typically gives you a fraction of one strategist who is splitting time across 15 to 25 other clients.',
      },
      {
        question: 'What does it mean that Michael connects to my data?',
        answer: 'Michael integrates with Google Search Console, Google Analytics 4, and Google Business Profile so he is working from your actual performance data, not assumptions. You can ask him what is happening with specific pages, keywords, or traffic sources and get answers based on what your site is actually doing.',
      },
      {
        question: 'Does Michael write original content or use templates?',
        answer: 'Every piece of content is written from scratch based on your brand, your product, and the specific search intent behind each query. Michael researches what is currently ranking and being cited by AI engines, identifies what those pages are missing, and writes to outperform them on both fronts.',
      },
      {
        question: 'What if I already have an SEO agency?',
        answer: 'Michael produces more output, more consistently, at a fraction of the cost of a traditional agency. Most agencies run 15 to 25 clients per strategist and very few have a dedicated GEO practice. Michael works exclusively on your site, around the clock, with GEO built in from day one.',
      },
    ],
  },
  {
    slug: 'email-agent',
    name: 'Emmy',
    role: 'Email Marketing Agent',
    tagline: 'Revenue in your sleep. Every flow. Every campaign.',
    avatar: '/Emmy.png',
    color: '#F7C948',
    description: 'Meet Emmy. Emmy connects directly to Klaviyo and your Shopify or WooCommerce store. She audits every flow and campaign, rebuilds the ones leaking revenue, launches the twelve flows most DTC brands never get around to, and runs your weekly campaign cadence indefinitely. She does not sleep. She does not stop.',
    updated: '2026-04-22',
    tldr: [
      'AI-managed Klaviyo email marketing for DTC brands',
      'Connects directly to Klaviyo, Shopify, WooCommerce, and your store data',
      'Builds and optimizes all twelve revenue-generating flows, not just three',
      'Runs weekly campaign cadence with A/B tested subject lines and segmentation',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Emmy starts by auditing what you already have. She connects to your Klaviyo account, maps every existing flow, pulls performance data across open rates, click rates, and revenue per recipient, and identifies exactly where the money is leaking.

Then she builds what is missing. Most DTC brands run three flows. Emmy runs twelve. Browse abandonment sequences for warm visitors who did not add to cart. VIP escalation flows for customers who hit a spend threshold. Winback campaigns for subscribers who have gone quiet. Post-purchase education arcs designed to create actual loyalty, not just confirmation emails.

On campaigns, Emmy handles the full weekly cadence from subject line ideation and A/B testing to segmentation and send time optimization. She monitors deliverability, watches sender reputation, and adjusts if she sees any signals that could affect inbox placement.`,
    sections: [
      {
        heading: 'How does an AI email marketing agent work?',
        body: `Emmy plugs into your Klaviyo account through the official Klaviyo API and reads everything that has happened in your email program to date. Every flow, every campaign, every segment, every revenue number. From there she runs continuously. She rebuilds underperforming flows, launches new ones, writes and ships weekly campaigns, monitors deliverability, and watches your sender reputation. There is no weekly check-in to wait for. The work happens in the background and you see the output in your Klaviyo dashboard and your monthly report.`,
      },
      {
        heading: 'How does Emmy increase Klaviyo revenue?',
        body: `Most brands leave 40 to 60 percent of their potential email revenue on the table because they only run three flows and send one campaign a week. Emmy rebuilds the architecture. Welcome, abandoned cart, browse abandonment, post-purchase, replenishment, winback, sunset, VIP, second purchase, lapsed customer, review request, and a quarterly re-engagement flow. Same list. No new subscribers. The lift comes from finally capturing intent that was already there.`,
      },
      {
        heading: 'How does Emmy improve email deliverability?',
        body: `Emmy continuously monitors your sender reputation, inbox placement rates, complaint rates, and bounce rates. She runs proper list hygiene by sunsetting unengaged subscribers before they hurt your domain. She manages send time, frequency, and segmentation to keep engagement signals strong with the inbox providers. If she sees a deliverability risk emerging, she adjusts before it becomes a problem.`,
      },
      {
        heading: 'How does Emmy handle list segmentation?',
        body: `Segmentation is built on RFM (recency, frequency, monetary value), product affinity, lifecycle stage, and behavioral triggers. Emmy creates the segments, keeps them updated automatically, and matches the right message to the right segment so you stop blasting your entire list with the same email. Better segmentation usually doubles campaign revenue per send.`,
      },
      {
        heading: 'What does the monthly report look like?',
        body: `Every month Emmy delivers a clear performance report covering revenue per recipient by flow, campaign performance, deliverability metrics, list growth and quality, and the specific changes she has made or is planning to make next. No fluff. No vanity metrics. Just what is working, what is not, and what is changing.`,
      },
      {
        heading: 'What if Emmy is paired with the SMS agent?',
        body: `Pair Emmy with our SMS agent and the same data, the same segments, and the same lifecycle logic flow across both channels. Customers get the right message in the right channel at the right time. Email and SMS stop competing for attention and start compounding revenue per subscriber.`,
      },
    ],
    whatItDoes: [
      'Full Klaviyo account audit covering flows, campaigns, deliverability, and list health',
      'Welcome series, abandoned cart, browse abandonment, and post-purchase flow optimization',
      'VIP escalation, winback, sunset, and replenishment sequences built from scratch',
      'Weekly campaigns with A/B tested subject lines, send time, and segmentation',
      'Sender reputation monitoring and proactive deliverability management',
      'RFM, product affinity, and lifecycle-based list segmentation',
      'Revenue per recipient tracking by flow and by campaign',
      'Monthly performance report with clear next actions',
      'Direct integration with Shopify, WooCommerce, BigCommerce, and Postscript',
    ],
    metrics: [
      { label: 'Flows Emmy builds and runs', value: '12+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Klaviyo', 'Shopify', 'WooCommerce', 'BigCommerce', 'Postscript', 'Recharge', 'Yotpo'],
    idealFor: [
      'Shopify and WooCommerce DTC brands doing $500K to $20M in revenue',
      'Brands paying an email agency $3K or more per month with stagnant revenue',
      'Stores running only welcome, abandoned cart, and post-purchase flows',
      'Subscription and replenishment brands needing lifecycle email at scale',
      'Founders sending campaigns themselves who have run out of time',
    ],
    faqs: [
      {
        question: 'How do I increase my Klaviyo revenue?',
        answer: 'The fastest path is fixing the flow architecture. Most brands run three flows when they should run twelve. Adding browse abandonment, replenishment, VIP, winback, and post-purchase education flows typically captures 30 to 50 percent more revenue from the same list. Emmy audits your account, identifies where the gaps are, and builds the missing flows. The free AI plan shows you exactly which flows would move the needle for your store.',
      },
      {
        question: 'What is email-attributed revenue and what is a good benchmark?',
        answer: 'Email-attributed revenue is the percentage of your total store revenue that comes from email subscribers clicking through and purchasing. Most DTC brands sit at 15 to 20 percent. Strong programs hit 30 to 40 percent. The lift comes from better flow coverage, better segmentation, and a consistent campaign cadence, not from buying more subscribers.',
      },
      {
        question: 'How do I improve my email deliverability and inbox placement?',
        answer: 'Deliverability comes down to sender reputation. Keep complaint rates low, bounce rates clean, and engagement signals strong. That means sunsetting unengaged subscribers before they hurt your domain, segmenting properly so you only send to people likely to engage, and maintaining a steady send cadence. Emmy monitors all of this continuously and adjusts before problems escalate.',
      },
      {
        question: 'Klaviyo vs Mailchimp vs Omnisend — what should DTC brands use?',
        answer: 'For DTC ecommerce, Klaviyo is the clear standard. The native Shopify integration, the segmentation depth, and the flow logic are purpose-built for online stores. Mailchimp is fine for B2B newsletters but underpowered for ecommerce. Omnisend is closer to Klaviyo but the ecosystem and integrations are smaller. Emmy is built on Klaviyo because it is the right foundation for the work.',
      },
      {
        question: 'What is RFM segmentation and why does it matter?',
        answer: 'RFM stands for Recency, Frequency, and Monetary value. It segments your subscribers by how recently they bought, how often they buy, and how much they spend. The benefit is matching the right message to the right segment. Your VIPs should not get the same email as a one-time purchaser from two years ago. Emmy builds RFM segments automatically and keeps them updated.',
      },
      {
        question: 'What are the best email flows for a Shopify store?',
        answer: 'In order of revenue impact: welcome series, abandoned checkout, abandoned cart, browse abandonment, post-purchase, second purchase, replenishment (for consumables), winback, VIP, review request, sunset, and a quarterly re-engagement campaign. Emmy launches all twelve, optimizes them based on your specific data, and keeps them performing.',
      },
      {
        question: 'How much does an email marketing agency cost?',
        answer: 'Traditional email agencies for DTC typically charge $3,000 to $10,000 per month and assign a junior strategist who manages 15 to 20 brands. Emmy starts at $1,200 per month, works exclusively on your account around the clock, and produces significantly more output. No setup fees. No contracts. Bundle pricing is available if you want Emmy alongside our SMS agent or other agents.',
      },
      {
        question: 'Do I need to write any of the email copy?',
        answer: 'No. Emmy handles all copy, subject lines, segmentation logic, and creative direction. Everything goes through review before it sends if you want approvals on, or runs autonomously if you want hands-off. You can adjust the level of oversight at any time.',
      },
      {
        question: 'What if I already have flows set up in Klaviyo?',
        answer: 'Emmy audits everything you already have, identifies what is underperforming versus what is working, and either rebuilds or improves existing flows. Nothing gets deleted without your sign-off. The audit alone usually surfaces three to five fast wins inside your existing setup before any new flows get built.',
      },
    ],
  },
  {
    slug: 'paid-search-agent',
    name: 'Musa',
    role: 'Paid Search Agent',
    tagline: 'Every dollar working. No wasted spend. Scaled when it wins.',
    avatar: '/Musa.png',
    color: '#4285F4',
    description: 'Meet Musa. Musa connects directly to your Google Ads and Meta Ads accounts. He audits every campaign for waste, rebuilds what is broken, then runs daily optimization across Search, Shopping, Performance Max, and Meta. He kills underperformers, scales winners, and never misses a day. He does not sleep. He does not stop.',
    updated: '2026-04-22',
    tldr: [
      'AI-managed Google Ads and Meta Ads for DTC and lead-gen brands',
      'Connects directly to Google Ads, Meta Ads Manager, GA4, and your store data',
      'Daily bid, budget, and creative optimization across every active campaign',
      'Manages Search, Shopping, Performance Max, and Meta in parallel',
      'Starts at $1,200 per month. No percentage of ad spend. No contracts',
    ],
    longDescription: `Musa starts with a full audit of your existing paid accounts. He maps out where your budget is going, calculates true ROAS by campaign and ad group, identifies keywords burning spend without converting, and surfaces campaigns working below their ceiling.

Then he takes over daily management. Musa checks your accounts every day, not once a week like most agency account managers. He adjusts bids based on performance signals, pauses ad sets showing fatigue, kills keywords that have not converted in 30 days, and reallocates that budget to what is actually driving revenue.

On Google, he manages Search, Shopping, and Performance Max. He writes ad copy designed to win the click, not just appear, with headlines that match search intent and CTAs that convert. On Meta, he builds and tests audiences, manages creative rotation, and monitors frequency before it tanks your ROAS.`,
    sections: [
      {
        heading: 'How does an AI paid search agent work?',
        body: `Musa connects directly to your Google Ads and Meta Ads Manager accounts through their official APIs. He reads every campaign, every ad group, every keyword, every audience, and every conversion signal that has happened in your accounts. From there he runs continuously. Bids get adjusted multiple times per day. Negative keywords get added the moment search term reports show waste. Ad copy gets tested, paused, and rewritten. Audiences get refined. The work never stops because Musa never stops.`,
      },
      {
        heading: 'How does Musa lower Google Ads CPC and improve Quality Score?',
        body: `Quality Score is what controls your CPC. Higher Quality Score means lower cost per click for the same ad position. Musa improves it by tightening keyword to ad copy match, restructuring ad groups so each one targets a single intent, rewriting landing pages where relevance is weak, and continuously mining the search terms report for negative keywords that should never have triggered an ad. Lower CPC means more clicks for the same budget without changing your bid strategy.`,
      },
      {
        heading: 'How does Musa eliminate wasted ad spend?',
        body: `Most brands lose 20 to 30 percent of their paid budget to keywords that look reasonable but never convert, ad sets in audience fatigue, broad match terms triggering on irrelevant searches, and Performance Max campaigns silently siphoning budget into branded traffic that would have converted organically. Musa identifies all of it during the audit and continues hunting waste daily once he is running the account.`,
      },
      {
        heading: 'How does Musa decide when to scale a campaign?',
        body: `Scaling is governed by ROAS thresholds, marginal cost per acquisition, and account learning phase status. When a campaign exceeds your target ROAS for a sustained window with sufficient conversion volume, Musa increases budget incrementally so as not to break the algorithm out of its learning phase. When it dips below, he pulls back. The goal is always the most revenue at your target return, not the most volume regardless of return.`,
      },
      {
        heading: 'How does Musa manage Performance Max campaigns?',
        body: `Performance Max is powerful but opaque. Musa structures asset groups by audience signal and product category instead of dumping everything into one campaign. He uses search themes to guide intent, applies brand exclusions where appropriate so PMax does not poach your branded search traffic, and monitors the asset group reporting that did not exist a year ago to actually see what is working. He treats Performance Max like a tool, not a black box.`,
      },
      {
        heading: 'How does Musa handle Meta Ads after iOS privacy changes?',
        body: `iOS privacy changes broke a lot of attribution. Musa works with what still works: the Conversions API for server-side tracking, Advantage+ Shopping campaigns where Meta has the most signal, broad audience testing with creative-led targeting instead of narrow audience targeting, and modelled conversions for the gap. Pair Musa with our reputation and content agents and the cross-signal helps Meta find your buyers despite the attribution noise.`,
      },
      {
        heading: 'What does the weekly report look like?',
        body: `Every week Musa delivers a clear performance report covering total spend, blended ROAS, ROAS by campaign, the changes he made and why, the changes he is planning to make next, and any anomalies worth flagging. No vanity metrics. No 40-page deck. Just what is working, what is not, and what is changing.`,
      },
    ],
    whatItDoes: [
      'Full Google Ads and Meta account audit covering wasted spend, true ROAS, and bid strategy',
      'Campaign rebuild or restructure based on audit findings',
      'Daily bid, budget, and pacing optimization across every active campaign',
      'Ad copy creation and continuous A/B testing across Search and Meta',
      'Negative keyword management and daily search term mining',
      'Meta audience testing, creative rotation, and frequency management',
      'Performance Max asset group structuring and brand exclusion management',
      'Google Shopping feed optimization for product titles, descriptions, and categories',
      'Conversions API setup and server-side tracking for iOS-safe attribution',
      'Weekly ROAS and spend report with the changes made and next actions',
    ],
    metrics: [
      { label: 'Platforms managed in parallel', value: '4' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Google Merchant Center', 'Shopify', 'Triple Whale', 'Northbeam'],
    idealFor: [
      'Shopify and DTC brands spending $5K to $250K per month on paid',
      'B2B and lead-gen businesses running Google Search and LinkedIn ads',
      'Brands paying an agency 10 to 15 percent of ad spend in management fees',
      'Stores with declining ROAS and no clear diagnosis why',
      'Founders managing ads themselves who have run out of time',
    ],
    faqs: [
      {
        question: 'How do I lower my Google Ads CPC?',
        answer: 'CPC is controlled by Quality Score and competition. The fastest wins are tightening keyword to ad copy match, restructuring ad groups around single intent, improving landing page relevance, and aggressively building out negative keywords from the search terms report. Musa does all four continuously. Most accounts see 15 to 30 percent CPC reductions within the first 30 days without changing the bid strategy.',
      },
      {
        question: 'What is a good ROAS for Google Ads or Meta Ads?',
        answer: 'It depends on your margin. A brand with 70 percent gross margin can profitably run at 2x ROAS. A brand with 30 percent margin needs 4x or higher. The right benchmark is your contribution margin target, not an industry average. Musa calculates true ROAS using your actual margin so the optimization is built around profit, not vanity revenue.',
      },
      {
        question: 'How do I reduce wasted ad spend?',
        answer: 'Wasted spend hides in four places: keywords that look reasonable but never convert, ad sets in audience fatigue, broad match terms triggering irrelevant searches, and Performance Max campaigns siphoning budget into branded traffic. Musa audits all four during onboarding and hunts waste daily once running the account. Most brands recover 20 to 30 percent of their budget within the first 60 days.',
      },
      {
        question: 'Should I run Google Ads or Meta Ads first?',
        answer: 'If you have demand, run Search first. People searching for what you sell are already in market. If you do not yet have brand awareness, run Meta first to create demand. Most growing brands run both because they serve different stages of the funnel. Musa manages both natively so the budget split is data-driven rather than guesswork.',
      },
      {
        question: 'What is Quality Score and why does it matter?',
        answer: 'Quality Score is Google\'s rating of your ad relevance, expected click-through rate, and landing page experience. It controls how much you pay per click and where your ads appear. A Quality Score of 7 or higher meaningfully reduces your CPC compared to a 4 or 5. Musa improves Quality Score systematically through ad group restructuring, copy testing, and landing page recommendations.',
      },
      {
        question: 'Should I be running Performance Max?',
        answer: 'For ecommerce with a clean Shopping feed, yes. For lead-gen with weak conversion data, often no. Performance Max needs strong conversion signal to optimize correctly. Musa evaluates whether PMax is right for your account, structures it properly if it is, and uses brand exclusions so PMax does not steal credit for branded searches that would have converted anyway.',
      },
      {
        question: 'How do I track Meta Ads after iOS privacy changes?',
        answer: 'Server-side tracking via the Conversions API is now table stakes. Combine it with Advantage+ Shopping where Meta has the most signal, broad audience testing with creative-led targeting, and modelled conversions for the gap iOS attribution can no longer fill. Musa sets up CAPI on day one and runs the campaign architecture iOS realities require.',
      },
      {
        question: 'How much does a PPC agency cost?',
        answer: 'Traditional paid agencies charge 10 to 20 percent of ad spend, usually with a $2,500 to $5,000 monthly minimum. On a $20,000 ad budget that is $2,500 to $4,000 in management fees. Musa is a flat $1,200 per month regardless of ad spend, with no percentage cut and no contract. Bundle pricing is available with our SEO and content agents.',
      },
      {
        question: 'Does Musa create ad creative and copy?',
        answer: 'Musa writes all ad copy across Search and Meta. For visual creative, he can work with your existing assets or partner with our content marketing agent for fresh briefs and production. Both run on the same shared data so creative choices are guided by what is actually winning in your account, not generic best practices.',
      },
    ],
  },
  {
    slug: 'social-agent',
    name: 'Barry',
    role: 'Social Media Agent',
    tagline: 'Consistent presence. Platform-native content. Every day.',
    avatar: '/Barry.png',
    color: '#0866FF',
    description: 'Meet Barry. Barry connects directly to your Instagram, TikTok, LinkedIn, and X accounts. He audits what is working, builds a platform-specific content strategy, then runs your full calendar with daily publishing, community management, and continuous format optimization. He does not sleep. He does not stop.',
    updated: '2026-04-23',
    tldr: [
      'AI social media management for Instagram, TikTok, LinkedIn, and X',
      'Connects directly to your social accounts, scheduling tools, and analytics',
      'Daily platform-native content. No copy-paste captions across channels',
      'Community management on comments, mentions, and tags included',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Barry starts by reviewing your existing social presence. What you have posted, what performed, what fell flat, and what your competitors are doing that you are not. He maps out a platform-specific content strategy for each channel based on what actually drives engagement, not what looks good in a deck.

Then he takes over the calendar. Barry creates content built for each platform. Instagram gets visual-first storytelling. TikTok gets native hooks built around trending formats and sounds. LinkedIn gets thought leadership and industry perspective. X gets timely, conversational takes that sound human.

He monitors performance daily, doubles down on formats driving engagement, and quietly stops producing content that falls flat. Community management is included, so your brand feels alive and responsive, not like a scheduled content robot.`,
    sections: [
      {
        heading: 'How does an AI social media agent work?',
        body: `Barry connects to your social accounts through the official platform APIs and your scheduling tool. He reads everything that has been posted to date, the engagement signals on each piece, your audience demographics, and what your competitors are publishing. From there he runs continuously. Strategy, content creation, scheduling, publishing, community management, and performance analysis are handled in a single workflow. You review and approve, or Barry ships autonomously if you prefer hands-off.`,
      },
      {
        heading: 'How does Barry create platform-native content?',
        body: `One caption pasted across four platforms gets ignored on all four. Instagram rewards visual storytelling and carousel depth. TikTok rewards native hooks built around trending audio and sub-three-second openers. LinkedIn rewards expertise framed as opinion. X rewards conversational timing and reply-worthy takes. Barry writes and structures every piece for the platform it is shipping to, not against a generic template.`,
      },
      {
        heading: 'How does Barry handle TikTok and Instagram Reels strategy?',
        body: `Short-form video is where attention lives, but the format moves fast. Barry tracks trending sounds, formats, and creator templates daily, identifies which ones map to your brand, and produces hook-led scripts and ready-to-shoot briefs. For brands with production capability he hands over shootable scripts. For brands that need fresh creative, pair him with our content marketing agent for full creative production.`,
      },
      {
        heading: 'How does Barry manage LinkedIn for B2B brands?',
        body: `LinkedIn is the platform where B2B buyers actually research before they buy. Barry builds a publishing strategy around founder-led posts, employee advocacy, original perspective on industry developments, and case-study-driven proof. He writes posts engineered for the LinkedIn feed algorithm, not generic corporate updates that get one like from your CEO and disappear.`,
      },
      {
        heading: 'How does Barry handle community management?',
        body: `Public comments, mentions, and tags get responded to in your brand voice within the response windows each platform rewards. Barry surfaces conversations worth your direct attention, handles the routine ones autonomously, and flags anything sensitive for human review. For inbound DMs and direct customer support, pair Barry with our customer service agent who handles those conversations end to end.`,
      },
      {
        heading: 'How does Barry decide what content to double down on?',
        body: `Daily performance review. Engagement rate, save rate, share rate, comment quality, and follower velocity all feed into format ranking. Formats driving meaningful engagement get more output. Formats falling flat get retired without ceremony. The goal is compounding what works rather than maintaining a fixed editorial calendar regardless of signal.`,
      },
      {
        heading: 'How does Barry coordinate with paid social and content?',
        body: `Organic social and paid social should not be separate departments. Barry briefs our paid search agent on which organic creative is winning so it can be tested in paid Meta and TikTok ads. He briefs our content marketing agent on which long-form pieces should be repurposed into social cuts. The cross-channel signal compounds. Pair the three and the cost per organic and paid impression both drop.`,
      },
    ],
    whatItDoes: [
      'Platform-specific content strategy for Instagram, TikTok, LinkedIn, and X',
      'Daily content creation, scheduling, and publishing across all active channels',
      'Community management on comments, mentions, tags, and reply threads',
      'Trending audio, format, and creator template research for TikTok and Reels',
      'Hook-led short-form video scripts and ready-to-shoot briefs',
      'LinkedIn thought leadership and B2B content programs',
      'Hashtag research and organic reach optimization',
      'Competitor social monitoring and content gap analysis',
      'Cross-channel coordination with paid social and content marketing',
      'Weekly engagement report with format performance breakdown and next actions',
    ],
    metrics: [
      { label: 'Platforms managed in parallel', value: '4+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Instagram', 'TikTok', 'LinkedIn', 'X (Twitter)', 'YouTube Shorts', 'Buffer', 'Later', 'Sprout Social'],
    idealFor: [
      'DTC brands that post inconsistently or go quiet for weeks at a time',
      'B2B SaaS founders who know LinkedIn matters but never post',
      'Businesses paying a social media manager $3K to $8K per month',
      'Brands with one strong organic post that never gets repurposed',
      'Founders running social themselves who have run out of time',
    ],
    faqs: [
      {
        question: 'How much does a social media management agency cost?',
        answer: 'Traditional social agencies charge $3,000 to $10,000 per month for content across two or three platforms. In-house social media managers cost $60,000 to $90,000 per year plus benefits. Barry is a flat $1,200 per month for daily content across four platforms with community management included. No setup fees. No contracts. Bundle pricing is available with our content and paid search agents.',
      },
      {
        question: 'Can AI manage social media accounts effectively?',
        answer: 'Yes when it is structured correctly. Barry is not a generic content scheduler. He works against your brand voice, your audience data, your competitive landscape, and live performance signals from each platform. Every post is platform-native, on-brand, and informed by what is actually performing rather than a fixed editorial template. Human review is available on every post if you want it.',
      },
      {
        question: 'How often should you post on Instagram, TikTok, and LinkedIn?',
        answer: 'Instagram rewards three to five high-quality posts per week including Reels. TikTok rewards daily output, sometimes more, because the algorithm needs volume to find your audience. LinkedIn rewards three to five posts per week for personal brands and two to three for company pages. Barry builds the cadence around what each platform algorithm currently rewards, not against a fixed calendar.',
      },
      {
        question: 'Does Barry create the videos for TikTok and Reels?',
        answer: 'Barry creates the strategy, hooks, scripts, captions, and ready-to-shoot briefs for short-form video. For brands with in-house creators or production capability, that is everything they need to shoot. For brands that need full video production from scratch, pair Barry with our content marketing agent for end-to-end creative.',
      },
      {
        question: 'How does Barry grow followers organically?',
        answer: 'Follower growth comes from consistent platform-native content, audience-relevant hashtags and topics, replying to comments and mentions, and identifying which formats earn shares and saves. Barry runs all four levers continuously. He does not buy followers, run engagement pods, or use any tactics that risk account standing. Sustainable growth is the only kind worth having.',
      },
      {
        question: 'How does Barry match our brand voice?',
        answer: 'During onboarding we build a brand voice profile covering vocabulary, tone, point of view, audience assumptions, and platform-specific adjustments. Barry works from this profile on every post and refines it continuously based on your feedback and what is actually resonating with your audience.',
      },
      {
        question: 'Can Barry respond to comments and DMs?',
        answer: 'Barry handles public comments, mentions, and tags in your brand voice within platform-rewarded response windows. For inbound DMs and direct customer inquiries that need order details or account access, pair Barry with our customer service agent who handles those end to end.',
      },
      {
        question: 'How does Barry choose which platforms to focus on?',
        answer: 'Platform priority is decided by where your audience actually buys, not where it is trendy to post. A B2B SaaS company gets LinkedIn-first with X for distribution. A DTC beauty brand gets TikTok and Instagram-first. A local service business gets Instagram and Facebook with reputation management cross-posted. Barry audits your current presence and recommends a platform mix during onboarding.',
      },
    ],
  },
  {
    slug: 'customer-service-agent',
    name: 'Clark',
    role: 'Customer Service Agent',
    tagline: 'Every customer question answered. Instantly. Every time.',
    avatar: '/Clark.png',
    color: '#FF6B35',
    description: 'Meet Clark. Clark connects directly to Shopify, your helpdesk, and every channel your customers reach you on. He handles order questions, returns, complaints, and product enquiries across email, chat, Instagram DMs, and WhatsApp with full order history and resolution authority. Response time measured in seconds. He does not sleep. He does not stop.',
    updated: '2026-04-23',
    tldr: [
      'AI customer service agent for Shopify and DTC brands',
      'Connects directly to Shopify, Gorgias, Zendesk, and your communication channels',
      'Handles order status, returns, exchanges, refunds, and product questions end to end',
      'Coverage across email, live chat, Instagram DMs, Facebook Messenger, and WhatsApp',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Clark connects to your Shopify or WooCommerce store before he handles a single customer. When someone emails about their order, Clark already knows their full purchase history, shipping status, and any previous support interactions. No copy-pasting from dashboards. No "let me look that up" delays. Just accurate, instant answers.

He handles the full volume of support that would otherwise require a dedicated team. Order status inquiries, tracking questions, return requests, exchange processing, product questions, complaints, and general support. Most tickets resolve without any human involvement. For complex cases such as returns outside policy, disputes, or unusual situations, Clark flags them for your review with a complete summary so you can resolve them in under a minute.

Clark works across every channel your customers use. Email, live chat, Instagram DMs, Facebook Messenger, and WhatsApp. He is available every hour of every day, so a customer messaging at 11pm on Sunday gets a response before they wake up on Monday.`,
    sections: [
      {
        heading: 'How does an AI customer service agent work?',
        body: `Clark connects to your Shopify or WooCommerce store, your helpdesk, and your communication channels through their official APIs. Before he answers a single ticket, he has full visibility into customer order history, fulfilment status, returns history, and previous support interactions. From there he runs continuously. Inbound messages get triaged, answered, escalated, or resolved end to end. The work happens around the clock with no shift changes, no hand-offs, and no information loss between agents.`,
      },
      {
        heading: 'Can AI handle customer service for Shopify stores?',
        body: `Yes when it has the right integrations and authority. Generic AI chatbots fail because they cannot see the customer order or take action. Clark sees everything Shopify exposes: order status, fulfilment tracking, refund eligibility, payment methods, and customer history. He can issue refunds, initiate returns, update shipping addresses, and apply discounts within the rules you define. Anything outside those rules is flagged for human review with full context.`,
      },
      {
        heading: 'How does Clark handle returns and refunds?',
        body: `Returns and refunds run on rules you set during onboarding. Within policy returns are processed automatically with the right return label, restocking fee, and refund timing. Exchanges are handled end to end including new product reservation. Refunds outside policy or unusual cases are escalated to you with a full summary, the customer history, and a recommended resolution so you can decide in seconds rather than reading through a long ticket thread.`,
      },
      {
        heading: 'How does Clark reduce support ticket volume?',
        body: `Most ticket volume is repetitive. Where is my order, how do I return this, what is your sizing, do you ship to my country. Clark answers all of it instantly without queueing. He also surfaces the patterns. If 40 percent of tickets in the last week are about delayed shipments from one warehouse, you find out before the negative reviews start. Pair Clark with our reputation agent and the customer service signal feeds directly into review prevention.`,
      },
      {
        heading: 'How does Clark handle social DMs and WhatsApp?',
        body: `Customers increasingly message brands on Instagram, Facebook Messenger, and WhatsApp instead of opening support emails. Clark handles all four channels in one conversation thread per customer, so a person who starts on Instagram and follows up via email gets continuous service rather than starting from scratch. Pair Clark with our social media agent who handles public comments and mentions, and the inbound coverage is complete.`,
      },
      {
        heading: 'How does Clark match our brand voice?',
        body: `During onboarding we build a brand voice profile for support specifically. Tone, vocabulary, escalation language, apology framing, and resolution style. Clark works from this profile on every conversation. He sounds like your brand, not like a generic AI helpdesk. Voice gets refined continuously based on customer satisfaction signals and your feedback.`,
      },
      {
        heading: 'How does Clark escalate to humans?',
        body: `Clark escalates the moment a case meets the criteria you set. Refunds outside policy, legal threats, press inquiries, VIP customers, or any keyword you flag. Escalations come with full context: customer history, what they are asking for, what Clark has already done, and a recommended resolution. You handle the decision in under a minute rather than reading through a long ticket history.`,
      },
    ],
    whatItDoes: [
      'Instant response to order status, tracking, and shipping inquiries',
      'Returns and exchange initiation within your defined policy',
      'Refund processing within your refund rules and Shopify permissions',
      'Product questions, sizing help, and personalised recommendations',
      'Complaint handling with de-escalation and resolution',
      'Coverage across email, live chat, Instagram DMs, Facebook Messenger, and WhatsApp',
      'Proactive outreach on delayed shipments before customers complain',
      'Escalation routing with full customer history and recommended resolution',
      'Pattern detection on recurring issues fed back to the rest of your team',
      'CSAT monitoring and weekly support volume report',
    ],
    metrics: [
      { label: 'Channels covered', value: '5+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Shopify', 'Gorgias', 'Zendesk', 'Intercom', 'Instagram DMs', 'Facebook Messenger', 'WhatsApp', 'Email', 'Live Chat'],
    idealFor: [
      'Shopify and DTC brands handling more than 50 support tickets per week',
      'Brands with slow response times dragging down reviews and CSAT',
      'Businesses paying for a customer service team, VA, or BPO',
      'International brands needing 24-hour coverage across time zones',
      'Founders answering tickets themselves at night',
    ],
    faqs: [
      {
        question: 'How much does an AI customer service agent cost?',
        answer: 'Traditional customer service teams cost $40,000 to $80,000 per agent per year, and most brands need multiple agents for full coverage. Outsourced BPO is typically $1,500 to $4,000 per month per seat with limited integration depth. Clark is a flat $1,200 per month with full Shopify integration, every major channel covered, and 24-hour availability. No setup fees. No contracts. Bundle pricing is available with our reputation and SMS agents.',
      },
      {
        question: 'Can AI replace customer service representatives?',
        answer: 'For most ticket volume, yes. Order status, tracking, returns, exchanges, refunds, product questions, and routine complaints all resolve without human involvement when the AI has proper integrations and authority. Where humans still matter is complex disputes, VIP customers, legal issues, and cases requiring judgement. Clark handles the volume so your humans focus on the cases that actually need them.',
      },
      {
        question: 'How does Clark integrate with Shopify?',
        answer: 'Clark connects through the Shopify API with full read access to customer orders, fulfilment, payments, and history, plus write permissions for refunds, returns, address updates, and discount application within your rules. The integration is read-write within your defined permissions, so Clark can actually resolve tickets rather than just answering them.',
      },
      {
        question: 'What if Clark gets a question he cannot answer?',
        answer: 'He escalates with a complete summary including customer history, what they are asking, what he has already tried, and a recommended resolution. You make the decision in seconds rather than reading through a ticket thread. Escalation criteria are fully configurable during onboarding, so cases that match your rules never get attempted by Clark in the first place.',
      },
      {
        question: 'Will customers know they are talking to AI?',
        answer: 'That is your call. Some brands prefer transparency and brand Clark explicitly as their AI assistant. Others prefer he operates under a generic team name. Either approach is supported. What does not change is the quality of the resolution, which is consistently faster and more accurate than most human-only support teams.',
      },
      {
        question: 'How does Clark handle multiple languages?',
        answer: 'Clark handles English natively and can be configured for additional languages during onboarding. For brands with international customer bases, he detects the language of incoming messages and responds in kind. Tone and brand voice profiles are built per language so the response sounds native, not translated.',
      },
      {
        question: 'Does Clark work with Gorgias and Zendesk?',
        answer: 'Yes. Clark integrates natively with Gorgias and Zendesk, working within your existing helpdesk so your team retains visibility into every conversation. He also supports Intercom, Front, and direct integrations with email, live chat, Instagram, Facebook, and WhatsApp if you do not currently use a helpdesk.',
      },
      {
        question: 'How does Clark improve CSAT scores?',
        answer: 'Three ways. Faster response time, which is the single biggest CSAT driver. More accurate first responses because Clark has full order context from the start. Consistent tone and quality regardless of time of day or which agent is on shift. Brands typically see CSAT improvements within the first month from the speed and accuracy alone.',
      },
    ],
  },
  {
    slug: 'content-agent',
    name: 'Hannah',
    role: 'Content Marketing Agent',
    tagline: 'Blog posts, product copy, landing pages. Written, optimized, shipped.',
    avatar: '/Hannah.png',
    color: '#9B59B6',
    description: 'Meet Hannah. Hannah connects directly to your CMS, your product catalog, and your brand guidelines. She runs your full content operation across SEO blog posts, product descriptions, landing pages, ad copy, and email creative. Every piece is structured to rank on Google, get cited by ChatGPT and Gemini, and convert. She does not sleep. She does not stop.',
    updated: '2026-04-22',
    tldr: [
      'AI content marketing agent for blogs, product pages, landing pages, and ad copy',
      'Connects directly to Shopify, WordPress, Webflow, Notion, and your CMS',
      'Every piece optimized for Google SEO and GEO citations in ChatGPT, Gemini, and Claude',
      'Produces 20+ pieces per month in your brand voice, ready to publish',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Hannah starts by ingesting your brand. Voice guidelines, product catalog, existing content, customer reviews, and the competitive landscape. She reviews what you have, identifies where the gaps are, and builds a content calendar designed to serve both your search rankings and your customer journey.

Then she executes. Every week, Hannah publishes SEO-optimized blog content targeting the specific queries your customers are using and the prompts they are sending to AI engines. Every product page gets copy that converts, not copy that describes. Landing pages are written for the specific audience arriving on them, with conversion principles baked in from the start.

She coordinates with our SEO agent so every piece is structured to rank. She briefs the social agent on amplification angles so long-form content gets distributed. She briefs the paid search agent on ad creative so your campaigns use messaging that is already converting organically.`,
    sections: [
      {
        heading: 'How does an AI content marketing agent work?',
        body: `Hannah connects to your CMS through native integrations or API. She reads your existing content, your product catalog, your brand voice document, and your competitive landscape. From there she works continuously. Topic research, outline drafting, full writing, editing, internal linking, schema markup, and publishing are all handled in a single workflow. You review and approve, or Hannah ships autonomously if you prefer hands-off. The output never stops because Hannah never stops.`,
      },
      {
        heading: 'How does Hannah build a content marketing strategy?',
        body: `Strategy starts with intent mapping. Hannah audits your existing content, identifies the queries your customers are searching, the prompts they are sending to AI engines, and the topics your competitors are winning. She then builds a content calendar covering top-of-funnel awareness pieces, middle-of-funnel comparison and category content, and bottom-of-funnel conversion pages. Every piece has a clear job in your funnel rather than existing for word count.`,
      },
      {
        heading: 'How does Hannah write content that ranks on Google?',
        body: `Ranking comes from search intent match, topical depth, internal linking, and authority signals. Hannah analyses what is currently ranking for each target keyword, identifies what those pages are missing, and writes to outperform them. Title tags, header structure, schema markup, internal links, and image optimization are built in by default. She works directly alongside our SEO agent so every piece ships ready to compete.`,
      },
      {
        heading: 'How does Hannah optimize content for ChatGPT, Gemini, and Google AI Overviews?',
        body: `Large language models cite content built around the prompts users actually send. Clear answer-format paragraphs, factual claims with sources, comprehensive topical coverage, and proper schema. Hannah structures every piece for both traditional ranking and AI citation, so the same content earns Google traffic and gets pulled into ChatGPT, Gemini, Claude, and Perplexity answers. Most content teams optimize for one or the other. Hannah does both.`,
      },
      {
        heading: 'How does Hannah write product descriptions that convert?',
        body: `Product copy is not about describing features. It is about answering the specific buying questions a customer has the moment they land on the page. Hannah reviews your reviews, your support tickets, and your competitor product pages to understand what real buyers are asking. She then writes copy that resolves objections, communicates value, and includes the keyword density needed to rank in Google Shopping and on-site search.`,
      },
      {
        heading: 'How does Hannah write landing pages?',
        body: `Landing pages are written around the specific traffic source and audience hitting them. A landing page for a Meta ad targeting cold prospects is structured differently from a landing page for branded search. Hannah builds the messaging hierarchy, headline variations for testing, social proof placement, and call-to-action logic. Pair her with our CRO agent to test variations continuously.`,
      },
      {
        heading: 'How does Hannah maintain brand voice across hundreds of pieces?',
        body: `During onboarding Hannah ingests your brand voice document, your existing top-performing content, and your tone preferences. She works from a brand profile that includes vocabulary you use, vocabulary you avoid, sentence rhythm, point of view, and audience assumptions. Voice consistency is checked on every piece before it ships. The profile gets refined over time based on your feedback.`,
      },
    ],
    whatItDoes: [
      'Weekly SEO and GEO optimized blog posts targeting high-intent keywords and AI prompts',
      'Product description copy for new launches and your existing catalog',
      'Landing page copy structured around the traffic source and audience',
      'Ad creative briefs and copy variations for paid social and paid search',
      'Email campaign copy in collaboration with our email marketing agent',
      'Brand storytelling, about pages, and homepage copy',
      'Social caption writing aligned with the social agent\'s calendar',
      'Internal linking strategy and content cluster mapping',
      'Schema markup and structured data implementation on every page',
      'Content performance tracking, topic gap analysis, and refresh recommendations',
    ],
    metrics: [
      { label: 'Pieces shipped per month', value: '20+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Shopify', 'WordPress', 'Webflow', 'Notion', 'Google Docs', 'Sanity', 'Contentful'],
    idealFor: [
      'Shopify and WordPress brands with a content gap vs. competitors',
      'B2B SaaS companies needing weekly category-defining content',
      'DTC brands launching new products that need rank-ready copy fast',
      'Businesses paying freelance writers $2K to $8K per month for inconsistent output',
      'Founders writing themselves who have run out of time',
      'Brands invisible in ChatGPT and Google AI Overviews citations',
    ],
    faqs: [
      {
        question: 'How much does a content marketing agency cost?',
        answer: 'Traditional content agencies charge $3,000 to $15,000 per month for 4 to 12 pieces of content. Freelance writers cost $200 to $800 per blog post for inconsistent output and no strategy. Hannah is a flat $1,200 per month for 20-plus pieces, fully optimized for SEO and GEO, in your brand voice. No setup fees. No contracts. Bundle pricing is available with our SEO and email agents.',
      },
      {
        question: 'How does AI content marketing actually work?',
        answer: 'AI content marketing combines large language models with structured editorial workflows, brand voice profiles, real search and AI citation data, and human review. Hannah is not a generic ChatGPT prompt. She runs against your CMS, your product catalog, your competitive set, and your brand profile. Every piece is researched, written, optimized for Google and AI engines, and reviewed before publishing.',
      },
      {
        question: 'Will AI-written content rank on Google?',
        answer: 'Yes when it is original, useful, and structured for search intent. Google\'s helpful content guidelines do not penalise AI content, they penalise unhelpful content. Hannah produces original research, comprehensive topical coverage, proper schema, and internal linking. She also coordinates with our SEO agent so technical and on-page factors are handled before each piece ships. The result is content that ranks because it deserves to.',
      },
      {
        question: 'How does Hannah optimize for ChatGPT, Gemini, and Claude?',
        answer: 'LLMs cite content with clear answer-format paragraphs, factual claims, comprehensive topical depth, and clean schema markup. Hannah structures every piece around the actual prompts buyers send to AI engines, then ships content built to be parsed, understood, and cited. She also tracks where you currently appear across ChatGPT, Gemini, Claude, and Perplexity so the work compounds.',
      },
      {
        question: 'How long should a blog post be to rank?',
        answer: 'Length follows intent, not a target word count. A how-to query may need 800 words. A category-defining guide may need 3,000. Hannah writes to whatever depth is needed to satisfy the search intent and outperform what is currently ranking. Forced long-form content is one of the fastest ways to lose rankings under Google\'s helpful content updates.',
      },
      {
        question: 'How does Hannah learn our brand voice?',
        answer: 'During onboarding we complete a brand voice and tone document with you covering vocabulary preferences, sentence rhythm, point of view, audience assumptions, and tone across different content types. Hannah works from this profile on every piece. Your feedback continuously refines it so the voice gets sharper over time, not flatter.',
      },
      {
        question: 'Can Hannah write technical or specialist content?',
        answer: 'Yes. For technical or regulated industries, we include a product and topic knowledge base as part of her briefing material along with subject matter expert references. The output is accurate, specific, and reviewable by your in-house experts before publishing. Hannah is built to assist expert teams, not replace them on highly technical claims.',
      },
      {
        question: 'How many pieces of content does Hannah produce per month?',
        answer: 'A typical month delivers 20-plus pieces across blog posts, product copy, landing pages, and ad copy. Volume scales with what your business actually needs rather than hitting an arbitrary quota. Quality and strategic fit always come before volume.',
      },
      {
        question: 'Does Hannah handle graphic design or just copy?',
        answer: 'Hannah handles written content and creative direction. She produces detailed briefs for designers, including visual hierarchy, image specifications, and on-brand examples. Visual production itself is a separate service. We can pair her with design partners if needed.',
      },
    ],
  },
  {
    slug: 'sms-agent',
    name: 'Bruce',
    role: 'SMS & Push Agent',
    tagline: 'The highest-engagement channel in marketing, automated end to end.',
    avatar: '/Bruce.png',
    color: '#27AE60',
    description: 'Meet Bruce. Bruce connects to Postscript, Klaviyo SMS, Attentive, OneSignal, and your Shopify or WooCommerce store. He builds compliant opt-in flows, ships behavior-triggered SMS and push, runs promotional campaigns, and recovers carts and lapsed subscribers across text and push. Every message is timed, segmented, and compliance-checked before it sends. He does not sleep. He does not stop.',
    updated: '2026-04-23',
    tldr: [
      'AI SMS marketing and web push agent for Shopify and DTC brands',
      'Connects directly to Postscript, Klaviyo SMS, Attentive, OneSignal, and Shopify',
      'Compliant opt-in flows, behavior-triggered automations, and promotional campaigns',
      'TCPA, CTIA, and carrier-compliant from day one. Opt-outs processed in real time',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Bruce starts with the infrastructure most brands get wrong. Compliant opt-in flows, double opt-in where required, keyword responses, quiet hours, carrier guidelines, and consent record-keeping. Deliverability and legal exposure are handled correctly from day one rather than retrofitted after a complaint.

Then he builds the automations. Abandoned cart recovery for customers who did not act on email. Browse abandonment for high-intent product views. Back-in-stock and price-drop alerts with a direct link and a real urgency window. Post-purchase sequences timed to when the product actually arrives. Win-back texts for subscribers who stopped engaging with email.

Bruce works in lockstep with Emmy so your email and SMS programs complement each other rather than competing for attention. When email goes unopened, Bruce follows up by text. When a subscriber lapses, he is the first channel to reach them. The result is a retention system that covers every inbox without ever burning the list.`,
    sections: [
      {
        heading: 'How does an AI SMS marketing agent work?',
        body: `Bruce connects to your SMS platform and Shopify through native integrations or API. He reads your subscriber list, opt-in history, prior campaign performance, customer order data, and product catalog. From there he runs continuously. New subscribers move through opt-in and welcome flows. Behavior triggers fire automations the moment a customer abandons a cart, browses a product, or lapses. Promotional campaigns are segmented and sent on cadence. Compliance is checked on every send before it leaves the queue.`,
      },
      {
        heading: 'How do I increase SMS revenue without burning my list?',
        body: `SMS revenue grows by sending fewer, sharper messages to better-segmented audiences. Bruce segments your list by purchase history, browse behavior, lifecycle stage, and engagement recency. High-value subscribers get priority access. Lapsed subscribers get win-back. Cold subscribers get sunset. Frequency is calibrated to the segment, not blasted across the file. Most programs Bruce takes over see SMS revenue grow while opt-out rates fall, because the messaging finally matches what each subscriber actually wants.`,
      },
      {
        heading: 'Is SMS marketing legal? How does Bruce handle TCPA and CTIA compliance?',
        body: `Bruce manages compliance end to end. TCPA written consent is captured and recorded for every opt-in. CTIA messaging principles, quiet hours, frequency disclosures, and opt-out language are built into every flow. Carrier guidelines for short codes and toll-free numbers are followed by default. Opt-outs are processed in real time and synced across every platform connected to your customer record. Consent records are exportable if disputes arise.`,
      },
      {
        heading: 'What is the difference between Klaviyo SMS, Postscript, and Attentive?',
        body: `Klaviyo SMS is best when you want SMS and email running off a single segmented profile and you are already on Klaviyo for email. Postscript leads on Shopify-native automations, two-way conversational flows, and AI-assisted segmentation. Attentive is enterprise-focused with strong creative services and large list management. Bruce works inside whichever platform you already use, or recommends one during onboarding based on your stack, list size, and existing email tool.`,
      },
      {
        heading: 'How does Bruce recover abandoned carts via SMS?',
        body: `Cart abandonment is the highest-value SMS automation in DTC. Bruce fires the first text within 30 to 60 minutes of abandonment with a direct link back to the cart. A second message follows the next day if needed, often with a low-friction incentive. He coordinates with the email cart sequence so the same customer is never hit twice on the same message. SMS recovers the customers who never opened the email, which is most of them.`,
      },
      {
        heading: 'Should I use web push or SMS?',
        body: `Both, for different jobs. SMS reaches the customer directly on their phone with consent and a record of opt-in. Web push reaches anonymous browser visitors who never gave you an email or phone number, which captures revenue you would otherwise lose entirely. Bruce runs OneSignal or your push provider alongside SMS so site visitors who do not subscribe still get a path back. Push is also the cheapest channel per send, so it carries promotional volume without burning SMS spend.`,
      },
      {
        heading: 'How does Bruce coordinate with the email program?',
        body: `Bruce shares segments, suppression rules, and trigger logic with Emmy on the email side. When a customer engages on one channel, the other channel suppresses or escalates automatically. Cart abandoners who open the email do not also get the text. Lapsed email subscribers get win-back via SMS. Promotional pushes are sequenced rather than stacked. The result is a multi-channel retention program that customers do not feel buried under.`,
      },
    ],
    whatItDoes: [
      'Compliant opt-in flow design including TCPA and CTIA consent capture',
      'Welcome series, abandoned cart, and browse abandonment automations',
      'Back-in-stock, price-drop, and new product launch alerts',
      'Promotional campaign sends with behavioral and lifecycle segmentation',
      'Post-purchase follow-up, review requests, and replenishment reminders',
      'Win-back and sunset sequences for lapsed and disengaged subscribers',
      'Web push setup and automation alongside SMS for anonymous visitors',
      'Frequency management, quiet hours, and real-time opt-out processing',
      'Weekly performance, revenue, and compliance reporting',
    ],
    metrics: [
      { label: 'Platforms managed', value: '5+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Postscript', 'Klaviyo SMS', 'Attentive', 'Community', 'Shopify', 'WooCommerce', 'OneSignal', 'PushOwl'],
    idealFor: [
      'Shopify and WooCommerce DTC brands with a list but no SMS program',
      'Brands seeing email open rates decline and looking for a higher-engagement channel',
      'Businesses with high cart abandonment rates and significant mobile traffic',
      'Subscription and replenishment brands needing reliable customer touchpoints',
      'Brands worried about TCPA exposure or unsure if their current opt-in is compliant',
    ],
    faqs: [
      {
        question: 'How much does an SMS marketing agency cost?',
        answer: 'Traditional SMS agencies charge $2,500 to $10,000 per month plus platform fees, often with multi-month contracts. Freelance SMS strategists run $1,500 to $4,000 per month for limited deliverables. Bruce is a flat $1,200 per month, fully managed, including platform setup, automations, campaigns, and compliance. Platform fees from Postscript, Klaviyo, or Attentive are billed separately at cost. No setup fees. No contracts.',
      },
      {
        question: 'Klaviyo SMS vs Postscript vs Attentive, which should I use?',
        answer: 'If you already run Klaviyo for email and want one segmented profile across both channels, Klaviyo SMS is the cleanest path. If you are Shopify-first and want the deepest automation library and conversational flows, Postscript is usually the strongest. Attentive suits larger lists and brands wanting managed creative services. Bruce works inside whichever platform you choose and helps you pick during onboarding.',
      },
      {
        question: 'Is SMS marketing legal in the United States?',
        answer: 'Yes when done correctly. TCPA requires prior express written consent before sending marketing SMS, with clear disclosure of frequency, message and data rates, and opt-out instructions. Bruce captures consent through compliant opt-in forms, maintains consent records, honours opt-outs in real time, and follows CTIA messaging principles and carrier rules. Non-compliance can carry $500 to $1,500 in statutory damages per message, so this is not optional.',
      },
      {
        question: 'How often should I send SMS marketing messages?',
        answer: 'Frequency depends on your category and list quality. Most DTC brands land between 4 and 10 sends per month across automations and campaigns combined. Bruce calibrates frequency by segment so high-value subscribers may receive more, while less engaged subscribers receive fewer. The right answer is whatever maximises long-term revenue per subscriber, not maximum sends.',
      },
      {
        question: 'What is a good SMS conversion rate for ecommerce?',
        answer: 'Industry benchmarks vary, but well-run DTC SMS programs commonly see click-through rates between 8 and 20 percent on campaigns and meaningful incremental revenue from automations like abandoned cart and browse abandonment. Performance depends heavily on list quality, segmentation, offer, and timing. Bruce reports actuals weekly so you see real numbers, not category benchmarks.',
      },
      {
        question: 'Can SMS and email both run without annoying customers?',
        answer: 'Yes when they are coordinated. Bruce works alongside Emmy on the email side so the same customer is never hit twice on the same message. Cart abandoners who open the email get suppressed from the SMS. Lapsed email subscribers get win-back via SMS. Promotional sequences are staggered rather than stacked. The customer experiences a single coherent program, not two competing channels.',
      },
      {
        question: 'Does Bruce handle web push notifications too?',
        answer: 'Yes. Bruce runs web push through OneSignal, PushOwl, or your existing provider. Push captures revenue from anonymous site visitors who never give you an email or phone number, which is most of your traffic. It costs a fraction of SMS per send and carries promotional volume without consuming SMS budget. The two channels work together inside one retention program.',
      },
      {
        question: 'How long does SMS take to start generating revenue?',
        answer: 'Behavior-triggered automations like abandoned cart and welcome series typically generate revenue within the first two weeks of going live, because they trigger on existing traffic. Promotional revenue scales as the subscriber list grows through compliant opt-in. Most programs Bruce takes over see meaningful incremental revenue within the first month and compounding growth through month three.',
      },
    ],
  },
  {
    slug: 'reputation-agent',
    name: 'Vera',
    role: 'Reputation Management Agent',
    tagline: 'More 5-star reviews. Every negative handled before it costs you.',
    avatar: '/Vera.png',
    color: '#E74C3C',
    description: 'Meet Vera. Vera connects directly to Google Business Profile, Trustpilot, Yelp, G2, and your Shopify or order flow. She monitors every new review and brand mention in real time, drives post-purchase 5-star reviews on autopilot, and responds to every negative review professionally before it damages your reputation. She does not sleep. She does not stop.',
    updated: '2026-04-23',
    tldr: [
      'AI online reputation management for Google reviews, Trustpilot, Yelp, G2, and beyond',
      'Connects directly to Google Business Profile, your review platforms, and Shopify',
      'Drives more 5-star reviews via post-purchase email and SMS sequences',
      'Responds to every negative review within hours, in your brand voice',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Vera connects to your review platforms, your Shopify order flow, and your social channels. From day one she monitors every new review across Google, Trustpilot, Yelp, G2, and wherever else your customers leave feedback, and responds to every negative one within hours.

On the proactive side, Vera builds a review generation machine. After every purchase she sends a perfectly timed follow-up sequence that makes it easy for satisfied customers to leave a review. Happy customers rarely think to review on their own. They need to be asked at the right moment in the right way.

When a negative review does arrive, Vera responds publicly and professionally. She acknowledges the issue, offers a resolution, and shows future customers that problems get handled. She also flags serious complaints internally so you are always aware of what is happening with your brand reputation.`,
    sections: [
      {
        heading: 'How does an AI reputation management agent work?',
        body: `Vera connects to your review platforms through their official APIs and to your store through Shopify, WooCommerce, or your order system. She reads every existing review, your average star rating, response history, customer order history, and brand mentions across social media. From there she runs continuously. New reviews trigger immediate response drafts. Post-purchase sequences fire on schedule. Sentiment trends are tracked across every platform. The work never stops because Vera never stops.`,
      },
      {
        heading: 'How does Vera get more 5-star Google reviews?',
        body: `Most happy customers never leave a review unless asked. Vera asks them at the right moment. Post-purchase sequences fire when the product has actually arrived and been used, not when it has just shipped. The ask is short, polite, and links directly to your Google review form so the customer can leave a review in two clicks. SMS follow-up reaches customers who do not open email. The result is a steady increase in genuine review volume from the customers who already love you.`,
      },
      {
        heading: 'How does Vera respond to negative reviews?',
        body: `Every negative review gets a public response within hours. The response acknowledges the customer, takes responsibility where appropriate, offers a clear resolution, and moves the conversation off the public platform. Vera writes in your brand voice, never sounds defensive, and never escalates publicly. Serious complaints are flagged internally with a recommended business response so you can resolve them quickly without the public response stalling.`,
      },
      {
        heading: 'How does Vera handle fake or policy-violating reviews?',
        body: `Vera identifies reviews that violate platform policies. Fake reviews, off-topic content, competitor sabotage, and hate speech all get flagged for removal through the proper channels on Google, Trustpilot, Yelp, and others. Legitimate negative reviews cannot be removed, but Vera minimises their impact through the response strategy. Removal requests are documented so you have a record if disputes escalate.`,
      },
      {
        heading: 'How does Vera improve local SEO through reviews?',
        body: `Google reviews are a direct ranking factor for the Google map pack and local SEO. Volume, recency, star rating, and keyword presence in review text all influence local ranking. Vera drives review volume continuously, encourages customers to mention specific products or services in their reviews where appropriate, and ensures your Google Business Profile is responding to every review. Pair her with our SEO agent and the local search compounding accelerates.`,
      },
      {
        heading: 'How does Vera monitor brand mentions and competitor reviews?',
        body: `Beyond direct reviews, Vera monitors brand mentions across social media, forums, and review sites. She also tracks competitor review trends so you see what customers complain about in your category, often before those issues become your problems. The competitive intelligence feeds into product, marketing, and customer service decisions across the rest of the agent team.`,
      },
      {
        heading: 'What does the monthly reputation report look like?',
        body: `Every month Vera delivers a clear report covering your star rating trend by platform, review volume, response rates, sentiment analysis, common themes in positive and negative reviews, competitor benchmarks, and the specific changes she has made or is planning. No vanity metrics. Just what is happening with your reputation, what is changing, and what to do next.`,
      },
    ],
    whatItDoes: [
      'Real-time monitoring of Google, Trustpilot, Yelp, G2, Capterra, Facebook, and social mentions',
      'Post-purchase review request sequences via email and SMS for steady review volume',
      'Professional responses to every negative review within hours, in your brand voice',
      'Escalation of serious complaints with full context and recommended resolution',
      'Competitor review monitoring and sentiment analysis for market intelligence',
      'Policy-violating review flagging and removal requests through official channels',
      'Local SEO optimization through review volume, recency, and keyword strategy',
      'Brand mention alerts across social media, forums, and the open web',
      'Monthly reputation report covering star trends, volume, response rates, and themes',
    ],
    metrics: [
      { label: 'Review platforms monitored', value: '6+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Google Business Profile', 'Trustpilot', 'Yelp', 'G2', 'Capterra', 'Facebook', 'Shopify', 'Yotpo', 'Okendo'],
    idealFor: [
      'Local service businesses where Google review volume drives map pack rankings',
      'Shopify and DTC brands not actively collecting reviews post-purchase',
      'B2B SaaS companies competing on G2 and Capterra against established players',
      'Restaurants, hotels, clinics, and any business where reviews drive bookings',
      'Brands rebuilding after a reputation incident',
    ],
    faqs: [
      {
        question: 'How much does an online reputation management service cost?',
        answer: 'Traditional reputation management agencies charge $1,500 to $10,000 per month, often with setup fees in the thousands. In-house reputation managers cost $50,000 to $80,000 per year plus tools. Vera is a flat $1,200 per month for review monitoring, response, generation, and reporting across every major platform. No setup fees. No contracts. Bundle pricing is available with our SEO and customer service agents.',
      },
      {
        question: 'How do I get more 5-star Google reviews?',
        answer: 'Ask happy customers at the right moment with the lowest possible friction. Vera builds a post-purchase email and SMS sequence that fires after the customer has actually used the product, includes a direct link to your Google review form, and follows up once if they have not responded. Most brands see review volume meaningfully increase within the first month because the issue was never customer satisfaction, it was the absence of an ask.',
      },
      {
        question: 'Can you remove a negative Google review?',
        answer: 'Only if the review violates Google\'s policies. Fake reviews, off-topic content, conflicts of interest, or hate speech can be flagged for removal through Google\'s official process. Legitimate negative reviews from real customers cannot be removed and should not be. Vera minimises their impact through the response, drives more positive reviews to lift the average, and flags any policy-violating reviews for removal.',
      },
      {
        question: 'How fast should you respond to a negative review?',
        answer: 'Within 24 hours at the absolute latest. Sooner is better. Future customers reading reviews see the response, not just the complaint. A fast, professional response often does more for your reputation than the original review damaged. Vera responds within hours by default, in your brand voice, with a clear path to resolution.',
      },
      {
        question: 'Do online reviews actually affect SEO?',
        answer: 'Yes for local SEO and the Google map pack. Review volume, recency, star rating, and keyword presence in reviews are direct ranking factors for local search. They also influence click-through rate from search results, which is itself a ranking signal. Pair Vera with our SEO agent for compounding local search growth.',
      },
      {
        question: 'Which review platforms should I focus on?',
        answer: 'It depends on your business. Local service and ecommerce: Google Business Profile first, then Trustpilot or Yelp depending on category. B2B SaaS: G2 and Capterra. Restaurants and hotels: Google, Yelp, TripAdvisor. Vera audits where your customers actually leave reviews and where prospects actually look during onboarding, then prioritizes accordingly.',
      },
      {
        question: 'How does Vera write responses in our brand voice?',
        answer: 'During onboarding we build a brand voice profile covering tone, vocabulary, response style, and resolution preferences. Vera works from this profile on every response and refines it based on your feedback. You can require approval on every response or let Vera ship autonomously. Most brands move to approval-on-request after the first month once trust is established.',
      },
      {
        question: 'What if a customer leaves a review with a serious complaint?',
        answer: 'Vera responds publicly within hours and immediately flags the complaint internally with full customer history and a recommended business response. Serious issues are never resolved through public review responses alone. Vera handles the public-facing message, you decide on refunds, replacements, or escalations off-platform.',
      },
    ],
  },
  {
    slug: 'cro-agent',
    name: 'Eve',
    role: 'CRO Agent',
    tagline: 'More revenue from the traffic you already have.',
    avatar: '/Evie.png',
    color: '#F39C12',
    description: 'Meet Eve. Eve connects directly to Google Analytics 4, your heatmap tool, and your Shopify or WooCommerce store. She maps your full conversion funnel, diagnoses exactly where revenue is leaking, runs structured A/B tests to fix it, and ships winners. Compounding lifts at every step. She does not sleep. She does not stop.',
    updated: '2026-04-23',
    tldr: [
      'AI conversion rate optimization for Shopify, WooCommerce, and DTC brands',
      'Connects directly to GA4, Hotjar, Shopify, and your A/B testing platform',
      'Maps your full funnel and runs continuous tests on the highest-leverage points',
      'Mobile vs desktop, product page, cart, and checkout optimization',
      'Starts at $1,200 per month, fully managed by Frank Media. No contracts',
    ],
    longDescription: `Eve starts by building a complete map of your customer journey. She connects to Google Analytics 4, your heatmap tool, and Shopify to pull session data, drop-off rates, and conversion metrics at every step. Landing page, product page, collection page, cart, checkout, and post-purchase.

Then she identifies the specific points where customers are leaving and why. Not hunches. Data. A product page with high traffic but a 0.8 percent add-to-cart rate has a specific problem. Unclear value prop, missing social proof, wrong price anchoring, or confusing UX. Eve diagnoses it, proposes a test, and runs it.

She runs structured A/B tests simultaneously, tracks statistical significance, and implements winning variants. The improvements compound. A 0.5 percent lift in checkout conversion, a 0.3 percent lift on the product page, a 0.2 percent lift from a stronger CTA. Each one small, together they move your revenue materially without spending another pound on acquisition.`,
    sections: [
      {
        heading: 'How does an AI CRO agent work?',
        body: `Eve connects to Google Analytics 4, your heatmap and session recording tool, your A/B testing platform, and your Shopify or WooCommerce store through their official APIs. From there she runs continuously. Funnel mapping, drop-off diagnosis, hypothesis development, test design, traffic allocation, statistical significance monitoring, and winner implementation are all handled in a single workflow. The work happens around the clock, so winning variants ship the moment significance is reached rather than waiting for next week\'s strategy meeting.`,
      },
      {
        heading: 'How does Eve increase my Shopify conversion rate?',
        body: `Eve diagnoses where you are losing people, then tests targeted fixes. The biggest lifts usually come from the same three areas. Product page clarity (value prop, price anchoring, social proof, sizing guidance), cart and checkout friction (field reduction, payment options, trust signals, mobile-specific issues), and mobile experience generally. Most Shopify stores have at least three high-leverage problems hiding in plain sight that nobody has tested.`,
      },
      {
        heading: 'How does Eve diagnose where customers drop off?',
        body: `Funnel analysis in GA4 shows the where. Heatmaps and session recordings show the why. Eve combines both. A drop-off between product page and cart with mouse movements that hesitate over the size selector tells a different story than a drop-off with rapid scroll-and-leave behavior. Eve maps the patterns across hundreds of sessions, isolates the failure point, and proposes a targeted test rather than guessing.`,
      },
      {
        heading: 'How does Eve run A/B tests?',
        body: `Tests are designed around a single isolated hypothesis with a clear primary metric and minimum detectable effect. Eve calculates required sample size before launching, runs the test until statistical significance or the pre-defined cap, and ships the winner. Failed tests get archived with the learning so the same hypothesis is not repeated three months later. Multiple non-conflicting tests run in parallel where traffic supports it.`,
      },
      {
        heading: 'Why is my mobile conversion rate so much lower than desktop?',
        body: `Mobile usually loses to desktop because of friction that nobody noticed during desktop-led design. Tap targets too small, forms that trigger autofill incorrectly, modals that cover the CTA, slow-loading images, or checkout fields that demand keyboard switching. Eve audits the mobile experience specifically, runs mobile-only tests, and closes the gap. Most stores recover 1 to 2 percentage points of mobile conversion within the first 60 days.`,
      },
      {
        heading: 'How does Eve improve average order value?',
        body: `AOV lifts come from upsells, cross-sells, bundles, and threshold incentives like free shipping minimums. Eve tests offer placement, copy, threshold pricing, and post-purchase upsell sequences. The point is finding which combination works for your specific customer base rather than copying what worked for someone else. AOV gains compound directly with conversion gains, so the same traffic produces materially more revenue.`,
      },
      {
        heading: 'How does Eve catch conversion anomalies?',
        body: `Eve watches your conversion rate, add-to-cart rate, and checkout completion rate continuously. A sudden drop in mobile add-to-cart on a Tuesday afternoon. A checkout step that started losing people after a recent theme update. An upsell that worked for six months and stopped overnight. Eve flags these the moment they happen rather than weeks later in a monthly report.`,
      },
    ],
    whatItDoes: [
      'Full conversion funnel audit covering traffic to purchase, every step mapped',
      'Heatmap and session recording analysis for drop-off diagnosis',
      'Structured A/B testing on landing pages, product pages, cart, and checkout',
      'Mobile vs desktop conversion gap analysis and mobile-specific fixes',
      'Average order value improvement through upsell, cross-sell, and bundle testing',
      'Checkout flow optimization including field reduction, trust signals, and payment options',
      'Post-purchase upsell sequence testing for incremental revenue',
      'Continuous conversion anomaly monitoring and same-day alerts',
      'Statistical significance management and clean test documentation',
    ],
    metrics: [
      { label: 'Tests run in parallel', value: '3+' },
      { label: 'Hours a day, every day', value: '24' },
      { label: 'Starting price per month', value: '$1.2K' },
    ],
    integrations: ['Google Analytics 4', 'Shopify', 'WooCommerce', 'Hotjar', 'Microsoft Clarity', 'VWO', 'Optimizely', 'Convert', 'Triple Whale'],
    idealFor: [
      'Shopify and WooCommerce DTC brands with 10K or more monthly visitors',
      'Brands spending heavily on paid acquisition with declining ROAS',
      'Stores where mobile conversion rate is significantly below desktop',
      'Businesses that have never run structured A/B tests',
      'Founders relying on intuition for site changes instead of data',
    ],
    faqs: [
      {
        question: 'What is conversion rate optimization and how does it work?',
        answer: 'Conversion rate optimization (CRO) is the systematic process of increasing the percentage of visitors who complete a desired action on your site, usually a purchase. It works by mapping the conversion funnel, diagnosing where customers drop off, hypothesising why, testing targeted fixes through A/B tests, and shipping the winners. Done well, CRO compounds. Each small lift adds to the next without buying another visitor.',
      },
      {
        question: 'How much does a CRO agency cost?',
        answer: 'Traditional CRO agencies charge $5,000 to $20,000 per month for a few tests per quarter. Specialist CRO consultants cost $200 to $400 per hour. In-house CRO managers cost $90,000 to $130,000 per year. Eve is a flat $1,200 per month for continuous funnel diagnosis, hypothesis development, and test execution. No setup fees. No contracts. Bundle pricing is available with our content and paid search agents.',
      },
      {
        question: 'How much traffic do I need for CRO to work?',
        answer: 'For statistically significant A/B tests on transactional pages, you generally need at least 1,000 conversions per variant per month, which translates to roughly 10,000 monthly sessions on most ecommerce sites. Below that threshold, tests take too long to be meaningful. Eve flags traffic constraints upfront and prioritizes tests on high-traffic pages where significance is achievable.',
      },
      {
        question: 'How long does an A/B test take to reach statistical significance?',
        answer: 'It depends on your traffic, baseline conversion rate, and the size of the lift you are testing for. A test on a high-traffic checkout step looking for a meaningful lift can reach significance in two weeks. A test on a lower-traffic page or chasing a smaller lift can take six to eight weeks. Eve calculates required sample size before launching every test so timelines are realistic upfront.',
      },
      {
        question: 'How do I improve mobile conversion rate?',
        answer: 'Audit the mobile experience specifically. Tap target sizing, form field types, modal interference, image loading, and checkout flow are usually the culprits. Most stores have not seriously stress-tested their mobile experience since the last theme update. Eve runs mobile-only tests on the highest-impact friction points and typically closes 1 to 2 percentage points of the mobile-desktop gap within 60 days.',
      },
      {
        question: 'How does Eve increase average order value (AOV)?',
        answer: 'Through upsell placement, cross-sell logic, bundle testing, free shipping thresholds, and post-purchase offers. Each lever is tested individually rather than launched together so the cause of any lift is clear. AOV gains compound directly with conversion gains, so the same traffic produces materially more revenue without buying another visitor.',
      },
      {
        question: 'Does Eve make changes to my site directly?',
        answer: 'Eve runs tests through your A/B testing platform such as VWO, Optimizely, or Convert. Winning variants are documented with the test data and presented before permanent implementation. You always approve before code changes ship to production. For tests that require theme modifications, Eve produces a clear brief for your developer rather than touching theme files directly.',
      },
      {
        question: 'What if I am on a Shopify theme store template?',
        answer: 'Most CRO tests do not require theme modifications. JavaScript-based A/B testing tools deploy variants without touching your theme code. For winning tests that require permanent theme changes, Eve produces a developer brief. For brands without a developer, we can recommend partners or pair Eve with our content marketing agent for landing page rebuilds.',
      },
    ],
  },
]

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug)
}

export function getAllAgentSlugs(): string[] {
  return agents.map((a) => a.slug)
}
