import { renderHook, act } from '@testing-library/react';
import { useNodes } from '../useNodes';
import type { Node } from '@/types';

const mockNodes: Node[] = [
    {
        id: 'n1',
        label: 'Test Node 1',
        type: 'Concept',
        val: 10,
        color: '#8b5cf6',
        brief: 'A test concept node',
        date: 'Jan 01, 2024',
        privacy: 'private'
    },
    {
        id: 'n2',
        label: 'Test Node 2',
        type: 'Project',
        val: 20,
        color: '#06b6d4',
        brief: 'A test project node',
        date: 'Jan 02, 2024',
        privacy: 'public'
    }
];

describe('useNodes', () => {
    it('should initialize with provided nodes', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        expect(result.current.nodes).toEqual(mockNodes);
        expect(result.current.nodes.length).toBe(2);
    });

    it('should add a new node', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.addNode({
                label: 'New Node',
                type: 'Idea',
                val: 15,
                color: '#f59e0b',
                brief: 'A new idea',
                date: 'Jan 03, 2024',
                privacy: 'private'
            });
        });

        expect(result.current.nodes.length).toBe(3);
        expect(result.current.nodes[0].label).toBe('New Node');
        expect(result.current.nodes[0].id).toMatch(/^n\d+$/);
    });

    it('should update an existing node', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.updateNode('n1', { label: 'Updated Node', val: 25 });
        });

        const updatedNode = result.current.nodes.find(n => n.id === 'n1');
        expect(updatedNode?.label).toBe('Updated Node');
        expect(updatedNode?.val).toBe(25);
    });

    it('should delete a node', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.deleteNode('n1');
        });

        expect(result.current.nodes.length).toBe(1);
        expect(result.current.nodes.find(n => n.id === 'n1')).toBeUndefined();
    });

    it('should sort nodes by value', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.setSortBy('val');
        });

        expect(result.current.filteredNodes[0].val).toBe(20);
        expect(result.current.filteredNodes[1].val).toBe(10);
    });

    it('should sort nodes by label', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.setSortBy('label');
        });

        expect(result.current.filteredNodes[0].label).toBe('Test Node 1');
        expect(result.current.filteredNodes[1].label).toBe('Test Node 2');
    });

    it('should filter nodes by search term', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.setLibrarySearch('project');
        });

        expect(result.current.filteredNodes.length).toBe(1);
        expect(result.current.filteredNodes[0].type).toBe('Project');
    });

    it('should filter nodes by type', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        act(() => {
            result.current.setLibraryFilter('Concept');
        });

        expect(result.current.filteredNodes.length).toBe(1);
        expect(result.current.filteredNodes[0].type).toBe('Concept');
    });

    it('should return unique types', () => {
        const { result } = renderHook(() => useNodes(mockNodes));

        expect(result.current.uniqueTypes).toContain('all');
        expect(result.current.uniqueTypes).toContain('Concept');
        expect(result.current.uniqueTypes).toContain('Project');
    });
});
