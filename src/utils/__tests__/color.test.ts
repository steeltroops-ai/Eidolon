/**
 * Unit tests for color utilities
 * Tests color helper functions
 */

import { getTypeColor } from '../color';
import { PALETTE } from '@/constants';

describe('Color Utilities', () => {
    describe('getTypeColor', () => {
        it('should return correct color for Topic type', () => {
            expect(getTypeColor('Topic')).toBe(PALETTE.topic);
        });

        it('should return correct color for Project type', () => {
            expect(getTypeColor('Project')).toBe(PALETTE.project);
        });

        it('should return correct color for Concept type', () => {
            expect(getTypeColor('Concept')).toBe(PALETTE.concept);
        });

        it('should return correct color for Idea type', () => {
            expect(getTypeColor('Idea')).toBe(PALETTE.idea);
        });

        it('should return correct color for Event type', () => {
            expect(getTypeColor('Event')).toBe(PALETTE.event);
        });

        it('should return correct color for Skill type', () => {
            expect(getTypeColor('Skill')).toBe(PALETTE.skill);
        });

        it('should return correct color for Persona type', () => {
            expect(getTypeColor('Persona')).toBe(PALETTE.persona);
        });

        it('should return default gray color for unknown types', () => {
            expect(getTypeColor('Unknown')).toBe('#9ca3af');
            expect(getTypeColor('RandomType')).toBe('#9ca3af');
            expect(getTypeColor('')).toBe('#9ca3af');
        });

        it('should be case-sensitive', () => {
            // Should not match lowercase
            expect(getTypeColor('topic')).toBe('#9ca3af');
            expect(getTypeColor('PROJECT')).toBe('#9ca3af');
        });
    });
});
