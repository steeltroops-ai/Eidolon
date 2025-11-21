'use client';

import { THEME } from '@/constants';
import type { Friend } from '@/types';

export interface CommunityViewProps {
    friends: Friend[];
}

export function CommunityView({ friends }: CommunityViewProps) {
    return (
        <div className="w-full h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Signal Matching</h1>
            </div>
            <div className="space-y-4 pb-20">
                {friends.map((friend) => (
                    <div
                        key={friend.id}
                        className={`p-6 rounded-2xl ${THEME.glassPanel} flex flex-col md:flex-row items-center gap-8 hover:bg-white/5`}
                    >
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white">{friend.name}</h3>
                            <p className="text-sm text-zinc-500">{friend.role}</p>
                        </div>
                        <button className="px-8 py-3 bg-zinc-100 hover:bg-white text-black text-xs font-bold rounded-full transition-all">
                            Connect
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
