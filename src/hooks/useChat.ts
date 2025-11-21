import { useState, useCallback } from 'react';
import { callGemini } from '@/services';
import type { ChatMessage, Node } from '@/types';

/**
 * Return type for the useChat hook
 */
export interface UseChatReturn {
    /** Array of chat messages (user and AI) */
    chatHistory: ChatMessage[];
    /** Send a message to the AI assistant */
    sendMessage: (message: string, nodes: Node[]) => Promise<void>;
    /** Whether the AI is currently processing a request */
    isProcessing: boolean;
    /** Current input query text */
    inputQuery: string;
    /** Set the input query text */
    setInputQuery: (query: string) => void;
    /** Set the entire chat history (for clearing or restoring) */
    setChatHistory: (history: ChatMessage[]) => void;
}

/**
 * Custom hook for managing chat state and AI interactions
 * 
 * Provides chat functionality including:
 * - Chat history management
 * - Message sending with AI integration
 * - Processing state tracking
 * - Context-aware responses using node data
 * 
 * @param initialMessage - Optional initial AI greeting message
 * @returns Object containing chat state and management functions
 * 
 * @example
 * ```tsx
 * const {
 *   chatHistory,
 *   sendMessage,
 *   isProcessing,
 *   inputQuery,
 *   setInputQuery
 * } = useChat('Hello! How can I help?');
 * 
 * // Send a message
 * await sendMessage('What topics do I have?', nodes);
 * ```
 */
export function useChat(initialMessage?: string): UseChatReturn {
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
        {
            role: 'ai',
            content: initialMessage || 'Neural core online. I am ready to index new information.',
            items: []
        }
    ]);
    const [inputQuery, setInputQuery] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    /**
     * Send a message to the AI assistant
     * @param message - The user's message
     * @param nodes - Current nodes for context
     */
    const sendMessage = useCallback(async (message: string, nodes: Node[]) => {
        if (!message.trim()) return;

        // Add user message to history
        setChatHistory(prev => [...prev, { role: 'user', content: message }]);
        setInputQuery('');
        setIsProcessing(true);

        try {
            // Build context from nodes
            const context = nodes.map(n => `${n.label} (${n.type}): ${n.brief}`).join("\n");
            const systemPrompt = `Knowledge graph assistant. Data: ${context}. Brief, neutral, tool-like.`;

            // Call Gemini API
            const aiResponseText = await callGemini(message, systemPrompt);

            // Add AI response to history
            setChatHistory(prev => [...prev, { role: 'ai', content: aiResponseText, items: [] }]);
        } catch (error) {
            console.error('Chat error:', error);
            setChatHistory(prev => [...prev, {
                role: 'ai',
                content: 'Connection to neural core unstable. Please try again.',
                items: []
            }]);
        } finally {
            setIsProcessing(false);
        }
    }, []);

    return {
        chatHistory,
        sendMessage,
        isProcessing,
        inputQuery,
        setInputQuery,
        setChatHistory
    };
}
