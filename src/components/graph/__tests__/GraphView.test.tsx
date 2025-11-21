import React from 'react';
import { render } from '@testing-library/react';
import { GraphView } from '../GraphView';
import type { Node, Edge } from '@/types';

const mockNodes: Node[] = [
    {
        id: '1',
        label: 'Test Node',
        type: 'Topic',
        val: 10,
        color: '#8b5cf6',
        brief: 'Test brief',
        date: 'Jan 01, 2024',
        privacy: 'public'
    }
];

const mockEdges: Edge[] = [];

describe('GraphView', () => {
    it('should render without crashing', () => {
        const onNodeClick = jest.fn();
        const { container } = render(
            <GraphView
                nodes={mockNodes}
                edges={mockEdges}
                onNodeClick={onNodeClick}
                layoutMode="force"
            />
        );

        expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('should handle different layout modes', () => {
        const onNodeClick = jest.fn();
        const layoutModes: Array<'force' | 'cluster' | 'timeline' | 'relevance'> = ['force', 'cluster', 'timeline', 'relevance'];

        layoutModes.forEach(mode => {
            const { container } = render(
                <GraphView
                    nodes={mockNodes}
                    edges={mockEdges}
                    onNodeClick={onNodeClick}
                    layoutMode={mode}
                />
            );

            expect(container.querySelector('svg')).toBeInTheDocument();
        });
    });
});
