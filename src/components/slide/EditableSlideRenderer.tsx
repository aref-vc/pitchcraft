'use client';

import { useState } from 'react';
import { SlideType, SlideContent } from '@/types';
import { SlideRenderer } from './SlideRenderer';
import { cn } from '@/lib/utils';

interface EditableSlideRendererProps {
  slideType: SlideType;
  title: string;
  headline?: string;
  subheadline?: string;
  content?: SlideContent;
  theme: string;
  className?: string;
  isEditable?: boolean;
  onContentChange?: (updates: Partial<SlideContent & { headline?: string; subheadline?: string }>) => void;
}

export function EditableSlideRenderer({
  slideType,
  title,
  headline,
  subheadline,
  content,
  theme,
  className,
  isEditable = false,
  onContentChange
}: EditableSlideRendererProps) {

  if (!isEditable || !onContentChange) {
    // Return regular SlideRenderer for non-editable mode
    return (
      <SlideRenderer
        slideType={slideType}
        title={title}
        headline={headline}
        subheadline={subheadline}
        content={content}
        theme={theme}
        className={className}
      />
    );
  }

  // For editable mode, pass the editing props to SlideRenderer
  return (
    <SlideRenderer
      slideType={slideType}
      title={title}
      headline={headline}
      subheadline={subheadline}
      content={content}
      theme={theme}
      className={className}
      isEditable={true}
      onContentChange={onContentChange}
    />
  );
}