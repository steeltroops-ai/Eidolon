import { useState } from 'react';

/**
 * Available tab types for navigation
 */
export type TabType = 'pulse' | 'library' | 'graph' | 'capture' | 'interests' | 'community' | 'persona';

/**
 * Custom hook for managing navigation and UI state
 * 
 * Provides navigation functionality including:
 * - Active tab management
 * - Chat drawer state
 * - Quick action menu state
 * - Helper functions for opening/closing UI elements
 * 
 * @returns Object containing navigation state and control functions
 * 
 * @example
 * ```tsx
 * const {
 *   activeTab,
 *   setActiveTab,
 *   isChatOpen,
 *   openChat
 * } = useNavigation();
 * 
 * // Navigate to a different tab
 * setActiveTab('graph');
 * 
 * // Open the chat drawer
 * openChat();
 * ```
 */
export function useNavigation() {
    const [activeTab, setActiveTab] = useState<TabType>('pulse');
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);

    const openChat = () => setIsChatOpen(true);
    const closeChat = () => setIsChatOpen(false);
    const toggleChat = () => setIsChatOpen(prev => !prev);

    const openQuickMenu = () => setIsQuickMenuOpen(true);
    const closeQuickMenu = () => setIsQuickMenuOpen(false);
    const toggleQuickMenu = () => setIsQuickMenuOpen(prev => !prev);

    return {
        activeTab,
        setActiveTab,
        isChatOpen,
        openChat,
        closeChat,
        toggleChat,
        isQuickMenuOpen,
        openQuickMenu,
        closeQuickMenu,
        toggleQuickMenu
    };
}
