/**
 * Color utility functions
 */

import { PALETTE } from '@/constants';

/**
 * Maps node types to their corresponding colors from the palette
 * @param type - The node type (e.g., 'Topic', 'Project', 'Concept')
 * @returns The hex color code for the given type
 */
export function getTypeColor(type: string): string {
    const map: Record<string, string> = {
        'Topic': PALETTE.topic,
        'Project': PALETTE.project,
        'Concept': PALETTE.concept,
        'Idea': PALETTE.idea,
        'Event': PALETTE.event,
        'Skill': PALETTE.skill,
        'Persona': PALETTE.persona
    };
    return map[type] || '#9ca3af';
}
