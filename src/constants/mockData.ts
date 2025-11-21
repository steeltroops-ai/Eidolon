/**
 * Mock Data
 * Initial data for nodes, edges, feed posts, interests, friends, and user profile
 */

import { PALETTE } from './palette';
import type { Node, Edge } from '@/types';

export const INITIAL_NODES_DATA: Node[] = [
    { id: '1', label: 'Robotics', type: 'Topic', val: 20, color: PALETTE.topic, brief: 'Multidisciplinary field.', date: '2023-10-12', privacy: 'public' },
    { id: '2', label: 'Bionic Arm', type: 'Project', val: 15, color: PALETTE.project, brief: 'Prototype prosthesis.', date: '2023-11-05', privacy: 'private' },
    { id: '3', label: 'Sensor Fusion', type: 'Concept', val: 10, color: PALETTE.concept, brief: 'Combining sensory data.', date: '2023-11-08', privacy: 'public' },
    { id: '4', label: 'ML Compression', type: 'Concept', val: 12, color: PALETTE.concept, brief: 'Model reduction.', date: '2024-01-15', privacy: 'public' },
    { id: '5', label: 'Hackathon 2023', type: 'Event', val: 8, color: PALETTE.event, brief: '48-hour coding sprint.', date: '2023-09-20', privacy: 'private' },
    { id: '6', label: 'My Resume', type: 'Persona', val: 25, color: PALETTE.persona, brief: 'Professional history.', date: '2024-02-01', privacy: 'private' },
    { id: '7', label: 'Python', type: 'Skill', val: 10, color: PALETTE.skill, brief: 'High-level language.', date: '2022-05-10', privacy: 'public' },
    { id: '8', label: 'React', type: 'Skill', val: 8, color: PALETTE.skill, brief: 'JS library.', date: '2022-08-15', privacy: 'public' },
    { id: '9', label: 'Startup Idea', type: 'Idea', val: 14, color: PALETTE.idea, brief: 'AI knowledge management.', date: '2024-03-10', privacy: 'private' },
    { id: '10', label: 'Neural Networks', type: 'Topic', val: 18, color: PALETTE.topic, brief: 'Bio-inspired computing.', date: '2023-12-01', privacy: 'public' },
];

export const INITIAL_EDGES = [
    { source: '1', target: '2' },
    { source: '1', target: '3' },
    { source: '3', target: '2' },
    { source: '1', target: '10' },
    { source: '10', target: '4' },
    { source: '5', target: '2' },
    { source: '6', target: '1' },
    { source: '6', target: '7' },
    { source: '7', target: '10' },
    { source: '2', target: '9' },
];

export const INITIAL_FEED = [
    { id: 'p1', user: 'Sarah Chen', avatar: 'Sarah', time: '2h ago', type: 'Thought', content: 'Just realized that Sensor Fusion isn\'t just about data, it\'s about trust levels between disparate inputs.', tags: ['Sensor Fusion', 'Robotics'], resonance: 42, forks: 5 },
    { id: 'p2', user: 'David Okonjo', avatar: 'David', time: '5h ago', type: 'Project Update', content: 'My ML Compression model finally hit <10ms latency on the edge! The quantization step was key.', tags: ['ML Compression', 'Edge AI'], resonance: 128, forks: 12 },
    { id: 'p3', user: 'Elena V.', avatar: 'Elena', time: '1d ago', type: 'Idea', content: 'What if we used Generative UI to create bespoke dashboards for every single user session?', tags: ['Generative UI', 'UX'], resonance: 89, forks: 8 },
];

export const INITIAL_INTERESTS = [
    { id: 'i1', label: 'Soft Robotics', category: 'Deep Tech', rationale: 'Aligns with your Bionic Arm project; explores compliant materials for safer human interaction.', intensity: 85 },
    { id: 'i2', label: 'Neuromorphic Computing', category: 'Hardware', rationale: 'Natural progression from your interest in Neural Networks; hardware that mimics biological structures.', intensity: 70 },
    { id: 'i3', label: 'Generative UI', category: 'Design', rationale: 'You often prototype in React; this represents the next wave of adaptive interfaces.', intensity: 60 },
    { id: 'i4', label: 'Cybernetics', category: 'Philosophy', rationale: 'The theoretical underpinning of your interest in prosthetics and human augmentation.', intensity: 90 },
];

export const INITIAL_FRIENDS = [
    { id: 'f1', name: 'Sarah Chen', role: 'Hardware Engineer', match: 94, shared: ['Robotics', 'Sensor Fusion', 'Python'], avatar: 'Sarah', reason: 'Also building prosthetics' },
    { id: 'f2', name: 'David Okonjo', role: 'ML Researcher', match: 88, shared: ['Neural Networks', 'ML Compression'], avatar: 'David', reason: 'Expert in Edge AI' },
    { id: 'f3', name: 'Elena V.', role: 'Product Designer', match: 72, shared: ['Startup Idea', 'React'], avatar: 'Elena', reason: 'Potential Co-founder' },
];

export const INITIAL_PROFILE = {
    name: "Alex Doe",
    role: "Creative Technologist",
    location: "San Francisco, CA",
    bio: "Bridging the gap between software simulation and hardware reality. Obsessed with bionics and adaptive interfaces.",
    goals: ["Launch Bionic Arm V2", "Find a ML Co-founder", "Learn Rust"],
    lookingFor: ["Collaboration", "Mentorship"],
    socials: { github: "alexdoe", twitter: "@alexbuilds", linkedin: "alex-doe-tech" },
    signalStrength: 85
};
