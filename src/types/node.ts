/**
 * Node Type Definitions
 * Represents knowledge entities in the graph
 */

export type NodeType = 'Topic' | 'Project' | 'Concept' | 'Idea' | 'Event' | 'Skill' | 'Persona' | 'Entry' | 'Note' | 'Audio' | 'Fork';

export type PrivacyLevel = 'public' | 'private';

export interface Node {
    id: string;
    label: string;
    type: NodeType;
    val: number;
    color: string;
    brief: string;
    date: string;
    privacy: PrivacyLevel;
}

export interface Edge {
    source: string;
    target: string;
}

/**
 * SimulationNode extends Node with physics properties
 * Used by the force-directed graph visualization
 */
export interface SimulationNode extends Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    timestamp: number;
}
