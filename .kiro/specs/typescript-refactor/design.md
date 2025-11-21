# Design Document

## Overview

This design document outlines the architecture and implementation strategy for refactoring the Eidolon application from a monolithic 890-line single-file structure into a well-organized, type-safe, and maintainable TypeScript codebase. The refactoring will introduce proper separation of concerns, code splitting for performance optimization, and a scalable folder structure that supports future growth.

The refactoring will be performed incrementally to minimize risk, with each step preserving existing functionality while improving code quality. The final architecture will follow React and Next.js best practices, leveraging TypeScript's type system for compile-time safety and improved developer experience.

## Architecture

### High-Level Structure

The application will be reorganized into the following top-level directories:

```
src/
├── app/                    # Next.js App Router (minimal)
│   ├── layout.tsx
│   ├── page.tsx           # Main entry point (simplified)
│   └── globals.css
├── components/            # React components
│   ├── graph/            # Graph-related components
│   ├── chat/             # Chat-related components
│   ├── capture/          # Capture-related components
│   ├── library/          # Library view components
│   ├── feed/             # Social feed components
│   ├── profile/          # Profile components
│   ├── layout/           # Layout components (Sidebar, Header)
│   ├── ui/               # Reusable UI components
│   └── index.ts          # Barrel export
├── hooks/                # Custom React hooks
│   ├── useNodes.ts
│   ├── useChat.ts
│   ├── useCapture.ts
│   └── index.ts
├── services/             # API and external services
│   ├── gemini.ts
│   └── index.ts
├── types/                # TypeScript type definitions
│   ├── node.ts
│   ├── user.ts
│   ├── feed.ts
│   └── index.ts
├── constants/            # Application constants
│   ├── theme.ts
│   ├── palette.ts
│   ├── mockData.ts
│   └── index.ts
├── utils/                # Utility functions
│   ├── date.ts
│   ├── color.ts
│   └── index.ts
└── lib/                  # Third-party library configurations
    └── config.ts
```

### Architectural Principles

1. **Separation of Concerns**: Components handle presentation, hooks manage state, services handle external communication, and utilities provide pure functions
2. **Single Responsibility**: Each module has one clear purpose
3. **Dependency Inversion**: Components depend on abstractions (hooks, services) rather than concrete implementations
4. **Code Splitting**: Major features are lazy-loaded to reduce initial bundle size
5. **Type Safety**: All data structures and function signatures are explicitly typed

## Components and Interfaces

### Component Hierarchy

```
App (page.tsx)
├── Sidebar
│   └── Navigation
├── Header
│   └── SearchBar
└── MainContent
    ├── PulseView (lazy)
    │   ├── FeedComposer
    │   ├── FeedPost
    │   └── TrendingSidebar
    ├── LibraryView (lazy)
    │   ├── LibraryHeader
    │   ├── LibraryGrid
    │   └── LibraryList
    ├── GraphView (lazy)
    │   ├── GraphCanvas
    │   └── LayoutControls
    ├── CaptureView (lazy)
    │   ├── CaptureModal
    │   └── CaptureModeSelector
    ├── InterestsView (lazy)
    ├── CommunityView (lazy)
    └── PersonaView (lazy)
├── ChatDrawer
├── QuickActionMenu
├── RecordingOverlay
└── EditProfileModal
```

### Key Component Interfaces

#### GraphView Component
```typescript
interface GraphViewProps {
  nodes: Node[];
  edges: Edge[];
  onNodeClick: (node: Node) => void;
  layoutMode: LayoutMode;
}
```

#### ChatDrawer Component
```typescript
interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  chatHistory: ChatMessage[];
  onSendMessage: () => void;
  isProcessing: boolean;
  inputQuery: string;
  setInputQuery: (query: string) => void;
}
```

#### CaptureView Component
```typescript
interface CaptureViewProps {
  onCapture: (data: CaptureData) => void;
  initialMode?: CaptureMode;
  initialPrivacy?: PrivacyLevel;
}
```

### Custom Hooks

#### useNodes Hook
Manages node state and operations:
```typescript
interface UseNodesReturn {
  nodes: Node[];
  addNode: (node: Omit<Node, 'id'>) => void;
  updateNode: (id: string, updates: Partial<Node>) => void;
  deleteNode: (id: string) => void;
  filteredNodes: Node[];
  setFilter: (filter: NodeFilter) => void;
}
```

#### useChat Hook
Manages chat state and AI interactions:
```typescript
interface UseChatReturn {
  chatHistory: ChatMessage[];
  sendMessage: (message: string) => Promise<void>;
  isProcessing: boolean;
  inputQuery: string;
  setInputQuery: (query: string) => void;
}
```

#### useCapture Hook
Manages capture functionality:
```typescript
interface UseCaptureReturn {
  captureText: string;
  setCaptureText: (text: string) => void;
  captureMode: CaptureMode;
  setCaptureMode: (mode: CaptureMode) => void;
  capturePrivacy: PrivacyLevel;
  setCapturePrivacy: (privacy: PrivacyLevel) => void;
  handleCapture: () => Promise<void>;
  isCapturing: boolean;
}
```

## Data Models

### Node Type
```typescript
interface Node {
  id: string;
  label: string;
  type: NodeType;
  val: number;
  color: string;
  brief: string;
  date: string;
  privacy: PrivacyLevel;
}

type NodeType = 'Topic' | 'Project' | 'Concept' | 'Idea' | 'Event' | 'Skill' | 'Persona';
type PrivacyLevel = 'public' | 'private';
```

### Edge Type
```typescript
interface Edge {
  source: string;
  target: string;
}
```

### UserProfile Type
```typescript
interface UserProfile {
  name: string;
  role: string;
  location: string;
  bio: string;
  goals: string[];
  lookingFor: string[];
  socials: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
  signalStrength: number;
}
```

### FeedPost Type
```typescript
interface FeedPost {
  id: string;
  user: string;
  avatar: string;
  time: string;
  type: string;
  content: string;
  tags: string[];
  resonance: number;
  forks: number;
}
```

### ChatMessage Type
```typescript
interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  items?: any[];
}
```

### Interest Type
```typescript
interface Interest {
  id: string;
  label: string;
  category: string;
  rationale: string;
  intensity: number;
}
```

### Friend Type
```typescript
interface Friend {
  id: string;
  name: string;
  role: string;
  match: number;
  shared: string[];
  avatar: string;
  reason: string;
}
```

### SimulationNode Type (for physics engine)
```typescript
interface SimulationNode extends Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  timestamp: number;
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Functional Equivalence After Refactoring

*For any* user interaction or application state in the refactored application, the behavior and output should be equivalent to the original monolithic implementation.

**Validates: Requirements 1.4**

### Property 2: Component Rendering Consistency

*For any* component that is extracted and refactored, when rendered with the same props, it should produce the same visual output and behavior as the original implementation.

**Validates: Requirements 3.4**

### Property 3: Constants Accessibility

*For any* constant value (PALETTE, THEME, initial data) that is extracted to a separate module, the value should be accessible and identical to the original constant definition.

**Validates: Requirements 4.5**

### Property 4: Error Handling in Services

*For any* API service call that encounters an error, the system should handle the error gracefully and return a meaningful error message without crashing.

**Validates: Requirements 5.3**

## Error Handling

### API Service Error Handling

The Gemini API service will implement comprehensive error handling:

```typescript
async function callGemini(prompt: string, systemInstruction?: string): Promise<string> {
  try {
    const response = await fetch(/* ... */);
    
    if (!response.ok) {
      throw new Error(`API call failed: ${response.status}`);
    }
    
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to neural core unstable. Please try again.";
  }
}
```

### Component Error Boundaries

React Error Boundaries will be implemented to catch rendering errors:

```typescript
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    // Log error to monitoring service
    console.error('Component error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### Lazy Loading Error Handling

Lazy-loaded components will have error fallbacks:

```typescript
const PulseView = lazy(() => 
  import('./components/feed/PulseView').catch(() => ({
    default: () => <div>Failed to load view</div>
  }))
);
```

## Testing Strategy

### Unit Testing

Unit tests will be written for:

1. **Utility Functions**: Pure functions for date formatting, color manipulation, and data transformations
2. **Custom Hooks**: Test hooks using React Testing Library's `renderHook`
3. **API Services**: Mock fetch calls and test error handling
4. **Type Guards**: Test TypeScript type guard functions

Example unit test for a utility function:

```typescript
describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('Jan 15, 2024');
  });
});
```

### Component Testing

Component tests will verify:

1. **Rendering**: Components render without crashing
2. **Props**: Components handle different prop combinations
3. **User Interactions**: Click handlers, form submissions work correctly
4. **Conditional Rendering**: Components show/hide elements based on state

Example component test:

```typescript
describe('ChatDrawer', () => {
  it('should render when open', () => {
    render(<ChatDrawer isOpen={true} {...mockProps} />);
    expect(screen.getByText('Eidolon')).toBeInTheDocument();
  });
  
  it('should call onClose when close button clicked', () => {
    const onClose = jest.fn();
    render(<ChatDrawer isOpen={true} onClose={onClose} {...mockProps} />);
    fireEvent.click(screen.getByRole('button', { name: /close/i }));
    expect(onClose).toHaveBeenCalled();
  });
});
```

### Integration Testing

Integration tests will verify:

1. **Hook Integration**: Custom hooks work correctly with components
2. **Service Integration**: API services integrate properly with hooks
3. **State Management**: State updates propagate correctly through the component tree
4. **Navigation**: Tab switching loads correct views

### Visual Regression Testing

Visual regression tests will ensure:

1. **UI Consistency**: Refactored components look identical to originals
2. **Responsive Design**: Components render correctly at different screen sizes
3. **Theme Application**: Theme constants apply correctly across components

### Build and Bundle Testing

Build tests will verify:

1. **TypeScript Compilation**: No TypeScript errors in production build
2. **Bundle Size**: Initial bundle size is reduced compared to baseline
3. **Code Splitting**: Separate chunks are generated for lazy-loaded views
4. **Source Maps**: Source maps are generated for debugging

Example build test:

```typescript
describe('Build Output', () => {
  it('should generate separate chunks for views', () => {
    const buildDir = '.next/static/chunks';
    const chunks = fs.readdirSync(buildDir);
    expect(chunks).toContain(expect.stringMatching(/PulseView/));
    expect(chunks).toContain(expect.stringMatching(/GraphView/));
  });
});
```

### Testing Tools

- **Jest**: Unit and integration testing framework
- **React Testing Library**: Component testing
- **MSW (Mock Service Worker)**: API mocking
- **Playwright**: End-to-end testing (optional)
- **Bundlesize**: Bundle size monitoring

## Code Splitting Strategy

### Route-Level Splitting

Major views will be lazy-loaded:

```typescript
const PulseView = lazy(() => import('@/components/feed/PulseView'));
const LibraryView = lazy(() => import('@/components/library/LibraryView'));
const GraphView = lazy(() => import('@/components/graph/GraphView'));
const CaptureView = lazy(() => import('@/components/capture/CaptureView'));
const InterestsView = lazy(() => import('@/components/interests/InterestsView'));
const CommunityView = lazy(() => import('@/components/community/CommunityView'));
const PersonaView = lazy(() => import('@/components/profile/PersonaView'));
```

### Component-Level Splitting

Heavy components will be lazy-loaded:

```typescript
const GraphCanvas = lazy(() => import('@/components/graph/GraphCanvas'));
const EditProfileModal = lazy(() => import('@/components/profile/EditProfileModal'));
```

### Suspense Boundaries

Suspense boundaries will provide loading states:

```typescript
<Suspense fallback={<LoadingSpinner />}>
  <PulseView />
</Suspense>
```

### Bundle Analysis

The build process will include bundle analysis:

```bash
bun build
bun run analyze  # Generate bundle visualization
```

Expected bundle structure:
- `main.js`: Core application code (~50KB)
- `pulse-view.js`: Social feed view (~30KB)
- `graph-view.js`: Graph visualization (~40KB)
- `library-view.js`: Library view (~25KB)
- `capture-view.js`: Capture interface (~20KB)
- `shared.js`: Shared utilities and components (~15KB)

## Migration Strategy

### Phase 1: Type Definitions

1. Create TypeScript interfaces for all data models
2. Add type annotations to existing code
3. Fix TypeScript errors
4. Verify application still works

### Phase 2: Extract Constants

1. Create constants directory
2. Move PALETTE, THEME, and mock data to separate files
3. Update imports in main file
4. Verify application still works

### Phase 3: Extract Services

1. Create services directory
2. Extract API service (callGemini)
3. Update imports
4. Verify API calls still work

### Phase 4: Extract Utilities

1. Create utils directory
2. Extract pure functions (date formatting, color helpers)
3. Update imports
4. Verify utilities work correctly

### Phase 5: Extract Custom Hooks

1. Create hooks directory
2. Extract useNodes, useChat, useCapture hooks
3. Update main component to use hooks
4. Verify state management works

### Phase 6: Extract Components

1. Create component directories
2. Extract one component at a time (start with smallest)
3. Test each component after extraction
4. Update imports in main file

### Phase 7: Implement Code Splitting

1. Add React.lazy imports for major views
2. Add Suspense boundaries
3. Test lazy loading behavior
4. Analyze bundle sizes

### Phase 8: Simplify Main App

1. Move remaining logic to hooks
2. Simplify App component to layout and routing
3. Verify all functionality works
4. Final testing and cleanup

## Performance Considerations

### Bundle Size Optimization

- Initial bundle target: <100KB (gzipped)
- Lazy-loaded chunks: <50KB each
- Total application: <300KB (gzipped)

### Code Splitting Benefits

- Faster initial page load
- Reduced time to interactive
- Better caching (unchanged chunks don't need re-download)

### Tree Shaking

- Barrel exports will use named exports for tree shaking
- Unused code will be eliminated in production builds

### Memoization

- Use React.memo for expensive components
- Use useMemo for expensive computations
- Use useCallback for stable function references

## Development Workflow

### File Creation Order

1. Types first (enables autocomplete)
2. Constants second (used by everything)
3. Utilities third (pure functions)
4. Services fourth (external dependencies)
5. Hooks fifth (state management)
6. Components last (presentation)

### Import Organization

```typescript
// 1. External libraries
import React, { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';

// 2. Internal modules
import { useNodes } from '@/hooks';
import { callGemini } from '@/services';

// 3. Types
import type { Node, Edge } from '@/types';

// 4. Constants
import { THEME, PALETTE } from '@/constants';

// 5. Styles (if any)
import styles from './Component.module.css';
```

### Path Aliases

Configure in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/types/*": ["./src/types/*"],
      "@/utils/*": ["./src/utils/*"],
      "@/services/*": ["./src/services/*"],
      "@/constants/*": ["./src/constants/*"]
    }
  }
}
```

## Rollback Strategy

Each phase of the migration will be committed separately, allowing easy rollback if issues arise:

1. Create feature branch: `refactor/typescript-structure`
2. Commit after each phase with descriptive message
3. Test thoroughly before moving to next phase
4. If issues arise, revert to previous commit
5. Merge to main only after all phases complete successfully

## Success Criteria

The refactoring will be considered successful when:

1. ✅ All TypeScript compilation errors are resolved
2. ✅ All existing functionality works identically to original
3. ✅ Initial bundle size is reduced by at least 30%
4. ✅ Code is organized into logical directories
5. ✅ All components have proper TypeScript types
6. ✅ Custom hooks are extracted and reusable
7. ✅ API services are separated from components
8. ✅ Main App component is under 200 lines
9. ✅ Code splitting is implemented for major views
10. ✅ All tests pass (unit, component, integration)
