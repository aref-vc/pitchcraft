'use client';

import { SlideType } from '@/types';
import { cn } from '@/lib/utils';

interface SlideThumbnailProps {
  slideType: SlideType;
  title: string;
  headline?: string;
  theme: string;
  isActive?: boolean;
  onClick?: () => void;
}

// Theme configurations (simplified for thumbnails)
const THUMBNAIL_THEMES = {
  MODERN: {
    background: 'bg-gradient-to-br from-blue-200 via-blue-100 to-purple-200',
    text: 'text-gray-900',
    accent: 'bg-blue-600'
  },
  MINIMAL: {
    background: 'bg-gradient-to-br from-gray-200 via-gray-100 to-slate-200',
    text: 'text-gray-900',
    accent: 'bg-gray-800'
  },
  BOLD: {
    background: 'bg-gradient-to-br from-red-200 via-red-100 to-pink-200',
    text: 'text-gray-900',
    accent: 'bg-red-600'
  },
  ELEGANT: {
    background: 'bg-gradient-to-br from-purple-200 via-purple-100 to-indigo-200',
    text: 'text-gray-900',
    accent: 'bg-purple-600'
  },
  TECH: {
    background: 'bg-gradient-to-br from-cyan-200 via-cyan-100 to-blue-200',
    text: 'text-gray-900',
    accent: 'bg-cyan-600'
  },
  CREATIVE: {
    background: 'bg-gradient-to-br from-pink-200 via-pink-100 to-yellow-200',
    text: 'text-gray-900',
    accent: 'bg-pink-600'
  }
};

const getSlideIcon = (slideType: SlideType) => {
  switch (slideType) {
    case SlideType.TITLE:
      return '⭐';
    case SlideType.PROBLEM:
      return '❗';
    case SlideType.SOLUTION:
      return '💡';
    case SlideType.MARKET:
      return '📈';
    case SlideType.PRODUCT:
      return '📱';
    case SlideType.BUSINESS_MODEL:
      return '💰';
    case SlideType.TEAM:
      return '👥';
    case SlideType.TRACTION:
      return '🚀';
    case SlideType.FINANCIALS:
      return '💹';
    case SlideType.ASK:
      return '🎯';
    case SlideType.CONTACT:
      return '📧';
    case SlideType.COMPETITION:
      return '⚔️';
    case SlideType.GO_TO_MARKET:
      return '🎪';
    default:
      return '📄';
  }
};

export function SlideThumbnail({
  slideType,
  title,
  headline,
  theme,
  isActive = false,
  onClick
}: SlideThumbnailProps) {
  const themeConfig = THUMBNAIL_THEMES[theme as keyof typeof THUMBNAIL_THEMES] || THUMBNAIL_THEMES.MODERN;

  return (
    <div
      className={cn(
        "w-full aspect-video rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md overflow-hidden",
        isActive ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-200 hover:border-gray-300",
        themeConfig.background
      )}
      onClick={onClick}
    >
      <div className="h-full p-3 flex flex-col">
        {/* Header with icon and slide type */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">{getSlideIcon(slideType)}</span>
          <div className={cn("w-2 h-2 rounded-full", themeConfig.accent)} />
        </div>

        {/* Title */}
        <div className={cn("text-sm font-medium line-clamp-1 mb-2", themeConfig.text)}>
          {title}
        </div>

        {/* Headline preview */}
        {headline && (
          <div className={cn("text-xs opacity-75 line-clamp-2 mb-2", themeConfig.text)}>
            {headline.replace(/<[^>]*>/g, '')} {/* Strip HTML tags for thumbnail */}
          </div>
        )}

        {/* Mini content bars to represent content */}
        <div className="flex-1 flex flex-col justify-end">
          <div className="space-y-1">
            <div className={cn("h-1 w-3/4 rounded", themeConfig.accent, "opacity-40")} />
            <div className={cn("h-1 w-1/2 rounded", themeConfig.accent, "opacity-30")} />
            <div className={cn("h-1 w-2/3 rounded", themeConfig.accent, "opacity-35")} />
          </div>
        </div>
      </div>
    </div>
  );
}