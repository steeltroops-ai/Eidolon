/**
 * Unit tests for constants
 * Tests that constants are accessible and have expected structure
 * 
 * **Feature: typescript-refactor, Property 3: Constants Accessibility**
 * **Validates: Requirements 4.5**
 */

import {
    PALETTE,
    THEME,
    INITIAL_NODES_DATA,
    INITIAL_EDGES,
    INITIAL_FEED,
    INITIAL_INTERESTS,
    INITIAL_FRIENDS,
    INITIAL_PROFILE
} from '../index';

describe('Constants Accessibility', () => {
    describe('PALETTE', () => {
        it('should be accessible and defined', () => {
            expect(PALETTE).toBeDefined();
        });

        it('should have all required color properties', () => {
            expect(PALETTE).toHaveProperty('topic');
            expect(PALETTE).toHaveProperty('project');
            expect(PALETTE).toHaveProperty('concept');
            expect(PALETTE).toHaveProperty('idea');
            expect(PALETTE).toHaveProperty('event');
            expect(PALETTE).toHaveProperty('skill');
            expect(PALETTE).toHaveProperty('persona');
        });

        it('should have valid hex color values', () => {
            const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;
            Object.values(PALETTE).forEach(color => {
                expect(color).toMatch(hexColorRegex);
            });
        });
    });

    describe('THEME', () => {
        it('should be accessible and defined', () => {
            expect(THEME).toBeDefined();
        });

        it('should have all required theme properties', () => {
            expect(THEME).toHaveProperty('bg');
            expect(THEME).toHaveProperty('glassPanel');
            expect(THEME).toHaveProperty('glassCard');
            expect(THEME).toHaveProperty('textPrimary');
            expect(THEME).toHaveProperty('textSecondary');
            expect(THEME).toHaveProperty('accent');
            expect(THEME).toHaveProperty('brand');
            expect(THEME).toHaveProperty('brandGradient');
            expect(THEME).toHaveProperty('brandText');
            expect(THEME).toHaveProperty('brandBorder');
            expect(THEME).toHaveProperty('brandBg');
        });

        it('should have string values for all properties', () => {
            Object.values(THEME).forEach(value => {
                expect(typeof value).toBe('string');
            });
        });
    });

    describe('INITIAL_NODES_DATA', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_NODES_DATA).toBeDefined();
        });

        it('should be an array', () => {
            expect(Array.isArray(INITIAL_NODES_DATA)).toBe(true);
        });

        it('should contain nodes with required properties', () => {
            INITIAL_NODES_DATA.forEach(node => {
                expect(node).toHaveProperty('id');
                expect(node).toHaveProperty('label');
                expect(node).toHaveProperty('type');
                expect(node).toHaveProperty('val');
                expect(node).toHaveProperty('color');
                expect(node).toHaveProperty('brief');
                expect(node).toHaveProperty('date');
                expect(node).toHaveProperty('privacy');
            });
        });
    });

    describe('INITIAL_EDGES', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_EDGES).toBeDefined();
        });

        it('should be an array', () => {
            expect(Array.isArray(INITIAL_EDGES)).toBe(true);
        });

        it('should contain edges with source and target', () => {
            INITIAL_EDGES.forEach(edge => {
                expect(edge).toHaveProperty('source');
                expect(edge).toHaveProperty('target');
            });
        });
    });

    describe('INITIAL_FEED', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_FEED).toBeDefined();
        });

        it('should be an array', () => {
            expect(Array.isArray(INITIAL_FEED)).toBe(true);
        });

        it('should contain feed posts with required properties', () => {
            INITIAL_FEED.forEach(post => {
                expect(post).toHaveProperty('id');
                expect(post).toHaveProperty('user');
                expect(post).toHaveProperty('avatar');
                expect(post).toHaveProperty('time');
                expect(post).toHaveProperty('type');
                expect(post).toHaveProperty('content');
                expect(post).toHaveProperty('tags');
                expect(post).toHaveProperty('resonance');
                expect(post).toHaveProperty('forks');
            });
        });
    });

    describe('INITIAL_INTERESTS', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_INTERESTS).toBeDefined();
        });

        it('should be an array', () => {
            expect(Array.isArray(INITIAL_INTERESTS)).toBe(true);
        });

        it('should contain interests with required properties', () => {
            INITIAL_INTERESTS.forEach(interest => {
                expect(interest).toHaveProperty('id');
                expect(interest).toHaveProperty('label');
                expect(interest).toHaveProperty('category');
                expect(interest).toHaveProperty('rationale');
                expect(interest).toHaveProperty('intensity');
            });
        });
    });

    describe('INITIAL_FRIENDS', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_FRIENDS).toBeDefined();
        });

        it('should be an array', () => {
            expect(Array.isArray(INITIAL_FRIENDS)).toBe(true);
        });

        it('should contain friends with required properties', () => {
            INITIAL_FRIENDS.forEach(friend => {
                expect(friend).toHaveProperty('id');
                expect(friend).toHaveProperty('name');
                expect(friend).toHaveProperty('role');
                expect(friend).toHaveProperty('match');
                expect(friend).toHaveProperty('shared');
                expect(friend).toHaveProperty('avatar');
                expect(friend).toHaveProperty('reason');
            });
        });
    });

    describe('INITIAL_PROFILE', () => {
        it('should be accessible and defined', () => {
            expect(INITIAL_PROFILE).toBeDefined();
        });

        it('should have all required profile properties', () => {
            expect(INITIAL_PROFILE).toHaveProperty('name');
            expect(INITIAL_PROFILE).toHaveProperty('role');
            expect(INITIAL_PROFILE).toHaveProperty('location');
            expect(INITIAL_PROFILE).toHaveProperty('bio');
            expect(INITIAL_PROFILE).toHaveProperty('goals');
            expect(INITIAL_PROFILE).toHaveProperty('lookingFor');
            expect(INITIAL_PROFILE).toHaveProperty('socials');
            expect(INITIAL_PROFILE).toHaveProperty('signalStrength');
        });

        it('should have arrays for goals and lookingFor', () => {
            expect(Array.isArray(INITIAL_PROFILE.goals)).toBe(true);
            expect(Array.isArray(INITIAL_PROFILE.lookingFor)).toBe(true);
        });

        it('should have an object for socials', () => {
            expect(typeof INITIAL_PROFILE.socials).toBe('object');
            expect(INITIAL_PROFILE.socials).not.toBeNull();
        });
    });
});
