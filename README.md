# PitchCraft - AI-Powered Pitch Deck Generator

<div align="center">
  <h3>✨ Create compelling pitch decks in minutes with AI assistance</h3>
  <p>Version 4.0.0</p>
</div>

## 🚀 Features

### Core Functionality
- **AI-Powered Content Generation** - Leverages Google's Gemini API to generate compelling content for each slide
- **Multi-Step Onboarding Wizard** - Guided flow to collect company information and preferences
- **Three-Panel Slide Editor** - Professional editing interface with live preview
- **Dashboard** - Manage multiple pitch decks with search, filter, and quick actions
- **Template Library** - Start with proven templates from Y Combinator, Sequoia Capital, 500 Startups, and Classic
- **🎨 NEW: Professional Theme System** - 6 vibrant themes (Modern, Minimal, Bold, Elegant, Tech, Creative) with gradient backgrounds
- **✏️ NEW: Inline Rich Text Editing** - Direct slide editing with floating formatting toolbar (bold, italic, underline, font sizes, links, images)
- **🖼️ NEW: Visual Slide Previews** - Thumbnails reflect actual theme styling in sidebar navigation
- **🌙 Full Dark Mode Support** - Complete dark/light theme switching with system preference detection
- **🎯 Unique Template Structures** - Each framework generates distinct slide sequences based on their methodology
- **📱 Responsive Design** - Optimized layouts for all screen sizes with proper aspect ratios

### Slide Types Supported
- Title & Vision
- Problem Statement
- Solution
- Market Opportunity
- Product Demo
- Business Model
- Go-to-Market Strategy
- Competition Analysis
- Team
- Financial Projections
- Traction
- The Ask
- Contact Information

### Design & Export
- **6 Professional Themes** - Modern, Minimal, Bold, Elegant, Tech, Creative with vibrant gradient backgrounds
- **Floating Text Toolbar** - Rich formatting with bold, italic, underline, font sizes, links, and image uploads
- **Live Theme Previews** - Slide thumbnails show actual theme styling
- **Dark/Light Mode** - Complete theme switching with system preference detection
- **Export Ready** - Structured for PDF, PowerPoint, and shareable link export
- **Responsive Design** - Optimized for all devices with proper aspect ratios

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 with TypeScript and Turbopack
- **React**: React 19.1.0 with modern hooks and state management
- **UI Library**: Shadcn UI (Radix UI + Tailwind CSS)
- **State Management**: Zustand for editor state
- **Forms**: React Hook Form + Zod validation
- **AI Integration**: Google Gemini API with intelligent fallbacks
- **Rich Text Editing**: ContentEditable API with Selection/Range APIs
- **Database**: Prisma ORM (PostgreSQL ready)
- **Styling**: Tailwind CSS with CSS variables and glassmorphism effects

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/aref-vc/pitchcraft.git
cd pitchcraft
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key at: https://makersuite.google.com/app/apikey

4. Run the development server:
```bash
npm run dev
```

Open http://localhost:3000 to see the application.

## 🎯 Quick Start

1. **Landing Page** (`/`) - Explore features and templates
2. **Dashboard** (`/dashboard`) - Manage your pitch decks
3. **Onboarding** (`/onboarding`) - Start creating a new deck
4. **Editor** (`/editor`) - Edit and preview your slides

## 📁 Project Structure

```
pitch-deck-generator/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── api/                # API routes for AI operations
│   │   ├── dashboard/          # Dashboard page
│   │   ├── editor/             # Slide editor page
│   │   └── onboarding/         # Onboarding flow
│   ├── components/
│   │   ├── ui/                 # Shadcn UI components
│   │   └── onboarding/         # Onboarding form component
│   ├── lib/
│   │   ├── api-client.ts       # Centralized API client
│   │   ├── gemini/             # Gemini AI integration
│   │   └── templates.ts        # Slide templates
│   ├── store/
│   │   └── editor.ts           # Zustand store
│   └── types/
│       └── index.ts            # TypeScript definitions
├── prisma/
│   └── schema.prisma           # Database schema
└── PRD.md                      # Product Requirements Document
```

## 🔧 Configuration

### Without Gemini API Key
The app works without an API key by providing mock data. This is useful for development and testing.

### With Gemini API Key
Add your key to `.env.local` for full AI functionality:
- Content generation for all slide types
- Content enhancement
- Smart suggestions
- Industry-specific insights

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
```bash
docker build -t pitchcraft .
docker run -p 3000:3000 pitchcraft
```

## 📝 API Routes

- `POST /api/ai/generate` - Generate slide content
- `POST /api/ai/enhance` - Enhance existing content
- `POST /api/ai/suggest` - Get improvement suggestions
- `GET/POST /api/decks` - CRUD operations for decks (pending implementation)

## 🎨 Customization

### Themes
Modify themes in `src/app/globals.css` using CSS variables.

### Templates
Add new templates in `src/lib/templates.ts`.

### Slide Types
Extend `SlideType` enum in `src/types/index.ts`.

## 🔄 Version History

### v4.0.0 (2025-01-20)
- **🎨 Professional Theme System**: 6 vibrant themes with gradient backgrounds (Modern, Minimal, Bold, Elegant, Tech, Creative)
- **✏️ Inline Rich Text Editing**: Direct slide editing with floating formatting toolbar
  - Bold, italic, underline text formatting
  - Font size controls and text alignment
  - Link insertion and image upload capabilities
  - ContentEditable API with Selection/Range handling
- **🖼️ Visual Slide Previews**: Thumbnails now reflect actual theme styling in sidebar
- **📱 Responsive Layout Improvements**: Fixed aspect ratios and container sizing issues
- **🛠️ Enhanced UX**: Save, Preview & Export functionality with comprehensive chart system

### v3.0.0 (2025-01-14)
- **✨ Unique Template Structures**: Each framework now generates distinct slide sequences
  - **Sequoia Template**: 11 slides with company purpose and traction focus
  - **Y Combinator Template**: 11 slides with simple, traction-first approach
  - **500 Startups Template**: 10 slides with customer acquisition and metrics focus
  - **Classic Template**: Traditional 10-slide VC structure
- **🚀 Enhanced Template Selection UX**: Added dedicated step 6 for template confirmation
- **🌙 Full Dark Mode Support**: Complete dark/light theme system with theme switching
- **🎯 Template-Specific Content**: Each template generates unique slide structures instead of defaulting to Classic

### v2.0.0 (2025-01-14)
- **🚀 Major UX Improvements**: Added consistent navigation header across all pages
- **🔧 Critical Bug Fixes**: Resolved API 500 errors with comprehensive mock data system
- **🎨 Typography Upgrade**: Implemented JetBrains Mono font throughout the application
- **✅ Form Enhancements**: Fixed URL validation to accept flexible formats (www.site.com)
- **📱 Mobile Improvements**: Better responsive design and navigation
- **⚡ Performance**: Improved error handling and fallback systems

### v1.0.0 (2025-01-14)
- Initial release
- Core pitch deck creation functionality
- AI-powered content generation
- Multi-step onboarding
- Three-panel editor
- Dashboard for deck management

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Shadcn UI](https://ui.shadcn.com/)
- AI powered by [Google Gemini](https://deepmind.google/technologies/gemini/)
- Created with [Claude Code](https://claude.ai/code)

---

<div align="center">
  Made with ❤️ using Claude Code and Shadcn UI
</div>