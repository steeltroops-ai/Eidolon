import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '../Header';

describe('Header', () => {
    it('should render correctly', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="pulse" onNewSignal={onNewSignal} />);

        // Check that the header title is present
        expect(screen.getByText('Global Pulse')).toBeInTheDocument();
    });

    it('should display the active tab name', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="library" onNewSignal={onNewSignal} />);

        expect(screen.getByText('library')).toBeInTheDocument();
    });

    it('should display "Global Pulse" when activeTab is "pulse"', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="pulse" onNewSignal={onNewSignal} />);

        expect(screen.getByText('Global Pulse')).toBeInTheDocument();
    });

    it('should render search input', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="pulse" onNewSignal={onNewSignal} />);

        const searchInput = screen.getByPlaceholderText('Query Knowledge Graph...');
        expect(searchInput).toBeInTheDocument();
    });

    it('should render new signal button', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="pulse" onNewSignal={onNewSignal} />);

        const button = screen.getByTitle('New Signal');
        expect(button).toBeInTheDocument();
    });

    it('should call onNewSignal when button is clicked', () => {
        const onNewSignal = jest.fn();
        render(<Header activeTab="pulse" onNewSignal={onNewSignal} />);

        const button = screen.getByTitle('New Signal');
        fireEvent.click(button);

        expect(onNewSignal).toHaveBeenCalledTimes(1);
    });
});
