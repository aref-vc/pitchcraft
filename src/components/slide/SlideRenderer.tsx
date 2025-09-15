'use client';

import { SlideType, SlideContent, ImageData, ChartData, Metric } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChartRenderer } from '@/components/charts/ChartRenderer';
import { getChartById } from '@/components/charts/chart-templates';
import { RichTextEditor } from '@/components/editor/RichTextEditor';
import {
  Image as ImageIcon,
  Plus,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  Zap,
  Star
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SlideRendererProps {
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

// Theme configurations
const THEMES = {
  MODERN: {
    name: 'Modern',
    primary: 'from-blue-600 to-purple-600',
    secondary: 'from-blue-100 to-purple-100',
    accent: 'bg-blue-600',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-blue-200 via-blue-100 to-purple-200',
    cardBg: 'bg-white/90 backdrop-blur-sm',
    border: 'border-blue-300'
  },
  MINIMAL: {
    name: 'Minimal',
    primary: 'from-gray-800 to-gray-900',
    secondary: 'from-gray-100 to-gray-200',
    accent: 'bg-gray-800',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-gray-200 via-gray-100 to-slate-200',
    cardBg: 'bg-white/95 shadow-sm',
    border: 'border-gray-300'
  },
  BOLD: {
    name: 'Bold',
    primary: 'from-red-600 to-pink-600',
    secondary: 'from-red-100 to-pink-100',
    accent: 'bg-red-600',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-red-200 via-red-100 to-pink-200',
    cardBg: 'bg-white/90 backdrop-blur-sm',
    border: 'border-red-300'
  },
  ELEGANT: {
    name: 'Elegant',
    primary: 'from-purple-600 to-indigo-600',
    secondary: 'from-purple-100 to-indigo-100',
    accent: 'bg-purple-600',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-purple-200 via-purple-100 to-indigo-200',
    cardBg: 'bg-white/90 backdrop-blur-sm',
    border: 'border-purple-300'
  },
  TECH: {
    name: 'Tech',
    primary: 'from-cyan-600 to-blue-600',
    secondary: 'from-cyan-100 to-blue-100',
    accent: 'bg-cyan-600',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-cyan-200 via-cyan-100 to-blue-200',
    cardBg: 'bg-white/90 backdrop-blur-sm',
    border: 'border-cyan-300'
  },
  CREATIVE: {
    name: 'Creative',
    primary: 'from-pink-600 to-yellow-500',
    secondary: 'from-pink-100 to-yellow-100',
    accent: 'bg-pink-600',
    text: 'text-gray-900',
    textLight: 'text-gray-700',
    background: 'bg-gradient-to-br from-pink-200 via-pink-100 to-yellow-200',
    cardBg: 'bg-white/90 backdrop-blur-sm',
    border: 'border-pink-300'
  }
};

// Slide layout components
const ImagePlaceholder = ({ className, label = "Add Image" }: { className?: string, label?: string }) => (
  <div className={cn(
    "flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer group",
    className
  )}>
    <ImageIcon className="h-8 w-8 text-gray-400 mb-2 group-hover:text-gray-500 transition-colors" />
    <span className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">{label}</span>
  </div>
);

const MetricCard = ({ metric, theme }: { metric: Metric, theme: typeof THEMES.MODERN }) => (
  <Card className={cn("p-4", theme.cardBg, theme.border)}>
    <div className="text-center">
      <div className={cn("text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent", theme.primary)}>
        {metric.value}{metric.unit}
      </div>
      <div className={cn("text-sm font-medium", theme.text)}>{metric.label}</div>
      {metric.change !== undefined && (
        <div className={cn("text-xs flex items-center justify-center gap-1 mt-1",
          metric.change > 0 ? "text-green-600" : "text-red-600"
        )}>
          <TrendingUp className="h-3 w-3" />
          {metric.change > 0 ? '+' : ''}{metric.change}%
        </div>
      )}
    </div>
  </Card>
);

const IconForSlideType = ({ type }: { type: SlideType }) => {
  const icons = {
    [SlideType.TITLE]: Star,
    [SlideType.PROBLEM]: Target,
    [SlideType.SOLUTION]: Zap,
    [SlideType.MARKET]: TrendingUp,
    [SlideType.PRODUCT]: ImageIcon,
    [SlideType.BUSINESS_MODEL]: DollarSign,
    [SlideType.TEAM]: Users,
    [SlideType.TRACTION]: TrendingUp,
    [SlideType.FINANCIALS]: DollarSign,
    [SlideType.ASK]: Target,
    [SlideType.CONTACT]: Users,
    [SlideType.COMPETITION]: Target,
    [SlideType.GO_TO_MARKET]: TrendingUp,
    [SlideType.CUSTOM]: Star
  };

  const Icon = icons[type] || Star;
  return <Icon className="h-6 w-6" />;
};

export function SlideRenderer({
  slideType,
  title,
  headline,
  subheadline,
  content,
  theme: themeName,
  className,
  isEditable = false,
  onContentChange
}: SlideRendererProps) {
  const theme = THEMES[themeName as keyof typeof THEMES] || THEMES.MODERN;

  // Helper function to make text editable
  const makeEditable = (text: string, field: string, className: string = '') => {
    if (!isEditable || !onContentChange) {
      return <span className={className}>{text}</span>;
    }

    return (
      <span
        className={cn(className, 'cursor-text hover:bg-blue-500/10 rounded px-1 transition-colors')}
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => {
          const newValue = e.target.textContent || '';
          if (field === 'headline') {
            onContentChange({ headline: newValue });
          } else if (field === 'subheadline') {
            onContentChange({ subheadline: newValue });
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      >
        {text}
      </span>
    );
  };

  // Helper function for rich text editing (with toolbar)
  const makeRichEditable = (text: string, field: string, className: string = '') => {
    if (!isEditable || !onContentChange) {
      return (
        <div
          className={className}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      );
    }

    return (
      <div className={cn(className, 'min-h-[60px]')}>
        <RichTextEditor
          value={text}
          onChange={(value) => {
            if (field === 'paragraph') {
              onContentChange({ content: { ...content, paragraph: value } });
            }
          }}
          placeholder="Enter content..."
          className="border-0 p-0 bg-transparent"
          minHeight="min-h-[50px]"
        />
      </div>
    );
  };

  // Helper function to make bullet points editable
  const makeEditableBullets = (bullets: string[] | undefined) => {
    if (!isEditable || !onContentChange) {
      return bullets?.map((bullet, index) => (
        <div key={index} className="flex items-start space-x-3">
          <div className={cn("w-2 h-2 rounded-full mt-2", theme.accent)} />
          <p className={theme.text}>{bullet}</p>
        </div>
      ));
    }

    const currentBullets = bullets || ['Automated data analysis', 'Real-time dashboard', 'Predictive analytics'];

    return currentBullets.map((bullet, index) => (
      <div key={index} className="flex items-start space-x-3">
        <div className={cn("w-2 h-2 rounded-full mt-2", theme.accent)} />
        <div className={cn(theme.text, 'flex-1')}>
          <RichTextEditor
            value={bullet}
            onChange={(value) => {
              const newBullets = [...currentBullets];
              newBullets[index] = value;
              onContentChange({ content: { ...content, bullets: newBullets } });
            }}
            placeholder="Enter bullet point..."
            className="border-0 p-0 bg-transparent"
            minHeight="min-h-[40px]"
          />
        </div>
      </div>
    ));
  };

  const renderSlideContent = () => {
    switch (slideType) {
      case SlideType.TITLE:
        return (
          <div className="text-center space-y-6">
            <div className="space-y-4">
              <h1 className={cn("text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent", theme.primary)}>
                {headline || 'Company Name'}
              </h1>
              <p className={cn("text-xl", theme.textLight)}>
                {subheadline || 'Revolutionizing the way you work'}
              </p>
            </div>
            <ImagePlaceholder className="w-48 h-32 mx-auto" label="Company Logo" />
            <div className="flex justify-center space-x-4 text-sm">
              <span className={theme.textLight}>Series A • 2024</span>
              <span className={theme.textLight}>•</span>
              <span className={theme.textLight}>Confidential</span>
            </div>
          </div>
        );

      case SlideType.PROBLEM:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className={cn("text-3xl font-bold", theme.text)}>{headline || 'The Problem'}</h2>
              <p className={cn("text-lg", theme.textLight)}>{subheadline}</p>
            </div>
            <div className="grid gap-4">
              {content?.bullets?.map((bullet, index) => (
                <Card key={index} className={cn("p-4", theme.cardBg, theme.border)}>
                  <div className="flex items-start space-x-3">
                    <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold", theme.accent)}>
                      {index + 1}
                    </div>
                    <p className={cn("flex-1", theme.text)}>{bullet}</p>
                  </div>
                </Card>
              )) || (
                <>
                  <Card className={cn("p-4", theme.cardBg, theme.border)}>
                    <div className="flex items-start space-x-3">
                      <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold", theme.accent)}>1</div>
                      <p className={theme.text}>Current solutions are expensive and complex</p>
                    </div>
                  </Card>
                  <Card className={cn("p-4", theme.cardBg, theme.border)}>
                    <div className="flex items-start space-x-3">
                      <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold", theme.accent)}>2</div>
                      <p className={theme.text}>Users waste 2+ hours daily on manual processes</p>
                    </div>
                  </Card>
                  <Card className={cn("p-4", theme.cardBg, theme.border)}>
                    <div className="flex items-start space-x-3">
                      <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold", theme.accent)}>3</div>
                      <p className={theme.text}>Market lacks integrated, user-friendly solutions</p>
                    </div>
                  </Card>
                </>
              )}
            </div>
          </div>
        );

      case SlideType.SOLUTION:
        return (
          <div className="grid grid-cols-2 gap-8 h-full">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className={cn("text-3xl font-bold", theme.text)}>
                  {makeEditable(headline || 'Our Solution', 'headline')}
                </h2>
                {subheadline && (
                  <p className={cn("text-lg", theme.textLight)}>
                    {makeEditable(subheadline, 'subheadline')}
                  </p>
                )}
              </div>
              <div className="space-y-4">
                {makeEditableBullets(content?.bullets)}
              </div>
            </div>
            <div className="flex items-center justify-center">
              <ImagePlaceholder className="w-full h-64" label="Product Demo" />
            </div>
          </div>
        );

      case SlideType.MARKET:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className={cn("text-3xl font-bold", theme.text)}>{headline || 'Market Opportunity'}</h2>
              <p className={cn("text-lg", theme.textLight)}>{subheadline}</p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {content?.metrics?.map((metric, index) => (
                <MetricCard key={index} metric={metric} theme={theme} />
              )) || (
                <>
                  <MetricCard metric={{ label: "Total Addressable Market", value: "$50B", unit: "", change: 15 }} theme={theme} />
                  <MetricCard metric={{ label: "Serviceable Market", value: "$12B", unit: "", change: 12 }} theme={theme} />
                  <MetricCard metric={{ label: "Target Market", value: "$2.5B", unit: "", change: 25 }} theme={theme} />
                </>
              )}
            </div>
            <div className="mt-8">
              <Card className={cn("p-6", theme.cardBg, theme.border)}>
                <div className="text-center space-y-4">
                  <p className={cn("text-lg font-semibold", theme.text)}>
                    Growing at 25% annually with strong tailwinds
                  </p>
                  <div className="flex justify-center">
                    <ImagePlaceholder className="w-72 h-32" label="Market Growth Chart" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case SlideType.TEAM:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className={cn("text-3xl font-bold", theme.text)}>{headline || 'Our Team'}</h2>
              <p className={cn("text-lg", theme.textLight)}>{subheadline}</p>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map((index) => (
                <Card key={index} className={cn("p-6 text-center", theme.cardBg, theme.border)}>
                  <ImagePlaceholder className="w-20 h-20 rounded-full mx-auto mb-4" label="Photo" />
                  <h3 className={cn("font-semibold", theme.text)}>Team Member {index}</h3>
                  <p className={cn("text-sm", theme.textLight)}>Role & Experience</p>
                  <div className="flex justify-center mt-3 space-x-2">
                    <Badge variant="secondary" className="text-xs">10+ years</Badge>
                    <Badge variant="secondary" className="text-xs">Expert</Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case SlideType.TRACTION:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className={cn("text-3xl font-bold", theme.text)}>{headline || 'Traction & Growth'}</h2>
              <p className={cn("text-lg", theme.textLight)}>{subheadline}</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                {content?.metrics?.map((metric, index) => (
                  <MetricCard key={index} metric={metric} theme={theme} />
                )) || (
                  <>
                    <MetricCard metric={{ label: "Monthly Active Users", value: "10K", unit: "+", change: 45 }} theme={theme} />
                    <MetricCard metric={{ label: "Monthly Revenue", value: "$25K", unit: "", change: 60 }} theme={theme} />
                    <MetricCard metric={{ label: "Customer Retention", value: "94", unit: "%", change: 5 }} theme={theme} />
                  </>
                )}
              </div>
              <div>
                {content?.charts?.length ? (
                  <div className="space-y-4">
                    {content.charts.map((chart, index) => {
                      const template = getChartById(chart.templateId);
                      if (!template) return null;
                      return (
                        <div key={index} className={cn("p-4 rounded-lg", theme.cardBg, theme.border)}>
                          <ChartRenderer
                            template={template}
                            data={chart.data}
                            width={300}
                            height={200}
                            theme="light"
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <ImagePlaceholder className="w-full h-48" label="Growth Chart" />
                )}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-center mb-4">
                <div className={cn("p-3 rounded-full", theme.secondary)}>
                  <IconForSlideType type={slideType} />
                </div>
              </div>
              <h2 className={cn("text-3xl font-bold", theme.text)}>
                {makeEditable(headline || title, 'headline')}
              </h2>
              {subheadline && (
                <p className={cn("text-lg", theme.textLight)}>
                  {makeEditable(subheadline, 'subheadline')}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                {makeEditableBullets(content?.bullets)}
              </div>
              <div>
                <ImagePlaceholder className="w-full h-40" label="Supporting Visual" />
              </div>
            </div>

            {content?.paragraph && (
              <Card className={cn("p-6", theme.cardBg, theme.border)}>
                <div className={cn("text-center prose prose-sm max-w-none", theme.text)}>
                  {makeRichEditable(content.paragraph, 'paragraph')}
                </div>
              </Card>
            )}
          </div>
        );
    }
  };

  return (
    <div className={cn(
      "h-full w-full rounded-lg transition-all duration-500 ease-in-out",
      theme.background,
      className
    )}>
      <div className="h-full flex flex-col animate-in fade-in-0 duration-500 p-8">
        {renderSlideContent()}
      </div>
    </div>
  );
}