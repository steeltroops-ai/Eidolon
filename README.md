# Eidolon - AI-Powered Knowledge Graph

An AI-powered personal knowledge management system that visualizes and organizes knowledge nodes in an interactive force-directed graph. Built with Next.js 16, React 19, and TypeScript 5.

## Features

- Interactive force-directed graph visualization
- AI assistant powered by Google Gemini
- Multiple capture modes (text, voice, quick notes)
- Public/private knowledge sharing
- Community features and interest matching
- Chronological and relevance-based layouts

## Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **Runtime**: React 19.2.0 with TypeScript 5
- **Package Manager**: Bun
- **Styling**: Tailwind CSS 4 with custom glass-morphism theme
- **Icons**: Lucide React
- **AI**: Google Gemini API (gemini-2.5-flash-preview-09-2025)
- **Testing**: Jest with React Testing Library

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Main application entry point
│   ├── globals.css        # Global styles & Tailwind
│   └── __tests__/         # Integration tests
├── components/            # React components
│   ├── graph/            # Graph visualization components
│   ├── chat/             # Chat interface components
│   ├── capture/          # Capture mode components
│   ├── library/          # Library view components
│   ├── feed/             # Social feed components
│   ├── profile/          # Profile components
│   ├── interests/        # Interests view components
│   ├── community/        # Community view components
│   ├── layout/           # Layout components (Sidebar, Header)
│   ├── ui/               # Reusable UI components
│   └── index.ts          # Barrel export
├── hooks/                # Custom React hooks
│   ├── useNodes.ts       # Node state management
│   ├── useChat.ts        # Chat state management
│   ├── useCapture.ts     # Capture functionality
│   ├── useFeed.ts        # Feed state management
│   ├── useProfile.ts     # Profile state management
│   ├── useNavigation.ts  # Navigation state
│   ├── useViewState.ts   # View state management
│   ├── useQuickActions.ts # Quick actions state
│   ├── useNodeInspector.ts # Node inspector state
│   └── index.ts          # Barrel export
├── services/             # API and external services
│   ├── gemini.ts         # Gemini API integration
│   └── index.ts          # Barrel export
├── types/                # TypeScript type definitions
│   ├── node.ts           # Node and Edge types
│   ├── user.ts           # User and Profile types
│   ├── feed.ts           # Feed post types
│   ├── chat.ts           # Chat message types
│   ├── interest.ts       # Interest types
│   ├── friend.ts         # Friend types
│   └── index.ts          # Barrel export
├── constants/            # Application constants
│   ├── theme.ts          # Theme configuration
│   ├── palette.ts        # Color palette
│   ├── mockData.ts       # Initial mock data
│   └── index.ts          # Barrel export
└── utils/                # Utility functions
    ├── date.ts           # Date formatting utilities
    ├── color.ts          # Color helper functions
    └── index.ts          # Barrel export
```

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
import { useNodes } from '@/hooks';
import { Node, Edge } from '@/types';
import { callGemini } from '@/services';
import { THEME, PALETTE } from '@/constants';
import { formatDate } from '@/utils';
```

Configured aliases:
- `@/*` → `./src/*`
- `@/components/*` → `./src/components/*`
- `@/hooks/*` → `./src/hooks/*`
- `@/types/*` → `./src/types/*`
- `@/utils/*` → `./src/utils/*`
- `@/services/*` → `./src/services/*`
- `@/constants/*` → `./src/constants/*`

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed on your system
- Google Gemini API key

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd eidolon
```

2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables:

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Then edit `.env` and add your Gemini API key:

```
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

**Important:** 
- Never commit your `.env` file to version control. It's already included in `.gitignore`.
- The `NEXT_PUBLIC_` prefix is required for Next.js to expose the variable to client-side code.
- Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

### Development

Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

The page auto-updates as you edit files. The main application entry point is `src/app/page.tsx`.

### Building for Production

Build the application:

```bash
bun build
```

Start the production server:

```bash
bun start
```

### Code Quality

Run ESLint:

```bash
bun lint
```

Run tests:

```bash
bun test
```

Run tests in watch mode:

```bash
bun test:watch
```

## Development Workflow

### Adding a New Component

1. Create component file in appropriate directory (e.g., `src/components/feature/MyComponent.tsx`)
2. Define TypeScript interface for props
3. Implement component with proper typing
4. Add tests in `__tests__` subdirectory
5. Export from barrel file (`index.ts`)
6. Import using path alias: `import { MyComponent } from '@/components/feature';`

### Adding a New Hook

1. Create hook file in `src/hooks/` (e.g., `useMyFeature.ts`)
2. Define return type interface
3. Implement hook with proper typing
4. Add tests in `__tests__` subdirectory
5. Export from `src/hooks/index.ts`
6. Import using path alias: `import { useMyFeature } from '@/hooks';`

### Adding a New Type

1. Create type file in `src/types/` (e.g., `myType.ts`)
2. Define interfaces and types
3. Export from `src/types/index.ts`
4. Import using path alias: `import type { MyType } from '@/types';`

### Code Splitting

Major views are lazy-loaded for optimal performance:

```typescript
const PulseView = lazy(() => import('@/components/feed/PulseView'));
const GraphView = lazy(() => import('@/components/graph/GraphView'));
// ... other views
```

Wrap lazy components with Suspense:

```typescript
<Suspense fallback={<LoadingSpinner />}>
  <PulseView />
</Suspense>
```

## Architecture

### Component Organization

Components are organized by feature and responsibility:
- **Layout components**: Sidebar, Header (persistent UI)
- **View components**: PulseView, LibraryView, GraphView, etc. (tab content)
- **UI components**: QuickActionMenu, RecordingOverlay (reusable UI elements)
- **Feature components**: ChatDrawer, EditProfileModal (specific features)

### State Management

State is managed through custom React hooks:
- `useNodes`: Node and edge state, filtering, CRUD operations
- `useChat`: Chat history, AI interactions
- `useCapture`: Capture mode, text input, privacy settings
- `useNavigation`: Active tab, navigation state
- `useProfile`: User profile state and editing
- `useFeed`: Social feed state
- `useViewState`: View-specific state (layout mode, filters)
- `useQuickActions`: Quick action menu state
- `useNodeInspector`: Node inspection state

### API Integration

API calls are centralized in the `services` directory:
- `callGemini`: Handles all Gemini API interactions with error handling

### Styling

The application uses a custom dark theme with glass-morphism effects:
- Theme constants in `src/constants/theme.ts`
- Color palette in `src/constants/palette.ts`
- Tailwind utility classes for styling
- Glass-morphism pattern: `bg-[color]/opacity backdrop-blur-md border border-white/10`

## Testing

### Unit Tests

Test utilities, hooks, and services:

```bash
bun test src/utils
bun test src/hooks
bun test src/services
```

### Component Tests

Test component rendering and interactions:

```bash
bun test src/components
```

### Integration Tests

Test full application flows:

```bash
bun test src/app/__tests__
```

## Security

### Environment Variables

**IMPORTANT:** This project uses environment variables for sensitive data like API keys.

- Never commit `.env` files to version control
- The `.env` file is already in `.gitignore`
- Use `.env.example` as a template
- Keep your API keys secure and rotate them if exposed

### API Key Management

If you accidentally commit your API key:
1. Immediately revoke it in [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Generate a new API key
3. Update your local `.env` file
4. Remove the key from Git history using tools like `git-filter-repo` or BFG Repo-Cleaner

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Bun Documentation](https://bun.sh/docs)
- [Google Gemini API](https://ai.google.dev/docs)

## Contributing

This is a private project. If you have access and want to contribute:

1. Create a feature branch from `main`
2. Make your changes
3. Ensure all tests pass (`bun test`)
4. Run linting (`bun lint`)
5. Submit a pull request

## License

This project is private and proprietary.
