'use client';

import { Search, LayoutGrid, List, Globe, Lock, MoreHorizontal } from 'lucide-react';
import { THEME } from '@/constants';
import { getTypeColor } from '@/utils';
import type { Node } from '@/types';

export interface LibraryViewProps {
    filteredNodes: Node[];
    librarySearch: string;
    setLibrarySearch: (search: string) => void;
    libraryFilter: string;
    setLibraryFilter: (filter: string) => void;
    uniqueTypes: string[];
    libraryView: string;
    setLibraryView: (view: string) => void;
    onNodeClick: (node: Node) => void;
}

export function LibraryView({
    filteredNodes,
    librarySearch,
    setLibrarySearch,
    libraryFilter,
    setLibraryFilter,
    uniqueTypes,
    libraryView,
    setLibraryView,
    onNodeClick
}: LibraryViewProps) {
    return (
        <div className={`w-full h-full flex flex-col p-1 rounded-2xl ${THEME.glassPanel}`}>
            <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5">
                <div className="flex items-center gap-3 flex-1 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Filter nodes..."
                            value={librarySearch}
                            onChange={(e) => setLibrarySearch(e.target.value)}
                            className="w-full bg-white/5 border border-white/5 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-zinc-600 focus:border-violet-500/50 outline-none transition-all"
                        />
                    </div>
                    <select
                        value={libraryFilter}
                        onChange={(e) => setLibraryFilter(e.target.value)}
                        className="bg-white/5 border border-white/5 rounded-xl py-2 px-4 text-sm text-zinc-300 focus:border-violet-500/50 outline-none cursor-pointer"
                    >
                        {uniqueTypes.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
                    </select>
                </div>
                <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/5">
                    <button
                        onClick={() => setLibraryView('grid')}
                        className={`p-2 rounded-lg transition-all ${libraryView === 'grid' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        <LayoutGrid size={16} />
                    </button>
                    <button
                        onClick={() => setLibraryView('list')}
                        className={`p-2 rounded-lg transition-all ${libraryView === 'list' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        <List size={16} />
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                {filteredNodes.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p>No nodes found matching your filters.</p>
                    </div>
                ) : (
                    <>
                        {libraryView === 'list' ? (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-xs text-zinc-500 border-b border-white/5">
                                        <th className="p-4 font-medium">Entity</th>
                                        <th className="p-4 font-medium">Type</th>
                                        <th className="p-4 font-medium">Privacy</th>
                                        <th className="p-4 font-medium">Score</th>
                                        <th className="p-4 font-medium"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {filteredNodes.map((node) => (
                                        <tr
                                            key={node.id}
                                            onClick={() => onNodeClick(node)}
                                            className="hover:bg-white/5 transition-colors cursor-pointer group"
                                        >
                                            <td className="p-4">
                                                <div className="font-medium text-zinc-200 text-sm">{node.label}</div>
                                                <div className="text-xs text-zinc-600 truncate max-w-[200px] mt-1">{node.brief}</div>
                                            </td>
                                            <td className="p-4">
                                                <span
                                                    className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] uppercase"
                                                    style={{ color: getTypeColor(node.type) }}
                                                >
                                                    {node.type}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2 text-zinc-500 text-xs">
                                                    {node.privacy === 'public' ? <Globe size={12} /> : <Lock size={12} />}
                                                    <span className="capitalize">{node.privacy}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full"
                                                        style={{ width: `${(node.val / 30) * 100}%`, backgroundColor: getTypeColor(node.type) }}
                                                    ></div>
                                                </div>
                                            </td>
                                            <td className="p-4 text-right">
                                                <MoreHorizontal size={16} className="text-zinc-500" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredNodes.map((node) => (
                                    <div
                                        key={node.id}
                                        onClick={() => onNodeClick(node)}
                                        className="group relative bg-[#18181b]/60 border border-white/5 hover:border-white/10 hover:bg-[#18181b] p-5 rounded-2xl cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <span
                                                className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] uppercase tracking-wide font-medium"
                                                style={{ color: getTypeColor(node.type) }}
                                            >
                                                {node.type}
                                            </span>
                                            <div className="text-zinc-600">
                                                {node.privacy === 'public' ? <Globe size={14} /> : <Lock size={14} />}
                                            </div>
                                        </div>
                                        <h3 className="text-zinc-100 font-medium mb-1 truncate" title={node.label}>{node.label}</h3>
                                        <p className="text-xs text-zinc-500 line-clamp-2 mb-4 flex-1">{node.brief}</p>
                                        <div className="flex items-center gap-2 mt-auto pt-3 border-t border-white/5">
                                            <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{ width: `${(node.val / 30) * 100}%`, backgroundColor: getTypeColor(node.type) }}
                                                ></div>
                                            </div>
                                            <span className="text-[10px] text-zinc-600">{node.date}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
