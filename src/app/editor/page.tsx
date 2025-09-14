'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ArrowLeft,
  Save,
  Download,
  Share2,
  Plus,
  Presentation,
  Trash2,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  Copy,
  MoreVertical,
  Sparkles,
  CheckCircle2,
  Edit3,
  FileText,
  Lightbulb,
  Palette,
  Settings,
  BarChart3
} from 'lucide-react';
import { useEditorStore } from '@/store/editor';
import { SlideType } from '@/types';
import { TEMPLATES } from '@/lib/templates';
import { apiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { Charts } from '@/components/charts/Charts';
import { ChartRenderer } from '@/components/charts/ChartRenderer';
import { getChartById } from '@/components/charts/chart-templates';

export default function EditorPage() {
  const router = useRouter();
  const {
    currentDeck,
    currentSlideIndex,
    setCurrentSlide,
    updateSlideContent,
    updateDeckInfo,
    addSlide,
    removeSlide,
    reorderSlides,
    duplicateSlide,
    previewMode,
    togglePreviewMode,
    aiGenerating,
    setAiGenerating,
    isSaving,
    setSaving,
    hasUnsavedChanges,
    setUnsavedChanges
  } = useEditorStore();

  const [selectedText, setSelectedText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleChartSelect = (chart: any) => {
    if (!currentSlide) return;

    const currentCharts = currentSlide.content?.charts || [];
    const updatedCharts = [...currentCharts, chart];

    updateSlideContent(currentSlide.id, {
      charts: updatedCharts
    });
  };

  // Redirect if no deck
  useEffect(() => {
    if (!currentDeck) {
      router.push('/onboarding');
    }
  }, [currentDeck, router]);

  if (!currentDeck) {
    return null;
  }

  const currentSlide = currentDeck.slides[currentSlideIndex];

  const handleEnhanceContent = async () => {
    if (!currentSlide || !selectedText) return;

    setAiGenerating(true);
    try {
      const enhanced = await apiClient.enhanceContent(
        selectedText,
        currentSlide.type,
        'Make this more compelling and investor-focused'
      );

      // Replace selected text with enhanced version
      const content = currentSlide.content || {};
      if (content.headline === selectedText) {
        updateSlideContent(currentSlide.id, { headline: enhanced });
      } else if (content.paragraph === selectedText) {
        updateSlideContent(currentSlide.id, { paragraph: enhanced });
      }
      toast.success('Content enhanced successfully');
    } catch (error) {
      console.error('Error enhancing content:', error);
      toast.error('Failed to enhance content');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleGenerateSuggestions = async () => {
    if (!currentSlide) return;

    setAiGenerating(true);
    setShowSuggestions(true);
    try {
      const newSuggestions = await apiClient.generateSuggestions(
        currentSlide.content || {},
        currentSlide.type
      );
      setSuggestions(newSuggestions);
    } catch (error) {
      console.error('Error generating suggestions:', error);
      toast.error('Failed to generate suggestions');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleMoveSlide = (direction: 'up' | 'down') => {
    const newIndex = direction === 'up'
      ? currentSlideIndex - 1
      : currentSlideIndex + 1;

    if (newIndex >= 0 && newIndex < currentDeck.slides.length) {
      reorderSlides(currentSlideIndex, newIndex);
    }
  };

  const handleSave = async () => {
    if (!currentDeck) return;

    setSaving(true);
    try {
      // Simulate API save call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real app, this would save to a backend
      // await apiClient.saveProject(currentDeck);

      setUnsavedChanges(false);
      toast.success('Deck saved successfully!');
    } catch (error) {
      toast.error('Failed to save deck. Please try again.');
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = () => {
    if (!currentDeck) return;

    toast.success('PDF export started! Download will begin shortly.');

    // In a real app, this would generate and download a PDF
    // For now, we'll simulate it
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = 'data:application/pdf;base64,'; // Would be actual PDF data
      link.download = `${currentDeck.title || 'pitch-deck'}.pdf`;
      // document.body.appendChild(link);
      // link.click();
      // document.body.removeChild(link);

      toast.success('PDF export completed!');
    }, 2000);
  };

  const handleExportPPTX = () => {
    if (!currentDeck) return;

    toast.success('PowerPoint export started! Download will begin shortly.');

    // In a real app, this would generate and download a PPTX
    setTimeout(() => {
      toast.success('PowerPoint export completed!');
    }, 2000);
  };

  const handleShareLink = () => {
    if (!currentDeck) return;

    // Generate a shareable link
    const shareUrl = `${window.location.origin}/share/${currentDeck.id}`;

    navigator.clipboard.writeText(shareUrl).then(() => {
      toast.success('Share link copied to clipboard!');
    }).catch(() => {
      toast.error('Failed to copy link. Please try again.');
    });
  };

  return (
    <TooltipProvider>
      <div className="flex h-screen flex-col">
        {/* Header */}
        <header className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/dashboard')}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <h1 className="text-lg font-semibold flex items-center gap-2">
                {currentDeck.title}
                {hasUnsavedChanges && (
                  <span className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" title="Unsaved changes" />
                )}
              </h1>
              <Badge variant="secondary">{currentDeck.template}</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              disabled={isSaving || !hasUnsavedChanges}
            >
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            <Button variant="ghost" size="sm" onClick={togglePreviewMode}>
              {previewMode ? (
                <>
                  <Edit3 className="mr-2 h-4 w-4" />
                  Edit
                </>
              ) : (
                <>
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </>
              )}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleExportPDF}>
                  <FileText className="mr-2 h-4 w-4" />
                  Export as PDF
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportPPTX}>
                  <Presentation className="mr-2 h-4 w-4" />
                  Export as PowerPoint
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleShareLink}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Link
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Editor */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Slide Navigator */}
          <div className="w-64 border-r bg-muted/30">
            <div className="flex items-center justify-between p-4">
              <h2 className="text-sm font-semibold">Slides</h2>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {Object.values(SlideType).map((type) => (
                    <DropdownMenuItem
                      key={type}
                      onClick={() => addSlide(type, currentSlideIndex)}
                    >
                      Add {type.replace(/_/g, ' ')} Slide
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <ScrollArea className="h-[calc(100vh-8rem)]">
              <div className="space-y-2 p-2">
                {currentDeck.slides.map((slide, index) => (
                  <Card
                    key={slide.id}
                    className={cn(
                      'cursor-pointer transition-all',
                      currentSlideIndex === index && 'ring-2 ring-primary'
                    )}
                    onClick={() => setCurrentSlide(index)}
                  >
                    <CardHeader className="p-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-muted-foreground">
                              {index + 1}
                            </span>
                            <h3 className="text-sm font-medium">{slide.title}</h3>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                            {slide.headline || 'No content yet'}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => duplicateSlide(slide.id)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleMoveSlide('up')}
                              disabled={index === 0}
                            >
                              <ChevronUp className="mr-2 h-4 w-4" />
                              Move Up
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleMoveSlide('down')}
                              disabled={index === currentDeck.slides.length - 1}
                            >
                              <ChevronDown className="mr-2 h-4 w-4" />
                              Move Down
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => removeSlide(slide.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      {slide.aiGenerated && (
                        <Badge variant="secondary" className="mt-2 h-5">
                          <Sparkles className="mr-1 h-3 w-3" />
                          AI Generated
                        </Badge>
                      )}
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Center Panel - Live Preview */}
          <div className="flex-1 bg-background p-6">
            <div className="mx-auto max-w-4xl">
              <Card className="aspect-video">
                <CardContent className="flex h-full flex-col justify-center p-12">
                  {currentSlide && (
                    <div className="space-y-6">
                      <div>
                        <h1 className="text-4xl font-bold">
                          {currentSlide.headline || 'Add a headline'}
                        </h1>
                        {currentSlide.subheadline && (
                          <p className="mt-2 text-xl text-muted-foreground">
                            {currentSlide.subheadline}
                          </p>
                        )}
                      </div>

                      {currentSlide.content?.bullets && currentSlide.content.bullets.length > 0 && (
                        <ul className="space-y-2">
                          {currentSlide.content.bullets.map((bullet, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                              <span className="text-lg">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {currentSlide.content?.paragraph && (
                        <p className="text-lg leading-relaxed">
                          {currentSlide.content.paragraph}
                        </p>
                      )}

                      {currentSlide.content?.charts && currentSlide.content.charts.length > 0 && (
                        <div className="space-y-4">
                          {currentSlide.content.charts.map((chart) => {
                            const template = getChartById(chart.templateId);
                            if (!template) return null;

                            return (
                              <div key={chart.id} className="bg-muted/20 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <h3 className="text-sm font-medium flex items-center gap-2">
                                    <span className="text-base">{template.icon}</span>
                                    {chart.name}
                                  </h3>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      const updatedCharts = currentSlide.content?.charts?.filter(c => c.id !== chart.id) || [];
                                      updateSlideContent(currentSlide.id, { charts: updatedCharts });
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <div className="w-full bg-white/5 rounded-md p-3 border border-white/10">
                                  <ChartRenderer
                                    template={template}
                                    data={chart.data}
                                    width={380}
                                    height={240}
                                    theme={chart.config.theme}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Preview Controls */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentSlide(Math.max(0, currentSlideIndex - 1))}
                  disabled={currentSlideIndex === 0}
                >
                  Previous
                </Button>
                <span className="px-4 text-sm text-muted-foreground">
                  {currentSlideIndex + 1} / {currentDeck.slides.length}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentSlide(Math.min(currentDeck.slides.length - 1, currentSlideIndex + 1))}
                  disabled={currentSlideIndex === currentDeck.slides.length - 1}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel - Content Editor */}
          <div className="w-[480px] border-l bg-muted/30">
            <Tabs defaultValue="content" className="h-full">
              <TabsList className="w-full rounded-none grid-cols-4 h-12">
                <TabsTrigger value="content" className="flex-1 px-3">
                  <Edit3 className="mr-1.5 h-4 w-4" />
                  Content
                </TabsTrigger>
                <TabsTrigger value="charts" className="flex-1 px-3">
                  <BarChart3 className="mr-1.5 h-4 w-4" />
                  Charts
                </TabsTrigger>
                <TabsTrigger value="ai" className="flex-1 px-3">
                  <Sparkles className="mr-1.5 h-4 w-4" />
                  AI Tools
                </TabsTrigger>
                <TabsTrigger value="design" className="flex-1 px-3">
                  <Palette className="mr-1.5 h-4 w-4" />
                  Design
                </TabsTrigger>
              </TabsList>

              <ScrollArea className="h-[calc(100vh-8rem)]">
                <TabsContent value="content" className="p-4 space-y-4">
                  {currentSlide && (
                    <>
                      <div>
                        <label className="text-sm font-medium">Headline</label>
                        <Input
                          value={currentSlide.headline || ''}
                          onChange={(e) => updateSlideContent(currentSlide.id, { headline: e.target.value })}
                          placeholder="Enter headline"
                          className="mt-1"
                          onSelect={(e) => setSelectedText((e.target as HTMLInputElement).value)}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Subheadline</label>
                        <Input
                          value={currentSlide.subheadline || ''}
                          onChange={(e) => updateSlideContent(currentSlide.id, { subheadline: e.target.value })}
                          placeholder="Enter subheadline (optional)"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Content</label>
                        <Textarea
                          value={currentSlide.content?.paragraph || ''}
                          onChange={(e) => updateSlideContent(currentSlide.id, { paragraph: e.target.value })}
                          placeholder="Enter main content"
                          className="mt-1 min-h-[200px]"
                          onSelect={(e) => setSelectedText((e.target as HTMLTextAreaElement).value)}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Bullet Points</label>
                        <div className="mt-1 space-y-2">
                          {(currentSlide.content?.bullets || []).map((bullet, index) => (
                            <Input
                              key={index}
                              value={bullet}
                              onChange={(e) => {
                                const newBullets = [...(currentSlide.content?.bullets || [])];
                                newBullets[index] = e.target.value;
                                updateSlideContent(currentSlide.id, { bullets: newBullets });
                              }}
                              placeholder={`Bullet point ${index + 1}`}
                            />
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newBullets = [...(currentSlide.content?.bullets || []), ''];
                              updateSlideContent(currentSlide.id, { bullets: newBullets });
                            }}
                          >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Bullet Point
                          </Button>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Speaker Notes</label>
                        <Textarea
                          value={currentSlide.notes || ''}
                          onChange={(e) => updateSlideContent(currentSlide.id, { notes: e.target.value })}
                          placeholder="Add notes for presenting"
                          className="mt-1 min-h-[100px]"
                        />
                      </div>
                    </>
                  )}
                </TabsContent>

                <TabsContent value="charts" className="h-full">
                  <Charts
                    onChartSelect={handleChartSelect}
                    currentTheme={currentDeck.theme === 'dark' ? 'dark' : 'light'}
                  />
                </TabsContent>

                <TabsContent value="ai" className="p-4 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">AI Enhancement</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={handleEnhanceContent}
                        disabled={!selectedText || aiGenerating}
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        {aiGenerating ? 'Enhancing...' : 'Enhance Selected Text'}
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={handleGenerateSuggestions}
                        disabled={aiGenerating}
                      >
                        <Lightbulb className="mr-2 h-4 w-4" />
                        {aiGenerating ? 'Generating...' : 'Get Suggestions'}
                      </Button>
                    </CardContent>
                  </Card>

                  {showSuggestions && suggestions.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Suggestions</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {suggestions.map((suggestion, index) => (
                            <div
                              key={index}
                              className="rounded-lg border bg-background p-3 text-sm"
                            >
                              <p>{suggestion}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Best Practices</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {currentSlide && TEMPLATES.CLASSIC.find(t => t.type === currentSlide.type) && (
                        <ul className="space-y-2 text-sm">
                          {TEMPLATES.CLASSIC.find(t => t.type === currentSlide.type)?.bestPractices.map((practice, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500 shrink-0" />
                              <span>{practice}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="design" className="p-4 space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Theme</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { name: 'MODERN', colors: ['bg-slate-600', 'bg-blue-500', 'bg-gray-400'], icon: '🚀' },
                          { name: 'MINIMAL', colors: ['bg-gray-800', 'bg-white', 'bg-gray-300'], icon: '✨' },
                          { name: 'BOLD', colors: ['bg-red-600', 'bg-yellow-500', 'bg-orange-500'], icon: '⚡' },
                          { name: 'ELEGANT', colors: ['bg-purple-600', 'bg-pink-400', 'bg-indigo-400'], icon: '💎' },
                          { name: 'TECH', colors: ['bg-cyan-600', 'bg-green-500', 'bg-teal-400'], icon: '🔬' },
                          { name: 'CREATIVE', colors: ['bg-pink-600', 'bg-yellow-400', 'bg-purple-400'], icon: '🎨' }
                        ].map((theme) => (
                          <Button
                            key={theme.name}
                            variant={currentDeck.theme === theme.name ? 'default' : 'outline'}
                            size="sm"
                            className="w-full h-auto p-3 flex flex-col gap-2"
                            onClick={() => {
                              updateDeckInfo({ theme: theme.name });
                              toast.success(`Applied ${theme.name.toLowerCase()} theme`);
                            }}
                          >
                            <div className="flex items-center gap-1.5">
                              <span>{theme.icon}</span>
                              <span className="text-xs font-medium">{theme.name}</span>
                            </div>
                            <div className="flex gap-1">
                              {theme.colors.map((color, i) => (
                                <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
                              ))}
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Layout Options</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Show Logo</span>
                        <Button variant="outline" size="sm">
                          Upload
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Slide Numbers</span>
                        <input type="checkbox" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Progress Bar</span>
                        <input type="checkbox" />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}