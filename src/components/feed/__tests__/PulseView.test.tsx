import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PulseView } from '../PulseView';
import type { FeedPost } from '@/types';

const mockFeed: FeedPost[] = [
    {
        id: '1',
        user: 'Test User',
        avatar: 'test',
        time: '2h ago',
        type: 'Idea',
        content: 'Test content',
        tags: ['test', 'demo'],
        resonance: 5,
        forks: 2
    }
];

const mockUserProfile = {
    name: 'Alex'
};

describe('PulseView', () => {
    it('should render without crashing', () => {
        const onNavigateToCapture = jest.fn();
        const onSetCapturePrivacy = jest.fn();
        const onFork = jest.fn();

        render(
            <PulseView
                feed={mockFeed}
                userProfile={mockUserProfile}
                onNavigateToCapture={onNavigateToCapture}
                onSetCapturePrivacy={onSetCapturePrivacy}
                onFork={onFork}
            />
        );

        expect(screen.getByText('Transmit Signal to the network...')).toBeInTheDocument();
    });

    it('should render feed posts', () => {
        const onNavigateToCapture = jest.fn();
        const onSetCapturePrivacy = jest.fn();
        const onFork = jest.fn();

        render(
            <PulseView
                feed={mockFeed}
                userProfile={mockUserProfile}
                onNavigateToCapture={onNavigateToCapture}
                onSetCapturePrivacy={onSetCapturePrivacy}
                onFork={onFork}
            />
        );

        expect(screen.getByText('Test User')).toBeInTheDocument();
        expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('should call onFork when fork button is clicked', () => {
        const onNavigateToCapture = jest.fn();
        const onSetCapturePrivacy = jest.fn();
        const onFork = jest.fn();

        render(
            <PulseView
                feed={mockFeed}
                userProfile={mockUserProfile}
                onNavigateToCapture={onNavigateToCapture}
                onSetCapturePrivacy={onSetCapturePrivacy}
                onFork={onFork}
            />
        );

        const forkButton = screen.getByText(/Fork Insight/i);
        fireEvent.click(forkButton);

        expect(onFork).toHaveBeenCalledWith(mockFeed[0]);
    });
});
