import { useState, useCallback } from 'react';
import type { Node, NodeType, PrivacyLevel } from '@/types';
import { PALETTE } from '@/constants';

/**
 * Available capture modes for different input types
 */
export type CaptureMode = 'text' | 'voice' | 'link' | 'image' | 'file';

/**
 * Return type for the useCapture hook
 */
export interface UseCaptureReturn {
    /** Current capture text content */
    captureText: string;
    /** Set the capture text content */
    setCaptureText: (text: string) => void;
    /** Current capture mode (text, voice, link, etc.) */
    captureMode: CaptureMode;
    /** Set the capture mode */
    setCaptureMode: (mode: CaptureMode) => void;
    /** Current capture category/type */
    captureCategory: string;
    /** Set the capture category */
    setCaptureCategory: (category: string) => void;
    /** Current privacy level (public or private) */
    capturePrivacy: PrivacyLevel;
    /** Set the privacy level */
    setCapturePrivacy: (privacy: PrivacyLevel) => void;
    /** Whether capture is currently processing */
    isCapturing: boolean;
    /** Process the capture and create a node */
    handleCapture: (onNodeCreated: (node: Node) => void) => Promise<void>;
    /** Whether the capture modal is visible */
    showCaptureModal: boolean;
    /** Set the capture modal visibility */
    setShowCaptureModal: (show: boolean) => void;
}

/**
 * Custom hook for managing capture functionality
 * 
 * Provides capture functionality including:
 * - Multiple capture modes (text, voice, link, image, file)
 * - Category and privacy settings
 * - Node creation from captured content
 * - Processing state management
 * 
 * @returns Object containing capture state and management functions
 * 
 * @example
 * ```tsx
 * const {
 *   captureText,
 *   setCaptureText,
 *   captureMode,
 *   handleCapture
 * } = useCapture();
 * 
 * // Capture text and create a node
 * setCaptureText('My new idea');
 * await handleCapture((node) => addNode(node));
 * ```
 */
export function useCapture(): UseCaptureReturn {
    const [captureText, setCaptureText] = useState('');
    const [captureMode, setCaptureMode] = useState<CaptureMode>('text');
    const [captureCategory, setCaptureCategory] = useState('auto');
    const [capturePrivacy, setCapturePrivacy] = useState<PrivacyLevel>('private');
    const [isCapturing, setIsCapturing] = useState(false);
    const [showCaptureModal, setShowCaptureModal] = useState(false);

    /**
     * Handle capture and create a new node
     * @param onNodeCreated - Callback to handle the created node
     */
    const handleCapture = useCallback(async (onNodeCreated: (node: Node) => void) => {
        const content = captureText.trim();
        if (!content && captureMode !== 'voice') return;

        setIsCapturing(true);

        // Simulate processing delay (in real app, this would call AI service)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Determine node type
        const nodeType: NodeType = captureCategory === 'auto' ? 'Entry' : captureCategory as NodeType;

        // Create new node
        const newNode: Node = {
            id: `n${Date.now()}`,
            label: content.split(' ').slice(0, 4).join(' ') || 'New Capture',
            type: nodeType,
            val: 10,
            color: PALETTE.idea, // Default color
            brief: content || 'Processed content...',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            privacy: capturePrivacy
        };

        // Call the callback with the new node
        onNodeCreated(newNode);

        // Reset capture state
        setCaptureText('');
        setIsCapturing(false);
        setShowCaptureModal(false);
    }, [captureText, captureMode, captureCategory, capturePrivacy]);

    return {
        captureText,
        setCaptureText,
        captureMode,
        setCaptureMode,
        captureCategory,
        setCaptureCategory,
        capturePrivacy,
        setCapturePrivacy,
        isCapturing,
        handleCapture,
        showCaptureModal,
        setShowCaptureModal
    };
}
