import { useState } from 'react';
import type { Node } from '@/types';
import { PALETTE } from '@/constants';

/**
 * Custom hook for managing quick action states (quick note, recording)
 */
export function useQuickActions() {
    const [showQuickNoteInput, setShowQuickNoteInput] = useState(false);
    const [quickNote, setQuickNote] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isRecordingCapture, setIsRecordingCapture] = useState(false);

    const handleQuickNoteSubmit = (onAddNode: (node: Omit<Node, 'id'>) => void) => {
        if (quickNote.trim()) {
            onAddNode({
                label: 'Flash Spark',
                type: 'Note',
                val: 5,
                color: PALETTE.idea,
                brief: quickNote,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
                privacy: 'private'
            });
            setQuickNote('');
            setShowQuickNoteInput(false);
        }
    };

    const handleStopRecording = (onAddNode: (node: Omit<Node, 'id'>) => void) => {
        setIsRecording(false);
        onAddNode({
            label: 'Dictation ' + new Date().toLocaleTimeString(),
            type: 'Audio',
            val: 8,
            color: PALETTE.event,
            brief: 'Audio transcription would appear here.',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            privacy: 'private'
        });
    };

    const startRecording = () => {
        setIsRecording(true);
    };

    const openQuickNote = () => {
        setShowQuickNoteInput(true);
    };

    const closeQuickNote = () => {
        setShowQuickNoteInput(false);
    };

    return {
        showQuickNoteInput,
        setShowQuickNoteInput,
        quickNote,
        setQuickNote,
        isRecording,
        setIsRecording,
        isRecordingCapture,
        setIsRecordingCapture,
        handleQuickNoteSubmit,
        handleStopRecording,
        startRecording,
        openQuickNote,
        closeQuickNote
    };
}
