import { useState } from 'react';
import type { Node } from '@/types';
import { callGemini } from '@/services';

/**
 * Custom hook for managing node inspector state and deep analysis
 */
export function useNodeInspector() {
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);
    const [isAnalyzingNode, setIsAnalyzingNode] = useState(false);

    const handleDeepDive = async () => {
        if (!selectedNode) return;

        setIsAnalyzingNode(true);
        const prompt = `Analyze "${selectedNode.label}" (${selectedNode.type}). Context: "${selectedNode.brief}". 1 strategic insight. Neutral.`;
        const analysis = await callGemini(prompt);
        setSelectedNode(prev => prev ? { ...prev, brief: analysis } : null);
        setIsAnalyzingNode(false);
    };

    const closeInspector = () => {
        setSelectedNode(null);
    };

    return {
        selectedNode,
        setSelectedNode,
        isAnalyzingNode,
        handleDeepDive,
        closeInspector
    };
}
