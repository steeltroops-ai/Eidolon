import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { LibraryView } from '../LibraryView';
import type { Node } from '@/types';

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

describe('LibraryView', () => {
    it('should render without crashing', () => {
        const setLibrarySearch = jest.fn();
        const setLibraryFilter = jest.fn();
        const setLibraryView = jest.fn();
        const onNodeClick = jest.fn();

        render(
            <LibraryView
                filteredNodes={mockNodes}
                librarySearch=""
                setLibrarySearch={setLibrarySearch}
                libraryFilter="all"
                setLibraryFilter={setLibraryFilter}
                uniqueTypes={['all', 'Topic']}
                libraryView="grid"
                setLibraryView={setLibraryView}
                onNodeClick={onNodeClick}
            />
        );

        expect(screen.getByPlaceholderText('Filter nodes...')).toBeInTheDocument();
    });

    it('should render nodes in grid view', () => {
        const setLibrarySearch = jest.fn();
        const setLibraryFilter = jest.fn();
        const setLibraryView = jest.fn();
        const onNodeClick = jest.fn();

        render(
            <LibraryView
                filteredNodes={mockNodes}
                librarySearch=""
                setLibrarySearch={setLibrarySearch}
                libraryFilter="all"
                setLibraryFilter={setLibraryFilter}
                uniqueTypes={['all', 'Topic']}
                libraryView="grid"
                setLibraryView={setLibraryView}
                onNodeClick={onNodeClick}
            />
        );

        expect(screen.getByText('Test Node')).toBeInTheDocument();
        expect(screen.getByText('Test brief')).toBeInTheDocument();
    });

    it('should switch between grid and list views', () => {
        const setLibrarySearch = jest.fn();
        const setLibraryFilter = jest.fn();
        const setLibraryView = jest.fn();
        const onNodeClick = jest.fn();

        const { rerender } = render(
            <LibraryView
                filteredNodes={mockNodes}
                librarySearch=""
                setLibrarySearch={setLibrarySearch}
                libraryFilter="all"
                setLibraryFilter={setLibraryFilter}
                uniqueTypes={['all', 'Topic']}
                libraryView="grid"
                setLibraryView={setLibraryView}
                onNodeClick={onNodeClick}
            />
        );

        rerender(
            <LibraryView
                filteredNodes={mockNodes}
                librarySearch=""
                setLibrarySearch={setLibrarySearch}
                libraryFilter="all"
                setLibraryFilter={setLibraryFilter}
                uniqueTypes={['all', 'Topic']}
                libraryView="list"
                setLibraryView={setLibraryView}
                onNodeClick={onNodeClick}
            />
        );

        expect(screen.getByText('Entity')).toBeInTheDocument();
    });
});
