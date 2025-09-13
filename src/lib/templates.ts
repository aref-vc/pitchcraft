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
  // Similar structure but with Sequoia's specific framework
  ...CLASSIC_TEMPLATE
];

export const YC_TEMPLATE: SlideTemplateConfig[] = [
  // Similar structure but with YC's specific framework
  ...CLASSIC_TEMPLATE
];

export const TEMPLATES = {
  CLASSIC: CLASSIC_TEMPLATE,
  SEQUOIA: SEQUOIA_TEMPLATE,
  YCOMBINATOR: YC_TEMPLATE,
  FIVE_HUNDRED: CLASSIC_TEMPLATE,
  CUSTOM: []
};