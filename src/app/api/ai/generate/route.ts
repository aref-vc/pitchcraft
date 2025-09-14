import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SlideType } from '@/types';

// Initialize Gemini only if API key is available and valid
let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

const apiKey = process.env.GEMINI_API_KEY;
if (apiKey && apiKey !== 'your_gemini_api_key_here' && !apiKey.startsWith('your_')) {
  genAI = new GoogleGenerativeAI(apiKey);
  model = genAI.getGenerativeModel({ model: 'gemini-pro' });
}

export async function POST(request: NextRequest) {
  let slideType: SlideType;
  let companyInfo: any;

  try {
    const requestData = await request.json();
    slideType = requestData.slideType;
    companyInfo = requestData.companyInfo;
    const context = requestData.context;

    if (!slideType || !companyInfo) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || !model) {
      console.log('GEMINI_API_KEY not configured - using mock data');
      // Return realistic mock data for development
      return NextResponse.json(getMockContent(slideType, companyInfo));
    }

    const prompt = buildPrompt(slideType, companyInfo, context);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const content = parseResponse(text, slideType);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error generating content:', error);
    // If API call fails, fallback to mock data
    console.log('Falling back to mock data due to error');
    // Provide default values if variables weren't initialized
    const safeSlideType = slideType || SlideType.CUSTOM;
    const safeCompanyInfo = companyInfo || { name: 'Your Company', industry: 'Technology' };
    return NextResponse.json(getMockContent(safeSlideType, safeCompanyInfo));
  }
}

function buildPrompt(slideType: SlideType, companyInfo: any, context?: string): string {
  const prompts: Record<SlideType, string> = {
    [SlideType.TITLE]: 'Create a compelling title slide with company name and tagline',
    [SlideType.PROBLEM]: 'Describe the problem this company solves in clear, relatable terms',
    [SlideType.SOLUTION]: 'Explain the solution and how it uniquely addresses the problem',
    [SlideType.MARKET]: 'Analyze the total addressable market with specific data and growth trends',
    [SlideType.PRODUCT]: 'Describe the product features and benefits with concrete examples',
    [SlideType.BUSINESS_MODEL]: 'Explain how the company makes money with revenue streams and pricing',
    [SlideType.GO_TO_MARKET]: 'Outline the go-to-market strategy with specific channels and tactics',
    [SlideType.COMPETITION]: 'Analyze competitive landscape and differentiation factors',
    [SlideType.TEAM]: 'Highlight team expertise and relevant experience',
    [SlideType.FINANCIALS]: 'Present financial projections and key metrics',
    [SlideType.TRACTION]: 'Show current traction with specific metrics and milestones',
    [SlideType.ASK]: 'Clearly state funding ask and use of funds',
    [SlideType.CONTACT]: 'Provide contact information and call to action',
    [SlideType.CUSTOM]: 'Create custom slide content based on requirements'
  };

  return `
    You are creating a ${slideType} slide for a pitch deck.

    Company Information:
    - Name: ${companyInfo.name}
    - Industry: ${companyInfo.industry}
    - Description: ${companyInfo.description}
    - Stage: ${companyInfo.stage || 'Early stage'}
    - Target Market: ${companyInfo.targetMarket || 'Not specified'}
    - Unique Value: ${companyInfo.uniqueValue || 'Not specified'}

    Task: ${prompts[slideType]}
    ${context ? `Additional context: ${context}` : ''}

    Please provide the content in the following JSON format:
    {
      "headline": "Main headline for the slide",
      "subheadline": "Supporting subheadline (optional)",
      "bullets": ["Bullet point 1", "Bullet point 2", ...] (if applicable),
      "paragraph": "Detailed paragraph text (if applicable)"
    }

    Make the content:
    - Concise and impactful
    - Data-driven where possible
    - Investor-focused
    - Clear and compelling

    Return only the JSON object without any additional explanation.
  `;
}

function parseResponse(text: string, slideType: SlideType): any {
  try {
    // Try to parse as JSON first
    const parsed = JSON.parse(text);
    return {
      headline: parsed.headline || '',
      subheadline: parsed.subheadline,
      bullets: parsed.bullets || [],
      paragraph: parsed.paragraph
    };
  } catch {
    // Fallback: extract content from text
    const lines = text.split('\n').filter(line => line.trim());

    return {
      headline: lines[0] || `${slideType} Slide`,
      subheadline: lines[1],
      bullets: lines.slice(2).filter(line => line.startsWith('•') || line.startsWith('-')),
      paragraph: lines.slice(2).find(line => !line.startsWith('•') && !line.startsWith('-'))
    };
  }
}

function getMockContent(slideType: SlideType, companyInfo: any) {
  const mockContent: Record<SlideType, any> = {
    [SlideType.TITLE]: {
      headline: `${companyInfo.name}`,
      subheadline: `Revolutionizing ${companyInfo.industry} through innovative technology`,
      bullets: [],
      paragraph: `Empowering businesses in the ${companyInfo.industry} space with cutting-edge solutions.`
    },
    [SlideType.PROBLEM]: {
      headline: "The Challenge We're Solving",
      subheadline: `Major pain points in the ${companyInfo.industry} industry`,
      bullets: [
        "Inefficient processes cost businesses millions annually",
        "Lack of modern solutions in traditional workflows",
        "Manual operations lead to errors and delays"
      ],
      paragraph: `Companies in ${companyInfo.industry} struggle with outdated systems that limit growth and efficiency.`
    },
    [SlideType.SOLUTION]: {
      headline: `${companyInfo.name} Solution`,
      subheadline: "A modern approach to solving traditional problems",
      bullets: [
        "Automated workflows increase efficiency by 80%",
        "AI-powered insights drive better decision making",
        "Seamless integration with existing systems"
      ],
      paragraph: `Our innovative platform transforms how ${companyInfo.industry} companies operate, delivering measurable results.`
    },
    [SlideType.MARKET]: {
      headline: "Market Opportunity",
      subheadline: `The ${companyInfo.industry} market is experiencing unprecedented growth`,
      bullets: [
        "Total Addressable Market: $50B globally",
        "Growing at 15% CAGR year over year",
        "Early adopters seeing 3x ROI improvement"
      ],
      paragraph: `The digital transformation of ${companyInfo.industry} represents a massive opportunity for innovation.`
    },
    [SlideType.PRODUCT]: {
      headline: "Product Overview",
      subheadline: "Built for modern businesses, designed for growth",
      bullets: [
        "Intuitive dashboard with real-time analytics",
        "Mobile-first design for on-the-go access",
        "Enterprise-grade security and compliance"
      ],
      paragraph: "Our platform combines powerful features with elegant design to deliver exceptional user experience."
    },
    [SlideType.BUSINESS_MODEL]: {
      headline: "Revenue Model",
      subheadline: "Predictable, scalable, profitable",
      bullets: [
        "SaaS subscription model with tiered pricing",
        "Average contract value: $25K annually",
        "95% gross margins with strong unit economics"
      ],
      paragraph: "Multiple revenue streams create a robust and growing business model."
    },
    [SlideType.GO_TO_MARKET]: {
      headline: "Go-to-Market Strategy",
      subheadline: "Strategic approach to customer acquisition",
      bullets: [
        "Direct sales to enterprise customers",
        "Partner channel development",
        "Content marketing and thought leadership"
      ],
      paragraph: "Our multi-channel approach ensures efficient customer acquisition and market penetration."
    },
    [SlideType.COMPETITION]: {
      headline: "Competitive Landscape",
      subheadline: "Differentiated positioning in growing market",
      bullets: [
        "Legacy providers lack modern architecture",
        "New entrants focus on single use cases",
        "We offer comprehensive platform approach"
      ],
      paragraph: "Our unique combination of features and approach creates sustainable competitive advantages."
    },
    [SlideType.TEAM]: {
      headline: "Team",
      subheadline: "Experienced leaders with proven track records",
      bullets: [
        "Combined 50+ years in industry experience",
        "Previously built and scaled companies",
        "Deep domain expertise and network"
      ],
      paragraph: "Our team brings the perfect combination of technical excellence and business acumen."
    },
    [SlideType.FINANCIALS]: {
      headline: "Financial Projections",
      subheadline: "Path to profitability with strong unit economics",
      bullets: [
        "Revenue growing 200% year over year",
        "Projected $10M ARR by Year 3",
        "Path to profitability within 18 months"
      ],
      paragraph: "Strong financial fundamentals support sustainable growth and investor returns."
    },
    [SlideType.TRACTION]: {
      headline: "Traction & Momentum",
      subheadline: "Proven market demand and growing customer base",
      bullets: [
        "50+ paying customers across 3 verticals",
        "150% net revenue retention",
        "Customer satisfaction score: 4.8/5"
      ],
      paragraph: "Strong early traction validates our product-market fit and growth potential."
    },
    [SlideType.ASK]: {
      headline: "The Ask",
      subheadline: `Raising Series A to accelerate growth`,
      bullets: [
        "Seeking $5M Series A funding",
        "18-month runway to profitability",
        "Fund sales, marketing, and product development"
      ],
      paragraph: "Investment will accelerate our path to market leadership and sustainable profitability."
    },
    [SlideType.CONTACT]: {
      headline: "Let's Connect",
      subheadline: `Ready to transform ${companyInfo.industry} together?`,
      bullets: [
        "Email: founder@company.com",
        "LinkedIn: /in/founder",
        "Website: www.company.com"
      ],
      paragraph: "We're excited to discuss how we can work together to build the future."
    },
    [SlideType.CUSTOM]: {
      headline: "Custom Slide",
      subheadline: "Tailored content for your specific needs",
      bullets: ["Custom bullet point 1", "Custom bullet point 2"],
      paragraph: "This is custom content that can be tailored to your specific requirements."
    }
  };

  return mockContent[slideType] || mockContent[SlideType.CUSTOM];
}