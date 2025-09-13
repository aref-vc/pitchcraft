import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SlideType } from '@/types';

// Initialize Gemini - API key should be server-side only
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

export async function POST(request: NextRequest) {
  try {
    const { slideType, companyInfo, context } = await request.json();

    if (!slideType || !companyInfo) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY not configured');
      // Return mock data for development
      return NextResponse.json({
        headline: `${slideType} Slide for ${companyInfo.name}`,
        subheadline: 'AI-generated content will appear here once API key is configured',
        bullets: [
          'Configure your Gemini API key in .env.local',
          'Visit https://makersuite.google.com/app/apikey to get your key',
          'Add it as GEMINI_API_KEY in your environment variables'
        ],
        paragraph: `This is mock content for the ${slideType} slide. Once you configure your Gemini API key, this will be replaced with AI-generated content tailored to ${companyInfo.name}.`
      });
    }

    const prompt = buildPrompt(slideType, companyInfo, context);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const content = parseResponse(text, slideType);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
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