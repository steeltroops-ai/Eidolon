'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { THEME } from '@/constants';
import type { UserProfile } from '@/types';

export interface EditProfileModalProps {
    userProfile: UserProfile;
    onClose: () => void;
    onSave: (profile: UserProfile) => void;
}

/**
 * Edit profile modal component
 */
export const EditProfileModal: React.FC<EditProfileModalProps> = ({ userProfile, onClose, onSave }) => {
    const [formData, setFormData] = useState<UserProfile>(userProfile);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className={`w-full max-w-xl p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 animate-in zoom-in-95`}>
                <div className="bg-[#09090b] rounded-[0.9rem] p-6 md:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Edit Identity</h3>
                        <button onClick={onClose} className="text-zinc-500 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">
                                Display Name
                            </label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500/50 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">
                                Professional Role
                            </label>
                            <input
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500/50 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">
                                Location
                            </label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500/50 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider block mb-2">
                                Bio / Mission
                            </label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-violet-500/50 transition-all h-24 resize-none"
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-zinc-400 hover:text-white text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className={`px-6 py-2 rounded-lg bg-gradient-to-r ${THEME.brandGradient} text-white font-bold text-sm hover:opacity-90 shadow-lg shadow-violet-900/20`}
                        >
                            Save Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
