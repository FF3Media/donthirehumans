export type Industry = {
  slug: string
  name: string
  shortName: string
  /** Hero H1 — usually "Marketing for [Industry]" */
  h1: string
  tagline: string
  /** Meta description and hero subhead */
  description: string
  /** Brand accent color for the page */
  color: string
  /** ISO date of last meaningful update */
  updated: string
  /** Short bullet TL;DR shown right under the hero */
  tldr: string[]
  /** Question-format H2/H3 sections */
  sections: { heading: string; body: string }[]
  /** Channels that drive results in this vertical, in priority order */
  channels: string[]
  /** Common pain points we hear from this vertical */
  painPoints: string[]
  /** Industry-specific platform integrations */
  integrations: string[]
  /** Recommended employee stack — slugs from lib/agents.ts in priority order */
  recommendedAgents: string[]
  /** FAQs targeting industry + marketing search intent */
  faqs: { question: string; answer: string }[]
}

export const industries: Industry[] = [
  {
    slug: 'ecommerce',
    name: 'Ecommerce & DTC',
    shortName: 'Ecommerce',
    h1: 'Marketing for Ecommerce & DTC Brands',
    tagline: 'A full marketing team for your Shopify store, without the agency invoice.',
    description: 'Frank Media runs the full marketing operation for ecommerce and DTC brands on Shopify, WooCommerce, and BigCommerce. SEO, email, paid search, social, content, SMS, reputation, customer service, and CRO. Nine AI employees working as one team, fully managed, starting at $1,200 per month per employee.',
    color: '#248A3D',
    updated: '2026-04-23',
    tldr: [
      'Built for Shopify, WooCommerce, and BigCommerce DTC brands',
      'Covers every channel that moves ecommerce revenue: SEO, email, paid, social, SMS, CRO',
      'Connects directly to Klaviyo, Meta Ads, Google Ads, GA4, Search Console, and your store',
      'Replaces $15K to $40K per month in agency and freelancer spend',
      'Starts at $1,200 per employee per month, fully managed by Frank Media. No contracts',
    ],
    sections: [
      {
        heading: 'How does AI marketing work for ecommerce brands?',
        body: `Ecommerce marketing has more moving parts than almost any other industry. You are running paid acquisition, email and SMS retention, organic SEO, content, social, reviews, and conversion testing simultaneously, and every channel feeds the others. Frank Media runs all of it through a coordinated team of nine AI employees that share data with each other. The email agent knows what the paid agent is testing. The SEO agent knows which products the social agent is launching. The CRO agent feeds insights back into every channel. Nothing operates in a silo, which is the single biggest reason ecommerce marketing programs fail.`,
      },
      {
        heading: 'Which marketing channels matter most for Shopify and DTC brands?',
        body: `Email and SMS retention typically drive 25 to 40 percent of revenue in mature DTC brands and require the least new spend. Paid social and paid search drive most new customer acquisition. SEO and content build long-term defensible traffic that compounds. Reviews and reputation drive conversion across every other channel because customers check before they buy. CRO multiplies the value of every visitor you have already paid to acquire. The right starting stack depends on where you are losing the most money today, which is exactly what the free audit identifies.`,
      },
      {
        heading: 'How does Frank Media integrate with Shopify?',
        body: `Every relevant agent connects directly to Shopify through native apps or the Shopify Admin API. Customer data, order history, product catalog, and inventory feed into the agents that need them. The email agent segments off real purchase behavior. The SEO agent optimizes product pages and collection structure. The customer service agent reads order data to answer "where is my order" questions instantly. The reputation agent fires post-purchase review requests on the right delay. Setup typically takes 48 to 72 hours and does not require developer time.`,
      },
      {
        heading: 'How much should an ecommerce brand spend on marketing?',
        body: `DTC brands typically spend between 15 and 30 percent of revenue on marketing depending on stage and category. Early-stage brands spend more on acquisition. Mature brands shift more toward retention and brand. The bigger problem most brands have is not budget size but allocation. Money goes into channels that look busy rather than channels that compound. Frank Media starts every engagement with a free AI plan that maps your current spend against expected return per channel, then recommends the employee stack that closes the biggest gap first.`,
      },
      {
        heading: 'What does Frank Media replace for an ecommerce brand?',
        body: `A typical Shopify brand running paid, email, SEO, content, and social is paying somewhere between $15,000 and $40,000 per month across an in-house marketer, a paid agency, an email agency or freelancer, an SEO consultant, a content writer, and ad-hoc creative help. Frank Media replaces most or all of that with a coordinated team starting at $1,200 per employee per month. Most brands run a 3 to 5 employee stack, which lands between $3,600 and $6,000 per month all in.`,
      },
      {
        heading: 'How fast do ecommerce brands see results?',
        body: `Email and SMS automations typically generate measurable incremental revenue within the first two to four weeks because they trigger off existing traffic. Paid search and paid social show performance shifts within the first month as the agent rebuilds account structure and creative. SEO and content compound over three to six months as new pages index and earn rankings. Reviews and reputation start moving immediately. CRO impacts conversion rate within the first testing cycle, usually 4 to 6 weeks.`,
      },
    ],
    channels: [
      'Email & SMS retention (Klaviyo, Postscript, Attentive)',
      'Paid social (Meta, TikTok, Pinterest)',
      'Paid search & Shopping (Google Ads, Microsoft Ads)',
      'SEO & GEO for product, collection, and content pages',
      'Reviews & UGC (Google, Trustpilot, Yotpo, Okendo)',
      'Conversion rate optimization across PDP, cart, and checkout',
      'Content marketing for category authority',
      'Customer service automation across email, chat, and Shopify Inbox',
    ],
    painPoints: [
      'Spending $20K+ per month across agencies and still missing revenue targets',
      'Email program stuck on welcome and abandoned cart, leaving 6-figure revenue on the table',
      'Meta and Google Ads spend rising but ROAS falling',
      'No SEO traffic, invisible in ChatGPT and Google AI Overviews',
      'Customer service tickets piling up, slow response times hurting reviews',
      'Conversion rate flat, no testing program in place',
    ],
    integrations: ['Shopify', 'Shopify Plus', 'WooCommerce', 'BigCommerce', 'Klaviyo', 'Postscript', 'Attentive', 'Meta Ads', 'Google Ads', 'TikTok Ads', 'GA4', 'Google Search Console', 'Yotpo', 'Okendo', 'Gorgias', 'Recharge'],
    recommendedAgents: ['email-agent', 'paid-search-agent', 'seo-agent', 'social-agent', 'cro-agent', 'sms-agent', 'reputation-agent', 'customer-service-agent', 'content-agent'],
    faqs: [
      {
        question: 'How much does ecommerce marketing cost per month?',
        answer: 'Traditional ecommerce marketing agencies charge $5,000 to $25,000 per month per channel, with most DTC brands running 3 to 5 agencies in parallel. Total spend typically lands between $15,000 and $40,000 per month before media. Frank Media is a flat $1,200 per employee per month, fully managed. Most ecommerce brands run a 3 to 5 employee stack covering email, paid, SEO, and CRO, landing between $3,600 and $6,000 per month all in. No setup fees. No contracts.',
      },
      {
        question: 'Does Frank Media work with Shopify Plus?',
        answer: 'Yes. Every agent connects natively to Shopify and Shopify Plus through the Admin API and Shopify apps. We support Plus-specific features including Launchpad scheduling, Flow automations, B2B catalogs, multi-store setups, and checkout extensibility. Plus brands typically run a larger employee stack and benefit most from the cross-channel coordination.',
      },
      {
        question: 'Which agents should an ecommerce brand start with?',
        answer: 'For most DTC brands the highest-leverage starting stack is the email agent, the paid search agent, and the SEO agent. Email captures revenue from existing traffic, paid drives acquisition, and SEO builds the long-term traffic moat. Brands with strong existing traffic should add the CRO agent. Brands with significant repeat purchase potential should add the SMS agent. The free AI plan recommends the exact starting stack for your business.',
      },
      {
        question: 'Can Frank Media manage paid ad spend for ecommerce?',
        answer: 'Yes. The paid search agent runs Google Ads, Microsoft Ads, and Shopping campaigns. The social agent coordinates Meta, TikTok, and Pinterest organic and paid. We do not mark up media spend. Ad budgets sit on your accounts and are billed by the platforms directly. Our fee covers the strategy, account build, creative briefing, daily optimization, and reporting.',
      },
      {
        question: 'How does Frank Media handle email marketing for Shopify brands?',
        answer: 'The email agent connects to Klaviyo, Mailchimp, or your existing platform and to Shopify. It builds and runs your full automation suite including welcome, abandoned cart, browse abandonment, post-purchase, win-back, and replenishment. It also runs your weekly campaign calendar with segmented sends based on real purchase behavior. Most ecommerce brands see email revenue grow meaningfully within the first 60 days.',
      },
      {
        question: 'Does Frank Media work with brands not on Shopify?',
        answer: 'Yes. The agents support WooCommerce, BigCommerce, Wix, and custom-built ecommerce stacks. Integrations are deepest on Shopify because most DTC brands run there, but every agent works on any platform that exposes order, product, and customer data via API. Headless and composable stacks are fully supported.',
      },
      {
        question: 'How does Frank Media report on ecommerce marketing performance?',
        answer: 'Each agent ships a weekly report covering its own channel. A monthly cross-channel summary maps total spend against revenue contribution per channel using GA4 attribution and your Shopify order data. We focus on incremental revenue and contribution margin rather than vanity metrics. Reports are sent to your inbox and available on demand.',
      },
      {
        question: 'Is Frank Media a good fit for early-stage DTC brands?',
        answer: 'Yes if you have a product that is selling and want to scale it. The starting price of $1,200 per employee per month makes a coordinated marketing operation accessible to brands doing $30K+ per month in revenue, which is typically the point where in-house or agency overhead stops making sense. Pre-revenue brands are usually better served by a single employee focused on acquisition until product-market fit is clear.',
      },
    ],
  },
  {
    slug: 'roofing',
    name: 'Roofing Companies',
    shortName: 'Roofing',
    h1: 'Marketing for Roofing Companies',
    tagline: 'Own your local market instead of renting shared leads from Angi.',
    description: 'Frank Media runs the full marketing operation for roofing companies: Google Local Services Ads, Google Ads, local SEO, review generation, and fast lead follow-up. We replace the shared-lead treadmill with a pipeline you own, so you stay booked through slow seasons and capture every storm. Fully managed AI employees, starting at $1,200 per month per employee.',
    color: '#C2683A',
    updated: '2026-05-21',
    tldr: [
      'Built for residential and commercial roofers, including storm and insurance restoration',
      'Wins the Google Map Pack and Local Services Ads instead of buying shared Angi leads',
      'Connects to CallRail, AccuLynx, JobNimbus, and Google Business Profile to track real jobs, not just clicks',
      'Keeps the pipeline full year-round so you are not stuck in feast-or-famine',
      'Starts at $1,200 per employee per month, fully managed by Frank Media. No contracts',
    ],
    sections: [
      {
        heading: 'How does marketing work for roofing companies?',
        body: `Roofing is a high-ticket, high-urgency, intensely local business. A homeowner with a leak is not browsing. They are searching "roof repair near me" and calling the first two or three companies that look credible. That means the game is won in three places: Google Local Services Ads, the Map Pack, and how fast you respond when the phone rings. Frank Media runs all of it as one coordinated team. The paid search agent manages your LSA and Google Ads spend. The SEO agent ranks your Google Business Profile and service-area pages. The reputation agent builds the review count that decides who gets the call. And every lead is tracked through call tracking and your roofing CRM, so you know which dollar produced which job.`,
      },
      {
        heading: 'How do I get more roofing leads without buying shared leads from Angi or HomeAdvisor?',
        body: `Shared leads are sold to four or five roofers at once, so you are paying $50 to $150 to compete on price for a homeowner who is already fielding other calls. The fix is owning your own lead channels. Google Local Services Ads put you at the very top with a "Google Guaranteed" badge and charge per lead, not per click, and those leads are yours alone. Local SEO and the Map Pack generate calls you do not pay per lead for at all. Review velocity makes your listing the obvious choice. Frank Media builds all three so that over time you depend less on shared leads and more on a pipeline you control.`,
      },
      {
        heading: 'Which marketing channels generate the most roofing leads?',
        body: `For most roofers the order is: Google Local Services Ads first, because they are pay-per-lead and sit above everything else. Then Google Search Ads for "roof replacement" and "roof repair" intent. Then the Map Pack and local SEO, which compound into free calls over time. Reviews sit underneath all of it because they decide conversion on every channel. Retargeting and Meta work for financing offers and staying top of mind during the consideration window. The right starting mix depends on your market and how saturated LSA is locally, which is exactly what the free audit maps.`,
      },
      {
        heading: 'How important are reviews for a roofing company?',
        body: `They are the single biggest conversion lever you have. A homeowner choosing who to trust with a $15,000 roof reads reviews before they call, and Google ranks your Local Services Ads and Map Pack position partly on review count and recency. A roofer with 180 reviews at 4.9 stars beats a better roofer with 40 reviews almost every time. The reputation agent automatically requests reviews from completed jobs at the right moment, routes happy customers to Google, and flags problems before they become public one-star reviews. It is the cheapest growth lever in roofing and most companies ignore it.`,
      },
      {
        heading: 'How do I keep my pipeline full year-round instead of feast-or-famine?',
        body: `Roofing demand spikes after storms and in peak season, then goes quiet. The companies that stay profitable smooth that curve out. During high-demand windows the agents capture every lead fast and prioritize the highest-value jobs. During slow windows they shift budget toward repair and maintenance intent, financing offers, and reactivation of past quotes that never closed. The email and SMS agents follow up on every estimate that did not convert, because in roofing a "no" is often just a "not yet." A pipeline that runs all year is worth more than a great month followed by a dead one.`,
      },
      {
        heading: 'How fast do roofing companies see results?',
        body: `Google Local Services Ads and Search Ads can generate calls within the first week of going live, once the account is built and verified. Map Pack and local SEO improvements compound over two to four months as your Google Business Profile strengthens and reviews accumulate. Review generation starts moving immediately. Quote follow-up via email and SMS recovers revenue from existing leads in the first few weeks. Most roofers see meaningful new lead volume inside the first month and a stronger, more predictable pipeline by month three.`,
      },
    ],
    channels: [
      'Google Local Services Ads (pay-per-lead, Google Guaranteed badge)',
      'Google Search Ads for "roof repair" and "roof replacement" intent',
      'Local SEO, Google Business Profile, and Map Pack ranking',
      'Review generation across Google and Facebook',
      'Storm and insurance-restoration landing pages with fast lead routing',
      'Email and SMS follow-up on unconverted estimates',
      'Retargeting and Meta for financing offers and brand recall',
    ],
    painPoints: [
      'Paying $50 to $150 for shared leads that four other roofers also bought',
      'Feast-or-famine pipeline that dies between storms and peak season',
      'Losing the Map Pack and Local Services Ads to competitors with more reviews',
      'Leads going cold because nobody follows up fast enough',
      'No way to tell which marketing actually produced booked jobs',
      'Estimates that never close and never get a follow-up',
    ],
    integrations: ['Google Local Services Ads', 'Google Ads', 'Google Business Profile', 'GA4', 'CallRail', 'AccuLynx', 'JobNimbus', 'Jobber', 'Housecall Pro', 'CompanyCam', 'Meta Ads', 'Birdeye', 'Podium', 'Angi'],
    recommendedAgents: ['paid-search-agent', 'seo-agent', 'reputation-agent', 'cro-agent', 'sms-agent', 'email-agent', 'social-agent'],
    faqs: [
      {
        question: 'How much does roofing marketing cost per month?',
        answer: 'Traditional roofing marketing agencies charge $2,500 to $10,000 per month plus management fees on ad spend, often with long contracts. Frank Media is a flat $1,200 per employee per month, fully managed, with no markup on your media spend. Most roofers run a 3 to 4 employee stack covering paid search and Local Services Ads, local SEO, and reputation, landing between $3,600 and $4,800 per month all in. Your LSA and Google Ads budget sits on your own accounts and is billed by Google directly. No setup fees. No contracts.',
      },
      {
        question: 'How do Google Local Services Ads work for roofers?',
        answer: 'Local Services Ads sit at the very top of Google search results, above the regular ads, with a "Google Guaranteed" badge. You pay per lead rather than per click, and the lead is yours alone, not shared with competitors. Ranking depends on your review count, response rate, proximity, and Google Business Profile strength. The paid search agent manages your LSA budget, disputes invalid leads for credit, and optimizes your profile to lower cost per lead over time. For most roofers, LSA is the highest-ROI channel available.',
      },
      {
        question: 'Should roofing companies use Angi or HomeAdvisor?',
        answer: 'Shared-lead platforms like Angi and HomeAdvisor sell the same lead to multiple roofers, which forces you to compete on price and speed for a homeowner who is already overwhelmed with calls. They can fill gaps when you are slow, but they should never be your main channel because you do not own the relationship and margins are thin. Frank Media focuses on building lead sources you own, Local Services Ads, the Map Pack, and local SEO, so you depend on shared leads less every month.',
      },
      {
        question: 'How long does it take to rank for "roofer near me"?',
        answer: 'Paid channels like Local Services Ads and Google Search Ads can put you at the top within days. Organic Map Pack ranking for "roofer near me" typically takes two to four months of consistent work on your Google Business Profile, reviews, service-area pages, and local citations. The timeline depends heavily on how competitive your market is and how strong your review profile is. The free AI plan estimates a realistic timeline for your specific city.',
      },
      {
        question: 'Can Frank Media track which marketing actually produces roofing jobs?',
        answer: 'Yes, and this is where most roofing marketing falls apart. We connect call tracking through CallRail and your roofing CRM such as AccuLynx or JobNimbus, so every lead is tied back to the channel that produced it and followed through to whether it became a booked, closed job. You see cost per lead and cost per job by channel, not just clicks and impressions. That lets us shift budget toward what actually books revenue.',
      },
      {
        question: 'Does Frank Media handle storm and insurance restoration marketing?',
        answer: 'Yes. Storm and insurance-restoration work is time-sensitive, so we run dedicated landing pages and fast lead routing to capture demand in the hours after a storm when homeowners are actively searching. The agents adjust budgets to spike with weather events, prioritize affected zip codes, and follow up immediately because restoration leads go cold fast. We also keep a steady base of repair and replacement marketing running so you are not fully dependent on storm season.',
      },
      {
        question: 'Which agents should a roofing company start with?',
        answer: 'For most roofers the highest-leverage starting stack is the paid search agent for Local Services Ads and Google Ads, the reputation agent for review generation, and the SEO agent for Map Pack and local ranking. Add the CRO agent if your website is not converting the traffic you already get, and the SMS agent to follow up on estimates fast. The free AI plan recommends the exact starting stack based on your market and how you currently get leads.',
      },
    ],
  },
  {
    slug: 'kitchen-remodeling',
    name: 'Kitchen Remodeling Companies',
    shortName: 'Kitchen Remodeling',
    h1: 'Marketing for Kitchen Remodeling Companies',
    tagline: 'Fewer tire-kickers, more qualified homeowners ready to invest.',
    description: 'Frank Media runs the full marketing operation for kitchen and bath remodelers: Google Ads, local SEO, a portfolio that actually shows your work, review generation, and email nurture built for a months-long sales cycle. We focus on lead quality over lead volume, so your estimators spend time on homeowners who can afford the project. Fully managed AI employees, starting at $1,200 per month per employee.',
    color: '#B5893C',
    updated: '2026-05-21',
    tldr: [
      'Built for kitchen, bath, and whole-home remodeling companies',
      'Optimizes for lead quality, not just volume, so estimators stop chasing no-budget tire-kickers',
      'Builds a portfolio and review presence that wins bids against cheaper competitors',
      'Nurtures the long, months-long remodeling sales cycle with email and retargeting',
      'Starts at $1,200 per employee per month, fully managed by Frank Media. No contracts',
    ],
    sections: [
      {
        heading: 'How does marketing work for kitchen remodeling companies?',
        body: `Remodeling is the opposite of an impulse buy. A kitchen remodel is a $30,000 to $80,000 decision a homeowner researches for months, gets multiple bids on, and agonises over. So remodeling marketing is not about generating the most leads. It is about generating the right leads and staying in front of them through a long consideration window. Frank Media runs paid search and local SEO to capture homeowners actively researching, builds the visual portfolio and reviews that make you the trustworthy choice, and runs email and retargeting that keeps you top of mind until they are ready to commit. The agents work as one team so the message stays consistent from first click to signed contract.`,
      },
      {
        heading: 'How do I stop wasting time on tire-kicker leads with no budget?',
        body: `Nothing burns a remodeler out faster than driving across town to quote a $60,000 kitchen for someone with a $15,000 budget. The fix is qualifying earlier and marketing to the right homeowner in the first place. The agents tune your ad targeting and messaging toward higher-intent, higher-budget searches, build landing pages that pre-frame realistic investment ranges so unqualified leads self-select out, and add qualifying questions to your quote forms. Better-fit traffic in means fewer wasted consultations and a higher close rate on the ones you do take.`,
      },
      {
        heading: 'Which channels bring in the highest-quality remodeling leads?',
        body: `Google Search Ads capture homeowners actively searching "kitchen remodel" and "kitchen renovation cost" in your area, which is the highest-intent traffic available. Local SEO and your Google Business Profile compound into free, high-trust leads over time. Houzz and Instagram matter because remodeling is visual and homeowners browse for inspiration before they commit. Reviews on Google and Houzz decide who wins the bid. Email nurture keeps you alive through the long decision cycle. The strongest starting mix depends on your average project size and market, which the free audit maps out.`,
      },
      {
        heading: 'Why does my portfolio matter so much for remodeling marketing?',
        body: `Homeowners are buying a result they cannot see yet, so they judge you on the results you have already produced. A remodeler with stunning before-and-after galleries, organized by style and project type, closes more bids than an equally skilled competitor with three blurry phone photos. The content and social agents turn your completed projects into a portfolio that works across your website, Google Business Profile, Houzz, Instagram, and Pinterest. Strong visual proof shortens the sales cycle and justifies your pricing against cheaper bidders.`,
      },
      {
        heading: 'How do I market a sales cycle that takes months to close?',
        body: `Most remodeling leads do not buy on the first contact. They request a quote, compare bids, save for the project, and decide three to nine months later. If you have no follow-up system, those leads quietly go to whoever stayed in touch. The email agent runs an automated nurture sequence with design inspiration, financing options, and past project stories that keeps you top of mind without manual effort. Retargeting keeps your work in front of them as they browse. By the time they are ready, you are the obvious choice rather than a forgotten estimate.`,
      },
      {
        heading: 'How fast do remodeling companies see results?',
        body: `Google Ads can produce consultation requests within the first one to two weeks once campaigns are built and targeted. Lead quality improvements show up quickly as targeting and qualification tighten. Local SEO and portfolio content compound over three to six months. Review generation starts immediately. Because the remodeling sales cycle is long, the fullest picture of return shows up over a few months as nurtured leads convert into signed contracts, but most remodelers see better-qualified consultations within the first month.`,
      },
    ],
    channels: [
      'Google Search Ads for "kitchen remodel" and "renovation cost" intent',
      'Local SEO, Google Business Profile, and Map Pack ranking',
      'Houzz, Instagram, and Pinterest for visual inspiration and proof',
      'Portfolio and project-gallery content optimized for search',
      'Email nurture built for a months-long consideration cycle',
      'Review generation across Google and Houzz',
      'Retargeting design-consultation and financing offers',
    ],
    painPoints: [
      'Estimators wasting time quoting projects for homeowners with no real budget',
      'Long sales cycles where leads go cold with no follow-up system',
      'Beautiful work let down by a weak or disorganized online portfolio',
      'Losing bids to competitors with stronger reviews and Houzz presence',
      'Expensive Houzz and Angi leads that rarely convert',
      'Seasonal swings with no plan to smooth demand',
    ],
    integrations: ['Google Ads', 'Google Business Profile', 'GA4', 'Houzz', 'Meta Ads', 'Instagram', 'Pinterest', 'CallRail', 'Buildertrend', 'Jobber', 'CompanyCam', 'Birdeye', 'Podium', 'Angi'],
    recommendedAgents: ['paid-search-agent', 'seo-agent', 'social-agent', 'content-agent', 'reputation-agent', 'email-agent', 'cro-agent'],
    faqs: [
      {
        question: 'How much does kitchen remodeling marketing cost per month?',
        answer: 'Traditional remodeling marketing agencies charge $2,500 to $8,000 per month plus a percentage of ad spend. Frank Media is a flat $1,200 per employee per month, fully managed, with no markup on media. Most remodelers run a 3 to 5 employee stack covering paid search, local SEO, social and portfolio content, and reputation, landing between $3,600 and $6,000 per month all in. Your Google and Meta ad budget sits on your own accounts and is billed directly. No setup fees. No contracts.',
      },
      {
        question: 'What is the best way to get high-quality kitchen remodeling leads?',
        answer: 'High-intent Google Search Ads combined with a strong local SEO and Google Business Profile presence produce the best remodeling leads, because they capture homeowners actively researching the project in your area. Pairing that with a strong visual portfolio and a high review count makes you the trusted choice when they compare bids. The key is optimizing for lead quality and fit rather than raw volume, so your estimators spend time only on homeowners who can fund the project.',
      },
      {
        question: 'Should kitchen remodelers advertise on Houzz?',
        answer: 'Houzz can be valuable because homeowners use it specifically for remodeling inspiration and to find pros, so the intent is strong. The catch is that Houzz leads can be expensive and inconsistent, so it works best as one channel in a mix rather than your primary source. Frank Media keeps your Houzz profile and portfolio strong while building Google Ads, local SEO, and review channels you own, so you are never dependent on a single platform for leads.',
      },
      {
        question: 'How do I qualify remodeling leads before they waste my estimator time?',
        answer: 'We tune ad targeting and messaging toward higher-budget, higher-intent searches, build landing pages that set realistic investment expectations so unqualified homeowners self-select out, and add budget and timeline questions to your quote forms. The result is fewer consultations with people who were never going to buy, and a higher close rate on the consultations you do take. Qualifying earlier protects your most expensive resource, which is your estimator time.',
      },
      {
        question: 'How important are Instagram and Pinterest for a remodeling company?',
        answer: 'Very important, because remodeling is a visual purchase. Homeowners collect inspiration on Instagram and Pinterest for months before committing, and seeing your finished projects there builds trust and desire. The social and content agents turn your completed remodels into organized before-and-after galleries and posts across Instagram, Pinterest, and your Google Business Profile. Strong visual proof shortens the sales cycle and helps justify your pricing against cheaper competitors.',
      },
      {
        question: 'Can Frank Media nurture leads through a long remodeling sales cycle?',
        answer: 'Yes, and this is where most remodelers leave money on the table. The email agent runs an automated nurture sequence featuring design inspiration, financing options, and past project stories that keeps you top of mind for the three to nine months a homeowner often takes to decide. Retargeting keeps your work in front of them as they browse. When they are finally ready, you are the company they remember rather than a forgotten estimate.',
      },
      {
        question: 'How long until kitchen remodel marketing produces booked consultations?',
        answer: 'Google Ads typically produce consultation requests within the first one to two weeks once campaigns are live. Better-qualified leads show up quickly as targeting tightens. Because the remodeling decision takes months, the full return builds over a few months as nurtured leads convert into signed contracts. Most remodelers see more and better-fit consultations within the first month and a stronger signed-contract pipeline by month three or four.',
      },
    ],
  },
  {
    slug: 'pool-builders',
    name: 'Pool Builders',
    shortName: 'Pool Builders',
    h1: 'Marketing for Pool Builders',
    tagline: 'Stay booked this season and fill next season before it starts.',
    description: 'Frank Media runs the full marketing operation for inground pool builders: Google Ads, local SEO, visual social proof, financing-offer landing pages, and nurture that books next season while you are slammed this one. We focus on qualified high-ticket leads and smoothing the seasonal demand curve. Fully managed AI employees, starting at $1,200 per month per employee.',
    color: '#1E8FB0',
    updated: '2026-05-21',
    tldr: [
      'Built for inground and custom pool builders and outdoor-living contractors',
      'Manages seasonal demand so you book next season instead of going quiet',
      'Qualifies $50K to $150K+ leads before they reach your design consultation',
      'Turns finished builds into visual proof across Instagram, Google, and your site',
      'Starts at $1,200 per employee per month, fully managed by Frank Media. No contracts',
    ],
    sections: [
      {
        heading: 'How does marketing work for pool builders?',
        body: `Building pools is one of the highest-ticket home projects there is, often $50,000 to $150,000 or more, with a long sales cycle and a long build cycle on top of it. That changes the marketing job. You are not chasing volume, you are attracting qualified homeowners who can fund a major project, then guiding them through a months-long decision. Frank Media runs paid search and local SEO to capture homeowners actively researching, builds the visual proof and reviews that make a six-figure decision feel safe, and runs nurture that keeps you in front of leads through the long consideration window. Every agent works as one team so your pipeline stays full across the season swings.`,
      },
      {
        heading: 'How do I manage the seasonality of pool building?',
        body: `Pool demand floods in during spring and early summer, then drops off, and most builders ride that wave instead of smoothing it. The agents shift strategy with the season. During the peak surge they capture every qualified lead fast and prioritize the highest-value builds. As demand cools, they pivot budget toward next-season booking, financing offers, and reactivating earlier leads who were not ready. The goal is to flatten the curve so you are not slammed for two months and empty for six. A builder with a steady year-round pipeline runs a far healthier business than one living off a single busy season.`,
      },
      {
        heading: 'How do I book next season while I am slammed this season?',
        body: `The best time to fill next season is while demand is high and your work is visible. During peak season the email and SMS agents capture and nurture overflow leads who cannot be served until next year, rather than letting them disappear. Retargeting keeps your finished builds in front of homeowners who inquired but did not commit. Off-season campaigns target early planners with consultation and financing offers. By the time the next spring surge hits, you already have a backlog of qualified, nurtured leads instead of starting from zero.`,
      },
      {
        heading: 'How do I qualify high-ticket pool leads before the consultation?',
        body: `A $90,000 pool inquiry that comes in as "how much for a pool?" with no budget context wastes design and consultation time. The agents tune targeting toward homeowners with the intent and means for a major build, use landing pages that set realistic investment ranges so casual browsers self-select out, and add budget, timeline, and property questions to inquiry forms. The result is fewer consultations that go nowhere and more conversations with homeowners genuinely ready to invest in a custom build.`,
      },
      {
        heading: 'Why does visual proof matter so much for pool builders?',
        body: `A homeowner spending six figures on a backyard transformation is buying a dream they cannot see yet, so they judge you on the dreams you have already built. Stunning galleries of completed pools, organized by style and feature, close more business than an equally capable builder with a thin online presence. The social and content agents turn your finished builds into compelling visual proof across Instagram, Pinterest, your website, and Google Business Profile. Strong imagery builds desire, justifies premium pricing, and shortens the path from inquiry to signed contract.`,
      },
      {
        heading: 'How fast do pool builders see results?',
        body: `Google Ads can generate qualified inquiries within the first one to two weeks of launch once campaigns are built and targeted to your service area. Lead quality improves quickly as targeting and qualification tighten. Local SEO and visual content compound over three to six months. Review generation starts immediately. Because the pool sales and build cycle is long, the fullest return shows up over months as nurtured leads convert into booked builds, but most builders see better-qualified inquiries within the first month and a stronger forward pipeline by season's end.`,
      },
    ],
    channels: [
      'Google Search Ads for "inground pool builder" and "pool installation cost" intent',
      'Local SEO, Google Business Profile, and Map Pack ranking',
      'Instagram, Pinterest, and Meta for visual build proof and inspiration',
      'Financing-offer landing pages and conversion optimization',
      'Seasonal campaign management for peak capture and next-season booking',
      'Email and SMS nurture for the long sales cycle and overflow leads',
      'Review generation across Google and Facebook',
    ],
    painPoints: [
      'Demand floods in spring then dries up, leaving a feast-or-famine year',
      'Booked solid this season but no pipeline built for next season',
      'Six-figure inquiries arriving with no budget or qualification',
      'Strong builds with no visual marketing that shows them off',
      'Competing on price against lower-quality builders',
      'Overflow leads disappearing instead of being booked for next year',
    ],
    integrations: ['Google Ads', 'Google Business Profile', 'GA4', 'Meta Ads', 'Instagram', 'Pinterest', 'CallRail', 'Buildertrend', 'Jobber', 'CompanyCam', 'Birdeye', 'Podium', 'Angi'],
    recommendedAgents: ['paid-search-agent', 'seo-agent', 'social-agent', 'cro-agent', 'reputation-agent', 'email-agent', 'sms-agent'],
    faqs: [
      {
        question: 'How much does marketing for pool builders cost per month?',
        answer: 'Traditional home-services marketing agencies charge $2,500 to $10,000 per month plus a percentage of ad spend. Frank Media is a flat $1,200 per employee per month, fully managed, with no markup on media. Most pool builders run a 3 to 5 employee stack covering paid search, local SEO, visual social, conversion optimization, and reputation, landing between $3,600 and $6,000 per month all in. Your ad budget sits on your own accounts and is billed by the platforms directly. No setup fees. No contracts.',
      },
      {
        question: 'What is the best way to get inground pool leads?',
        answer: 'High-intent Google Search Ads targeting "inground pool builder" and "pool installation cost" in your service area produce the most qualified leads, because they capture homeowners actively planning a build. Pairing that with strong local SEO, a stunning visual portfolio, and a high review count makes a six-figure decision feel safe. Because pool building is high-ticket and seasonal, the focus is on qualified leads and a smooth year-round pipeline rather than raw volume.',
      },
      {
        question: 'How do I deal with the seasonality of pool building?',
        answer: 'The agents adjust strategy with the season. During the spring and summer surge they capture every qualified lead fast and prioritize the highest-value builds. As demand cools they shift budget toward next-season booking, financing offers, and reactivating earlier leads. Overflow leads during peak season are nurtured for next year rather than lost. The goal is to flatten the demand curve so you have a steady, predictable pipeline instead of a brutal feast-or-famine cycle.',
      },
      {
        question: 'How do I qualify pool leads so I am not quoting tire-kickers?',
        answer: 'We tune targeting toward homeowners with the intent and means for a major build, use landing pages that set realistic investment ranges so casual browsers self-select out, and add budget, timeline, and property questions to inquiry forms. The result is fewer design consultations that go nowhere and more conversations with homeowners genuinely ready to invest in a custom pool. Protecting your design and consultation time is critical when each lead can be worth six figures.',
      },
      {
        question: 'How important is Instagram for a pool building company?',
        answer: 'Extremely important, because a pool is an aspirational, highly visual purchase. Homeowners browse Instagram and Pinterest for backyard inspiration for months before committing, and seeing your finished builds there creates desire and trust. The social and content agents turn your completed pools into organized, beautiful galleries across Instagram, Pinterest, your website, and Google Business Profile. Strong visual proof builds demand, supports premium pricing, and shortens the path from inquiry to signed contract.',
      },
      {
        question: 'Can Frank Media keep my pipeline full for next season?',
        answer: 'Yes, and this is one of the biggest wins for pool builders. While you are slammed in peak season, the email and SMS agents capture and nurture overflow leads who cannot be served until next year, retargeting keeps your work in front of homeowners who inquired but did not commit, and off-season campaigns target early planners. By the time the next surge arrives you already have a backlog of qualified, nurtured leads rather than starting from zero.',
      },
      {
        question: 'How long until pool marketing produces booked builds?',
        answer: 'Google Ads can produce qualified inquiries within the first one to two weeks once campaigns are live and targeted. Lead quality improves quickly as targeting tightens. Because the pool sales and build cycle is long, the fullest return builds over months as nurtured leads convert into signed, scheduled builds. Most builders see better-qualified inquiries within the first month and a meaningfully stronger forward pipeline by the end of the season.',
      },
    ],
  },
]

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug)
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug)
}

// Display order across nav, hub, and recommendations — ranked by combined cluster MSV
// Industries not yet built are listed for ordering reference but won't render until added to `industries` above
export const INDUSTRY_DEMAND_ORDER: Record<string, number> = {
  'ecommerce': 1,            // ~30K cluster (ecommerce/Shopify/DTC marketing)
  'roofing': 2,              // niche spoke — high-intent, high-ticket local service
  'kitchen-remodeling': 3,   // niche spoke — high-ticket, long sales cycle
  'pool-builders': 4,        // niche spoke — very high-ticket, seasonal
  'home-services': 5,        // ~30K cluster (HVAC/roofing/plumber/contractor/electrician marketing)
  'healthcare': 6,           // ~15K cluster (healthcare/medical/hospital marketing)
  'real-estate': 7,          // ~12K (real estate/realtor marketing)
  'legal': 8,                // ~12K (law firm/legal/attorney marketing)
  'dental': 9,               // ~7K (dental/orthodontist marketing)
}

// Industries planned for the menu, in display order. Pages may not exist yet.
// Built niche pages appear first as live, clickable cards; the rest render as "coming soon".
export const PLANNED_INDUSTRIES: { slug: string; label: string }[] = [
  { slug: 'ecommerce', label: 'Ecommerce & DTC' },
  { slug: 'roofing', label: 'Roofing Companies' },
  { slug: 'kitchen-remodeling', label: 'Kitchen Remodeling' },
  { slug: 'pool-builders', label: 'Pool Builders' },
  { slug: 'home-services', label: 'Home Services & Trades' },
  { slug: 'healthcare', label: 'Healthcare & Medical' },
  { slug: 'real-estate', label: 'Real Estate' },
  { slug: 'legal', label: 'Law Firms & Legal' },
  { slug: 'dental', label: 'Dental & Orthodontics' },
]
