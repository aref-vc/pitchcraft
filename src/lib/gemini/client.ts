import { GoogleGenerativeAI } from '@google/generative-ai';
import { SlideType, CompanyInfo, SlideContent } from '@/types';

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Get the generative model
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

// Slide prompts for each slide type
const SLIDE_PROMPTS: Record<SlideType, string> = {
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

export class GeminiService {
  /**
   * Generate content for a specific slide type
   */
  async generateSlideContent(
    slideType: SlideType,
    companyInfo: CompanyInfo,
    additionalContext?: string
  ): Promise<SlideContent> {
    try {
      const prompt = this.buildPrompt(slideType, companyInfo, additionalContext);
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return this.parseResponse(text, slideType);
    } catch (error) {
      console.error('Error generating slide content:', error);
      throw new Error('Failed to generate content');
    }
  }

  /**
   * Enhance existing content
   */
  async enhanceContent(
    currentContent: string,
    slideType: SlideType,
    instruction?: string
  ): Promise<string> {
    try {
      const prompt = `
        Enhance the following ${slideType} slide content for a pitch deck.
        ${instruction ? `Specific instruction: ${instruction}` : ''}

        Current content:
        ${currentContent}

        Provide an improved version that is:
        - More compelling and impactful
        - Clearer and more concise
        - Better structured
        - More investor-focused

        Return only the enhanced content without explanations.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error enhancing content:', error);
      throw new Error('Failed to enhance content');
    }
  }

  /**
   * Generate multiple suggestions for improvement
   */
  async generateSuggestions(
    content: SlideContent,
    slideType: SlideType
  ): Promise<string[]> {
    try {
      const prompt = `
        Analyze this ${slideType} slide content and provide 3-5 specific suggestions for improvement.

        Content: ${JSON.stringify(content)}

        Format your response as a JSON array of strings, each being a specific actionable suggestion.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      try {
        return JSON.parse(text);
      } catch {
        return [text];
      }
    } catch (error) {
      console.error('Error generating suggestions:', error);
      return [];
    }
  }

  /**
   * Build a detailed prompt for content generation
   */
  private buildPrompt(
    slideType: SlideType,
    companyInfo: CompanyInfo,
    additionalContext?: string
  ): string {
    const basePrompt = SLIDE_PROMPTS[slideType];

    return `
      You are creating a ${slideType} slide for a pitch deck.

      Company Information:
      - Name: ${companyInfo.name}
      - Industry: ${companyInfo.industry}
      - Description: ${companyInfo.description}
      - Stage: ${companyInfo.stage || 'Early stage'}
      - Target Market: ${companyInfo.targetMarket || 'Not specified'}
      - Unique Value: ${companyInfo.uniqueValue || 'Not specified'}
      ${companyInfo.competitors ? `- Competitors: ${companyInfo.competitors.join(', ')}` : ''}

      Task: ${basePrompt}
      ${additionalContext ? `Additional context: ${additionalContext}` : ''}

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

  /**
   * Parse AI response into structured content
   */
  private parseResponse(text: string, slideType: SlideType): SlideContent {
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
}

// Export singleton instance
export const geminiService = new GeminiService();