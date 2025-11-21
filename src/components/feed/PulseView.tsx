'use client';

import { Globe, MoreHorizontal, Zap, MessageSquareQuote, GitBranch, TrendingUp } from 'lucide-react';
import { THEME } from '@/constants';
import type { FeedPost } from '@/types';

export interface PulseViewProps {
    feed: FeedPost[];
    userProfile: {
        name: string;
    };
    onNavigateToCapture: () => void;
    onSetCapturePrivacy: (privacy: 'public' | 'private') => void;
    onFork: (post: FeedPost) => void;
}

export function PulseView({
    feed,
    userProfile,
    onNavigateToCapture,
    onSetCapturePrivacy,
    onFork
}: PulseViewProps) {
    const handleComposerClick = () => {
        onSetCapturePrivacy('public');
        onNavigateToCapture();
    };

    return (
        <div className="w-full h-full flex gap-8">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
                <div
                    onClick={handleComposerClick}
                    className={`p-4 rounded-2xl ${THEME.glassPanel} flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors group`}
                >
                    <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile.name}&backgroundColor=c0aede`}
                            className="w-full h-full opacity-80 grayscale"
                            alt={userProfile.name}
                        />
                    </div>
                    <div className="flex-1 h-10 rounded-full bg-black/20 border border-white/5 flex items-center px-4 text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">
                        Transmit Signal to the network...
                    </div>
                    <div className="p-2 rounded-full bg-white/5 text-zinc-400">
                        <Globe size={16} />
                    </div>
                </div>

                {feed.map((post) => (
                    <div key={post.id} className={`p-6 rounded-2xl ${THEME.glassPanel} flex flex-col gap-4`}>
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 p-0.5 overflow-hidden">
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.avatar}&backgroundColor=transparent`}
                                        className="w-full h-full opacity-80 grayscale"
                                        alt={post.user}
                                    />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-white">{post.user}</div>
                                    <div className="text-xs text-zinc-500 flex items-center gap-2">
                                        {post.time} • <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] uppercase">{post.type}</span>
                                    </div>
                                </div>
                            </div>
                            <button className="text-zinc-500 hover:text-white">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                        <div className="text-sm text-zinc-200 leading-relaxed pl-13">{post.content}</div>
                        <div className="flex flex-wrap gap-2 pl-13">
                            {post.tags.map(tag => (
                                <span key={tag} className="text-xs text-zinc-500 hover:text-zinc-300 cursor-pointer">
                                    #{tag.replace(' ', '')}
                                </span>
                            ))}
                        </div>
                        <div className="flex items-center gap-6 pt-4 border-t border-white/5 mt-2">
                            <button className="flex items-center gap-2 text-xs text-zinc-500 hover:text-amber-400 transition-colors group">
                                <Zap size={14} className="group-hover:fill-amber-400" /> {post.resonance}
                            </button>
                            <button className="flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition-colors">
                                <MessageSquareQuote size={14} /> Reply
                            </button>
                            <button
                                onClick={() => onFork(post)}
                                className="flex items-center gap-2 text-xs text-zinc-500 hover:text-violet-400 transition-colors ml-auto"
                            >
                                <GitBranch size={14} /> {post.forks} Fork Insight
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="hidden lg:block w-80 space-y-6">
                <div className={`p-6 rounded-2xl ${THEME.glassPanel}`}>
                    <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">Trending Clusters</h3>
                    <div className="space-y-4">
                        {['Generative UI', 'Edge AI', 'Soft Robotics'].map((t, i) => (
                            <div key={i} className="flex justify-between items-center group cursor-pointer">
                                <div>
                                    <div className="text-sm text-white font-medium group-hover:text-violet-400 transition-colors">{t}</div>
                                    <div className="text-xs text-zinc-500">Active</div>
                                </div>
                                <TrendingUp size={14} className="text-emerald-500" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
