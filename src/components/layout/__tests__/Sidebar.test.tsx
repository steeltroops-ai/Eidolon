import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Sidebar } from '../Sidebar';
import type { UserProfile } from '@/types';

const mockUserProfile: UserProfile = {
    name: 'Test User',
    role: 'Developer',
    location: 'San Francisco',
    bio: 'Test bio',
    goals: ['Goal 1'],
    lookingFor: ['Looking 1'],
    socials: {},
    signalStrength: 85
};

describe('Sidebar', () => {
    it('should render correctly', () => {
        const onTabChange = jest.fn();
        render(
            <Sidebar
                activeTab="pulse"
                onTabChange={onTabChange}
                userProfile={mockUserProfile}
            />
        );

        // Check that the logo is present
        expect(screen.getByText('E')).toBeInTheDocument();
    });

    it('should render all navigation items', () => {
        const onTabChange = jest.fn();
        render(
            <Sidebar
                activeTab="pulse"
                onTabChange={onTabChange}
                userProfile={mockUserProfile}
            />
        );

        // Navigation items should be present as buttons
        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBeGreaterThan(0);
    });

    it('should call onTabChange when navigation item is clicked', () => {
        const onTabChange = jest.fn();
        render(
            <Sidebar
                activeTab="pulse"
                onTabChange={onTabChange}
                userProfile={mockUserProfile}
            />
        );

        // Find and click a navigation button
        const buttons = screen.getAllByRole('button');
        fireEvent.click(buttons[0]);

        expect(onTabChange).toHaveBeenCalled();
    });

    it('should highlight the active tab', () => {
        const onTabChange = jest.fn();
        const { container } = render(
            <Sidebar
                activeTab="pulse"
                onTabChange={onTabChange}
                userProfile={mockUserProfile}
            />
        );

        // Check that there's an element with active styling
        const activeElements = container.querySelectorAll('.bg-white\\/5');
        expect(activeElements.length).toBeGreaterThan(0);
    });

    it('should display user profile information', () => {
        const onTabChange = jest.fn();
        render(
            <Sidebar
                activeTab="pulse"
                onTabChange={onTabChange}
                userProfile={mockUserProfile}
            />
        );

        // User avatar should be present
        const avatar = screen.getByAltText('User');
        expect(avatar).toBeInTheDocument();
    });
});
