/**
 * Unit tests for date utilities
 * Tests date formatting functions
 */

import { formatTime } from '../date';

describe('Date Utilities', () => {
    describe('formatTime', () => {
        it('should format seconds less than 60 correctly', () => {
            expect(formatTime(0)).toBe('0:00');
            expect(formatTime(5)).toBe('0:05');
            expect(formatTime(30)).toBe('0:30');
            expect(formatTime(59)).toBe('0:59');
        });

        it('should format seconds equal to or greater than 60 correctly', () => {
            expect(formatTime(60)).toBe('1:00');
            expect(formatTime(65)).toBe('1:05');
            expect(formatTime(90)).toBe('1:30');
            expect(formatTime(120)).toBe('2:00');
        });

        it('should format large durations correctly', () => {
            expect(formatTime(600)).toBe('10:00');
            expect(formatTime(3599)).toBe('59:59');
            expect(formatTime(3661)).toBe('61:01');
        });

        it('should pad single-digit seconds with zero', () => {
            expect(formatTime(61)).toBe('1:01');
            expect(formatTime(125)).toBe('2:05');
            expect(formatTime(309)).toBe('5:09');
        });

        it('should not pad double-digit seconds', () => {
            expect(formatTime(70)).toBe('1:10');
            expect(formatTime(145)).toBe('2:25');
            expect(formatTime(359)).toBe('5:59');
        });
    });
});
