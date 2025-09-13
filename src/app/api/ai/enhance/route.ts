import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

export async function POST(request: NextRequest) {
  try {
    const { content, slideType, instruction } = await request.json();

    if (!content || !slideType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      // Return slightly modified content for development
      return NextResponse.json({
        enhanced: content + ' (Enhanced version will be available once Gemini API is configured)'
      });
    }

    const prompt = `
      Enhance the following ${slideType} slide content for a pitch deck.
      ${instruction ? `Specific instruction: ${instruction}` : ''}

      Current content:
      ${content}

      Provide an improved version that is:
      - More compelling and impactful
      - Clearer and more concise
      - Better structured
      - More investor-focused

      Return only the enhanced content without explanations.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const enhanced = response.text();

    return NextResponse.json({ enhanced });
  } catch (error) {
    console.error('Error enhancing content:', error);
    return NextResponse.json(
      { error: 'Failed to enhance content' },
      { status: 500 }
    );
  }
}