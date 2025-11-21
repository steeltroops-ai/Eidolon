'use client';

import React from 'react';
import { Mic2, StickyNote, PenTool } from 'lucide-react';
import { THEME } from '@/constants';

export interface QuickActionMenuProps {
    isOpen: boolean;
    onAction: (action: 'record' | 'note' | 'capture') => void;
}

/**
 * Quick action menu with floating action buttons
 */
export const QuickActionMenu: React.FC<QuickActionMenuProps> = ({ isOpen, onAction }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute bottom-24 right-8 flex flex-col gap-3 items-end z-40 animate-in slide-in-from-bottom-5 fade-in duration-200">
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onAction('record')}>
                <span className="text-xs font-medium text-zinc-300 bg-black/80 px-3 py-1.5 rounded-lg backdrop-blur border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    Dictate Stream
                </span>
                <button className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/50 text-rose-400 hover:bg-rose-500 hover:text-white flex items-center justify-center shadow-lg transition-all">
                    <Mic2 size={20} />
                </button>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onAction('note')}>
                <span className="text-xs font-medium text-zinc-300 bg-black/80 px-3 py-1.5 rounded-lg backdrop-blur border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    Flash Spark
                </span>
                <button className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-white flex items-center justify-center shadow-lg transition-all">
                    <StickyNote size={20} />
                </button>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onAction('capture')}>
                <span className="text-xs font-medium text-zinc-300 bg-black/80 px-3 py-1.5 rounded-lg backdrop-blur border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Studio
                </span>
                <button className={`w-12 h-12 rounded-full ${THEME.brandBg} ${THEME.brandBorder} border ${THEME.brandText} hover:bg-violet-500 hover:text-white flex items-center justify-center shadow-lg transition-all`}>
                    <PenTool size={20} />
                </button>
            </div>
        </div>
    );
};
