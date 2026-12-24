export type Service = {
  slug: string
  name: string
  short: string
  intro: string
  benefits: string[]
  problems: string[]
  included: string[]
  faqs: { q: string; a: string }[]
  related: string[]
  portfolioCategory: string
  whatsapp: string
}

export const services: Service[] = [
  {
    slug: 'online-marketing',
    name: 'Online Marketing',
    short:
      'Digital strategies designed to improve online visibility, customer engagement and business growth.',
    intro:
      'We map where your customers spend their attention online and build a connected plan across search, social, content and email so every channel pushes in the same direction.',
    benefits: [
      'One joined-up plan instead of scattered activity',
      'Clear goals tied to enquiries and sales',
      'Monthly reporting in plain language',
    ],
    problems: [
      'Your business is hard to find online',
      'You post and advertise but cannot see what works',
      'Competitors appear everywhere your customers look',
    ],
    included: [
      'Market and competitor research',
      'Channel strategy and media planning',
      'Content and campaign calendar',
      'Email and remarketing setup',
      'Analytics and conversion tracking',
      'Monthly performance review',
    ],
    faqs: [
      {
        q: 'How soon will I see results from online marketing?',
        a: 'Paid channels can generate traffic within days, while organic channels like SEO and content usually build over several months. We set realistic milestones during the strategy phase.',
      },
      {
        q: 'Do I need a big budget to start?',
        a: 'No. We shape the plan around the budget you are comfortable with and prioritise the channels most likely to bring results for your business first.',
      },
    ],
    related: ['online-advertising', 'seo-marketing', 'social-media-marketing'],
    portfolioCategory: 'Advertising',
    whatsapp:
      'Hello Digiventra! I would like to discuss an online marketing plan for my business.',
  },
  {
    slug: 'online-advertising',
    name: 'Online Advertising',
    short: 'Paid advertising campaigns across relevant digital platforms.',
    intro:
      'We plan, build and manage paid campaigns on Google, Meta and other relevant platforms, with tracking in place from day one so every rupee is accountable.',
    benefits: [
      'Reach ready-to-buy customers quickly',
      'Precise audience and location targeting',
      'Budget control with transparent reporting',
    ],
    problems: [
      'Ad spend that does not turn into enquiries',
      'No conversion tracking on existing campaigns',
      'Ads that look generic and get ignored',
    ],
    included: [
      'Google Search and Display campaigns',
      'Meta (Facebook and Instagram) ads',
      'Audience research and targeting',
      'Ad creative and copywriting',
      'Landing page recommendations',
      'A/B testing and bid optimisation',
    ],
    faqs: [
      {
        q: 'Is the ad budget included in your fee?',
        a: 'No. Ad spend is paid directly to the platform, and our management fee is quoted separately so you always know where your money goes.',
      },
      {
        q: 'Which platform is right for my business?',
        a: 'It depends on how your customers search and buy. We recommend platforms after understanding your audience, offer and goals.',
      },
    ],
    related: ['online-marketing', 'social-media-marketing', 'website-development'],
    portfolioCategory: 'Advertising',
    whatsapp:
      'Hello Digiventra! I would like to discuss running online ads for my business.',
  },
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    short:
      'Social media strategy, content planning, creative production, account management and audience engagement.',
    intro:
      'We give your brand a consistent, recognisable voice on social media with planned content, scroll-stopping creatives and active community management.',
    benefits: [
      'A consistent brand presence every week',
      'Creative that reflects your brand quality',
      'More conversations with potential customers',
    ],
    problems: [
      'Irregular posting with no clear plan',
      'Content that looks different every time',
      'Followers that never turn into customers',
    ],
    included: [
      'Social media strategy and content pillars',
      'Monthly content calendar',
      'Post, carousel and reel creatives',
      'Captions and hashtag research',
      'Account management and engagement',
      'Monthly insights report',
    ],
    faqs: [
      {
        q: 'Which platforms do you manage?',
        a: 'Primarily Instagram, Facebook, LinkedIn and YouTube. We recommend focusing on the platforms where your audience is most active.',
      },
      {
        q: 'Do you shoot photos and videos?',
        a: 'We plan and produce creatives and can coordinate shoots when needed. Shoot logistics are scoped separately per project.',
      },
    ],
    related: ['influencer-marketing', 'online-advertising', 'talent-management'],
    portfolioCategory: 'Social Media Marketing',
    whatsapp:
      'Hello Digiventra! I would like to discuss social media marketing for my business.',
  },
  {
    slug: 'seo-marketing',
    name: 'SEO Marketing',
    short:
      'Technical SEO, on-page optimisation, keyword research, content optimisation and local SEO.',
    intro:
      'We make your website easier for search engines to understand and for customers to choose, from technical fixes to content and local search visibility.',
    benefits: [
      'Sustainable traffic that does not stop when ads stop',
      'Better visibility in local search and Maps',
      'Content that answers real customer questions',
    ],
    problems: [
      'Your website does not appear for important searches',
      'Slow pages and technical errors',
      'An incomplete Google Business Profile',
    ],
    included: [
      'Technical SEO audit and fixes',
      'Keyword research and mapping',
      'On-page optimisation',
      'Content planning and optimisation',
      'Local SEO and Google Business Profile',
      'Monthly ranking and traffic report',
    ],
    faqs: [
      {
        q: 'Can you guarantee first position on Google?',
        a: 'No honest agency can guarantee rankings. We follow search engine guidelines and focus on steady, measurable improvements in visibility and enquiries.',
      },
      {
        q: 'How long does SEO take?',
        a: 'Most businesses start seeing meaningful movement in three to six months, depending on competition and the starting condition of the website.',
      },
    ],
    related: ['website-development', 'online-marketing', 'online-advertising'],
    portfolioCategory: 'SEO',
    whatsapp: 'Hello Digiventra! I would like to discuss SEO for my website.',
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    short:
      'Modern, responsive, fast and SEO-friendly business websites, landing pages and web applications.',
    intro:
      'We design and build websites that load fast, look premium on every screen and are structured to turn visitors into enquiries.',
    benefits: [
      'A website that builds trust in seconds',
      'Fast, mobile-first and search-friendly',
      'Easy to update as your business grows',
    ],
    problems: [
      'An outdated website that hurts credibility',
      'Slow pages and poor mobile experience',
      'Visitors that leave without contacting you',
    ],
    included: [
      'UX planning and custom UI design',
      'Responsive development',
      'On-page SEO foundations',
      'Contact forms and WhatsApp integration',
      'Analytics and conversion tracking',
      'Launch support and handover',
    ],
    faqs: [
      {
        q: 'Will I be able to update the website myself?',
        a: 'Yes. Where needed we set up a simple content editor so you can update blog posts, projects and key content without code.',
      },
      {
        q: 'Do you provide hosting and domain setup?',
        a: 'We can guide you through domain and hosting setup and deploy the website on a modern, secure platform.',
      },
    ],
    related: ['seo-marketing', 'online-advertising', 'online-marketing'],
    portfolioCategory: 'Website Development',
    whatsapp: 'Hello Digiventra! I would like to discuss a new website for my business.',
  },
  {
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    short:
      'Influencer discovery, collaboration planning, campaign execution and performance measurement.',
    intro:
      'We connect your brand with creators whose audiences match your customers, and manage the collaboration from brief to reporting.',
    benefits: [
      'Borrowed trust from creators people follow',
      'Authentic content you can reuse',
      'Campaigns measured beyond vanity metrics',
    ],
    problems: [
      'Not knowing which creators fit your brand',
      'Collaborations without clear deliverables',
      'No way to measure campaign impact',
    ],
    included: [
      'Creator discovery and vetting',
      'Campaign concept and brief',
      'Outreach and negotiation',
      'Content approval workflow',
      'Campaign coordination',
      'Performance report',
    ],
    faqs: [
      {
        q: 'Do you work with small creators?',
        a: 'Yes. Micro and nano creators often have highly engaged local audiences and can be very effective for growing businesses.',
      },
      {
        q: 'Who pays the influencer?',
        a: 'Creator fees are agreed per campaign and shared transparently before anything is confirmed.',
      },
    ],
    related: ['talent-management', 'social-media-marketing', 'online-advertising'],
    portfolioCategory: 'Influencer Campaigns',
    whatsapp:
      'Hello Digiventra! I would like to discuss an influencer marketing campaign.',
  },
  {
    slug: 'talent-management',
    name: 'Talent Management',
    short:
      'Talent discovery, creator coordination, brand collaborations and professional management.',
    intro:
      'We help creators and talent build a professional presence, find the right brand partnerships and manage collaborations with clarity.',
    benefits: [
      'More time to create, less time negotiating',
      'Brand partnerships that fit your audience',
      'Professional handling of briefs and timelines',
    ],
    problems: [
      'Inconsistent brand collaboration offers',
      'Unclear contracts and deliverables',
      'No long-term growth plan for your profile',
    ],
    included: [
      'Profile and positioning review',
      'Media kit preparation',
      'Brand collaboration sourcing',
      'Negotiation and coordination',
      'Content and posting schedule',
      'Growth planning',
    ],
    faqs: [
      {
        q: 'Who is talent management for?',
        a: 'Creators, influencers and personalities who want professional support with brand collaborations and growth.',
      },
      {
        q: 'How do you work with brands and talent together?',
        a: 'We act as a coordinator, making sure both sides agree on deliverables, timelines and expectations before work begins.',
      },
    ],
    related: ['influencer-marketing', 'social-media-marketing', 'online-marketing'],
    portfolioCategory: 'Influencer Campaigns',
    whatsapp: 'Hello Digiventra! I would like to know more about talent management.',
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

export const processSteps = [
  {
    name: 'Discover',
    text: 'Understand the business, goals, target audience and challenges.',
  },
  { name: 'Strategize', text: 'Create a customised digital strategy.' },
  { name: 'Create', text: 'Design, develop and execute the required solutions.' },
  { name: 'Launch', text: 'Deploy campaigns, websites and digital assets.' },
  { name: 'Optimize', text: 'Analyse performance and continuously improve.' },
]

export const budgetOptions = [
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  'Above ₹3,00,000',
  'Not sure yet',
] as const

export const contactMethods = ['WhatsApp', 'Phone call', 'Email'] as const
