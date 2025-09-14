import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Sparkles,
  FileText,
  Palette,
  Share2,
  Zap,
  Users,
  TrendingUp,
  Shield,
  ChevronRight,
  CheckCircle2,
  Layout
} from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Animated gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-accent/15 to-primary/15 rounded-full blur-3xl animate-pulse delay-1000"></div>

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>

        <div className="container relative mx-auto px-4 py-20">
          <div className="mx-auto max-w-5xl text-center">
            {/* Animated badge */}
            <div className="mb-8 flex justify-center">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 text-sm font-medium backdrop-blur-sm hover:bg-primary/20 transition-all duration-300 animate-fade-in">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
                  <Sparkles className="h-4 w-4" />
                  <span>AI-Powered Pitch Deck Generator</span>
                </div>
              </Badge>
            </div>

            {/* Hero headline with gradient text and animations */}
            <h1 className="mb-8 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl leading-tight">
              <span className="block mb-4">Create Pitch Decks</span>
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                That Convert
              </span>
            </h1>

            {/* Enhanced description */}
            <p className="mb-12 text-xl text-muted-foreground md:text-2xl max-w-4xl mx-auto leading-relaxed">
              Transform your startup vision into investor-ready presentations with
              <span className="text-primary font-semibold"> AI-powered content generation</span>,
              proven frameworks, and stunning visuals that secure funding.
            </p>

            {/* Enhanced CTA buttons */}
            <div className="flex flex-col gap-6 sm:flex-row sm:justify-center sm:gap-4 mb-16">
              <Link href="/onboarding">
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center gap-3">
                    <Sparkles className="h-5 w-5" />
                    <span>Start Creating Free</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
                >
                  <div className="flex items-center gap-3">
                    <Layout className="h-5 w-5" />
                    <span>View Dashboard</span>
                  </div>
                </Button>
              </Link>
            </div>

            {/* Visual indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground mb-12">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>AI-generated content</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Export to PDF/PowerPoint</span>
              </div>
            </div>

            {/* Floating preview mockup */}
            <div className="relative mx-auto max-w-4xl">
              <div className="relative bg-card/80 backdrop-blur-md rounded-2xl border border-border/50 shadow-2xl p-2 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-br from-background to-muted/20 rounded-xl p-8 border border-border/30">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <Badge variant="secondary" className="text-xs">PitchCraft Editor</Badge>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full w-3/4"></div>
                    <div className="h-3 bg-muted/40 rounded-full w-full"></div>
                    <div className="h-3 bg-muted/40 rounded-full w-5/6"></div>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="h-20 bg-primary/10 rounded-lg border border-primary/20"></div>
                      <div className="h-20 bg-accent/10 rounded-lg border border-accent/20"></div>
                      <div className="h-20 bg-muted/20 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Everything You Need to Impress Investors</h2>
            <p className="text-lg text-muted-foreground">
              Powerful features designed to help you create the perfect pitch
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>AI Content Generation</CardTitle>
                <CardDescription>
                  Generate compelling content for each slide using Google&apos;s Gemini AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Smart content suggestions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Industry-specific insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Tone adjustment options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Proven Templates</CardTitle>
                <CardDescription>
                  Start with templates from Y Combinator, Sequoia, and more
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>10+ slide structures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Best practice guidelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Real-world examples</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Beautiful Design</CardTitle>
                <CardDescription>
                  Professional themes and layouts powered by Shadcn UI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>6+ professional themes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Dark mode support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Custom branding options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Share2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Easy Export & Share</CardTitle>
                <CardDescription>
                  Export to PDF, PowerPoint, or share with a secure link
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>High-quality PDF export</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Editable PowerPoint files</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Password-protected sharing</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Collaboration Ready</CardTitle>
                <CardDescription>
                  Work with your team to perfect your pitch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Version history</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Comments and notes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Team workspace</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Data Visualizations</CardTitle>
                <CardDescription>
                  Create compelling charts and graphs for your metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Interactive charts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Market size calculators</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-500" />
                    <span>Growth projections</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Start with Proven Templates</h2>
            <p className="text-lg text-muted-foreground">
              Choose from templates used by successful startups
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'Classic 10-Slide',
                description: 'The most popular structure for investor pitches',
                badge: 'Most Popular'
              },
              {
                name: 'Y Combinator',
                description: 'Based on YC\'s successful pitch deck format',
                badge: 'YC Approved'
              },
              {
                name: 'Sequoia Capital',
                description: 'Following Sequoia\'s investment framework',
                badge: 'VC Favorite'
              },
              {
                name: '500 Startups',
                description: 'Optimized for accelerator applications',
                badge: 'Accelerator'
              }
            ].map((template) => (
              <Card key={template.name} className="group cursor-pointer transition-all hover:shadow-lg">
                <CardHeader>
                  <Badge className="mb-2 w-fit" variant="secondary">
                    {template.badge}
                  </Badge>
                  <CardTitle className="flex items-center justify-between">
                    {template.name}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Create Your Perfect Pitch?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of founders who&apos;ve successfully raised funding with our platform
            </p>
            <Link href="/editor">
              <Button size="lg" className="gap-2">
                Start Building Your Deck
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-semibold">PitchCraft</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 PitchCraft. Built with Shadcn UI and Gemini AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}