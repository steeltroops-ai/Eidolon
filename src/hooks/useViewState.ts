import { useState } from 'react';
import type { Interest, Friend } from '@/types';

export type LibraryViewType = 'grid' | 'list';
export type GraphLayoutMode = 'force' | 'cluster' | 'timeline' | 'relevance';

/**
 * Custom hook for managing view-specific state (library, graph, interests, community)
 */
export function useViewState(initialInterests: Interest[], initialFriends: Friend[]) {
    // Library view state
    const [libraryView, setLibraryView] = useState<LibraryViewType>('grid');

    // Graph layout state
    const [graphLayout, setGraphLayout] = useState<GraphLayoutMode>('force');

    // Interests and friends state
    const [interests, setInterests] = useState(initialInterests);
    const [friends, setFriends] = useState(initialFriends);

    return {
        libraryView,
        setLibraryView,
        graphLayout,
        setGraphLayout,
        interests,
        setInterests,
        friends,
        setFriends
    };
}
