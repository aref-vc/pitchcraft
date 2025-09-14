'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  FileText,
  Calendar,
  Users,
  Eye,
  Edit,
  Copy,
  Trash2,
  Share2,
  Download,
  Sparkles,
  Grid,
  List,
  Check,
  X,
  Edit3
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useEditorStore } from '@/store/editor';

// Mock data - would come from database in real app
const mockDecks = [
  {
    id: '1',
    title: 'TechStartup Pitch Deck',
    description: 'Series A funding pitch for our AI-powered platform',
    template: 'CLASSIC',
    status: 'DRAFT',
    slides: 10,
    lastUpdated: new Date('2025-01-13'),
    createdAt: new Date('2025-01-10'),
    views: 45,
    shared: false,
    thumbnail: {
      title: 'TechStartup',
      subtitle: 'Revolutionizing AI Solutions',
      content: 'Empowering businesses with cutting-edge AI technology solutions.',
      hasChart: true
    },
    fullDeck: {
      id: '1',
      title: 'TechStartup Pitch Deck',
      description: 'Series A funding pitch for our AI-powered platform',
      template: 'CLASSIC',
      theme: 'MODERN',
      companyName: 'TechStartup',
      industry: 'Technology',
      stage: 'Series A',
      website: 'https://techstartup.com',
      slides: [
        {
          id: 'slide-1',
          type: 'TITLE',
          order: 0,
          title: 'Title Slide',
          headline: 'TechStartup',
          subheadline: 'Revolutionizing AI Solutions',
          content: { paragraph: 'Empowering businesses with cutting-edge AI technology solutions.' },
          isVisible: true,
          aiGenerated: true
        },
        {
          id: 'slide-2',
          type: 'PROBLEM',
          order: 1,
          title: 'Problem',
          headline: 'The Challenge We\'re Solving',
          subheadline: 'Businesses struggle with data-driven decision making',
          content: {
            paragraph: 'Companies are drowning in data but lack actionable insights.',
            bullets: ['Manual data analysis is time-consuming', 'Lack of real-time insights', 'Poor data visualization tools']
          },
          isVisible: true,
          aiGenerated: true
        },
        {
          id: 'slide-3',
          type: 'SOLUTION',
          order: 2,
          title: 'Solution',
          headline: 'AI-Powered Business Intelligence',
          subheadline: 'Transform your data into actionable insights',
          content: {
            paragraph: 'Our AI platform automatically analyzes data and provides real-time insights.',
            bullets: ['Automated data analysis', 'Real-time dashboard', 'Predictive analytics']
          },
          isVisible: true,
          aiGenerated: true
        },
        {
          id: 'slide-4',
          type: 'MARKET',
          order: 3,
          title: 'Market Opportunity',
          headline: 'Huge Market Opportunity',
          subheadline: '$50B TAM in Business Intelligence',
          content: {
            paragraph: 'The business intelligence market is rapidly growing.',
            charts: [{
              id: 'chart-tam',
              templateId: 'tam-sam-som',
              name: 'Market Size',
              type: 'bar',
              data: [
                { market: 'TAM', size: 50000000000, description: 'Total Addressable Market' },
                { market: 'SAM', size: 5000000000, description: 'Serviceable Addressable Market' },
                { market: 'SOM', size: 150000000, description: 'Serviceable Obtainable Market' }
              ],
              config: { width: 380, height: 240, theme: 'light' }
            }]
          },
          isVisible: true,
          aiGenerated: true
        }
      ]
    }
  },
  {
    id: '2',
    title: 'Q1 Investor Update',
    description: 'Quarterly update for existing investors',
    template: 'SEQUOIA',
    status: 'FINAL',
    slides: 8,
    lastUpdated: new Date('2025-01-12'),
    createdAt: new Date('2025-01-08'),
    views: 120,
    shared: true,
    thumbnail: {
      title: 'Q1 2025 Update',
      subtitle: 'Strong Growth & Key Metrics',
      content: 'Revenue up 300%, user base expanded to 50K+ active customers.',
      hasChart: true
    },
    fullDeck: {
      id: '2',
      title: 'Q1 Investor Update',
      description: 'Quarterly update for existing investors',
      template: 'SEQUOIA',
      theme: 'ELEGANT',
      companyName: 'GrowthCorp',
      industry: 'SaaS',
      stage: 'Series B',
      slides: [
        {
          id: 'slide-1',
          type: 'TITLE',
          order: 0,
          title: 'Title Slide',
          headline: 'Q1 2025 Update',
          subheadline: 'Strong Growth & Key Metrics',
          content: { paragraph: 'Revenue up 300%, user base expanded to 50K+ active customers.' },
          isVisible: true,
          aiGenerated: true
        },
        {
          id: 'slide-2',
          type: 'METRICS',
          order: 1,
          title: 'Key Metrics',
          headline: 'Exceptional Q1 Performance',
          subheadline: 'All metrics ahead of projections',
          content: {
            paragraph: 'Strong growth across all key performance indicators.',
            charts: [{
              id: 'chart-revenue',
              templateId: 'revenue-growth',
              name: 'Revenue Growth',
              type: 'line',
              data: [
                { month: 'Jan', revenue: 450000, projectedRevenue: 400000 },
                { month: 'Feb', revenue: 520000, projectedRevenue: 450000 },
                { month: 'Mar', revenue: 680000, projectedRevenue: 500000 }
              ],
              config: { width: 380, height: 240, theme: 'light' }
            }]
          },
          isVisible: true,
          aiGenerated: true
        }
      ]
    }
  },
  {
    id: '3',
    title: 'Product Launch Deck',
    description: 'Internal presentation for product launch strategy',
    template: 'YCOMBINATOR',
    status: 'REVIEW',
    slides: 12,
    lastUpdated: new Date('2025-01-11'),
    createdAt: new Date('2025-01-05'),
    views: 28,
    shared: false,
    thumbnail: {
      title: 'Product Launch 2025',
      subtitle: 'Next Generation Features',
      content: 'Introducing AI-powered analytics and real-time collaboration.',
      hasChart: false
    },
    fullDeck: {
      id: '3',
      title: 'Product Launch Deck',
      description: 'Internal presentation for product launch strategy',
      template: 'YCOMBINATOR',
      theme: 'TECH',
      companyName: 'InnovateCorp',
      industry: 'Software',
      stage: 'Growth',
      slides: [
        {
          id: 'slide-1',
          type: 'TITLE',
          order: 0,
          title: 'Title Slide',
          headline: 'Product Launch 2025',
          subheadline: 'Next Generation Features',
          content: { paragraph: 'Introducing AI-powered analytics and real-time collaboration.' },
          isVisible: true,
          aiGenerated: true
        },
        {
          id: 'slide-2',
          type: 'PRODUCT',
          order: 1,
          title: 'Product Overview',
          headline: 'Revolutionary New Features',
          subheadline: 'Built for the future of work',
          content: {
            paragraph: 'Our latest product release includes game-changing capabilities.',
            bullets: ['AI-powered analytics engine', 'Real-time collaboration tools', 'Advanced security features', 'Mobile-first design']
          },
          isVisible: true,
          aiGenerated: true
        }
      ]
    }
  }
];

export default function DashboardPage() {
  const router = useRouter();
  const { setDeck } = useEditorStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [decks, setDecks] = useState(mockDecks);
  const [editingDeck, setEditingDeck] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const filteredDecks = decks.filter(deck =>
    deck.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deck.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return 'secondary';
      case 'REVIEW':
        return 'warning';
      case 'FINAL':
        return 'success';
      default:
        return 'default';
    }
  };

  const handleCreateNew = () => {
    router.push('/onboarding');
  };

  const handleOpenDeck = (deckId: string) => {
    const deck = decks.find(d => d.id === deckId);
    if (deck?.fullDeck) {
      setDeck(deck.fullDeck);
      router.push('/editor');
    }
  };

  const handleStartEdit = (deck: any) => {
    setEditingDeck(deck.id);
    setEditTitle(deck.title);
  };

  const handleSaveEdit = (deckId: string) => {
    if (editTitle.trim()) {
      setDecks(prevDecks =>
        prevDecks.map(deck =>
          deck.id === deckId ? { ...deck, title: editTitle.trim() } : deck
        )
      );
    }
    setEditingDeck(null);
    setEditTitle('');
  };

  const handleCancelEdit = () => {
    setEditingDeck(null);
    setEditTitle('');
  };

  const DeckThumbnail = ({ deck }: { deck: any }) => (
    <div className="aspect-video bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-lg p-4 border mb-4 relative overflow-hidden">
      <div className="h-full flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
            {deck.thumbnail.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-1">
            {deck.thumbnail.subtitle}
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-xs text-slate-500 dark:text-slate-500 line-clamp-2">
            {deck.thumbnail.content}
          </p>
          {deck.thumbnail.hasChart && (
            <div className="flex items-end justify-end space-x-1">
              <div className="h-6 w-1 bg-blue-400 rounded-sm"></div>
              <div className="h-8 w-1 bg-blue-500 rounded-sm"></div>
              <div className="h-4 w-1 bg-blue-300 rounded-sm"></div>
              <div className="h-10 w-1 bg-blue-600 rounded-sm"></div>
              <div className="h-6 w-1 bg-blue-400 rounded-sm"></div>
            </div>
          )}
        </div>
      </div>
      <div className="absolute top-2 right-2">
        <Badge variant="outline" className="text-xs">
          {deck.template}
        </Badge>
      </div>
    </div>
  );

  return (
    <div className="bg-background">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Pitch Decks</h1>
          <p className="mt-2 text-muted-foreground">
            Create, manage, and share your pitch decks
          </p>
        </div>

        {/* Actions Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search decks..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>All Decks</DropdownMenuItem>
                <DropdownMenuItem>Draft</DropdownMenuItem>
                <DropdownMenuItem>In Review</DropdownMenuItem>
                <DropdownMenuItem>Final</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Recently Updated</DropdownMenuItem>
                <DropdownMenuItem>Most Viewed</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
              {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
            </Button>
            <Button onClick={handleCreateNew}>
              <Plus className="mr-2 h-4 w-4" />
              New Deck
            </Button>
          </div>
        </div>

        {/* Decks Grid/List */}
        {filteredDecks.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="mx-auto max-w-sm">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No pitch decks yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Get started by creating your first pitch deck with AI assistance
              </p>
              <Button className="mt-4" onClick={handleCreateNew}>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Deck
              </Button>
            </div>
          </Card>
        ) : (
          <div className={viewMode === 'grid'
            ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
            : 'space-y-4'
          }>
            {filteredDecks.map((deck) => (
              <Card
                key={deck.id}
                className="group relative transition-all hover:shadow-lg"
              >
                <div className="p-4 pb-0">
                  <DeckThumbnail deck={deck} />
                </div>
                <CardHeader className="pt-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {editingDeck === deck.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleSaveEdit(deck.id);
                              } else if (e.key === 'Escape') {
                                handleCancelEdit();
                              }
                            }}
                            className="text-lg font-semibold"
                            autoFocus
                          />
                          <Button
                            size="sm"
                            onClick={() => handleSaveEdit(deck.id)}
                            className="h-8 w-8 p-0"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            className="h-8 w-8 p-0"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 group/title">
                          <CardTitle
                            className="line-clamp-1 flex-1 cursor-pointer"
                            onClick={() => handleStartEdit(deck)}
                          >
                            {deck.title}
                          </CardTitle>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleStartEdit(deck)}
                            className="h-6 w-6 p-0 opacity-0 group-hover/title:opacity-100 transition-opacity"
                          >
                            <Edit3 className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                      <CardDescription className="mt-1 line-clamp-2">
                        {deck.description}
                      </CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleOpenDeck(deck.id)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStartEdit(deck)}>
                          <Edit3 className="mr-2 h-4 w-4" />
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <Badge variant={getStatusColor(deck.status) as any}>
                      {deck.status}
                    </Badge>
                    <Badge variant="outline">{deck.template}</Badge>
                    {deck.shared && (
                      <Badge variant="secondary">
                        <Share2 className="mr-1 h-3 w-3" />
                        Shared
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        {deck.slides} slides
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {deck.views} views
                      </span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-0">
                  <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Updated {formatDistanceToNow(deck.lastUpdated, { addSuffix: true })}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenDeck(deck.id)}
                    >
                      Open
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* Templates Section */}
        <div className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold">Start with a Template</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Classic 10-Slide', description: 'Most popular investor pitch' },
              { name: 'Y Combinator', description: 'YC application format' },
              { name: 'Sequoia Capital', description: 'VC-focused framework' },
              { name: '500 Startups', description: 'Accelerator optimized' }
            ].map((template) => (
              <Card
                key={template.name}
                className="cursor-pointer transition-all hover:shadow-md"
                onClick={handleCreateNew}
              >
                <CardHeader>
                  <CardTitle className="text-base">{template.name}</CardTitle>
                  <CardDescription className="text-xs">
                    {template.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}