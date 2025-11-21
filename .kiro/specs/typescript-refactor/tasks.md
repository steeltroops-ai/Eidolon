# Implementation Plan

- [x] 1. Set up TypeScript type definitions





  - Create type definition files for all data models (Node, Edge, UserProfile, FeedPost, ChatMessage, Interest, Friend, SimulationNode)
  - Add type exports to barrel file
  - Verify types compile without errors
  - _Requirements: 2.1, 2.5_

- [x] 2. Extract and organize constants





  - [x] 2.1 Create constants directory structure


    - Create `src/constants/` directory
    - Create `palette.ts` for color constants
    - Create `theme.ts` for theme configuration
    - Create `mockData.ts` for initial data
    - Create barrel export `index.ts`
    - _Requirements: 4.1, 4.3_

  - [x] 2.2 Move PALETTE constant to palette.ts


    - Extract PALETTE object with all color definitions
    - Export as named constant
    - Update imports in page.tsx
    - _Requirements: 4.1_

  - [x] 2.3 Move THEME constant to theme.ts


    - Extract THEME object with all theme properties
    - Export as named constant
    - Update imports in page.tsx
    - _Requirements: 4.1_

  - [x] 2.4 Move mock data to mockData.ts


    - Extract INITIAL_NODES_DATA, INITIAL_EDGES, INITIAL_FEED, INITIAL_INTERESTS, INITIAL_FRIENDS, INITIAL_PROFILE
    - Export as named constants
    - Update imports in page.tsx
    - _Requirements: 4.1_

  - [x] 2.5 Write unit tests for constants


    - Test that constants are accessible
    - Test that constant values match expected structure
    - **Property 3: Constants Accessibility**
    - **Validates: Requirements 4.5**

- [x] 3. Extract API services





  - [x] 3.1 Create services directory and Gemini API service


    - Create `src/services/` directory
    - Create `gemini.ts` with callGemini function
    - Add proper TypeScript types for API requests/responses
    - Implement error handling with try-catch
    - Export service function
    - Create barrel export `index.ts`
    - _Requirements: 5.1, 5.3, 5.5_

  - [x] 3.2 Write unit tests for API service


    - Mock fetch calls
    - Test successful API responses
    - Test error handling scenarios
    - **Property 4: Error Handling in Services**
    - **Validates: Requirements 5.3**



  - [x] 3.3 Update page.tsx to use API service




    - Import callGemini from services
    - Remove inline API function
    - Verify API calls still work
    - _Requirements: 5.5_

- [x] 4. Extract utility functions






  - [x] 4.1 Create utils directory and helper functions

    - Create `src/utils/` directory
    - Create `date.ts` for date formatting utilities
    - Create `color.ts` for color helper functions (getTypeColor)
    - Add TypeScript types for all utility functions
    - Create barrel export `index.ts`
    - _Requirements: 5.2_

  - [x] 4.2 Write unit tests for utilities


    - Test date formatting functions
    - Test color helper functions
    - Verify edge cases are handled
    - _Requirements: 5.4_

  - [x] 4.3 Update page.tsx to use utilities


    - Import utility functions
    - Remove inline utility code
    - Verify utilities work correctly
    - _Requirements: 5.2_

- [x] 5. Create custom React hooks







  - [x] 5.1 Create hooks directory and useNodes hook

    - Create `src/hooks/` directory
    - Create `useNodes.ts` hook for node state management
    - Include addNode, updateNode, deleteNode, filtering logic
    - Add proper TypeScript types for hook return value
    - _Requirements: 6.1, 6.3_


  - [x] 5.2 Create useChat hook

    - Create `useChat.ts` hook for chat state management
    - Include sendMessage, chatHistory, isProcessing state
    - Integrate with Gemini API service
    - Add proper TypeScript types
    - _Requirements: 6.1, 6.3_

  - [x] 5.3 Create useCapture hook


    - Create `useCapture.ts` hook for capture functionality
    - Include captureText, captureMode, capturePrivacy state
    - Include handleCapture logic
    - Add proper TypeScript types
    - _Requirements: 6.1, 6.3_

  - [x] 5.4 Create barrel export for hooks


    - Create `hooks/index.ts` with named exports
    - _Requirements: 6.4_


  - [x] 5.5 Write tests for custom hooks

    - Use React Testing Library's renderHook
    - Test state updates and side effects
    - Test hook integration with services
    - _Requirements: 6.1_


  - [x] 5.6 Update page.tsx to use custom hooks

    - Replace inline state management with hooks
    - Import hooks from hooks directory
    - Verify state management still works
    - _Requirements: 6.1, 6.4_

- [x] 6. Extract layout components




  - [x] 6.1 Create Sidebar component





    - Create `src/components/layout/` directory
    - Extract Sidebar component with navigation
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 6.2 Create Header component


    - Extract Header component with search bar
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 6.3 Write component tests for layout components


    - Test Sidebar renders correctly
    - Test Header renders correctly
    - Test navigation interactions
    - **Property 2: Component Rendering Consistency**
    - **Validates: Requirements 3.4**

  - [x] 6.4 Update page.tsx to use layout components


    - Import Sidebar and Header
    - Replace inline JSX with components
    - Verify layout renders correctly
    - _Requirements: 3.1_

- [x] 7. Extract UI components






  - [x] 7.1 Create GraphView component



    - Create `src/components/graph/` directory
    - Extract GraphView component with physics engine
    - Add TypeScript props interface (GraphViewProps)
    - Export component
    - _Requirements: 3.1, 3.5_



  - [x] 7.2 Create ChatDrawer component

    - Create `src/components/chat/` directory
    - Extract ChatDrawer component
    - Add TypeScript props interface (ChatDrawerProps)
    - Export component
    - _Requirements: 3.1, 3.5_


  - [x] 7.3 Create QuickActionMenu component

    - Create `src/components/ui/` directory
    - Extract QuickActionMenu component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_


  - [x] 7.4 Create RecordingOverlay component

    - Extract RecordingOverlay component to ui directory
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 7.5 Create EditProfileModal component


    - Create `src/components/profile/` directory
    - Extract EditProfileModal component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 7.6 Write component tests for UI components


    - Test each component renders without crashing
    - Test prop handling
    - Test user interactions
    - **Property 2: Component Rendering Consistency**
    - **Validates: Requirements 3.4**

  - [x] 7.7 Update page.tsx to use UI components


    - Import all extracted components
    - Replace inline JSX with component imports
    - Verify components render correctly
    - _Requirements: 3.1_

- [x] 8. Extract view components





  - [x] 8.1 Create PulseView component


    - Create `src/components/feed/` directory
    - Extract PulseView (social feed) component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.2 Create LibraryView component


    - Create `src/components/library/` directory
    - Extract LibraryView component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.3 Create CaptureView component


    - Create `src/components/capture/` directory
    - Extract CaptureView component
    - Add TypeScript props interface (CaptureViewProps)
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.4 Create InterestsView component


    - Create `src/components/interests/` directory
    - Extract InterestsView component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.5 Create CommunityView component


    - Create `src/components/community/` directory
    - Extract CommunityView component
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.6 Create PersonaView component


    - Extract PersonaView component to profile directory
    - Add TypeScript props interface
    - Export component
    - _Requirements: 3.1, 3.5_

  - [x] 8.7 Write component tests for view components


    - Test each view renders correctly
    - Test view-specific interactions
    - Test conditional rendering
    - **Property 2: Component Rendering Consistency**
    - **Validates: Requirements 3.4**

  - [x] 8.8 Update page.tsx to use view components


    - Import all view components
    - Replace inline view JSX with component imports
    - Verify all views render correctly
    - _Requirements: 3.1_

- [x] 9. Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Implement code splitting






  - [x] 10.1 Add React.lazy imports for major views

    - Wrap PulseView, LibraryView, GraphView, CaptureView, InterestsView, CommunityView, PersonaView with React.lazy
    - Update imports in page.tsx
    - _Requirements: 7.1, 7.2_

  - [x] 10.2 Add Suspense boundaries


    - Wrap lazy-loaded components with Suspense
    - Create loading fallback component
    - Test loading states
    - _Requirements: 7.3_

  - [x] 10.3 Verify lazy loading behavior


    - Test that components load on demand
    - Test loading indicators appear
    - **Validates: Requirements 7.2, 7.3**

  - [x] 10.4 Build and analyze bundles


    - Run production build
    - Analyze bundle sizes
    - Verify separate chunks are generated
    - _Requirements: 7.4_

  - [x] 10.5 Verify bundle optimization


    - Compare bundle sizes to baseline
    - Verify initial bundle size reduction
    - Verify source maps are generated
    - **Validates: Requirements 7.5, 10.2, 10.4, 10.5**

- [x] 11. Simplify main App component
















  - [x] 11.1 Move remaining logic to hooks


    - Identify any remaining inline logic in page.tsx
    - Extract to appropriate hooks or utilities
    - _Requirements: 8.1, 8.3_

  - [x] 11.2 Refactor App component structure


    - Simplify to layout and routing only
    - Use hooks for all state management
    - Keep only JSX structure and hook calls
    - _Requirements: 8.1, 8.2_

  - [x] 11.3 Verify App component line count


    - Count lines in page.tsx
    - Ensure under 200 lines
    - _Requirements: 8.4_

  - [x] 11.4 Write integration tests



    - Test hook integration with components
    - Test state propagation through component tree
    - Test navigation between views
    - **Property 1: Functional Equivalence After Refactoring**
    - **Validates: Requirements 1.4**

- [x] 12. Configure path aliases







  - [x] 12.1 Update tsconfig.json

    - Add path aliases for @/components, @/hooks, @/types, @/utils, @/services, @/constants
    - Verify TypeScript resolves paths correctly


    - _Requirements: 9.2, 9.4_

  - [x] 12.2 Update all imports to use path aliases


    - Replace relative imports with absolute path aliases
    - Organize imports in consistent order
    - _Requirements: 9.1, 9.2_


  - [x] 12.3 Create barrel exports

    - Add index.ts files to all directories
    - Export all public modules
    - Update imports to use barrel exports
    - _Requirements: 1.5, 9.3_

- [x] 13. Final testing and verification





  - [x] 13.1 Run full test suite


    - Execute all unit tests
    - Execute all component tests
    - Execute all integration tests
    - Verify all tests pass
    - _Requirements: 1.4, 3.4_

  - [x] 13.2 Manual testing of all features


    - Test all tabs and views
    - Test graph interactions
    - Test chat functionality
    - Test capture modes
    - Test profile editing
    - Verify no regressions
    - _Requirements: 1.4_

  - [x] 13.3 TypeScript compilation check


    - Run TypeScript compiler
    - Verify no errors or warnings
    - _Requirements: 2.4_

  - [x] 13.4 Build verification


    - Run production build
    - Verify build succeeds
    - Test production build locally
    - _Requirements: 10.1, 10.5_

  - [x] 13.5 Performance verification


    - Measure initial load time
    - Verify bundle size improvements
    - Test lazy loading performance
    - **Validates: Requirements 7.5, 10.4**

- [x] 14. Final Checkpoint - Make sure all tests are passing





  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. Documentation and cleanup





  - [x] 15.1 Update README with new structure


    - Document folder structure
    - Document path aliases
    - Document development workflow
    - _Requirements: 1.2_

  - [x] 15.2 Add JSDoc comments


    - Add documentation to all public functions
    - Add documentation to all components
    - Add documentation to all hooks
    - _Requirements: 8.5_


  - [x] 15.3 Remove old monolithic file

    - Backup original page.tsx
    - Remove unused code
    - Clean up imports
    - _Requirements: 1.1_

  - [x] 15.4 Update steering documentation


    - Update structure.md with new folder structure
    - Update tech.md if needed
    - _Requirements: 1.2_
