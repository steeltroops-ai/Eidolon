import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CaptureView } from '../CaptureView';

describe('CaptureView', () => {
    it('should render without crashing', () => {
        const setCaptureMode = jest.fn();
        const setCaptureText = jest.fn();
        const setCapturePrivacy = jest.fn();
        const setCaptureCategory = jest.fn();
        const setIsRecordingCapture = jest.fn();
        const onCapture = jest.fn();

        render(
            <CaptureView
                captureMode="text"
                setCaptureMode={setCaptureMode}
                captureText=""
                setCaptureText={setCaptureText}
                capturePrivacy="private"
                setCapturePrivacy={setCapturePrivacy}
                captureCategory="Auto"
                setCaptureCategory={setCaptureCategory}
                isCapturing={false}
                isRecordingCapture={false}
                setIsRecordingCapture={setIsRecordingCapture}
                onCapture={onCapture}
            />
        );

        expect(screen.getByPlaceholderText("// What's on your mind?")).toBeInTheDocument();
    });

    it('should render different capture modes', () => {
        const setCaptureMode = jest.fn();
        const setCaptureText = jest.fn();
        const setCapturePrivacy = jest.fn();
        const setCaptureCategory = jest.fn();
        const setIsRecordingCapture = jest.fn();
        const onCapture = jest.fn();

        const { rerender } = render(
            <CaptureView
                captureMode="text"
                setCaptureMode={setCaptureMode}
                captureText=""
                setCaptureText={setCaptureText}
                capturePrivacy="private"
                setCapturePrivacy={setCapturePrivacy}
                captureCategory="Auto"
                setCaptureCategory={setCaptureCategory}
                isCapturing={false}
                isRecordingCapture={false}
                setIsRecordingCapture={setIsRecordingCapture}
                onCapture={onCapture}
            />
        );

        expect(screen.getByPlaceholderText("// What's on your mind?")).toBeInTheDocument();

        rerender(
            <CaptureView
                captureMode="link"
                setCaptureMode={setCaptureMode}
                captureText=""
                setCaptureText={setCaptureText}
                capturePrivacy="private"
                setCapturePrivacy={setCapturePrivacy}
                captureCategory="Auto"
                setCaptureCategory={setCaptureCategory}
                isCapturing={false}
                isRecordingCapture={false}
                setIsRecordingCapture={setIsRecordingCapture}
                onCapture={onCapture}
            />
        );

        expect(screen.getByPlaceholderText('Paste URL here...')).toBeInTheDocument();
    });

    it('should call onCapture when Process Input button is clicked', () => {
        const setCaptureMode = jest.fn();
        const setCaptureText = jest.fn();
        const setCapturePrivacy = jest.fn();
        const setCaptureCategory = jest.fn();
        const setIsRecordingCapture = jest.fn();
        const onCapture = jest.fn();

        render(
            <CaptureView
                captureMode="text"
                setCaptureMode={setCaptureMode}
                captureText="Test text"
                setCaptureText={setCaptureText}
                capturePrivacy="private"
                setCapturePrivacy={setCapturePrivacy}
                captureCategory="Auto"
                setCaptureCategory={setCaptureCategory}
                isCapturing={false}
                isRecordingCapture={false}
                setIsRecordingCapture={setIsRecordingCapture}
                onCapture={onCapture}
            />
        );

        const processButton = screen.getByText('Process Input');
        fireEvent.click(processButton);

        expect(onCapture).toHaveBeenCalled();
    });
});
