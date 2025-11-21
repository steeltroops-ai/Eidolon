/**
 * User Profile Type Definitions
 */

export interface UserProfile {
    name: string;
    role: string;
    location: string;
    bio: string;
    goals: string[];
    lookingFor: string[];
    socials: {
        github?: string;
        twitter?: string;
        linkedin?: string;
    };
    signalStrength: number;
}
