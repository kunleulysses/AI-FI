'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Command, Check, X, Sparkles, Zap } from 'lucide-react';

interface HolographicInputProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (value: string) => void;
    title?: string;
    placeholder?: string;
}

export const HolographicInput: React.FC<HolographicInputProps> = ({
    isOpen,
    onClose,
    onSubmit,
    title = "System Integration",
    placeholder = "Enter API Key..."
}) => {
    const [value, setValue] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setValue('');
            setIsProcessing(false);
            setIsSuccess(false);
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!value) return;

        setIsProcessing(true);
        // Simulate "Self-Coding" intake
        await new Promise(r => setTimeout(r, 1500));

        setIsProcessing(false);
        setIsSuccess(true);

        await new Promise(r => setTimeout(r, 800));
        onSubmit(value);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />

                    {/* Holographic Window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-lg"
                    >
                        <GlassPanel variant="ultra" glowColor="violet" className="p-8 shadow-2xl overflow-visible">
                            {/* Floating "AI" Particles around the modal */}
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-violet-400/20 rounded-full blur-xl animate-pulse" />
                            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-teal-400/20 rounded-full blur-xl animate-pulse delay-700" />

                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20">
                                        <Sparkles className="w-4 h-4 text-teal-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-light text-slate-800">{title}</h3>
                                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                                            Autonomous Configuration
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-full hover:bg-slate-100/50 text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="relative">
                                {/* Coding Lines Animation Background */}
                                {isProcessing && (
                                    <div className="absolute inset-0 bg-white/80 z-10 flex flex-col items-center justify-center text-center backdrop-blur-[2px] rounded-xl border border-teal-100">
                                        <div className="space-y-2 font-mono text-[10px] text-teal-600">
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center gap-2"
                                            >
                                                <Zap className="w-3 h-3 animate-pulse" />
                                                <span>INTAKING_KEY_FRAGMENT...</span>
                                            </motion.div>
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                SELF_CODING_ADAPTER_NODE
                                            </motion.div>
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.8 }}
                                                className="text-violet-500"
                                            >
                                                OPTIMIZING_INVENTORY_VIEW
                                            </motion.div>
                                        </div>
                                    </div>
                                )}

                                {isSuccess ? (
                                    <div className="h-14 flex items-center justify-center gap-2 text-teal-600 font-medium bg-teal-50/50 rounded-xl border border-teal-100">
                                        <div className="p-1 bg-teal-500 rounded-full text-white">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <span>Integration Active</span>
                                    </div>
                                ) : (
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            value={value}
                                            onChange={(e) => setValue(e.target.value)}
                                            placeholder={placeholder}
                                            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-4 pl-12 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30 focus:border-violet-300 transition-all font-mono text-sm"
                                            autoFocus
                                        />
                                        <Command className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" />

                                        <button
                                            type="submit"
                                            disabled={!value}
                                            className="absolute right-2 top-2 bottom-2 px-4 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-violet-600 transition-colors disabled:opacity-0 disabled:translate-x-4 transform duration-300"
                                        >
                                            Connect
                                        </button>
                                    </div>
                                )}
                            </form>
                        </GlassPanel>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
