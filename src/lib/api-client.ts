// Client-side API wrapper to call our API routes instead of Gemini directly

import { SlideType, SlideContent, CompanyInfo } from '@/types';

export class APIClient {
  private baseUrl = '/api';

  async generateSlideContent(
    slideType: SlideType,
    companyInfo: CompanyInfo,
    context?: string
  ): Promise<SlideContent> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slideType,
          companyInfo,
          context,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate content');
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling generate API:', error);
      throw error;
    }
  }

  async enhanceContent(
    content: string,
    slideType: SlideType,
    instruction?: string
  ): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/enhance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          slideType,
          instruction,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to enhance content');
      }

      const data = await response.json();
      return data.enhanced;
    } catch (error) {
      console.error('Error calling enhance API:', error);
      throw error;
    }
  }

  async generateSuggestions(
    content: SlideContent,
    slideType: SlideType
  ): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/ai/suggest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          slideType,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate suggestions');
      }

      const data = await response.json();
      return data.suggestions;
    } catch (error) {
      console.error('Error calling suggest API:', error);
      return [];
    }
  }

  // Deck operations
  async saveDeck(deck: any): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/decks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(deck),
      });

      if (!response.ok) {
        throw new Error('Failed to save deck');
      }

      return await response.json();
    } catch (error) {
      console.error('Error saving deck:', error);
      throw error;
    }
  }

  async updateDeck(deckId: string, updates: any): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/decks/${deckId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update deck');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating deck:', error);
      throw error;
    }
  }

  async getDeck(deckId: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/decks/${deckId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch deck');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching deck:', error);
      throw error;
    }
  }

  async getDecks(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/decks`);

      if (!response.ok) {
        throw new Error('Failed to fetch decks');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching decks:', error);
      return [];
    }
  }

  async deleteDeck(deckId: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/decks/${deckId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete deck');
      }
    } catch (error) {
      console.error('Error deleting deck:', error);
      throw error;
    }
  }
}

export const apiClient = new APIClient();