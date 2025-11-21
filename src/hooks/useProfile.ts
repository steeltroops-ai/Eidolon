import { useState } from 'react';
import type { UserProfile } from '@/types';

/**
 * Custom hook for managing user profile state
 * 
 * Provides profile management functionality including:
 * - Profile data state
 * - Profile editing state
 * - Save and cancel operations
 * 
 * @param initialProfile - Initial user profile data
 * @returns Object containing profile state and management functions
 * 
 * @example
 * ```tsx
 * const {
 *   userProfile,
 *   isEditingProfile,
 *   handleSaveProfile,
 *   openProfileEditor
 * } = useProfile(INITIAL_PROFILE);
 * 
 * // Open the profile editor
 * openProfileEditor();
 * 
 * // Save changes
 * handleSaveProfile(updatedProfile);
 * ```
 */
export function useProfile(initialProfile: UserProfile) {
    const [userProfile, setUserProfile] = useState(initialProfile);
    const [isEditingProfile, setIsEditingProfile] = useState(false);

    const handleSaveProfile = (newProfile: UserProfile) => {
        setUserProfile(newProfile);
        setIsEditingProfile(false);
    };

    const openProfileEditor = () => {
        setIsEditingProfile(true);
    };

    const closeProfileEditor = () => {
        setIsEditingProfile(false);
    };

    return {
        userProfile,
        setUserProfile,
        isEditingProfile,
        handleSaveProfile,
        openProfileEditor,
        closeProfileEditor
    };
}
