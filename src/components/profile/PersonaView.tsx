'use client';

import { Edit3 } from 'lucide-react';
import { THEME } from '@/constants';
import type { UserProfile } from '@/types';

export interface PersonaViewProps {
    userProfile: UserProfile;
    onEditProfile: () => void;
}

export function PersonaView({ userProfile, onEditProfile }: PersonaViewProps) {
    return (
        <div className="w-full h-full overflow-y-auto custom-scrollbar pb-20">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Identity Protocol</h1>
                    <p className="text-zinc-500 text-sm">Manage your digital avatar and signal.</p>
                </div>
                <button
                    onClick={onEditProfile}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-sm text-zinc-300 flex items-center gap-2 transition-colors"
                >
                    <Edit3 size={14} /> Edit Profile
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className={`p-8 rounded-2xl ${THEME.glassPanel} text-center`}>
                        <h2 className="text-2xl font-bold text-white mb-1">{userProfile.name}</h2>
                        <p className="text-sm text-zinc-400 mb-4">{userProfile.role}</p>
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <div className={`p-6 rounded-2xl ${THEME.glassPanel}`}>
                        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-6">Knowledge Footprint</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}
