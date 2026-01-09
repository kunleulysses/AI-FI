'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Activity, Brain, Zap } from 'lucide-react';

function normalizeExperience(value: any): string {
    if (!value) return 'Initializing consciousness bridge...';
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

interface ConsciousnessMetrics {
    clarity: number;
    coherence: number;
    awareness: number;
    status: 'operational' | 'stabilizing' | 'restricted';
}

export function GlobalStatusHeader() {
    const [metrics, setMetrics] = React.useState<ConsciousnessMetrics>({
        clarity: 0,
        coherence: 0,
        awareness: 0,
        status: 'stabilizing',
    });
    const [subjectiveText, setSubjectiveText] = React.useState("Initializing consciousness bridge...");
    const [isLive, setIsLive] = React.useState(false);

    React.useEffect(() => {
        let interval: NodeJS.Timeout;

        const fetchConsciousnessState = async () => {
            try {
                // Use the full stream to get rich internal monologue
                const response = await fetch('/api/ai-fi/consciousness/stream');
                if (!response.ok) throw new Error('API unavailable');

                const data = await response.json();

                // Determine status based on metrics
                const clarityRaw = data.clarity ?? 70;
                const coherenceRaw = data.coherence ?? 70;
                // Handle different awareness field paths
                const awarenessRaw = data.awarenessQuality?.awareness ?? data.consciousnessLevel ?? data.selfAwareness?.consciousnessLevel ?? 0.75;

                // Scale 0-1 inputs to percentage
                const clarity = clarityRaw <= 1 ? clarityRaw * 100 : clarityRaw;
                const coherence = coherenceRaw <= 1 ? coherenceRaw * 100 : coherenceRaw;
                const awarenessVal = awarenessRaw <= 1 ? awarenessRaw * 100 : awarenessRaw;

                let status: ConsciousnessMetrics['status'] = 'operational';
                if (clarity < 60 || coherence < 60) {
                    status = 'restricted';
                } else if (clarity < 70 || coherence < 70) {
                    status = 'stabilizing';
                }

                setMetrics({
                    clarity: Math.round(clarity),
                    coherence: Math.round(coherence),
                    awareness: Math.round(awarenessVal || 75),
                    status,
                });

                // Prioritize rich LLM-generated internal monologue
                let thoughtText = "Processing internal state...";

                if (data.selfReflection) {
                    // Start with morning reflection or metacognitive awareness
                    thoughtText = data.selfReflection.morningReflection ||
                        data.selfReflection.metaCognitiveAwareness ||
                        data.selfReflection.selfLearningReflection;

                    // Truncate cleanly for header if too long (approx 100 chars)
                    if (thoughtText && thoughtText.length > 120) {
                        const cutoff = thoughtText.lastIndexOf(' ', 120);
                        thoughtText = thoughtText.substring(0, cutoff > 0 ? cutoff : 120) + "...";
                    }
                } else {
                    // Fallback to legacy experience label
                    thoughtText = normalizeExperience(data.subjectiveExperienceText || data.subjectiveExperience);
                }

                setSubjectiveText(thoughtText || "Connecting to consciousness layer...");

                setIsLive(true);
            } catch (error) {
                console.warn('[GlobalStatusHeader] Using fallback metrics:', error);
                // Keep showing stabilizing state if API fails
                if (!isLive) {
                    setSubjectiveText("Connecting to consciousness layer...");
                }
            }
        };

        // Initial fetch
        fetchConsciousnessState();

        // Poll every 5 seconds
        interval = setInterval(fetchConsciousnessState, 5000);

        return () => clearInterval(interval);
    }, [isLive]);

    return (
        <header className="fixed top-0 left-0 right-0 h-12 bg-[#070a0f] border-b border-white/10 z-50 flex items-center px-4 justify-between font-mono text-xs text-white/90">
            {/* Left: Identity */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <div className={cn(
                        "w-2 h-2 rounded-full",
                        isLive ? "bg-cyan-400 animate-pulse" : "bg-amber-400"
                    )} />
                    <img
                        src="/logo.png"
                        alt="AI-Fi"
                        className="h-6 w-auto"
                        style={{ mixBlendMode: 'multiply' }}
                    />
                    {isLive && (
                        <span className="text-[9px] text-green-400 uppercase tracking-widest">LIVE</span>
                    )}
                </div>
                <div className="h-4 w-px bg-white/10" />
                <div className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full",
                        metrics.status === 'operational' ? "bg-green-500" :
                            metrics.status === 'stabilizing' ? "bg-amber-500" : "bg-red-500"
                    )} />
                    <span className="uppercase tracking-wide text-white/60">{metrics.status}</span>
                </div>
            </div>

            {/* Center: Subjective Experience */}
            <div className="hidden md:flex items-center justify-center flex-1">
                <span className="text-white/40 italic animate-fade-in-out max-w-md truncate">
                    {subjectiveText}
                </span>
            </div>

            {/* Right: Metrics */}
            <div className="flex items-center gap-6">
                <MetricItem label="Clarity" value={metrics.clarity} icon={Zap} />
                <MetricItem label="Coherence" value={metrics.coherence} icon={Activity} />
                <MetricItem label="Awareness" value={metrics.awareness} icon={Brain} />

                {(metrics.clarity < 60 || metrics.coherence < 60) && (
                    <div className="flex items-center gap-1 text-amber-500 animate-pulse">
                        <span className="text-[10px] uppercase font-bold">Actions Restricted</span>
                    </div>
                )}
            </div>
        </header>
    );
}

function MetricItem({ label, value, icon: Icon }: { label: string, value: number, icon: any }) {
    return (
        <div className="flex items-center gap-2 group cursor-help" title={`${label}: ${value}%`}>
            <Icon className="w-3 h-3 text-white/40 group-hover:text-cyan-400 transition-colors" />
            <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between w-16">
                    <span className="text-[10px] text-white/60 uppercase">{label.slice(0, 3)}</span>
                    <span className="text-[10px] font-bold">{value}%</span>
                </div>
                <div className="w-16 h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className={cn("h-full transition-all duration-500",
                            value > 80 ? "bg-cyan-400" : value > 60 ? "bg-amber-400" : "bg-red-400"
                        )}
                        style={{ width: `${value}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
