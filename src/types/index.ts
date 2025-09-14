// Type definitions for the Pitch Deck Generator

export type TemplateType = 'CLASSIC' | 'SEQUOIA' | 'YCOMBINATOR' | 'FIVE_HUNDRED' | 'CUSTOM';
export type ThemeType = 'MODERN' | 'MINIMAL' | 'BOLD' | 'ELEGANT' | 'TECH' | 'CREATIVE';
export type StatusType = 'DRAFT' | 'REVIEW' | 'FINAL' | 'ARCHIVED';

export enum SlideType {
  TITLE = 'TITLE',
  PROBLEM = 'PROBLEM',
  SOLUTION = 'SOLUTION',
  MARKET = 'MARKET',
  PRODUCT = 'PRODUCT',
  BUSINESS_MODEL = 'BUSINESS_MODEL',
  GO_TO_MARKET = 'GO_TO_MARKET',
  COMPETITION = 'COMPETITION',
  TEAM = 'TEAM',
  FINANCIALS = 'FINANCIALS',
  TRACTION = 'TRACTION',
  ASK = 'ASK',
  CONTACT = 'CONTACT',
  CUSTOM = 'CUSTOM'
}

// Slide content types
export interface SlideContent {
  headline?: string;
  subheadline?: string;
  bullets?: string[];
  paragraph?: string;
  metrics?: Metric[];
  images?: ImageData[];
  charts?: ChartData[];
}

export interface Metric {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
}

export interface ImageData {
  id: string;
  url: string;
  alt?: string;
  caption?: string;
}

export interface ChartData {
  id: string;
  templateId: string;
  name: string;
  type: 'bar' | 'line' | 'pie' | 'area' | 'funnel' | 'radar' | 'scatter';
  data: any[];
  config: {
    width: number;
    height: number;
    theme: 'light' | 'dark';
  };
}

// AI-related types
export interface AISuggestion {
  id: string;
  type: 'content' | 'improvement' | 'data' | 'visual';
  text: string;
  confidence: number;
  metadata?: any;
}

export interface AIGenerationRequest {
  slideType: SlideType;
  companyInfo: CompanyInfo;
  context?: string;
  tone?: 'professional' | 'casual' | 'technical' | 'investor-focused';
}

export interface CompanyInfo {
  name: string;
  industry: string;
  description: string;
  stage?: string;
  targetMarket?: string;
  competitors?: string[];
  uniqueValue?: string;
}

// Template configurations
export interface SlideTemplate {
  type: SlideType;
  title: string;
  description: string;
  prompts: string[];
  examples?: string[];
  bestPractices?: string[];
  characterLimits?: {
    headline?: number;
    subheadline?: number;
    content?: number;
  };
}

// Form schemas using Zod
export interface OnboardingFormData {
  companyName: string;
  industry: string;
  description: string;
  stage: string;
  website?: string;
  targetMarket: string;
  problemStatement: string;
  solution: string;
  uniqueValue: string;
  competitors?: string;
  teamSize?: number;
  fundingGoal?: number;
}

// Export formats
export type ExportFormat = 'pdf' | 'pptx' | 'google-slides' | 'share-link';

export interface ExportOptions {
  format: ExportFormat;
  includeNotes?: boolean;
  password?: string;
  expiresIn?: number; // hours
}

// Store types for Zustand
export interface EditorState {
  currentDeckId: string | null;
  currentSlideIndex: number;
  isLoading: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  previewMode: boolean;
}

export interface PitchDeckState {
  deck: any | null; // Will be replaced with Prisma type
  slides: any[]; // Will be replaced with Prisma type
  setDeck: (deck: any) => void;
  updateSlide: (slideId: string, updates: Partial<SlideContent>) => void;
  addSlide: (type: SlideType, afterIndex?: number) => void;
  removeSlide: (slideId: string) => void;
  reorderSlides: (startIndex: number, endIndex: number) => void;
}