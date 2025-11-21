import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChatDrawer } from '../ChatDrawer';
import type { ChatMessage } from '@/types';

const mockChatHistory: ChatMessage[] = [
    { role: 'user', content: 'Hello' },
    { role: 'ai', content: 'Hi there!' }
];

describe('ChatDrawer', () => {
    it('should render without crashing', () => {
        const onClose = jest.fn();
        const onSendMessage = jest.fn();
        const setInputQuery = jest.fn();

        render(
            <ChatDrawer
                isOpen={true}
                onClose={onClose}
                chatHistory={mockChatHistory}
                onSendMessage={onSendMessage}
                isProcessing={false}
                inputQuery=""
                setInputQuery={setInputQuery}
            />
        );

        expect(screen.getByText('Eidolon')).toBeInTheDocument();
    });

    it('should call onClose when close button is clicked', () => {
        const onClose = jest.fn();
        const onSendMessage = jest.fn();
        const setInputQuery = jest.fn();

        render(
            <ChatDrawer
                isOpen={true}
                onClose={onClose}
                chatHistory={mockChatHistory}
                onSendMessage={onSendMessage}
                isProcessing={false}
                inputQuery=""
                setInputQuery={setInputQuery}
            />
        );

        const closeButton = screen.getAllByRole('button')[0];
        fireEvent.click(closeButton);

        expect(onClose).toHaveBeenCalled();
    });

    it('should display chat messages', () => {
        const onClose = jest.fn();
        const onSendMessage = jest.fn();
        const setInputQuery = jest.fn();

        render(
            <ChatDrawer
                isOpen={true}
                onClose={onClose}
                chatHistory={mockChatHistory}
                onSendMessage={onSendMessage}
                isProcessing={false}
                inputQuery=""
                setInputQuery={setInputQuery}
            />
        );

        expect(screen.getByText('Hello')).toBeInTheDocument();
        expect(screen.getByText('Hi there!')).toBeInTheDocument();
    });
});
