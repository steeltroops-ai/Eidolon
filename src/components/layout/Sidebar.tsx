'use client';

import React, { useState } from 'react';
import {
    Activity,
    Database,
    LayoutGrid,
    Heart,
    Users,
    Layers,
    User
} from 'lucide-react';
import { THEME } from '@/constants';
import type { UserProfile } from '@/types';

/**
 * Props interface for the Sidebar component
 */
export interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    userProfile: UserProfile;
}

/**
 * Navigation item interface
 */
interface NavItem {
    id: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    label: string;
}

/**
 * Sidebar component with hover-based expansion
 * Provides navigation between different views in the application
 */
export const Sidebar: React.FC<SidebarProps> = ({
    activeTab,
    onTabChange,
    userProfile
}) => {
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

    const navItems: NavItem[] = [
        { id: 'pulse', icon: Activity, label: 'The Pulse' },
        { id: 'library', icon: Database, label: 'Library' },
        { id: 'graph', icon: LayoutGrid, label: 'Graph View' },
        { id: 'interests', icon: Heart, label: 'Interests' },
        { id: 'community', icon: Users, label: 'Community' },
        { id: 'capture', icon: Layers, label: 'Capture' },
        { id: 'persona', icon: User, label: 'Persona' }
    ];

    return (
        <div
            className={`fixed left-0 top-0 h-full z-50 flex flex-col transition-all duration-300 border-r border-white/5 bg-black/90 backdrop-blur-xl ${isSidebarExpanded ? 'w-72 shadow-2xl shadow-black/50' : 'w-20'
                }`}
            onMouseEnter={() => setIsSidebarExpanded(true)}
            onMouseLeave={() => setIsSidebarExpanded(false)}
        >
            {/* Logo Section */}
            <div
                className={`h-24 px-6 flex items-center ${isSidebarExpanded ? 'justify-start' : 'justify-center'
                    }`}
            >
                {isSidebarExpanded ? (
                    <div className="flex items-center gap-3 fade-in animate-in duration-200">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-lg shadow-white/10">
                            <span className="font-bold text-lg text-black">E</span>
                        </div>
                        <div>
                            <h1 className="font-bold text-xl text-white tracking-tight">Eidolon</h1>
                            <p className="text-[10px] text-zinc-500 font-medium">Social Knowledge</p>
                        </div>
                    </div>
                ) : (
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-white/10">
                        <span className="font-bold text-xl text-black">E</span>
                    </div>
                )}
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 space-y-2 py-4">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group whitespace-nowrap overflow-hidden ${activeTab === item.id
                                ? 'bg-white/5 text-white border border-white/5'
                                : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-300 border border-transparent'
                            }`}
                    >
                        <item.icon
                            size={18}
                            className={`${activeTab === item.id
                                    ? THEME.brandText
                                    : 'text-zinc-500 group-hover:text-zinc-300'
                                } shrink-0`}
                        />
                        <span
                            className={`font-medium text-sm transition-opacity duration-200 ${isSidebarExpanded ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            {item.label}
                        </span>
                    </button>
                ))}
            </nav>

            {/* User Profile Section */}
            <div
                className={`p-4 mb-4 ${isSidebarExpanded ? 'items-start' : 'items-center'
                    } flex flex-col gap-2`}
            >
                <button
                    onClick={() => onTabChange('persona')}
                    className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors ${isSidebarExpanded ? 'justify-start w-full' : 'justify-center'
                        }`}
                >
                    <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/5 overflow-hidden shrink-0">
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile.name}&backgroundColor=c0aede`}
                            alt="User"
                            className="w-full h-full opacity-80 grayscale"
                        />
                    </div>
                    {isSidebarExpanded && (
                        <div className="flex-1 text-left overflow-hidden fade-in animate-in duration-200">
                            <div className="text-sm font-medium text-white truncate">
                                {userProfile.name}
                            </div>
                            <div className="text-xs text-zinc-500 truncate">Pro Plan</div>
                        </div>
                    )}
                </button>
            </div>
        </div>
    );
};
