import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PersonaView } from '../PersonaView';
import type { UserProfile } from '@/types';

const mockUserProfile: UserProfile = {
    name: 'Alex',
    role: 'Developer',
    location: 'San Francisco',
    bio: 'Test bio',
    goals: ['Learn AI'],
    lookingFor: ['Collaborators'],
    socials: {
        github: 'test',
        twitter: 'test'
    },
    signalStrength: 85
};

describe('PersonaView', () => {
    it('should render without crashing', () => {
        const onEditProfile = jest.fn();

        render(<PersonaView userProfile={mockUserProfile} onEditProfile={onEditProfile} />);

        expect(screen.getByText('Identity Protocol')).toBeInTheDocument();
    });

    it('should render user profile information', () => {
        const onEditProfile = jest.fn();

        render(<PersonaView userProfile={mockUserProfile} onEditProfile={onEditProfile} />);

        expect(screen.getByText('Alex')).toBeInTheDocument();
        expect(screen.getByText('Developer')).toBeInTheDocument();
    });

    it('should call onEditProfile when edit button is clicked', () => {
        const onEditProfile = jest.fn();

        render(<PersonaView userProfile={mockUserProfile} onEditProfile={onEditProfile} />);

        const editButton = screen.getByText('Edit Profile');
        fireEvent.click(editButton);

        expect(onEditProfile).toHaveBeenCalled();
    });
});
