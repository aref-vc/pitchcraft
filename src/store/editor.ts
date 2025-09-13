import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { SlideType, SlideContent } from '@/types';

interface Slide {
  id: string;
  type: SlideType;
  order: number;
  title: string;
  headline: string;
  subheadline?: string;
  content?: any;
  notes?: string;
  isVisible: boolean;
  aiGenerated: boolean;
  suggestions?: any;
}

interface PitchDeck {
  id: string;
  title: string;
  description?: string;
  template: string;
  theme: string;
  companyName?: string;
  industry?: string;
  stage?: string;
  website?: string;
  slides: Slide[];
}

interface EditorStore {
  // State
  currentDeck: PitchDeck | null;
  currentSlideIndex: number;
  isLoading: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  previewMode: boolean;
  aiGenerating: boolean;

  // Actions - Deck Management
  setDeck: (deck: PitchDeck) => void;
  updateDeckInfo: (updates: Partial<PitchDeck>) => void;
  clearDeck: () => void;

  // Actions - Slide Management
  setCurrentSlide: (index: number) => void;
  updateSlide: (slideId: string, updates: Partial<Slide>) => void;
  addSlide: (type: SlideType, afterIndex?: number) => void;
  removeSlide: (slideId: string) => void;
  reorderSlides: (startIndex: number, endIndex: number) => void;
  duplicateSlide: (slideId: string) => void;

  // Actions - Editor State
  setLoading: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  setUnsavedChanges: (hasChanges: boolean) => void;
  togglePreviewMode: () => void;
  setAiGenerating: (generating: boolean) => void;

  // Actions - Content Management
  updateSlideContent: (slideId: string, content: Partial<SlideContent>) => void;
  applyAiSuggestion: (slideId: string, suggestion: any) => void;
  saveNotes: (slideId: string, notes: string) => void;
}

export const useEditorStore = create<EditorStore>()(
  devtools(
    (set, get) => ({
      // Initial State
      currentDeck: null,
      currentSlideIndex: 0,
      isLoading: false,
      isSaving: false,
      hasUnsavedChanges: false,
      previewMode: false,
      aiGenerating: false,

      // Deck Management
      setDeck: (deck) =>
        set({
          currentDeck: deck,
          currentSlideIndex: 0,
          hasUnsavedChanges: false
        }),

      updateDeckInfo: (updates) =>
        set((state) => ({
          currentDeck: state.currentDeck
            ? { ...state.currentDeck, ...updates }
            : null,
          hasUnsavedChanges: true
        })),

      clearDeck: () =>
        set({
          currentDeck: null,
          currentSlideIndex: 0,
          hasUnsavedChanges: false
        }),

      // Slide Management
      setCurrentSlide: (index) =>
        set({ currentSlideIndex: index }),

      updateSlide: (slideId, updates) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const updatedSlides = state.currentDeck.slides.map(slide =>
            slide.id === slideId ? { ...slide, ...updates } : slide
          );

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            hasUnsavedChanges: true
          };
        }),

      addSlide: (type, afterIndex) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const insertIndex = afterIndex !== undefined
            ? afterIndex + 1
            : state.currentDeck.slides.length;

          const newSlide: Slide = {
            id: `slide-${Date.now()}`,
            type,
            order: insertIndex,
            title: type.replace(/_/g, ' '),
            headline: '',
            isVisible: true,
            aiGenerated: false
          };

          const updatedSlides = [
            ...state.currentDeck.slides.slice(0, insertIndex),
            newSlide,
            ...state.currentDeck.slides.slice(insertIndex).map(slide => ({
              ...slide,
              order: slide.order + 1
            }))
          ];

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            currentSlideIndex: insertIndex,
            hasUnsavedChanges: true
          };
        }),

      removeSlide: (slideId) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const slideIndex = state.currentDeck.slides.findIndex(s => s.id === slideId);
          if (slideIndex === -1) return state;

          const updatedSlides = state.currentDeck.slides
            .filter(slide => slide.id !== slideId)
            .map((slide, index) => ({ ...slide, order: index }));

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            currentSlideIndex: Math.min(
              state.currentSlideIndex,
              updatedSlides.length - 1
            ),
            hasUnsavedChanges: true
          };
        }),

      reorderSlides: (startIndex, endIndex) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const slides = [...state.currentDeck.slides];
          const [removed] = slides.splice(startIndex, 1);
          slides.splice(endIndex, 0, removed);

          const updatedSlides = slides.map((slide, index) => ({
            ...slide,
            order: index
          }));

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            currentSlideIndex: endIndex,
            hasUnsavedChanges: true
          };
        }),

      duplicateSlide: (slideId) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const slideIndex = state.currentDeck.slides.findIndex(s => s.id === slideId);
          if (slideIndex === -1) return state;

          const originalSlide = state.currentDeck.slides[slideIndex];
          const duplicatedSlide: Slide = {
            ...originalSlide,
            id: `slide-${Date.now()}`,
            order: slideIndex + 1,
            title: `${originalSlide.title} (Copy)`
          };

          const updatedSlides = [
            ...state.currentDeck.slides.slice(0, slideIndex + 1),
            duplicatedSlide,
            ...state.currentDeck.slides.slice(slideIndex + 1).map(slide => ({
              ...slide,
              order: slide.order + 1
            }))
          ];

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            currentSlideIndex: slideIndex + 1,
            hasUnsavedChanges: true
          };
        }),

      // Editor State
      setLoading: (loading) => set({ isLoading: loading }),
      setSaving: (saving) => set({ isSaving: saving }),
      setUnsavedChanges: (hasChanges) => set({ hasUnsavedChanges: hasChanges }),
      togglePreviewMode: () => set((state) => ({ previewMode: !state.previewMode })),
      setAiGenerating: (generating) => set({ aiGenerating: generating }),

      // Content Management
      updateSlideContent: (slideId, content) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const updatedSlides = state.currentDeck.slides.map(slide =>
            slide.id === slideId
              ? {
                  ...slide,
                  headline: content.headline || slide.headline,
                  subheadline: content.subheadline || slide.subheadline,
                  content: { ...slide.content, ...content }
                }
              : slide
          );

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            hasUnsavedChanges: true
          };
        }),

      applyAiSuggestion: (slideId, suggestion) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const updatedSlides = state.currentDeck.slides.map(slide =>
            slide.id === slideId
              ? {
                  ...slide,
                  ...suggestion,
                  aiGenerated: true
                }
              : slide
          );

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            hasUnsavedChanges: true
          };
        }),

      saveNotes: (slideId, notes) =>
        set((state) => {
          if (!state.currentDeck) return state;

          const updatedSlides = state.currentDeck.slides.map(slide =>
            slide.id === slideId ? { ...slide, notes } : slide
          );

          return {
            currentDeck: {
              ...state.currentDeck,
              slides: updatedSlides
            },
            hasUnsavedChanges: true
          };
        })
    }),
    {
      name: 'editor-storage'
    }
  )
);