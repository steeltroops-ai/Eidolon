'use client';

import React, { useState, useEffect } from 'react';
import { StopCircle } from 'lucide-react';
import { formatTime } from '@/utils';

export interface RecordingOverlayProps {
    isRecording: boolean;
    onStop: () => void;
}

/**
 * Recording overlay component with timer
 */
export const RecordingOverlay: React.FC<RecordingOverlayProps> = ({ isRecording, onStop }) => {
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout | undefined;
        if (isRecording) {
            interval = setInterval(() => setDuration(d => d + 1), 1000);
        } else {
            setDuration(0);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRecording]);

    if (!isRecording) return null;

    return (
        <div className="absolute bottom-24 right-8 z-50 w-72 bg-black/90 border border-red-500/30 rounded-2xl p-5 animate-in slide-in-from-bottom-5 shadow-2xl flex items-center justify-between backdrop-blur-xl">
            <div className="flex items-center gap-4">
                <div className="relative">
                    <div className="w-3 h-3 bg-red-500 rounded-full relative z-10"></div>
                    <div className="w-3 h-3 bg-red-500 rounded-full absolute top-0 left-0 animate-ping opacity-75"></div>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Recording</span>
                    <span className="text-xs text-zinc-400 font-mono">{formatTime(duration)}</span>
                </div>
            </div>
            <button
                onClick={onStop}
                className="p-2 bg-white/10 hover:bg-red-500 text-white rounded-full transition-all"
            >
                <StopCircle size={20} />
            </button>
        </div>
    );
};
