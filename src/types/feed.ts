/**
 * Social Feed Type Definitions
 */

export interface FeedPost {
    id: string;
    user: string;
    avatar: string;
    time: string;
    type: string;
    content: string;
    tags: string[];
    resonance: number;
    forks: number;
}
