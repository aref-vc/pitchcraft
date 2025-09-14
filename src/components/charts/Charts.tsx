'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Edit3,
  Trash2,
  Download,
  Copy,
  BarChart3,
  PieChart,
  TrendingUp,
  Target,
  Users,
  DollarSign
} from 'lucide-react';
import { ChartRenderer } from './ChartRenderer';
import { CHART_TEMPLATES, getChartsByCategory, getChartById, ChartTemplate } from './chart-templates';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ChartsProps {
  onChartSelect: (chart: any) => void;
  currentTheme?: 'light' | 'dark';
}

const CATEGORY_ICONS = {
  financial: DollarSign,
  growth: TrendingUp,
  market: Target,
  comparison: BarChart3,
  distribution: PieChart
} as const;

const CATEGORY_COLORS = {
  financial: 'bg-green-100 text-green-700 border-green-200',
  growth: 'bg-blue-100 text-blue-700 border-blue-200',
  market: 'bg-purple-100 text-purple-700 border-purple-200',
  comparison: 'bg-orange-100 text-orange-700 border-orange-200',
  distribution: 'bg-pink-100 text-pink-700 border-pink-200'
} as const;

export function Charts({ onChartSelect, currentTheme = 'light' }: ChartsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('financial');
  const [selectedTemplate, setSelectedTemplate] = useState<ChartTemplate | null>(null);
  const [customData, setCustomData] = useState<string>('');
  const [showDataEditor, setShowDataEditor] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('browse');

  const categories = [
    { id: 'financial', name: 'Financial', icon: DollarSign },
    { id: 'growth', name: 'Growth', icon: TrendingUp },
    { id: 'market', name: 'Market', icon: Target },
    { id: 'comparison', name: 'Comparison', icon: BarChart3 },
    { id: 'distribution', name: 'Distribution', icon: PieChart }
  ];

  const selectedCategoryCharts = getChartsByCategory(selectedCategory);

  const handleTemplateSelect = (template: ChartTemplate) => {
    setSelectedTemplate(template);
    setCustomData(JSON.stringify(template.sampleData, null, 2));
    setShowDataEditor(false);
    setCurrentTab('customize');
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedTemplate(null);
    setCustomData('');
    setCurrentTab('browse');
  };

  const handleAddChart = () => {
    if (!selectedTemplate) {
      toast.error('Please select a chart template first');
      return;
    }

    let data = selectedTemplate.sampleData;

    if (customData.trim()) {
      try {
        data = JSON.parse(customData);
      } catch (error) {
        toast.error('Invalid JSON data format');
        return;
      }
    }

    const chart = {
      id: `chart-${Date.now()}`,
      templateId: selectedTemplate.id,
      name: selectedTemplate.name,
      type: selectedTemplate.type,
      data,
      config: {
        width: 380,
        height: 240,
        theme: currentTheme
      }
    };

    onChartSelect(chart);
    toast.success(`${selectedTemplate.name} chart added to slide`);
  };

  const handleUseTemplate = (template: ChartTemplate) => {
    handleTemplateSelect(template);
    handleAddChart();
  };

  const formatDataExample = (template: ChartTemplate) => {
    return JSON.stringify(template.dataStructure.example, null, 2);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="h-4 w-4" />
          Chart Library
        </h3>

        {/* Category Selection */}
        <div className="grid grid-cols-2 gap-1.5 mb-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleCategorySelect(category.id)}
                className="h-auto p-1.5 flex flex-col gap-0.5 text-xs"
              >
                <IconComponent className="h-3 w-3" />
                <span className="text-[10px] leading-tight">{category.name}</span>
              </Button>
            );
          })}
        </div>

        <Separator className="my-4" />
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4 pb-4">
          <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="browse">Browse Charts</TabsTrigger>
              <TabsTrigger value="customize" disabled={!selectedTemplate}>
                Customize
              </TabsTrigger>
            </TabsList>

            <TabsContent value="browse" className="space-y-3">
              {selectedCategoryCharts.map((template) => (
                <Card
                  key={template.id}
                  className={cn(
                    "cursor-pointer transition-all hover:shadow-md",
                    selectedTemplate?.id === template.id && "ring-2 ring-primary"
                  )}
                  onClick={() => handleTemplateSelect(template)}
                >
                  <CardHeader className="p-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-1.5 flex-1">
                        <span className="text-sm">{template.icon}</span>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xs font-medium leading-tight">{template.name}</CardTitle>
                          <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">
                            {template.description}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[9px] px-1.5 py-0.5 h-auto shrink-0 ml-1",
                          CATEGORY_COLORS[template.category as keyof typeof CATEGORY_COLORS]
                        )}
                      >
                        {template.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <div className="bg-muted/30 rounded-lg p-3 h-[120px] flex items-center justify-center">
                      <div className="w-full h-full">
                        <ChartRenderer
                          template={template}
                          width={260}
                          height={100}
                          theme={currentTheme}
                        />
                      </div>
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 h-7 text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUseTemplate(template);
                        }}
                      >
                        <Plus className="mr-1 h-2.5 w-2.5" />
                        Use
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 px-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTemplateSelect(template);
                        }}
                      >
                        <Edit3 className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="customize" className="space-y-4">
              {selectedTemplate && (
                <>
                  <Card>
                    <CardHeader className="p-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <span className="text-base">{selectedTemplate.icon}</span>
                        {selectedTemplate.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-3 pt-0">
                      <div className="bg-muted/30 rounded-lg p-3 h-[180px] flex items-center justify-center">
                        <div className="w-full h-full">
                          <ChartRenderer
                            template={selectedTemplate}
                            data={customData ? JSON.parse(customData) : undefined}
                            width={320}
                            height={160}
                            theme={currentTheme}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="p-3">
                      <CardTitle className="text-sm">Data Structure</CardTitle>
                    </CardHeader>
                    <CardContent className="p-3 pt-0">
                      <div className="space-y-2">
                        <div>
                          <Label className="text-xs font-medium">Required Fields</Label>
                          <div className="flex gap-1 mt-1">
                            {selectedTemplate.dataStructure.required.map((field) => (
                              <Badge key={field} variant="secondary" className="text-xs">
                                {field}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs font-medium">Optional Fields</Label>
                          <div className="flex gap-1 mt-1 flex-wrap">
                            {selectedTemplate.dataStructure.optional.map((field) => (
                              <Badge key={field} variant="outline" className="text-xs">
                                {field}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="p-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm">Chart Data</CardTitle>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setShowDataEditor(!showDataEditor)}
                        >
                          <Edit3 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-3 pt-0">
                      {showDataEditor ? (
                        <div className="space-y-3">
                          <Textarea
                            value={customData}
                            onChange={(e) => setCustomData(e.target.value)}
                            placeholder="Enter JSON data..."
                            className="font-mono text-xs min-h-[200px]"
                          />
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => {
                                try {
                                  JSON.parse(customData);
                                  setShowDataEditor(false);
                                  toast.success('Data updated successfully');
                                } catch (error) {
                                  toast.error('Invalid JSON format');
                                }
                              }}
                            >
                              Apply
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setCustomData(JSON.stringify(selectedTemplate.sampleData, null, 2));
                                toast.success('Reset to sample data');
                              }}
                            >
                              Reset
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-muted/30 rounded-lg p-3">
                          <pre className="text-xs font-mono text-muted-foreground">
                            {formatDataExample(selectedTemplate)}
                          </pre>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <div className="flex gap-2">
                    <Button onClick={handleAddChart} className="flex-1">
                      <Plus className="mr-2 h-4 w-4" />
                      Add to Slide
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}