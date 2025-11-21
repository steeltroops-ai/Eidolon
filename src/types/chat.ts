/**
 * Chat Message Type Definitions
 */

export interface ChatMessage {
    role: 'user' | 'ai';
    content: string;
    items?: any[];
}
