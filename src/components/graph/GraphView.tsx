'use client';

import React, { useState, useEffect, useRef } from 'react';
import { THEME } from '@/constants';
import type { Node, Edge } from '@/types';

/**
 * Extended node type with physics simulation properties
 */
interface SimulationNode extends Node {
    /** X coordinate in the simulation */
    x: number;
    /** Y coordinate in the simulation */
    y: number;
    /** X velocity */
    vx: number;
    /** Y velocity */
    vy: number;
    /** Timestamp for timeline layout */
    timestamp: number;
}

/**
 * Props for the GraphView component
 */
export interface GraphViewProps {
    /** Array of nodes to visualize */
    nodes: Node[];
    /** Array of edges connecting nodes */
    edges: Edge[];
    /** Callback when a node is clicked */
    onNodeClick: (node: Node) => void;
    /** Layout algorithm to use */
    layoutMode: 'force' | 'cluster' | 'timeline' | 'relevance';
}

/**
 * Force-directed graph visualization component with physics engine
 * 
 * Renders an interactive knowledge graph with multiple layout modes:
 * - Force: Physics-based force-directed layout
 * - Cluster: Groups nodes by type
 * - Timeline: Arranges nodes chronologically
 * - Relevance: Positions nodes by importance
 * 
 * Features:
 * - Real-time physics simulation
 * - Interactive node dragging
 * - Responsive canvas sizing
 * - Smooth animations
 * 
 * @example
 * ```tsx
 * <GraphView
 *   nodes={nodes}
 *   edges={edges}
 *   onNodeClick={(node) => console.log(node)}
 *   layoutMode="force"
 * />
 * ```
 */
export const GraphView: React.FC<GraphViewProps> = ({ nodes, edges, onNodeClick, layoutMode }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [simulationNodes, setSimulationNodes] = useState<SimulationNode[]>([]);
    const [simulationEdges, setSimulationEdges] = useState<Edge[]>([]);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height
                });
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, []);

    useEffect(() => {
        if (dimensions.width === 0) return;
        const simNodes: SimulationNode[] = nodes.map((n) => ({
            ...n,
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            vx: 0,
            vy: 0,
            timestamp: new Date(n.date).getTime()
        }));
        setSimulationNodes(simNodes);
        setSimulationEdges(edges.map((e) => ({ ...e })));
    }, [nodes, edges, dimensions.width === 0]);

    // PHYSICS ENGINE
    useEffect(() => {
        if (dimensions.width === 0) return;
        let animationFrameId: number;

        const uniqueTypes = [...new Set(nodes.map((n) => n.type))];
        const clusterCenters: Record<string, { x: number; y: number }> = {};
        uniqueTypes.forEach((type, i) => {
            const angle = (i / uniqueTypes.length) * 2 * Math.PI;
            const radius = Math.min(dimensions.width, dimensions.height) * 0.3;
            clusterCenters[type] = {
                x: dimensions.width / 2 + Math.cos(angle) * radius,
                y: dimensions.height / 2 + Math.sin(angle) * radius
            };
        });

        const tick = () => {
            setSimulationNodes(prevNodes => {
                const newNodes: SimulationNode[] = [...prevNodes];
                const centerX = dimensions.width / 2;
                const centerY = dimensions.height / 2;

                let k = 0.04;
                let repulsion = 2000;
                let damping = 0.88;
                let centerPull = 0.008;

                if (layoutMode === 'timeline' || layoutMode === 'relevance') {
                    repulsion = 500;
                    centerPull = 0.02;
                    k = 0.01;
                }

                // 1. Repulsion
                for (let i = 0; i < newNodes.length; i++) {
                    for (let j = i + 1; j < newNodes.length; j++) {
                        const n1 = newNodes[i];
                        const n2 = newNodes[j];
                        const dx = n1.x - n2.x;
                        const dy = n1.y - n2.y;
                        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
                        const force = repulsion / (distance * distance);
                        const fx = (dx / distance) * force;
                        const fy = (dy / distance) * force;
                        n1.vx += fx; n1.vy += fy;
                        n2.vx -= fx; n2.vy -= fy;
                    }
                }

                // 2. Attraction
                if (layoutMode === 'force' || layoutMode === 'cluster') {
                    simulationEdges.forEach((edge) => {
                        const source = newNodes.find((n) => n.id === edge.source);
                        const target = newNodes.find((n) => n.id === edge.target);
                        if (source && target) {
                            const dx = target.x - source.x;
                            const dy = target.y - source.y;
                            const distance = Math.sqrt(dx * dx + dy * dy);
                            const force = (distance - 150) * k;
                            const fx = (dx / distance) * force;
                            const fy = (dy / distance) * force;
                            source.vx += fx; source.vy += fy;
                            target.vx -= fx; target.vy -= fy;
                        }
                    });
                }

                // 3. Layout Forces
                newNodes.forEach((node) => {
                    let targetX = centerX;
                    let targetY = centerY;
                    let strengthX = centerPull;
                    let strengthY = centerPull;

                    if (layoutMode === 'cluster') {
                        const center = clusterCenters[node.type];
                        if (center) { targetX = center.x; targetY = center.y; strengthX = 0.03; strengthY = 0.03; }
                    } else if (layoutMode === 'timeline') {
                        const minTime = Math.min(...newNodes.map((n) => n.timestamp));
                        const maxTime = Math.max(...newNodes.map((n) => n.timestamp));
                        const timeRange = maxTime - minTime || 1;
                        const normalizedTime = (node.timestamp - minTime) / timeRange;
                        targetX = dimensions.width * 0.1 + (normalizedTime * dimensions.width * 0.8);
                        targetY = centerY;
                        strengthX = 0.05; strengthY = 0.05;
                    } else if (layoutMode === 'relevance') {
                        const minVal = Math.min(...newNodes.map((n) => n.val));
                        const maxVal = Math.max(...newNodes.map((n) => n.val));
                        const range = maxVal - minVal || 1;
                        const normalizedVal = (node.val - minVal) / range;
                        targetX = centerX;
                        targetY = dimensions.height * 0.9 - (normalizedVal * dimensions.height * 0.8);
                        strengthX = 0.05; strengthY = 0.05;
                    }

                    node.vx += (targetX - node.x) * strengthX;
                    node.vy += (targetY - node.y) * strengthY;
                    node.vx *= damping;
                    node.vy *= damping;
                    node.x += node.vx;
                    node.y += node.vy;
                });

                return newNodes;
            });
            animationFrameId = requestAnimationFrame(tick);
        };
        tick();
        return () => cancelAnimationFrame(animationFrameId);
    }, [simulationEdges, dimensions, layoutMode, nodes]);

    return (
        <div ref={containerRef} className={`w-full h-full overflow-hidden relative rounded-2xl ${THEME.glassPanel}`}>
            <svg ref={svgRef} className="w-full h-full cursor-move">
                {(layoutMode === 'force' || layoutMode === 'cluster') && simulationEdges.map((edge, i) => {
                    const source = simulationNodes.find((n) => n.id === edge.source);
                    const target = simulationNodes.find((n) => n.id === edge.target);
                    if (!source || !target) return null;
                    return <line key={i} x1={source.x} y1={source.y} x2={target.x} y2={target.y} stroke="white" strokeWidth="1.5" opacity="0.05" />;
                })}
                {layoutMode === 'timeline' && (<line x1="10%" y1="50%" x2="90%" y2="50%" stroke="white" strokeOpacity="0.1" strokeDasharray="4" />)}
                {layoutMode === 'relevance' && (<line x1="50%" y1="10%" x2="50%" y2="90%" stroke="white" strokeOpacity="0.1" strokeDasharray="4" />)}
                {simulationNodes.map((node) => (
                    <g key={node.id} transform={`translate(${node.x},${node.y})`} onClick={() => onNodeClick(node)} className="cursor-pointer hover:opacity-80 transition-opacity">
                        {/* Outer Glow */}
                        <circle r={node.val / 2 + 15} fill={node.color} fillOpacity="0.1" filter="blur(12px)" />
                        {/* Main Node */}
                        <circle r={node.val / 2 + 6} fill="#09090b" stroke={node.color} strokeWidth="2" strokeOpacity="0.8" />
                        {/* Core */}
                        <circle r={3} fill={node.privacy === 'public' ? node.color : "#52525b"} opacity="0.9" />
                        <text dy={node.val / 2 + 22} textAnchor="middle" fill={node.color} fontSize="10" fontFamily="sans-serif" className="pointer-events-none select-none font-medium tracking-wide uppercase opacity-80">
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>
            <div className="absolute bottom-6 left-6 pointer-events-none">
                {layoutMode === 'cluster' && <div className="text-xs text-zinc-500 font-medium">Grouping by: Semantic Type</div>}
                {layoutMode === 'timeline' && <div className="text-xs text-zinc-500 font-medium">Axis: Chronological (Oldest → Newest)</div>}
                {layoutMode === 'relevance' && <div className="text-xs text-zinc-500 font-medium">Axis: Importance (Low → High)</div>}
            </div>
        </div>
    );
};
