import { renderHook, act, waitFor } from '@testing-library/react';
import { useCapture } from '../useCapture';
import type { Node } from '@/types';

describe('useCapture', () => {
    it('should initialize with default values', () => {
        const { result } = renderHook(() => useCapture());

        expect(result.current.captureText).toBe('');
        expect(result.current.captureMode).toBe('text');
        expect(result.current.captureCategory).toBe('auto');
        expect(result.current.capturePrivacy).toBe('private');
        expect(result.current.isCapturing).toBe(false);
        expect(result.current.showCaptureModal).toBe(false);
    });

    it('should update capture text', () => {
        const { result } = renderHook(() => useCapture());

        act(() => {
            result.current.setCaptureText('Test capture');
        });

        expect(result.current.captureText).toBe('Test capture');
    });

    it('should update capture mode', () => {
        const { result } = renderHook(() => useCapture());

        act(() => {
            result.current.setCaptureMode('voice');
        });

        expect(result.current.captureMode).toBe('voice');
    });

    it('should update capture category', () => {
        const { result } = renderHook(() => useCapture());

        act(() => {
            result.current.setCaptureCategory('Project');
        });

        expect(result.current.captureCategory).toBe('Project');
    });

    it('should update capture privacy', () => {
        const { result } = renderHook(() => useCapture());

        act(() => {
            result.current.setCapturePrivacy('public');
        });

        expect(result.current.capturePrivacy).toBe('public');
    });

    it('should toggle capture modal', () => {
        const { result } = renderHook(() => useCapture());

        act(() => {
            result.current.setShowCaptureModal(true);
        });

        expect(result.current.showCaptureModal).toBe(true);

        act(() => {
            result.current.setShowCaptureModal(false);
        });

        expect(result.current.showCaptureModal).toBe(false);
    });

    it('should handle capture and create node', async () => {
        const { result } = renderHook(() => useCapture());
        const mockCallback = jest.fn();

        act(() => {
            result.current.setCaptureText('Test capture content');
        });

        await act(async () => {
            await result.current.handleCapture(mockCallback);
        });

        await waitFor(() => {
            expect(mockCallback).toHaveBeenCalledWith(
                expect.objectContaining({
                    label: 'Test capture content',
                    type: 'Entry',
                    privacy: 'private',
                    brief: 'Test capture content'
                })
            );
            expect(result.current.captureText).toBe('');
            expect(result.current.isCapturing).toBe(false);
            expect(result.current.showCaptureModal).toBe(false);
        });
    });

    it('should use custom category when not auto', async () => {
        const { result } = renderHook(() => useCapture());
        const mockCallback = jest.fn();

        act(() => {
            result.current.setCaptureText('Project content');
            result.current.setCaptureCategory('Project');
        });

        await act(async () => {
            await result.current.handleCapture(mockCallback);
        });

        await waitFor(() => {
            expect(mockCallback).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'Project'
                })
            );
        });
    });

    it('should respect privacy setting', async () => {
        const { result } = renderHook(() => useCapture());
        const mockCallback = jest.fn();

        act(() => {
            result.current.setCaptureText('Public content');
            result.current.setCapturePrivacy('public');
        });

        await act(async () => {
            await result.current.handleCapture(mockCallback);
        });

        await waitFor(() => {
            expect(mockCallback).toHaveBeenCalledWith(
                expect.objectContaining({
                    privacy: 'public'
                })
            );
        });
    });

    it('should not capture empty text in text mode', async () => {
        const { result } = renderHook(() => useCapture());
        const mockCallback = jest.fn();

        await act(async () => {
            await result.current.handleCapture(mockCallback);
        });

        expect(mockCallback).not.toHaveBeenCalled();
    });

    it('should set capturing state during capture', async () => {
        const { result } = renderHook(() => useCapture());
        const mockCallback = jest.fn();

        act(() => {
            result.current.setCaptureText('Test');
        });

        await act(async () => {
            await result.current.handleCapture(mockCallback);
        });

        await waitFor(() => {
            expect(result.current.isCapturing).toBe(false);
        });
    });
});
