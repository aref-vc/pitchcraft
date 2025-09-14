# PitchCraft - Claude Code Configuration

## Project Overview

**PitchCraft** is an AI-powered pitch deck generator that creates compelling presentations in minutes. Built with Next.js 15.5.3 and powered by Google's Gemini API, it features unique template structures for different VC frameworks.

## Quick Start

**Development Server**: Port 3003
**Launch Command**: `npm run dev`
**URL**: http://localhost:3003

## Project Structure

### Core Components
- **Onboarding Flow**: 6-step wizard with template selection (`/onboarding`)
- **Slide Editor**: Three-panel editing interface (`/editor`)
- **Dashboard**: Deck management with search/filter (`/dashboard`)
- **Landing Page**: Feature showcase and templates (`/`)

### Key Files
- `src/lib/templates.ts` - Template structures for all frameworks
- `src/components/onboarding/OnboardingForm.tsx` - Multi-step form with template selection
- `src/app/api/ai/generate/route.ts` - AI content generation with fallback to mock data
- `src/components/ui/navigation-header.tsx` - Consistent navigation across app
- `src/store/editor.ts` - Zustand state management

## Template System (v3.0.0)

### Available Templates
1. **Classic Template** (10 slides): Traditional VC structure
2. **Sequoia Template** (11 slides): Company purpose-driven with traction focus
3. **Y Combinator Template** (11 slides): Simple, traction-first approach
4. **500 Startups Template** (10 slides): Customer acquisition and metrics focus

### Template Implementation
Each template in `src/lib/templates.ts` has:
- Unique slide sequence and order
- Framework-specific prompts and examples
- Distinct slide titles and descriptions
- Character limits optimized for each framework

## Development Workflow

### Running the App
```bash
cd "/Users/aref/Documents/Claude Code/pitch-deck-generator"
npm run dev
```

### Key Development Features
- **Hot Reload**: Next.js 15.5.3 with Turbopack
- **Mock Data**: Works without Gemini API key for development
- **TypeScript**: Full type safety with Zod validation
- **Dark Mode**: Complete theme system with persistence

### API Configuration
- **With API Key**: Full AI content generation
- **Without API Key**: Automatic fallback to realistic mock data
- **Environment**: Add `GEMINI_API_KEY` to `.env.local`

## Tech Stack

### Frontend
- **Framework**: Next.js 15.5.3 with App Router
- **UI Library**: Shadcn UI (Radix + Tailwind)
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS with dark mode

### Backend
- **API Routes**: Next.js API routes
- **AI Integration**: Google Gemini API
- **Database Ready**: Prisma ORM schema included

## Version History

### v3.0.0 (Current)
- ✅ Unique template structures for each framework
- ✅ Enhanced template selection UX with dedicated step
- ✅ Complete dark mode implementation
- ✅ Template-specific slide generation

### v2.0.0
- ✅ Consistent navigation header
- ✅ JetBrains Mono typography
- ✅ Comprehensive mock data system
- ✅ Mobile responsive improvements

### v1.0.0
- ✅ Core pitch deck functionality
- ✅ Multi-step onboarding
- ✅ Three-panel editor
- ✅ Dashboard management

## Testing & Quality Assurance

### Manual Testing Checklist
- [ ] Template selection generates unique slide structures
- [ ] Dark/light mode switching works properly
- [ ] Onboarding flow completes without issues
- [ ] Editor saves and loads content correctly
- [ ] Mock data fallback works when API key missing

### Known Issues
- Gemini API key validation shows errors in development (expected)
- Port 3000 conflicts resolved by auto-switching to 3003

## Architecture Decisions

### Template Architecture
- Separated template definitions from logic
- Each template has unique slide configurations
- Mock data respects template-specific structures
- Template selection isolated in dedicated onboarding step

### State Management
- Zustand for editor state (slides, current selection)
- React Hook Form for form state with Zod validation
- Local storage persistence for theme preferences

### Error Handling
- Graceful API key validation
- Automatic fallback to mock data
- Comprehensive error boundaries
- User-friendly error messages

## Deployment

### Local Development
- Port: 3003 (auto-selected if 3000 busy)
- Environment: `.env.local` with optional Gemini API key
- Hot reload with Turbopack for fast development

### Production Ready
- Vercel deployment ready
- Docker support included
- Environment variables properly configured
- Production build optimizations

## Future Enhancements

### Planned Features
- [ ] Export to PDF/PowerPoint
- [ ] Real-time collaboration
- [ ] Template customization UI
- [ ] Additional VC frameworks (Andreessen Horowitz, etc.)
- [ ] Content versioning and history

### Technical Improvements
- [ ] Database integration for deck persistence
- [ ] User authentication system
- [ ] Advanced AI prompt engineering
- [ ] Performance optimizations for large decks

---

**Note**: This project demonstrates modern React patterns, AI integration, and professional UX design. All templates are based on real VC framework methodologies and generate distinct slide structures.