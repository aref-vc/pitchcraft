import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

export async function POST(request: NextRequest) {
  try {
    const { content, slideType } = await request.json();

    if (!content || !slideType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      // Return mock suggestions for development
      return NextResponse.json({
        suggestions: [
          'Add specific metrics and data points to support your claims',
          'Include a compelling story or case study',
          'Make the value proposition clearer and more concise',
          'Add visual elements to better illustrate your points',
          'Consider adding competitor comparison for context'
        ]
      });
    }

    const prompt = `
      Analyze this ${slideType} slide content and provide 3-5 specific suggestions for improvement.

      Content: ${JSON.stringify(content)}

      Provide actionable suggestions that will make this slide more compelling for investors.
      Format your response as a JSON array of strings, each being a specific actionable suggestion.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    let suggestions;
    try {
      suggestions = JSON.parse(text);
    } catch {
      // If not valid JSON, split by lines
      suggestions = text.split('\n').filter(line => line.trim()).slice(0, 5);
    }

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Error generating suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to generate suggestions' },
      { status: 500 }
    );
  }
}