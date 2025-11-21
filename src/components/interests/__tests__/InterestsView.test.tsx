import React from 'react';
import { render, screen } from '@testing-library/react';
import { InterestsView } from '../InterestsView';
import type { Interest } from '@/types';

const mockInterests: Interest[] = [
    {
        id: '1',
        label: 'AI Research',
        category: 'Technology',
        rationale: 'Passionate about artificial intelligence',
        intensity: 9
    }
];

describe('InterestsView', () => {
    it('should render without crashing', () => {
        render(<InterestsView interests={mockInterests} />);

        expect(screen.getByText('Interest Protocol')).toBeInTheDocument();
    });

    it('should render interests', () => {
        render(<InterestsView interests={mockInterests} />);

        expect(screen.getByText('AI Research')).toBeInTheDocument();
        expect(screen.getByText('Passionate about artificial intelligence')).toBeInTheDocument();
    });

    it('should render empty state when no interests', () => {
        render(<InterestsView interests={[]} />);

        expect(screen.getByText('Interest Protocol')).toBeInTheDocument();
    });
});
