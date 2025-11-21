# Requirements Document

## Introduction

This document outlines the requirements for refactoring the Eidolon knowledge graph application from a monolithic single-file structure to a properly organized TypeScript codebase with code splitting, improved type safety, and maintainable folder structure. The refactoring will preserve all existing functionality while improving code quality, developer experience, and application performance.

## Glossary

- **Application**: The Eidolon knowledge graph visualization system
- **Component**: A reusable React functional component
- **Module**: A self-contained TypeScript file exporting specific functionality
- **Code Splitting**: The practice of dividing code into separate bundles that can be loaded on demand
- **Type Safety**: The use of TypeScript's type system to prevent runtime errors
- **Barrel Export**: An index file that re-exports multiple modules from a directory

## Requirements

### Requirement 1

**User Story:** As a developer, I want the codebase organized into logical folders and modules, so that I can easily locate and maintain specific features.

#### Acceptance Criteria

1. WHEN the Application is refactored THEN the system SHALL organize code into separate directories for components, types, constants, utilities, hooks, and services
2. WHEN a developer needs to find a component THEN the system SHALL provide a clear folder structure where components are grouped by feature or function
3. WHEN new features are added THEN the system SHALL support adding new modules without modifying existing file structure
4. WHEN the Application builds THEN the system SHALL maintain all existing functionality without regression
5. WHEN modules are imported THEN the system SHALL use barrel exports to simplify import statements

### Requirement 2

**User Story:** As a developer, I want proper TypeScript types and interfaces defined, so that I can catch errors at compile time and have better IDE support.

#### Acceptance Criteria

1. WHEN data structures are defined THEN the system SHALL create explicit TypeScript interfaces for all data models (Node, Edge, UserProfile, FeedPost, Interest, Friend)
2. WHEN component props are passed THEN the system SHALL define typed interfaces for all component props
3. WHEN functions are created THEN the system SHALL include explicit return type annotations
4. WHEN the Application compiles THEN the system SHALL produce no TypeScript errors or warnings
5. WHEN API responses are received THEN the system SHALL define types for external API responses

### Requirement 3

**User Story:** As a developer, I want components extracted from the monolithic file, so that each component is independently testable and reusable.

#### Acceptance Criteria

1. WHEN components are extracted THEN the system SHALL create separate files for GraphView, ChatDrawer, QuickActionMenu, RecordingOverlay, EditProfileModal, and all view components
2. WHEN a component is imported THEN the system SHALL import only the specific component needed
3. WHEN components share logic THEN the system SHALL extract shared logic into custom hooks
4. WHEN components are rendered THEN the system SHALL maintain all existing visual appearance and behavior
5. WHEN components receive props THEN the system SHALL use properly typed prop interfaces

### Requirement 4

**User Story:** As a developer, I want constants and configuration separated from components, so that I can easily modify application settings without touching component code.

#### Acceptance Criteria

1. WHEN constants are defined THEN the system SHALL extract PALETTE, THEME, and initial data constants into separate constant files
2. WHEN API configuration is needed THEN the system SHALL create a dedicated configuration module for API settings
3. WHEN constants are imported THEN the system SHALL import from a centralized constants directory
4. WHEN configuration changes THEN the system SHALL require changes only to constant files, not component files
5. WHEN the Application initializes THEN the system SHALL load all constants correctly

### Requirement 5

**User Story:** As a developer, I want utility functions and services separated, so that business logic is decoupled from UI components.

#### Acceptance Criteria

1. WHEN API calls are made THEN the system SHALL extract the callGemini function into a dedicated API service module
2. WHEN data transformations occur THEN the system SHALL create utility functions in a separate utilities directory
3. WHEN services are called THEN the system SHALL use async/await patterns with proper error handling
4. WHEN utilities are tested THEN the system SHALL allow testing utilities independently from components
5. WHEN the Application makes API calls THEN the system SHALL use the centralized API service

### Requirement 6

**User Story:** As a developer, I want custom React hooks extracted, so that stateful logic can be reused across components.

#### Acceptance Criteria

1. WHEN state management logic is complex THEN the system SHALL extract logic into custom hooks (useNodes, useChat, useCapture)
2. WHEN hooks are created THEN the system SHALL follow React hooks naming conventions (use prefix)
3. WHEN hooks manage state THEN the system SHALL properly type all state and return values
4. WHEN components use hooks THEN the system SHALL import hooks from a centralized hooks directory
5. WHEN hooks are updated THEN the system SHALL maintain referential stability using useCallback and useMemo where appropriate

### Requirement 7

**User Story:** As a developer, I want code splitting implemented, so that the application loads faster by only loading code when needed.

#### Acceptance Criteria

1. WHEN the Application loads THEN the system SHALL use React.lazy for route-level code splitting of major views
2. WHEN a user navigates to a tab THEN the system SHALL load only the components needed for that tab
3. WHEN lazy-loaded components are loading THEN the system SHALL display a loading indicator using Suspense
4. WHEN the Application builds THEN the system SHALL generate separate JavaScript bundles for each major feature
5. WHEN bundles are analyzed THEN the system SHALL show reduced initial bundle size compared to the monolithic version

### Requirement 8

**User Story:** As a developer, I want the main App component simplified, so that it focuses on layout and routing rather than business logic.

#### Acceptance Criteria

1. WHEN the App component renders THEN the system SHALL delegate all business logic to custom hooks and services
2. WHEN the App component is viewed THEN the system SHALL contain primarily JSX structure and hook calls
3. WHEN state is managed THEN the system SHALL use custom hooks rather than inline useState calls
4. WHEN the App component file is measured THEN the system SHALL contain fewer than 200 lines of code
5. WHEN developers read the App component THEN the system SHALL provide clear understanding of application structure

### Requirement 9

**User Story:** As a developer, I want consistent import organization, so that dependencies are easy to understand and maintain.

#### Acceptance Criteria

1. WHEN files are created THEN the system SHALL organize imports in order: external libraries, internal modules, types, styles
2. WHEN imports are added THEN the system SHALL use absolute imports with path aliases (@/components, @/types, @/utils)
3. WHEN barrel exports exist THEN the system SHALL import from barrel exports rather than deep file paths
4. WHEN the Application compiles THEN the system SHALL resolve all imports correctly
5. WHEN import statements are reviewed THEN the system SHALL show consistent formatting across all files

### Requirement 10

**User Story:** As a developer, I want the build process optimized, so that development and production builds are fast and efficient.

#### Acceptance Criteria

1. WHEN the Application is built for production THEN the system SHALL tree-shake unused code
2. WHEN the Application is built THEN the system SHALL generate source maps for debugging
3. WHEN the Application runs in development THEN the system SHALL support hot module replacement
4. WHEN bundle size is analyzed THEN the system SHALL show optimized chunk sizes
5. WHEN the Application is deployed THEN the system SHALL serve optimized, minified bundles
