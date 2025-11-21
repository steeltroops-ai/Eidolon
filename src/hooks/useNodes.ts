import { useState, useMemo, useCallback } from 'react';
import type { Node } from '@/types';

/**
 * Return type for the useNodes hook
 */
export interface UseNodesReturn {
    /** Array of all nodes */
    nodes: Node[];
    /** Add a new node (ID is auto-generated) */
    addNode: (node: Omit<Node, 'id'>) => void;
    /** Update an existing node by ID */
    updateNode: (id: string, updates: Partial<Node>) => void;
    /** Delete a node by ID */
    deleteNode: (id: string) => void;
    /** Filtered and sorted nodes based on current search and filter criteria */
    filteredNodes: Node[];
    /** Current sort criteria ('val' for value, 'label' for alphabetical) */
    sortBy: 'val' | 'label';
    /** Set the sort criteria */
    setSortBy: (sortBy: 'val' | 'label') => void;
    /** Current search query for library view */
    librarySearch: string;
    /** Set the library search query */
    setLibrarySearch: (search: string) => void;
    /** Current type filter ('all' or specific node type) */
    libraryFilter: string;
    /** Set the type filter */
    setLibraryFilter: (filter: string) => void;
    /** Array of unique node types plus 'all' option */
    uniqueTypes: string[];
}

/**
 * Custom hook for managing node state and operations
 * 
 * Provides comprehensive node management including:
 * - CRUD operations (create, read, update, delete)
 * - Filtering by search query and node type
 * - Sorting by value or label
 * - Automatic ID generation for new nodes
 * 
 * @param initialNodes - Initial array of nodes to populate the state
 * @returns Object containing node state and management functions
 * 
 * @example
 * ```tsx
 * const {
 *   nodes,
 *   addNode,
 *   updateNode,
 *   deleteNode,
 *   filteredNodes
 * } = useNodes(INITIAL_NODES_DATA);
 * 
 * // Add a new node
 * addNode({
 *   label: 'New Topic',
 *   type: 'Topic',
 *   val: 10,
 *   color: '#ff0000',
 *   brief: 'Description',
 *   date: '2024-01-01',
 *   privacy: 'public'
 * });
 * ```
 */
export function useNodes(initialNodes: Node[]): UseNodesReturn {
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [sortBy, setSortBy] = useState<'val' | 'label'>('val');
    const [librarySearch, setLibrarySearch] = useState('');
    const [libraryFilter, setLibraryFilter] = useState('all');

    // Add a new node with auto-generated ID
    const addNode = useCallback((nodeData: Omit<Node, 'id'>) => {
        const newNode: Node = {
            ...nodeData,
            id: `n${Date.now()}`
        };
        setNodes(prev => [newNode, ...prev]);
    }, []);

    // Update an existing node by ID
    const updateNode = useCallback((id: string, updates: Partial<Node>) => {
        setNodes(prev => prev.map(node =>
            node.id === id ? { ...node, ...updates } : node
        ));
    }, []);

    // Delete a node by ID
    const deleteNode = useCallback((id: string) => {
        setNodes(prev => prev.filter(node => node.id !== id));
    }, []);

    // Sorted nodes based on sortBy criteria
    const sortedNodes = useMemo(() => {
        return [...nodes].sort((a, b) => {
            if (sortBy === 'val') return b.val - a.val;
            return a.label.localeCompare(b.label);
        });
    }, [sortBy, nodes]);

    // Filtered nodes based on search and type filter
    const filteredNodes = useMemo(() => {
        return sortedNodes.filter(node => {
            const matchesSearch = node.label.toLowerCase().includes(librarySearch.toLowerCase()) ||
                node.brief.toLowerCase().includes(librarySearch.toLowerCase());
            const matchesType = libraryFilter === 'all' || node.type === libraryFilter;
            return matchesSearch && matchesType;
        });
    }, [sortedNodes, librarySearch, libraryFilter]);

    // Unique node types for filtering
    const uniqueTypes = useMemo(() => ['all', ...new Set(nodes.map(n => n.type))], [nodes]);

    return {
        nodes,
        addNode,
        updateNode,
        deleteNode,
        filteredNodes,
        sortBy,
        setSortBy,
        librarySearch,
        setLibrarySearch,
        libraryFilter,
        setLibraryFilter,
        uniqueTypes
    };
}
