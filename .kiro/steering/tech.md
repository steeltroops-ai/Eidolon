# Tech Stack

## Framework & Core
- **Next.js 16.0.3** (App Router)
- **React 19.2.0** with TypeScript 5
- **Bun** as package manager (bun.lock present)

## Styling
- **Tailwind CSS 4** with PostCSS
- Custom theme with glass-morphism effects
- Dark mode design system

## UI Components
- **Lucide React** for icons
- Custom force-directed graph visualization (SVG-based physics engine)
- No external UI component library - all components are custom built

## API Integration
- Google Gemini API (gemini-2.5-flash-preview-09-2025) for AI features
- Direct fetch-based API calls (no SDK)

## Development Tools
- ESLint 9 with Next.js config
- TypeScript strict mode enabled
- Jest for testing
- React Testing Library for component tests

## Testing
- **Jest**: Unit and integration testing framework
- **React Testing Library**: Component testing
- **@testing-library/jest-dom**: Custom Jest matchers
- Test files co-located in `__tests__` directories

## Common Commands

```bash
# Development
bun dev              # Start dev server on localhost:3000

# Production
bun build            # Build for production
bun start            # Start production server

# Testing
bun test             # Run all tests
bun test:watch       # Run tests in watch mode

# Code Quality
bun lint             # Run ESLint
```

## Path Aliases

TypeScript path aliases configured in `tsconfig.json`:
- `@/*` → `./src/*`
- `@/components/*` → `./src/components/*`
- `@/hooks/*` → `./src/hooks/*`
- `@/types/*` → `./src/types/*`
- `@/utils/*` → `./src/utils/*`
- `@/services/*` → `./src/services/*`
- `@/constants/*` → `./src/constants/*`

## Code Organization

### Barrel Exports
Each directory includes an `index.ts` file for clean imports:
```typescript
// Instead of:
import { GraphView } from '@/components/graph/GraphView';

// Use:
import { GraphView } from '@/components/graph';
```

### Code Splitting
Major views are lazy-loaded using React.lazy() and Suspense for optimal performance:
- PulseView
- LibraryView
- GraphView
- CaptureView
- InterestsView
- CommunityView
- PersonaView
