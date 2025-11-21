'use client';

import React, { useEffect, useRef } from 'react';
import { X, ArrowRight, BrainCircuit } from 'lucide-react';
import { THEME } from '@/constants';
import type { ChatMessage } from '@/types';

/**
 * Props for the ChatDrawer component
 */
export interface ChatDrawerProps {
    /** Whether the drawer is open */
    isOpen: boolean;
    /** Callback to close the drawer */
    onClose: () => void;
    /** Array of chat messages (user and AI) */
    chatHistory: ChatMessage[];
    /** Callback to send a message */
    onSendMessage: () => void;
    /** Whether the AI is currently processing */
    isProcessing: boolean;
    /** Current input query text */
    inputQuery: string;
    /** Set the input query text */
    setInputQuery: (query: string) => void;
}

/**
 * Chat drawer component for AI assistant interactions
 * 
 * Provides a slide-out panel for conversing with the AI assistant.
 * Features:
 * - Auto-scrolling to latest messages
 * - Processing state indicator
 * - Message history display
 * - Input field with send button
 * 
 * @example
 * ```tsx
 * <ChatDrawer
 *   isOpen={isChatOpen}
 *   onClose={closeChat}
 *   chatHistory={chatHistory}
 *   onSendMessage={handleSend}
 *   isProcessing={isProcessing}
 *   inputQuery={inputQuery}
 *   setInputQuery={setInputQuery}
 * />
 * ```
 */
export const ChatDrawer: React.FC<ChatDrawerProps> = ({
    isOpen,
    onClose,
    chatHistory,
    onSendMessage,
    isProcessing,
    inputQuery,
    setInputQuery
}) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [chatHistory, isProcessing]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSendMessage();
        }
    };

    return (
        <div className={`fixed inset-y-4 right-4 w-[90%] md:w-[400px] rounded-2xl ${THEME.glassPanel} transform transition-transform duration-400 cubic-bezier(0.2, 0.8, 0.2, 1) z-50 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
            <div className="h-16 px-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${THEME.brandBg}`}>
                        <BrainCircuit size={16} className={THEME.brandText} />
                    </div>
                    <span className="font-medium text-zinc-100 text-sm">Eidolon</span>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/10 rounded-full text-zinc-400 transition-colors"
                >
                    <X size={18} />
                </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
                {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? `bg-gradient-to-br ${THEME.brandGradient} text-white rounded-tr-sm` : 'bg-white/5 text-zinc-300 rounded-tl-sm border border-white/5'}`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isProcessing && (
                    <div className="flex items-center gap-3 px-2 opacity-50">
                        <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce delay-100"></div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-white/5">
                <div className="relative">
                    <input
                        type="text"
                        value={inputQuery}
                        onChange={(e) => setInputQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask anything..."
                        className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white placeholder-zinc-600 focus:bg-black/40 focus:border-violet-500/50 outline-none transition-all"
                    />
                    <button
                        onClick={onSendMessage}
                        className="absolute right-2 top-2 p-1 bg-white/5 hover:bg-violet-500 text-zinc-400 hover:text-white rounded-lg transition-all"
                    >
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};
