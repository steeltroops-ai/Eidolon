/**
 * Friend/Community Type Definitions
 */

export interface Friend {
    id: string;
    name: string;
    role: string;
    match: number;
    shared: string[];
    avatar: string;
    reason: string;
}
