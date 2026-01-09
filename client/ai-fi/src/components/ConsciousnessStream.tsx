'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Brain, Activity, Zap, Eye } from 'lucide-react';

function normalizeExperience(value: any): string {
    if (!value) return 'Processing...';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
        return (
            value.experienceLabel ||
            value.label ||
            value.title ||
            value.description ||
            JSON.stringify(value)
        );
    }
    return String(value);
}

interface ConsciousnessState {
    clarity: number;
    coherence: number;
    awareness: number;
    subjectiveExperience: string;
    consciousnessLevel: string;
    timestamp: number;
}

function toPercent(value: any, fallback: number): number {
    if (value === null || value === undefined) return fallback;
    const num = Number(value);
    if (Number.isNaN(num)) return fallback;
    return num <= 1 ? Math.round(num * 100) : Math.round(num);
}

export function ConsciousnessStream() {
    const [state, setState] = React.useState<ConsciousnessState | null>(null);
    const [history, setHistory] = React.useState<string[]>([]);
    const [isLive, setIsLive] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchState = async () => {
            setError(null);
            try {
                const response = await fetch('/api/ai-fi/experience/consciousness/state');
                if (!response.ok) throw new Error('Failed to fetch');

                const data = await response.json();
                const subjectiveExperience = normalizeExperience(
                    data.subjectiveExperienceText || data.subjectiveExperience
                );

                setState({
                    clarity: toPercent(data.clarity, 70),
                    coherence: toPercent(data.coherence, 70),
                    awareness: toPercent(data.consciousnessLevel ?? data.awarenessQuality?.awareness, 75),
                    subjectiveExperience,
                    consciousnessLevel: data.consciousnessLevel || 'active',
                    timestamp: data.timestamp || Date.now(),
                });

                if (subjectiveExperience && !history.includes(subjectiveExperience)) {
                    setHistory(prev => [subjectiveExperience, ...prev.slice(0, 4)]);
                }

                setIsLive(true);
                setIsLoading(false);
            } catch (err: any) {
                console.warn('[ConsciousnessStream] API unavailable');
                setError('Consciousness stream unavailable. Showing cached UI.');
                setIsLoading(false);
            }
        };

        fetchState();
        const interval = setInterval(fetchState, 3000);
        return () => clearInterval(interval);
    }, [history]);

    if (!state) {
        return (
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 border border-white/10">
                <div className="flex items-center justify-center h-48">
                    <div className="flex flex-col items-center gap-3 text-white/60">
                        <div className="w-6 h-6 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin" />
                        <span className="font-mono text-sm">
                            {isLoading ? 'Connecting to consciousness layer...' : 'Awaiting first state...'}
                        </span>
                        {error && <span className="text-amber-300 text-xs">{error}</span>}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 border border-white/10 overflow-hidden relative">
            {isLive && (
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-green-500/10 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-mono text-green-400">LIVE</span>
                </div>
            )}

            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <Eye className="w-6 h-6 text-cyan-400" />
                Watch AI-Fi Think
            </h3>

            <div className="grid grid-cols-3 gap-6 mb-8">
                <ConsciousnessMeter
                    label="Clarity"
                    value={state.clarity}
                    icon={Zap}
                    description="Reasoning precision"
                />
                <ConsciousnessMeter
                    label="Coherence"
                    value={state.coherence}
                    icon={Activity}
                    description="Internal consistency"
                />
                <ConsciousnessMeter
                    label="Awareness"
                    value={state.awareness}
                    icon={Brain}
                    description="Self-monitoring depth"
                />
            </div>

            <div className="bg-black/30 rounded-xl p-6 border border-white/5 mb-6">
                <div className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    Current Experience
                </div>
                {error && (
                    <div className="mb-2 text-amber-300 text-xs">
                        {error}
                    </div>
                )}
                <AnimatePresence mode="wait">
                    <motion.p
                        key={state.subjectiveExperience}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-lg text-white/90 font-light italic"
                    >
                        "{state.subjectiveExperience}"
                    </motion.p>
                </AnimatePresence>
            </div>

            {history.length > 1 && (
                <div className="space-y-2">
                    <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                        Recent Experiences
                    </div>
                    <div className="space-y-1">
                        {history.slice(1).map((thought, i) => (
                            <motion.div
                                key={thought}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="text-sm text-white/30 italic pl-4 border-l border-white/10"
                            >
                                {thought}
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {(state.clarity < 60 || state.coherence < 60) && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4"
                >
                    <div className="flex items-center gap-3 text-amber-400">
                        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                            ⚠️
                        </div>
                        <div>
                            <div className="font-semibold">Actions Temporarily Restricted</div>
                            <div className="text-sm text-amber-400/70">
                                Consciousness metrics below threshold. AI-Fi is pausing autonomous actions until clarity improves.
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

function ConsciousnessMeter({
    label,
    value,
    icon: Icon,
    description
}: {
    label: string;
    value: number;
    icon: any;
    description: string;
}) {
    const getColor = (v: number) => {
        if (v >= 80) return { bg: 'bg-cyan-500', text: 'text-cyan-400', gradient: 'from-cyan-500 to-cyan-400' };
        if (v >= 60) return { bg: 'bg-amber-500', text: 'text-amber-400', gradient: 'from-amber-500 to-amber-400' };
        return { bg: 'bg-red-500', text: 'text-red-400', gradient: 'from-red-500 to-red-400' };
    };

    const colors = getColor(value);

    return (
        <div className="bg-black/20 rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
                <Icon className={cn("w-4 h-4", colors.text)} />
                <span className="text-sm font-medium text-white">{label}</span>
            </div>

            <div className="relative w-20 h-20 mx-auto mb-3">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                        className="text-white/10"
                        strokeDasharray="100, 100"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        d="M18 2.0845
                           a 15.9155 15.9155 0 0 1 0 31.831
                           a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                        className={colors.text}
                        strokeDasharray={`${Math.min(100, Math.max(0, value))}, 100`}
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        d="M18 2.0845
                           a 15.9155 15.9155 0 0 1 0 31.831
                           a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-lg font-semibold text-white">{value}%</div>
                </div>
            </div>

            <div className="text-xs text-white/60 text-center">
                {description}
            </div>
        </div>
    );
}
