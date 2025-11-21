import React from 'react';
import { render, screen } from '@testing-library/react';
import { CommunityView } from '../CommunityView';
import type { Friend } from '@/types';

const mockFriends: Friend[] = [
    {
        id: '1',
        name: 'John Doe',
        role: 'Developer',
        match: 85,
        shared: ['AI', 'Web3'],
        avatar: 'john',
        reason: 'Shared interests in AI'
    }
];

describe('CommunityView', () => {
    it('should render without crashing', () => {
        render(<CommunityView friends={mockFriends} />);

        expect(screen.getByText('Signal Matching')).toBeInTheDocument();
    });

    it('should render friends', () => {
        render(<CommunityView friends={mockFriends} />);

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Developer')).toBeInTheDocument();
    });

    it('should render connect button', () => {
        render(<CommunityView friends={mockFriends} />);

        expect(screen.getByText('Connect')).toBeInTheDocument();
    });
});
