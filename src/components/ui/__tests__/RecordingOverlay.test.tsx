import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RecordingOverlay } from '../RecordingOverlay';

describe('RecordingOverlay', () => {
    it('should not render when not recording', () => {
        const onStop = jest.fn();
        const { container } = render(
            <RecordingOverlay isRecording={false} onStop={onStop} />
        );

        expect(container.firstChild).toBeNull();
    });

    it('should render when recording', () => {
        const onStop = jest.fn();
        render(
            <RecordingOverlay isRecording={true} onStop={onStop} />
        );

        expect(screen.getByText('Recording')).toBeInTheDocument();
    });

    it('should call onStop when stop button is clicked', () => {
        const onStop = jest.fn();
        render(
            <RecordingOverlay isRecording={true} onStop={onStop} />
        );

        const stopButton = screen.getByRole('button');
        fireEvent.click(stopButton);

        expect(onStop).toHaveBeenCalled();
    });
});
