# Project Structure

## Directory Layout

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Main application entry point (simplified)
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── globals.css        # Global styles & Tailwind
│   │   ├── favicon.ico
│   │   └── __tests__/         # Integration tests
│   ├── components/            # React components (organized by feature)
│   │   ├── graph/            # Graph visualization components
│   │   │   ├── GraphView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── chat/             # Chat interface components
│   │   │   ├── ChatDrawer.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── capture/          # Capture mode components
│   │   │   ├── CaptureView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── library/          # Library view components
│   │   │   ├── LibraryView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── feed/             # Social feed components
│   │   │   ├── PulseView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── profile/          # Profile components
│   │   │   ├── PersonaView.tsx
│   │   │   ├── EditProfileModal.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── interests/        # Interests view components
│   │   │   ├── InterestsView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── community/        # Community view components
│   │   │   ├── CommunityView.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── layout/           # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   ├── ui/               # Reusable UI components
│   │   │   ├── QuickActionMenu.tsx
│   │   │   ├── RecordingOverlay.tsx
│   │   │   ├── index.ts
│   │   │   └── __tests__/
│   │   └── index.ts          # Barrel export
│   ├── hooks/                # Custom React hooks
│   │   ├── useNodes.ts       # Node state management
│   │   ├── useChat.ts        # Chat state management
│   │   ├── useCapture.ts     # Capture functionality
│   │   ├── useFeed.ts        # Feed state management
│   │   ├── useProfile.ts     # Profile state management
│   │   ├── useNavigation.ts  # Navigation state
│   │   ├── useViewState.ts   # View state management
│   │   ├── useQuickActions.ts # Quick actions state
│   │   ├── useNodeInspector.ts # Node inspector state
│   │   ├── index.ts          # Barrel export
│   │   └── __tests__/        # Hook tests
│   ├── services/             # API and external services
│   │   ├── gemini.ts         # Gemini API integration
│   │   ├── index.ts          # Barrel export
│   │   └── __tests__/        # Service tests
│   ├── types/                # TypeScript type definitions
│   │   ├── node.ts           # Node and Edge types
│   │   ├── user.ts           # User and Profile types
│   │   ├── feed.ts           # Feed post types
│   │   ├── chat.ts           # Chat message types
│   │   ├── interest.ts       # Interest types
│   │   ├── friend.ts         # Friend types
│   │   └── index.ts          # Barrel export
│   ├── constants/            # Application constants
│   │   ├── theme.ts          # Theme configuration
│   │   ├── palette.ts        # Color palette
│   │   ├── mockData.ts       # Initial mock data
│   │   ├── index.ts          # Barrel export
│   │   └── __tests__/        # Constants tests
│   └── utils/                # Utility functions
│       ├── date.ts           # Date formatting utilities
│       ├── color.ts          # Color helper functions
│       ├── index.ts          # Barrel export
│       └── __tests__/        # Utility tests
├── public/                   # Static assets (SVG icons)
├── .kiro/                    # Kiro AI assistant configuration
│   ├── specs/               # Feature specifications
│   └── steering/            # AI steering rules
└── [config files]            # Root-level configs

```

## Architecture Patterns

### Component Organization
- **Modular architecture**: Components organized by feature in separate directories
- **Component hierarchy**: Main App → Layout Components → View Components → UI Components
- **State management**: Custom React hooks (no external state library)
- **Code splitting**: Major views are lazy-loaded for performance
- **Barrel exports**: Each directory has an index.ts for clean imports

### Key Components

#### Layout Components
- `Sidebar`: Navigation sidebar with tab switching
- `Header`: Top header with search and actions

#### View Components (Lazy-loaded)
- `PulseView`: Social feed view
- `LibraryView`: Knowledge library view
- `GraphView`: Force-directed graph visualization
- `CaptureView`: Content capture interface
- `InterestsView`: User interests view
- `CommunityView`: Community and friends view
- `PersonaView`: User profile view

#### UI Components
- `ChatDrawer`: AI assistant interface
- `QuickActionMenu`: Floating action buttons
- `RecordingOverlay`: Voice capture UI
- `EditProfileModal`: User profile editor

### Custom Hooks

All state management is handled through custom hooks:
- `useNodes`: Node CRUD operations, filtering, sorting
- `useChat`: Chat history, AI interactions
- `useCapture`: Capture modes, content processing
- `useFeed`: Social feed state
- `useProfile`: User profile state
- `useNavigation`: Tab navigation, drawer state
- `useViewState`: View-specific state (layout modes, filters)
- `useQuickActions`: Quick action menu state
- `useNodeInspector`: Node inspection state

### Data Structure

#### Core Types
- **Node**: Knowledge entities with id, label, type, value, color, brief, date, privacy
- **Edge**: Connections between nodes (source/target pairs)
- **UserProfile**: User information and settings
- **FeedPost**: Social feed posts
- **ChatMessage**: Chat conversation messages
- **Interest**: User interests
- **Friend**: Community connections

#### Mock Data
- Constants defined in `src/constants/mockData.ts`
- Initial data: INITIAL_NODES_DATA, INITIAL_EDGES, INITIAL_FEED, INITIAL_INTERESTS, INITIAL_FRIENDS, INITIAL_PROFILE

### Path Aliases

TypeScript path aliases for clean imports:
- `@/*` → `./src/*`
- `@/components/*` → `./src/components/*`
- `@/hooks/*` → `./src/hooks/*`
- `@/types/*` → `./src/types/*`
- `@/utils/*` → `./src/utils/*`
- `@/services/*` → `./src/services/*`
- `@/constants/*` → `./src/constants/*`

### Styling Conventions
- Theme constants in `src/constants/theme.ts`
- Color palette in `src/constants/palette.ts`
- Glass-morphism: `bg-[color]/opacity backdrop-blur-md border border-white/10`
- Consistent spacing: Tailwind utility classes
- Custom scrollbar styles

### Testing Strategy

- **Unit tests**: For utilities, hooks, and services
- **Component tests**: For all React components
- **Integration tests**: For full application flows
- **Test location**: Co-located in `__tests__` directories
- **Test framework**: Jest with React Testing Library

## Configuration Files
- `next.config.ts`: Next.js configuration (minimal)
- `tsconfig.json`: TypeScript with strict mode, path aliases
- `eslint.config.mjs`: ESLint setup
- `postcss.config.mjs`: PostCSS for Tailwind
- `jest.config.js`: Jest testing configuration
- `jest.setup.js`: Jest setup file
