import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { EditProfileModal } from '../EditProfileModal';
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

describe('EditProfileModal', () => {
    it('should render without crashing', () => {
        const onClose = jest.fn();
        const onSave = jest.fn();

        render(
            <EditProfileModal
                userProfile={mockUserProfile}
                onClose={onClose}
                onSave={onSave}
            />
        );

        expect(screen.getByText('Edit Identity')).toBeInTheDocument();
    });

    it('should call onClose when cancel button is clicked', () => {
        const onClose = jest.fn();
        const onSave = jest.fn();

        render(
            <EditProfileModal
                userProfile={mockUserProfile}
                onClose={onClose}
                onSave={onSave}
            />
        );

        const cancelButton = screen.getByText('Cancel');
        fireEvent.click(cancelButton);

        expect(onClose).toHaveBeenCalled();
    });

    it('should call onSave when save button is clicked', () => {
        const onClose = jest.fn();
        const onSave = jest.fn();

        render(
            <EditProfileModal
                userProfile={mockUserProfile}
                onClose={onClose}
                onSave={onSave}
            />
        );

        const saveButton = screen.getByText('Save Profile');
        fireEvent.click(saveButton);

        expect(onSave).toHaveBeenCalled();
    });

    it('should display user profile data in form fields', () => {
        const onClose = jest.fn();
        const onSave = jest.fn();

        render(
            <EditProfileModal
                userProfile={mockUserProfile}
                onClose={onClose}
                onSave={onSave}
            />
        );

        const nameInput = screen.getByDisplayValue('Test User');
        expect(nameInput).toBeInTheDocument();
    });
});
