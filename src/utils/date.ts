/**
 * Date formatting utilities
 */

/**
 * Formats seconds into MM:SS format
 * @param sec - Number of seconds to format
 * @returns Formatted time string (e.g., "1:05", "12:30")
 */
export function formatTime(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}
