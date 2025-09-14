import { SlideType } from '@/types';

export interface SlideTemplateConfig {
  type: SlideType;
  title: string;
  order: number;
  description: string;
  prompts: string[];
  examples: string[];
  bestPractices: string[];
  characterLimits: {
    headline: number;
    subheadline?: number;
    bullets?: number;
    paragraph?: number;
  };
}

export const CLASSIC_TEMPLATE: SlideTemplateConfig[] = [
  {
    type: SlideType.TITLE,
    title: 'Title Slide',
    order: 0,
    description: 'Introduce your company with a memorable tagline',
    prompts: [
      'What is your company name?',
      'What is your tagline or mission statement?',
      'What problem do you solve in one sentence?'
    ],
    examples: [
      'Uber: Push a button, get a ride',
      'Airbnb: Book rooms with locals, rather than hotels',
      'WeWork: Space as a Service'
    ],
    bestPractices: [
      'Keep it simple and memorable',
      'Avoid jargon and buzzwords',
      'Make it instantly understandable'
    ],
    characterLimits: {
      headline: 50,
      subheadline: 100
    }
  },
  {
    type: SlideType.PROBLEM,
    title: 'Problem',
    order: 1,
    description: 'Define the problem you\'re solving',
    prompts: [
      'What specific problem are you solving?',
      'Who experiences this problem?',
      'How big is this problem?',
      'What are the current solutions and why do they fall short?'
    ],
    examples: [
      'Booking travel online is complex and time-consuming',
      '40% of food produced globally is wasted',
      'Small businesses struggle to manage inventory efficiently'
    ],
    bestPractices: [
      'Use data to quantify the problem',
      'Make it relatable to your audience',
      'Focus on one core problem',
      'Show the pain points clearly'
    ],
    characterLimits: {
      headline: 80,
      bullets: 50,
      paragraph: 200
    }
  },
  {
    type: SlideType.SOLUTION,
    title: 'Solution',
    order: 2,
    description: 'Present your unique solution',
    prompts: [
      'How does your product/service solve the problem?',
      'What makes your solution unique?',
      'What are the key features?',
      'Why is now the right time for this solution?'
    ],
    examples: [
      'AI-powered inventory management that predicts demand',
      'Peer-to-peer car sharing platform',
      'One-click deployment for web applications'
    ],
    bestPractices: [
      'Focus on benefits, not just features',
      'Show how you\'re 10x better',
      'Keep technical details minimal',
      'Use visuals if possible'
    ],
    characterLimits: {
      headline: 80,
      bullets: 50,
      paragraph: 200
    }
  },
  {
    type: SlideType.MARKET,
    title: 'Market Opportunity',
    order: 3,
    description: 'Show the size and growth of your market',
    prompts: [
      'What is your Total Addressable Market (TAM)?',
      'What is your Serviceable Addressable Market (SAM)?',
      'What is your Serviceable Obtainable Market (SOM)?',
      'What is the market growth rate?'
    ],
    examples: [
      'TAM: $50B global cloud computing market',
      'SAM: $5B SMB segment growing 30% YoY',
      'SOM: $500M in first 5 years'
    ],
    bestPractices: [
      'Use credible sources for data',
      'Show bottom-up market sizing',
      'Demonstrate growth potential',
      'Be realistic about your SOM'
    ],
    characterLimits: {
      headline: 80,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.PRODUCT,
    title: 'Product',
    order: 4,
    description: 'Showcase your product and how it works',
    prompts: [
      'What does your product look like?',
      'How does it work?',
      'What are the key features?',
      'What is the user experience?'
    ],
    examples: [
      'Mobile app with intuitive interface',
      'B2B SaaS platform with API integrations',
      'Hardware device with companion app'
    ],
    bestPractices: [
      'Use screenshots or mockups',
      'Focus on user benefits',
      'Highlight unique features',
      'Keep it visual'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.BUSINESS_MODEL,
    title: 'Business Model',
    order: 5,
    description: 'Explain how you make money',
    prompts: [
      'What is your revenue model?',
      'What is your pricing strategy?',
      'What are your unit economics?',
      'What is your customer acquisition cost?'
    ],
    examples: [
      'SaaS: $99/month per user',
      'Transaction fee: 2.5% per transaction',
      'Freemium with 10% conversion to paid'
    ],
    bestPractices: [
      'Show clear path to profitability',
      'Include key metrics',
      'Compare to successful companies',
      'Be specific about pricing'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.GO_TO_MARKET,
    title: 'Go-to-Market Strategy',
    order: 6,
    description: 'Show how you\'ll acquire customers',
    prompts: [
      'Who are your target customers?',
      'What are your distribution channels?',
      'What is your sales strategy?',
      'What is your marketing strategy?'
    ],
    examples: [
      'Direct sales to enterprise',
      'Self-serve for SMBs',
      'Partner channel strategy'
    ],
    bestPractices: [
      'Be specific about channels',
      'Show customer acquisition costs',
      'Include early traction if any',
      'Focus on scalable strategies'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.COMPETITION,
    title: 'Competition',
    order: 7,
    description: 'Show your competitive advantage',
    prompts: [
      'Who are your main competitors?',
      'What is your competitive advantage?',
      'How are you different/better?',
      'What are your barriers to entry?'
    ],
    examples: [
      '10x faster than competitors',
      'Patent-pending technology',
      'Network effects create moat'
    ],
    bestPractices: [
      'Be honest about competition',
      'Show clear differentiation',
      'Use comparison matrix',
      'Highlight your unique position'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.TEAM,
    title: 'Team',
    order: 8,
    description: 'Introduce your founding team',
    prompts: [
      'Who are the founders and key team members?',
      'What is their relevant experience?',
      'What unique expertise do they bring?',
      'Who are your advisors?'
    ],
    examples: [
      'CEO: 10 years at Google, ML expertise',
      'CTO: Founded 2 successful startups',
      'Advisor: Former VP at Target Company'
    ],
    bestPractices: [
      'Highlight relevant experience',
      'Show domain expertise',
      'Include key advisors',
      'Keep it concise'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 100
    }
  },
  {
    type: SlideType.ASK,
    title: 'The Ask',
    order: 9,
    description: 'State your funding needs and use of funds',
    prompts: [
      'How much are you raising?',
      'What will you use the funds for?',
      'What milestones will you achieve?',
      'What is your timeline?'
    ],
    examples: [
      'Raising $2M Seed Round',
      '40% Product Development, 30% Sales, 30% Marketing',
      'Reach 100 customers and $1M ARR in 12 months'
    ],
    bestPractices: [
      'Be specific about amount',
      'Show clear use of funds',
      'Include key milestones',
      'Demonstrate ROI potential'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 150
    }
  }
];

export const SEQUOIA_TEMPLATE: SlideTemplateConfig[] = [
  {
    type: SlideType.TITLE,
    title: 'Company Purpose',
    order: 0,
    description: 'Define your company\'s mission and vision',
    prompts: [
      'What is your company\'s purpose?',
      'What change do you want to create in the world?',
      'What is your bold vision statement?'
    ],
    examples: [
      'Google: Organize the world\'s information',
      'Tesla: Accelerate the world\'s transition to sustainable energy',
      'Stripe: Increase the GDP of the internet'
    ],
    bestPractices: [
      'Think big and bold',
      'Focus on impact, not features',
      'Make it inspirational'
    ],
    characterLimits: {
      headline: 60,
      subheadline: 120
    }
  },
  {
    type: SlideType.PROBLEM,
    title: 'Problem',
    order: 1,
    description: 'Identify a large, painful problem',
    prompts: [
      'What massive problem are you solving?',
      'How do you know this problem exists?',
      'Why hasn\'t this been solved before?'
    ],
    examples: [
      'Enterprise software is still stuck in the 1990s',
      'Climate change requires immediate action at scale',
      'Healthcare costs are spiraling out of control'
    ],
    bestPractices: [
      'Focus on large, urgent problems',
      'Use compelling data and stories',
      'Show why now is the right time'
    ],
    characterLimits: {
      headline: 80,
      bullets: 60,
      paragraph: 200
    }
  },
  {
    type: SlideType.SOLUTION,
    title: 'Solution',
    order: 2,
    description: 'Present your breakthrough solution',
    prompts: [
      'What is your unique insight?',
      'How does your solution work?',
      'What makes it 10x better?'
    ],
    examples: [
      'AI-native approach that learns from every interaction',
      'First platform to unify all data sources in real-time',
      'Revolutionary manufacturing process that cuts costs by 90%'
    ],
    bestPractices: [
      'Lead with your unique insight',
      'Show the breakthrough moment',
      'Demonstrate clear superiority'
    ],
    characterLimits: {
      headline: 80,
      bullets: 60,
      paragraph: 200
    }
  },
  {
    type: SlideType.MARKET,
    title: 'Market Size',
    order: 3,
    description: 'Show a large, growing market opportunity',
    prompts: [
      'How big is the total addressable market?',
      'What is the market growth rate?',
      'What trends are driving growth?'
    ],
    examples: [
      '$150B market growing 25% annually',
      'Driven by cloud adoption and AI revolution',
      'Early adopters seeing 300% ROI'
    ],
    bestPractices: [
      'Use multiple data sources',
      'Show market expansion drivers',
      'Demonstrate urgency and timing'
    ],
    characterLimits: {
      headline: 80,
      bullets: 70,
      paragraph: 150
    }
  },
  {
    type: SlideType.PRODUCT,
    title: 'Product',
    order: 4,
    description: 'Demonstrate product-market fit',
    prompts: [
      'What does your product do?',
      'How do customers use it?',
      'What results do they see?'
    ],
    examples: [
      'Enterprise dashboard that reduces decision time by 80%',
      'Mobile app that increases user engagement 5x',
      'API platform that cuts integration time from months to hours'
    ],
    bestPractices: [
      'Show actual product usage',
      'Focus on customer outcomes',
      'Include compelling metrics'
    ],
    characterLimits: {
      headline: 70,
      bullets: 60,
      paragraph: 180
    }
  },
  {
    type: SlideType.BUSINESS_MODEL,
    title: 'Business Model',
    order: 5,
    description: 'Explain your path to profitability',
    prompts: [
      'How do you make money?',
      'What are your unit economics?',
      'What is your path to $100M revenue?'
    ],
    examples: [
      'SaaS model: $50K ACV, 95% gross margins',
      'Marketplace: 3% take rate, 40% contribution margin',
      'Usage-based: $0.10 per API call, expanding with customer success'
    ],
    bestPractices: [
      'Show strong unit economics',
      'Demonstrate scalability',
      'Include comparable benchmarks'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.TRACTION,
    title: 'Traction',
    order: 6,
    description: 'Prove strong product-market fit with data',
    prompts: [
      'What traction metrics do you have?',
      'How fast are you growing?',
      'What do customers say?'
    ],
    examples: [
      '300% revenue growth, 150% net revenue retention',
      '50+ enterprise customers, $2M ARR',
      'NPS score of 70+, 95% customer satisfaction'
    ],
    bestPractices: [
      'Show consistent growth trends',
      'Include leading indicators',
      'Highlight customer satisfaction'
    ],
    characterLimits: {
      headline: 60,
      bullets: 70,
      paragraph: 150
    }
  },
  {
    type: SlideType.COMPETITION,
    title: 'Competition',
    order: 7,
    description: 'Show your sustainable competitive advantage',
    prompts: [
      'Who are your competitors?',
      'What is your moat?',
      'How do you win long-term?'
    ],
    examples: [
      'Network effects: more users = better product',
      'Proprietary data: 10 years of training data',
      'Brand and ecosystem: developers choose our platform'
    ],
    bestPractices: [
      'Acknowledge strong competitors',
      'Show sustainable advantages',
      'Demonstrate defensibility'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.TEAM,
    title: 'Team',
    order: 8,
    description: 'Show why you\'re the right team to win',
    prompts: [
      'Why are you uniquely qualified?',
      'What relevant experience do you have?',
      'Who are your key advisors?'
    ],
    examples: [
      'CEO: 15 years building enterprise software at Salesforce',
      'CTO: Led engineering at unicorn startup, PhD in AI',
      'Advisors: Former executives from Google, Microsoft, Oracle'
    ],
    bestPractices: [
      'Show relevant domain expertise',
      'Highlight previous success',
      'Include strong advisors and investors'
    ],
    characterLimits: {
      headline: 60,
      bullets: 80,
      paragraph: 120
    }
  },
  {
    type: SlideType.FINANCIALS,
    title: 'Financials',
    order: 9,
    description: 'Show your path to significant returns',
    prompts: [
      'What are your financial projections?',
      'When will you be profitable?',
      'What returns can investors expect?'
    ],
    examples: [
      'Path to $100M revenue in 5 years',
      'Profitable by Year 3 with 25% EBITDA margins',
      '10x+ returns based on comparable exits'
    ],
    bestPractices: [
      'Show aggressive but achievable growth',
      'Include path to profitability',
      'Reference comparable company exits'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.ASK,
    title: 'The Ask',
    order: 10,
    description: 'Make a clear ask with specific use of funds',
    prompts: [
      'How much are you raising?',
      'What will you achieve with this funding?',
      'What milestones will you hit?'
    ],
    examples: [
      'Raising $25M Series A to scale go-to-market',
      '60% sales & marketing, 30% R&D, 10% operations',
      'Achieve $50M ARR and expand to Europe'
    ],
    bestPractices: [
      'Be specific about amount and use',
      'Show clear ROI on investment',
      'Include concrete milestones'
    ],
    characterLimits: {
      headline: 60,
      bullets: 70,
      paragraph: 150
    }
  }
];

export const YC_TEMPLATE: SlideTemplateConfig[] = [
  {
    type: SlideType.TITLE,
    title: 'Company',
    order: 0,
    description: 'Simple company intro with tagline',
    prompts: [
      'What is your company name?',
      'What do you do in one sentence?',
      'What is your memorable tagline?'
    ],
    examples: [
      'Airbnb: Book rooms with locals, rather than hotels',
      'Stripe: Seven lines of code that can handle anything',
      'Dropbox: Your stuff, anywhere'
    ],
    bestPractices: [
      'Keep it dead simple',
      'Focus on the core value prop',
      'Make it memorable'
    ],
    characterLimits: {
      headline: 50,
      subheadline: 100
    }
  },
  {
    type: SlideType.PROBLEM,
    title: 'Problem',
    order: 1,
    description: 'Define the problem you\'re solving',
    prompts: [
      'What problem are you solving?',
      'How do people solve this today?',
      'Why is the current solution broken?'
    ],
    examples: [
      'Small businesses can\'t afford enterprise software',
      '73% of people abandon online purchases due to complicated checkout',
      'Developers spend 40% of their time on boilerplate code'
    ],
    bestPractices: [
      'Make it relatable and urgent',
      'Show the pain clearly',
      'Use simple language'
    ],
    characterLimits: {
      headline: 70,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.SOLUTION,
    title: 'Solution',
    order: 2,
    description: 'Show your solution',
    prompts: [
      'How do you solve this problem?',
      'What is your product?',
      'Why is your approach better?'
    ],
    examples: [
      'Mobile app that lets you split bills in seconds',
      'API that adds payments to any app in 10 minutes',
      'Platform that automates 90% of customer support'
    ],
    bestPractices: [
      'Show, don\'t just tell',
      'Focus on benefits',
      'Keep it simple'
    ],
    characterLimits: {
      headline: 70,
      bullets: 50,
      paragraph: 150
    }
  },
  {
    type: SlideType.TRACTION,
    title: 'Traction',
    order: 3,
    description: 'Show your growth and momentum',
    prompts: [
      'What traction do you have?',
      'How fast are you growing?',
      'What do the numbers show?'
    ],
    examples: [
      '10x revenue growth in 12 months',
      '50,000 active users, growing 20% monthly',
      '$100K MRR with 95% customer retention'
    ],
    bestPractices: [
      'Show consistent growth',
      'Use concrete numbers',
      'Highlight key metrics'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 120
    }
  },
  {
    type: SlideType.MARKET,
    title: 'Market Size',
    order: 4,
    description: 'Show the market opportunity',
    prompts: [
      'How big is your market?',
      'Is it growing?',
      'What\'s your opportunity?'
    ],
    examples: [
      '$50B market growing 15% annually',
      '100M potential customers in US alone',
      'Market expanding due to remote work trends'
    ],
    bestPractices: [
      'Use credible sources',
      'Show growth trends',
      'Be realistic but optimistic'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 120
    }
  },
  {
    type: SlideType.BUSINESS_MODEL,
    title: 'Business Model',
    order: 5,
    description: 'Explain how you make money',
    prompts: [
      'How do you make money?',
      'What do you charge?',
      'What are your margins?'
    ],
    examples: [
      'Subscription: $29/month per user',
      'Transaction fee: 2.9% + 30¢ per payment',
      'Freemium: 5% convert to $99/month plans'
    ],
    bestPractices: [
      'Keep it simple',
      'Show proven models',
      'Include unit economics'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 120
    }
  },
  {
    type: SlideType.COMPETITION,
    title: 'Competition',
    order: 6,
    description: 'Show your competitive advantage',
    prompts: [
      'Who else is solving this?',
      'Why are you different?',
      'What\'s your advantage?'
    ],
    examples: [
      '10x faster than existing solutions',
      'Only mobile-first solution in market',
      'Built by domain experts with 20 years experience'
    ],
    bestPractices: [
      'Be honest about competition',
      'Show clear differentiation',
      'Focus on key advantages'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 120
    }
  },
  {
    type: SlideType.PRODUCT,
    title: 'Product',
    order: 7,
    description: 'Demo your product',
    prompts: [
      'What does your product look like?',
      'How does it work?',
      'What can it do?'
    ],
    examples: [
      'Screenshot of main dashboard',
      '3-step user flow demonstration',
      'Key features that solve the problem'
    ],
    bestPractices: [
      'Show actual product',
      'Keep demo short and focused',
      'Highlight key benefits'
    ],
    characterLimits: {
      headline: 50,
      bullets: 40,
      paragraph: 100
    }
  },
  {
    type: SlideType.TEAM,
    title: 'Team',
    order: 8,
    description: 'Introduce the founding team',
    prompts: [
      'Who are the founders?',
      'What\'s your relevant experience?',
      'Why are you the right team?'
    ],
    examples: [
      'CEO: Former PM at Google, Stanford CS',
      'CTO: 10 years at Facebook, built systems for 1B users',
      'CMO: Grew 3 startups from 0 to $10M revenue'
    ],
    bestPractices: [
      'Show relevant experience',
      'Keep it concise',
      'Highlight key achievements'
    ],
    characterLimits: {
      headline: 50,
      bullets: 60,
      paragraph: 100
    }
  },
  {
    type: SlideType.FINANCIALS,
    title: 'Financials',
    order: 9,
    description: 'Show your financial projections',
    prompts: [
      'What are your projections?',
      'When will you be profitable?',
      'What are your key assumptions?'
    ],
    examples: [
      'Path to $10M ARR in 3 years',
      'Unit economics: $50 CAC, $200 LTV',
      'Break-even in 18 months'
    ],
    bestPractices: [
      'Be realistic',
      'Show key metrics',
      'Include assumptions'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 120
    }
  },
  {
    type: SlideType.ASK,
    title: 'Ask',
    order: 10,
    description: 'What you\'re raising and why',
    prompts: [
      'How much are you raising?',
      'What will you use it for?',
      'What will you achieve?'
    ],
    examples: [
      'Raising $2M seed round',
      '70% engineering, 30% go-to-market',
      'Reach $1M ARR and launch enterprise features'
    ],
    bestPractices: [
      'Be specific about amount',
      'Show clear use of funds',
      'Set concrete milestones'
    ],
    characterLimits: {
      headline: 50,
      bullets: 60,
      paragraph: 120
    }
  }
];

export const FIVE_HUNDRED_TEMPLATE: SlideTemplateConfig[] = [
  {
    type: SlideType.TITLE,
    title: 'Problem/Solution Fit',
    order: 0,
    description: 'Show clear problem-solution alignment',
    prompts: [
      'What painful problem are you solving?',
      'How does your solution address this pain?',
      'Why now? What has changed?'
    ],
    examples: [
      'Small businesses lose $10k/year to manual inventory',
      'Our AI automates inventory in real-time',
      'Recent advances in computer vision make this possible'
    ],
    bestPractices: [
      'Lead with customer pain',
      'Show clear causation',
      'Demonstrate timing advantage'
    ],
    characterLimits: {
      headline: 60,
      bullets: 55,
      paragraph: 140
    }
  },
  {
    type: SlideType.MARKET,
    title: 'Market Size',
    order: 1,
    description: 'Validate market opportunity with distribution strategy',
    prompts: [
      'What is your Total Addressable Market?',
      'What is your realistic market penetration?',
      'How will you reach your target customers?'
    ],
    examples: [
      '$50B global inventory management market',
      'Targeting 2% of 500k small retailers = $2B SAM',
      'Direct sales + channel partnerships + inbound marketing'
    ],
    bestPractices: [
      'Bottom-up market sizing',
      'Focus on addressable segments',
      'Connect market to distribution'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.PRODUCT,
    title: 'Product',
    order: 2,
    description: 'Demonstrate product-market fit and user experience',
    prompts: [
      'What does your product do?',
      'How do users interact with it?',
      'What makes the experience magical?'
    ],
    examples: [
      'Mobile app that scans shelves and predicts stock-outs',
      'One-tap ordering directly to suppliers',
      '90% accuracy with 2-second scan time'
    ],
    bestPractices: [
      'Show, don\'t just tell',
      'Focus on user workflow',
      'Highlight key differentiators'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 140
    }
  },
  {
    type: SlideType.BUSINESS_MODEL,
    title: 'Business Model',
    order: 3,
    description: 'Show how you make money with unit economics',
    prompts: [
      'How do you make money?',
      'What are your unit economics?',
      'What is your path to profitability?'
    ],
    examples: [
      'SaaS: $99/month per store + 2% transaction fee',
      'LTV: $4,800, CAC: $800, Payback: 8 months',
      'Break-even at 2,000 customers (18 months)'
    ],
    bestPractices: [
      'Show multiple revenue streams',
      'Include concrete numbers',
      'Demonstrate scalability'
    ],
    characterLimits: {
      headline: 60,
      bullets: 65,
      paragraph: 150
    }
  },
  {
    type: SlideType.TRACTION,
    title: 'Traction',
    order: 4,
    description: 'Prove momentum with key metrics',
    prompts: [
      'What traction do you have?',
      'What are your key growth metrics?',
      'What major milestones have you hit?'
    ],
    examples: [
      '150 paying customers, $180k ARR',
      '40% month-over-month growth',
      'Pilot with 3 major retail chains'
    ],
    bestPractices: [
      'Focus on revenue metrics',
      'Show consistent growth',
      'Include customer validation'
    ],
    characterLimits: {
      headline: 60,
      bullets: 50,
      paragraph: 140
    }
  },
  {
    type: SlideType.GO_TO_MARKET,
    title: 'Customer Acquisition',
    order: 5,
    description: 'Show scalable customer acquisition strategy',
    prompts: [
      'How do you acquire customers?',
      'What is your customer acquisition cost?',
      'Which channels are most effective?'
    ],
    examples: [
      'Inbound: Content marketing + SEO',
      'Outbound: Inside sales + partnerships',
      'CAC: $800 with 6-month payback'
    ],
    bestPractices: [
      'Show multiple acquisition channels',
      'Include specific metrics',
      'Prove channel effectiveness'
    ],
    characterLimits: {
      headline: 60,
      bullets: 55,
      paragraph: 150
    }
  },
  {
    type: SlideType.COMPETITION,
    title: 'Competitive Advantage',
    order: 6,
    description: 'Show sustainable differentiation',
    prompts: [
      'Who are your main competitors?',
      'What is your unfair advantage?',
      'How do you build defensible moats?'
    ],
    examples: [
      'Legacy players: Oracle, SAP (complex, expensive)',
      'Our advantage: 10x easier, AI-powered, mobile-first',
      'Network effects: More data = better predictions'
    ],
    bestPractices: [
      'Acknowledge real competition',
      'Focus on sustainable advantages',
      'Explain defensive moats'
    ],
    characterLimits: {
      headline: 60,
      bullets: 55,
      paragraph: 150
    }
  },
  {
    type: SlideType.TEAM,
    title: 'Team',
    order: 7,
    description: 'Show domain expertise and execution ability',
    prompts: [
      'Who is on your founding team?',
      'What relevant experience do you have?',
      'Why are you uniquely qualified to win?'
    ],
    examples: [
      'CEO: Former VP Engineering at Square (payments)',
      'CTO: Lead ML Engineer at Palantir (computer vision)',
      'Combined 15 years retail tech experience'
    ],
    bestPractices: [
      'Highlight relevant experience',
      'Show complementary skills',
      'Include domain expertise'
    ],
    characterLimits: {
      headline: 60,
      bullets: 60,
      paragraph: 150
    }
  },
  {
    type: SlideType.FINANCIALS,
    title: 'Financial Projections',
    order: 8,
    description: 'Show path to significant revenue with key assumptions',
    prompts: [
      'What are your 3-year projections?',
      'What are your key growth assumptions?',
      'When do you reach profitability?'
    ],
    examples: [
      'Year 3: $10M ARR, 5,000 customers',
      'Key assumptions: 3% monthly churn, $167 ARPU',
      'Cash flow positive by Month 24'
    ],
    bestPractices: [
      'Be realistic but ambitious',
      'Show clear assumptions',
      'Include path to profitability'
    ],
    characterLimits: {
      headline: 60,
      bullets: 65,
      paragraph: 150
    }
  },
  {
    type: SlideType.ASK,
    title: 'Investment & Use of Funds',
    order: 9,
    description: 'Clear ask with specific milestones',
    prompts: [
      'How much are you raising?',
      'What will you use the money for?',
      'What milestones will you achieve?'
    ],
    examples: [
      'Raising $3M Seed to scale to 1,000 customers',
      '60% engineering, 30% sales & marketing, 10% operations',
      'Achieve $2M ARR and expand to 3 new verticals'
    ],
    bestPractices: [
      'Be specific about use of funds',
      'Show clear ROI',
      'Include concrete milestones'
    ],
    characterLimits: {
      headline: 60,
      bullets: 70,
      paragraph: 150
    }
  }
];

export const TEMPLATES = {
  CLASSIC: CLASSIC_TEMPLATE,
  SEQUOIA: SEQUOIA_TEMPLATE,
  YCOMBINATOR: YC_TEMPLATE,
  FIVE_HUNDRED: FIVE_HUNDRED_TEMPLATE,
  CUSTOM: []
};