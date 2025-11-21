'use client';

import { Type, Mic, Link as LinkIcon, UploadCloud, Globe, Lock, Sparkles, RefreshCw } from 'lucide-react';
import type { CaptureMode } from '@/hooks/useCapture';

/**
 * Props for the CaptureView component
 */
export interface CaptureViewProps {
    /** Current capture mode (text, voice, link, etc.) */
    captureMode: CaptureMode;
    /** Set the capture mode */
    setCaptureMode: (mode: CaptureMode) => void;
    /** Current capture text content */
    captureText: string;
    /** Set the capture text content */
    setCaptureText: (text: string) => void;
    /** Current privacy level (public or private) */
    capturePrivacy: 'public' | 'private';
    /** Set the privacy level */
    setCapturePrivacy: (privacy: 'public' | 'private') => void;
    /** Current capture category */
    captureCategory: string;
    /** Set the capture category */
    setCaptureCategory: (category: string) => void;
    /** Whether capture is currently processing */
    isCapturing: boolean;
    /** Whether voice recording is active */
    isRecordingCapture: boolean;
    /** Set the voice recording state */
    setIsRecordingCapture: (recording: boolean) => void;
    /** Callback to process the capture */
    onCapture: () => void;
}

/**
 * Capture view component for creating new knowledge nodes
 * 
 * Provides multiple capture modes:
 * - Text: Direct text input
 * - Voice: Voice recording (simulated)
 * - Link: URL capture
 * - Image: Image upload
 * - File: File upload
 * 
 * Features:
 * - Mode selection
 * - Privacy controls (public/private)
 * - Category selection
 * - Processing state indicator
 * 
 * @example
 * ```tsx
 * <CaptureView
 *   captureMode="text"
 *   setCaptureMode={setCaptureMode}
 *   captureText={captureText}
 *   setCaptureText={setCaptureText}
 *   capturePrivacy="private"
 *   setCapturePrivacy={setCapturePrivacy}
 *   captureCategory="auto"
 *   setCaptureCategory={setCaptureCategory}
 *   isCapturing={isCapturing}
 *   isRecordingCapture={false}
 *   setIsRecordingCapture={setIsRecordingCapture}
 *   onCapture={handleCapture}
 * />
 * ```
 */
export function CaptureView({
    captureMode,
    setCaptureMode,
    captureText,
    setCaptureText,
    capturePrivacy,
    setCapturePrivacy,
    captureCategory,
    setCaptureCategory,
    isCapturing,
    isRecordingCapture,
    setIsRecordingCapture,
    onCapture
}: CaptureViewProps) {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            <div className={`w-full max-w-3xl p-1 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl`}>
                <div className="bg-[#09090b] rounded-[1.4rem] p-8 md:p-12 overflow-hidden relative">
                    <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
                        {([
                            { id: 'text' as const, icon: Type, label: 'Thought' },
                            { id: 'voice' as const, icon: Mic, label: 'Speech' },
                            { id: 'link' as const, icon: LinkIcon, label: 'Source' },
                            { id: 'file' as const, icon: UploadCloud, label: 'Asset' }
                        ] as const).map(mode => (
                            <button
                                key={mode.id}
                                onClick={() => setCaptureMode(mode.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all border ${captureMode === mode.id
                                    ? 'bg-white text-black border-white'
                                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                                    }`}
                            >
                                <mode.icon size={14} /> {mode.label}
                            </button>
                        ))}
                    </div>
                    <div className="relative mb-8">
                        {captureMode === 'text' && (
                            <textarea
                                value={captureText}
                                onChange={(e) => setCaptureText(e.target.value)}
                                className="w-full h-48 bg-transparent text-lg text-zinc-200 placeholder-zinc-700 outline-none resize-none font-medium leading-relaxed"
                                placeholder="// What's on your mind?"
                                autoFocus
                            ></textarea>
                        )}
                        {captureMode === 'voice' && (
                            <div className="h-48 flex flex-col items-center justify-center gap-6">
                                {isRecordingCapture ? (
                                    <>
                                        <div className="flex items-center gap-1 h-16">
                                            {[...Array(20)].map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-1 bg-red-500 rounded-full animate-[bounce_1s_infinite]"
                                                    style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.05}s` }}
                                                ></div>
                                            ))}
                                        </div>
                                        <div className="text-red-500 font-mono text-xl animate-pulse">Recording...</div>
                                        <button
                                            onClick={() => setIsRecordingCapture(false)}
                                            className="px-8 py-3 rounded-full bg-red-500/10 text-red-500 border border-red-500/20"
                                        >
                                            Stop
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => setIsRecordingCapture(true)}
                                        className="w-24 h-24 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:scale-105 hover:border-zinc-500 transition-all shadow-xl"
                                    >
                                        <Mic size={40} />
                                    </button>
                                )}
                            </div>
                        )}
                        {captureMode === 'link' && (
                            <div className="h-48 flex flex-col justify-center gap-4">
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                                    <LinkIcon size={20} className="text-zinc-500" />
                                    <input
                                        type="text"
                                        placeholder="Paste URL here..."
                                        className="flex-1 bg-transparent outline-none text-white placeholder-zinc-600"
                                        value={captureText}
                                        onChange={(e) => setCaptureText(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}
                        {captureMode === 'file' && (
                            <div className="h-48 rounded-xl border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center gap-4 hover:border-zinc-600 transition-colors cursor-pointer bg-zinc-900/20">
                                <UploadCloud size={32} className="text-zinc-500" />
                                <div className="text-center">
                                    <div className="text-sm text-zinc-300 font-medium">Click or drag to upload</div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="flex items-center gap-2 px-2 bg-zinc-900 border border-zinc-800 rounded-lg">
                                <button
                                    onClick={() => setCapturePrivacy('public')}
                                    className={`p-2 rounded-md transition-all ${capturePrivacy === 'public'
                                        ? 'text-blue-400 bg-blue-400/10'
                                        : 'text-zinc-500 hover:text-zinc-300'
                                        }`}
                                >
                                    <Globe size={14} />
                                </button>
                                <button
                                    onClick={() => setCapturePrivacy('private')}
                                    className={`p-2 rounded-md transition-all ${capturePrivacy === 'private'
                                        ? 'text-green-400 bg-green-400/10'
                                        : 'text-zinc-500 hover:text-zinc-300'
                                        }`}
                                >
                                    <Lock size={14} />
                                </button>
                            </div>
                            <div className="h-6 w-px bg-white/10"></div>
                            <div className="flex gap-2">
                                {['Auto', 'Project', 'Idea'].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setCaptureCategory(cat)}
                                        className={`px-3 py-1 rounded-md text-[10px] uppercase tracking-wide transition-all border ${captureCategory === cat
                                            ? 'bg-zinc-100 text-black border-zinc-100'
                                            : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-600'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={onCapture}
                            disabled={isCapturing || (!captureText && captureMode !== 'voice')}
                            className={`w-full sm:w-auto px-8 py-3 rounded-xl bg-white text-black font-bold text-sm hover:scale-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50`}
                        >
                            {isCapturing ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} />}
                            {isCapturing ? 'Processing...' : 'Process Input'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
