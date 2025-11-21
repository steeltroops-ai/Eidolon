import React from 'react';
import { Search, Plus } from 'lucide-react';
import { THEME } from '@/constants';

export interface HeaderProps {
    activeTab: string;
    onNewSignal: () => void;
}

/**
 * Header component with search bar and new signal button
 */
export const Header: React.FC<HeaderProps> = ({ activeTab, onNewSignal }) => {
    return (
        <header className="h-20 flex items-center justify-between px-8 z-10">
            <div>
                <h2 className="text-xl font-bold text-white tracking-tight capitalize">
                    {activeTab === 'pulse' ? 'Global Pulse' : activeTab}
                </h2>
            </div>
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/5 text-zinc-400 text-sm">
                    <Search size={14} className="mr-2" />
                    <input
                        type="text"
                        placeholder="Query Knowledge Graph..."
                        className="bg-transparent border-none outline-none placeholder-zinc-600 w-40 text-white text-xs"
                    />
                </div>
                <button
                    title="New Signal"
                    onClick={onNewSignal}
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${THEME.brandGradient} text-white hover:shadow-lg hover:shadow-violet-500/20 transition-all flex items-center justify-center`}
                >
                    <Plus size={18} />
                </button>
            </div>
        </header>
    );
};
