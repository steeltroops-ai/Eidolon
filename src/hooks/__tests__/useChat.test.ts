import { renderHook, act, waitFor } from '@testing-library/react';
import { useChat } from '../useChat';
import { callGemini } from '@/services';
import type { Node } from '@/types';

// Mock the Gemini service
jest.mock('@/services', () => ({
    callGemini: jest.fn()
}));

const mockNodes: Node[] = [
    {
        id: 'n1',
        label: 'Test Node',
        type: 'Concept',
        val: 10,
        color: '#8b5cf6',
        brief: 'A test node',
        date: 'Jan 01, 2024',
        privacy: 'private'
    }
];

describe('useChat', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should initialize with default message', () => {
        const { result } = renderHook(() => useChat());

        expect(result.current.chatHistory.length).toBe(1);
        expect(result.current.chatHistory[0].role).toBe('ai');
        expect(result.current.chatHistory[0].content).toContain('Neural core online');
    });

    it('should initialize with custom message', () => {
        const customMessage = 'Custom greeting';
        const { result } = renderHook(() => useChat(customMessage));

        expect(result.current.chatHistory[0].content).toBe(customMessage);
    });

    it('should update input query', () => {
        const { result } = renderHook(() => useChat());

        act(() => {
            result.current.setInputQuery('test query');
        });

        expect(result.current.inputQuery).toBe('test query');
    });

    it('should send message and receive AI response', async () => {
        const mockResponse = 'AI response';
        (callGemini as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useChat());

        await act(async () => {
            await result.current.sendMessage('Hello', mockNodes);
        });

        await waitFor(() => {
            expect(result.current.chatHistory.length).toBe(3); // Initial + user + AI
            expect(result.current.chatHistory[1].role).toBe('user');
            expect(result.current.chatHistory[1].content).toBe('Hello');
            expect(result.current.chatHistory[2].role).toBe('ai');
            expect(result.current.chatHistory[2].content).toBe(mockResponse);
        });
    });

    it('should handle API errors gracefully', async () => {
        (callGemini as jest.Mock).mockRejectedValue(new Error('API Error'));

        const { result } = renderHook(() => useChat());

        await act(async () => {
            await result.current.sendMessage('Hello', mockNodes);
        });

        await waitFor(() => {
            expect(result.current.chatHistory[2].content).toContain('unstable');
        });
    });

    it('should set processing state during message send', async () => {
        (callGemini as jest.Mock).mockImplementation(() =>
            new Promise(resolve => setTimeout(() => resolve('Response'), 100))
        );

        const { result } = renderHook(() => useChat());

        act(() => {
            result.current.sendMessage('Hello', mockNodes);
        });

        expect(result.current.isProcessing).toBe(true);

        await waitFor(() => {
            expect(result.current.isProcessing).toBe(false);
        });
    });

    it('should not send empty messages', async () => {
        const { result } = renderHook(() => useChat());
        const initialLength = result.current.chatHistory.length;

        await act(async () => {
            await result.current.sendMessage('   ', mockNodes);
        });

        expect(result.current.chatHistory.length).toBe(initialLength);
    });
});
