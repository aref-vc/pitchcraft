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
  List
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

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
    shared: false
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
    shared: true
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
    shared: false
  }
];

export default function DashboardPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [decks] = useState(mockDecks);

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
    // In real app, would load deck data first
    router.push('/editor');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">PitchCraft</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Settings</Button>
              <Button variant="ghost">Help</Button>
              <div className="h-8 w-8 rounded-full bg-primary/10" />
            </div>
          </div>
        </div>
      </header>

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
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="line-clamp-1">{deck.title}</CardTitle>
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