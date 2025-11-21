'use client';

import { THEME } from '@/constants';
import type { Interest } from '@/types';

export interface InterestsViewProps {
    interests: Interest[];
}

export function InterestsView({ interests }: InterestsViewProps) {
    return (
        <div className="w-full h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Interest Protocol</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                {interests.map((interest) => (
                    <div key={interest.id} className={`p-6 rounded-2xl ${THEME.glassPanel} border border-white/5`}>
                        <h3 className="text-xl font-bold text-white mb-3">{interest.label}</h3>
                        <p className="text-xs text-zinc-300">{interest.rationale}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
