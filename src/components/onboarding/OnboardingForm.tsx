'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Building2, Target, Lightbulb, Users } from 'lucide-react';
import { useEditorStore } from '@/store/editor';
import { apiClient } from '@/lib/api-client';
import { SlideType } from '@/types';
import { TEMPLATES } from '@/lib/templates';
import { toast } from 'sonner';

const onboardingSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  industry: z.string().min(1, 'Industry is required'),
  stage: z.string().min(1, 'Stage is required'),
  description: z.string().min(10, 'Please provide a brief description'),
  website: z.string().optional().or(z.literal('')).refine(
    (val) => {
      if (!val || val === '') return true;
      // Allow common URL formats and automatically prepend https if missing
      const urlPattern = /^(https?:\/\/)?([\w\-]+(\.[\w\-]+)+)(\/.*)?$/;
      return urlPattern.test(val);
    },
    {
      message: 'Please enter a valid website URL (e.g., example.com or https://example.com)'
    }
  ),
  targetMarket: z.string().min(1, 'Target market is required'),
  problemStatement: z.string().min(10, 'Please describe the problem'),
  solution: z.string().min(10, 'Please describe your solution'),
  uniqueValue: z.string().min(10, 'Please describe your unique value'),
  competitors: z.string().optional(),
  teamSize: z.coerce.number().min(1).optional(),
  fundingGoal: z.coerce.number().optional(),
  template: z.enum(['CLASSIC', 'SEQUOIA', 'YCOMBINATOR', 'FIVE_HUNDRED'])
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'E-commerce',
  'Education',
  'Real Estate',
  'Transportation',
  'Entertainment',
  'Food & Beverage',
  'Energy',
  'Manufacturing',
  'Agriculture',
  'Other'
];

const STAGES = [
  'Idea',
  'Pre-seed',
  'Seed',
  'Series A',
  'Series B',
  'Series C+',
  'Growth',
  'Public'
];

export default function OnboardingForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const { setDeck, setAiGenerating } = useEditorStore();

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      companyName: '',
      industry: '',
      stage: '',
      description: '',
      website: '',
      targetMarket: '',
      problemStatement: '',
      solution: '',
      uniqueValue: '',
      competitors: '',
      template: 'CLASSIC'
    }
  });

  const steps = [
    { title: 'Company Info', icon: Building2 },
    { title: 'Problem & Solution', icon: Lightbulb },
    { title: 'Market & Competition', icon: Target },
    { title: 'Team & Funding', icon: Users },
    { title: 'Choose Template', icon: Sparkles }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const validateCurrentStep = async () => {
    const fieldsToValidate: Record<number, (keyof OnboardingFormData)[]> = {
      0: ['companyName', 'industry', 'stage', 'description'],
      1: ['problemStatement', 'solution', 'uniqueValue'],
      2: ['targetMarket'],
      3: [], // Optional fields
      4: ['template']
    };

    const fields = fieldsToValidate[currentStep];
    if (!fields || fields.length === 0) return true;

    const result = await form.trigger(fields);
    if (!result) {
      toast.error('Please fill in all required fields');
    }
    return result;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (data: OnboardingFormData) => {
    // Normalize website URL if provided
    if (data.website && data.website !== '' && !data.website.startsWith('http')) {
      data.website = `https://${data.website}`;
    }

    setIsGenerating(true);
    setAiGenerating(true);

    try {
      // Create initial deck structure
      const templateSlides = TEMPLATES[data.template];
      const slides = await Promise.all(
        templateSlides.map(async (template, index) => {
          try {
            // Generate content for each slide using API
            const content = await apiClient.generateSlideContent(
              template.type,
              {
                name: data.companyName,
                industry: data.industry,
                description: data.description,
                stage: data.stage,
                targetMarket: data.targetMarket,
                uniqueValue: data.uniqueValue,
                competitors: data.competitors?.split(',').map(c => c.trim())
              }
            );

            return {
              id: `slide-${index}`,
              type: template.type,
              order: index,
              title: template.title,
              headline: content.headline || '',
              subheadline: content.subheadline,
              content,
              notes: '',
              isVisible: true,
              aiGenerated: true
            };
          } catch (error) {
            console.log(`Using fallback content for slide ${template.type}`);
            // Return a slide with placeholder content if generation fails
            return {
              id: `slide-${index}`,
              type: template.type,
              order: index,
              title: template.title,
              headline: template.title,
              subheadline: 'Add your content here',
              content: {},
              notes: '',
              isVisible: true,
              aiGenerated: false
            };
          }
        })
      );

      // Create the deck
      const newDeck = {
        id: `deck-${Date.now()}`,
        title: `${data.companyName} Pitch Deck`,
        description: data.description,
        template: data.template,
        theme: 'MODERN',
        companyName: data.companyName,
        industry: data.industry,
        stage: data.stage,
        website: data.website,
        slides
      };

      // Set the deck in store
      setDeck(newDeck);

      // Show success message
      toast.success('Pitch deck created successfully!');

      // Navigate to editor
      router.push('/editor');
    } catch (error) {
      console.error('Error generating deck:', error);
      toast.error('Failed to create pitch deck. Please try again.');
    } finally {
      setIsGenerating(false);
      setAiGenerating(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Let's Build Your Pitch Deck</h1>
          <p className="mt-2 text-muted-foreground">
            Answer a few questions and we'll generate a professional pitch deck for you
          </p>
        </div>

        <Progress value={progress} className="mb-8" />

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              {React.createElement(steps[currentStep].icon, { className: 'h-5 w-5' })}
              <CardTitle>{steps[currentStep].title}</CardTitle>
            </div>
            <CardDescription>
              Step {currentStep + 1} of {steps.length}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Inc." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Industry</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your industry" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {INDUSTRIES.map((industry) => (
                                <SelectItem key={industry} value={industry}>
                                  {industry}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="stage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Stage</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your stage" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {STAGES.map((stage) => (
                                <SelectItem key={stage} value={stage}>
                                  {stage}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Brief description of what your company does..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Describe your company in 2-3 sentences
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="website"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Website (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="https://example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="problemStatement"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Problem Statement</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="What problem are you solving?"
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Describe the problem your company solves
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="solution"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Solution</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="How does your product/service solve this problem?"
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Explain your solution to the problem
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="uniqueValue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unique Value Proposition</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="What makes your solution unique?"
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            What sets you apart from alternatives?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="targetMarket"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target Market</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Who are your target customers?"
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Describe your ideal customer and market size
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="competitors"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Main Competitors (Optional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Competitor 1, Competitor 2, Competitor 3"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            List your main competitors separated by commas
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="teamSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team Size (Optional)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="5" {...field} />
                          </FormControl>
                          <FormDescription>
                            How many people are on your team?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fundingGoal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Funding Goal (Optional)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="1000000" {...field} />
                          </FormControl>
                          <FormDescription>
                            How much funding are you seeking?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="template"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Choose a Template</FormLabel>
                          <FormControl>
                            <Tabs defaultValue={field.value} onValueChange={field.onChange}>
                              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                                <TabsTrigger value="CLASSIC">Classic</TabsTrigger>
                                <TabsTrigger value="SEQUOIA">Sequoia</TabsTrigger>
                                <TabsTrigger value="YCOMBINATOR">YC</TabsTrigger>
                                <TabsTrigger value="FIVE_HUNDRED">500</TabsTrigger>
                              </TabsList>
                              <TabsContent value="CLASSIC" className="mt-4">
                                <Card>
                                  <CardHeader>
                                    <CardTitle>Classic 10-Slide</CardTitle>
                                    <CardDescription>
                                      The most popular structure for investor pitches
                                    </CardDescription>
                                  </CardHeader>
                                  <CardContent>
                                    <ul className="space-y-1 text-sm text-muted-foreground">
                                      <li>• Title & Vision</li>
                                      <li>• Problem</li>
                                      <li>• Solution</li>
                                      <li>• Market Opportunity</li>
                                      <li>• Product</li>
                                      <li>• Business Model</li>
                                      <li>• Go-to-Market</li>
                                      <li>• Competition</li>
                                      <li>• Team</li>
                                      <li>• The Ask</li>
                                    </ul>
                                  </CardContent>
                                </Card>
                              </TabsContent>
                              <TabsContent value="SEQUOIA" className="mt-4">
                                <Card>
                                  <CardHeader>
                                    <CardTitle>Sequoia Capital</CardTitle>
                                    <CardDescription>
                                      Based on Sequoia's investment framework
                                    </CardDescription>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      Focuses on market size, product-market fit, and team strength
                                    </p>
                                  </CardContent>
                                </Card>
                              </TabsContent>
                              <TabsContent value="YCOMBINATOR" className="mt-4">
                                <Card>
                                  <CardHeader>
                                    <CardTitle>Y Combinator</CardTitle>
                                    <CardDescription>
                                      YC's proven pitch deck format
                                    </CardDescription>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      Emphasizes problem clarity, traction, and growth potential
                                    </p>
                                  </CardContent>
                                </Card>
                              </TabsContent>
                              <TabsContent value="FIVE_HUNDRED" className="mt-4">
                                <Card>
                                  <CardHeader>
                                    <CardTitle>500 Startups</CardTitle>
                                    <CardDescription>
                                      Optimized for accelerator applications
                                    </CardDescription>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      Focuses on metrics, growth, and scalability
                                    </p>
                                  </CardContent>
                                </Card>
                              </TabsContent>
                            </Tabs>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>

                  {currentStep < steps.length - 1 ? (
                    <Button type="button" onClick={handleNext}>
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button type="submit" disabled={isGenerating}>
                      {isGenerating ? (
                        <>
                          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Generate Pitch Deck
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}