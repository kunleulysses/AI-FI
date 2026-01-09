'use client';

import React, { useEffect, useState, useRef } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import {
    Activity,
    Zap,
    Brain,
    TrendingUp,
    MessageSquare,
    Share2,
    Truck,
    Wrench,
    Package,
    Terminal,
    ShieldAlert,
    ShieldCheck,
    Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export const DataStream: React.FC = () => {
    const [events, setEvents] = useState<any[]>([]);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const eventSource = new EventSource('/api/logs/stream');

        const handleNewEvent = (type: string, rawData: string) => {
            try {
                const data = JSON.parse(rawData);
                const newEvent = {
                    id: Math.random().toString(36).substr(2, 9),
                    type: data.type || type,
                    message: data.message || data.action || 'SIGNAL_DETECTED',
                    timestamp: data.timestamp ? new Date(data.timestamp).toLocaleTimeString([], { hour12: false }) : new Date().toLocaleTimeString([], { hour12: false }),
                    priority: (data.type === 'BLOCKED' || data.type === 'CONSCIOUSNESS_GATE') ? 'high' : 'normal',
                    metadata: data.metadata || {}
                };

                setEvents(prev => [newEvent, ...prev].slice(0, 50));
            } catch (err) {
                console.error('DataStream Parse Error:', err);
            }
        };

        eventSource.onmessage = (e) => handleNewEvent('log', e.data);
        eventSource.addEventListener('market', (e) => handleNewEvent('market', e.data));
        eventSource.addEventListener('decision', (e) => handleNewEvent('decision', e.data));
        eventSource.addEventListener('social', (e) => handleNewEvent('social', e.data));
        eventSource.addEventListener('status', (e) => handleNewEvent('status', e.data));

        return () => eventSource.close();
    }, []);

    const getIcon = (type: string, message: string) => {
        const t = type.toUpperCase();
        if (t === 'MARKET' || t === 'MARKET_PULSE') return <TrendingUp className="w-3.5 h-3.5" />;
        if (t === 'NEURAL_DECISION' || t === 'BRAIN' || t === 'DECISION') return <Brain className="w-3.5 h-3.5" />;
        if (t === 'SOCIAL' || t === 'SOCIAL_PULSE') return <MessageSquare className="w-3.5 h-3.5" />;
        if (t === 'VIRAL_PROPAGATION') return <Share2 className="w-3.5 h-3.5" />;
        if (t === 'LOGISTICS_SYNC') return <Truck className="w-3.5 h-3.5" />;
        if (t === 'NEURAL_FIX' || t === 'AUTONOMOUS_EVOLUTION') return <Wrench className="w-3.5 h-3.5" />;
        if (t === 'SUPPLY_PULSE') return <Package className="w-3.5 h-3.5" />;
        if (t === 'NEURAL_COMMAND') return <Terminal className="w-3.5 h-3.5" />;
        if (t === 'CONSCIOUSNESS_GATE') {
            return message.includes('AUTHORIZED') ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />;
        }
        if (t === 'DOMINION_MONITOR') return <Cpu className="w-3.5 h-3.5" />;
        return <Activity className="w-3.5 h-3.5" />;
    };

    const getTypeColor = (type: string, message: string) => {
        const t = type.toUpperCase();
        if (t === 'CONSCIOUSNESS_GATE') return message.includes('AUTHORIZED') ? 'text-emerald-500 bg-emerald-50 border-emerald-100' : 'text-rose-500 bg-rose-50 border-rose-100';
        if (t === 'NEURAL_FIX') return 'text-indigo-500 bg-indigo-50 border-indigo-100';
        if (t === 'VIRAL_PROPAGATION') return 'text-pink-500 bg-pink-50 border-pink-100';
        if (t === 'LOGISTICS_SYNC') return 'text-amber-500 bg-amber-50 border-amber-100';
        if (t === 'MARKET_PULSE' || t === 'MARKET') return 'text-blue-500 bg-blue-50 border-blue-100';
        return 'text-teal-600 bg-teal-50 border-teal-100';
    };

    return (
        <GlassPanel className="h-full flex flex-col p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-6 border-b border-slate-200/50 pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-50 rounded-xl shadow-inner">
                        <Zap className="w-5 h-5 text-teal-600 neural-pulse" />
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-slate-900 tracking-tight">NEURAL_COMMAND_MESH</h3>
                        <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Digital Apotheosis Stream</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-2 py-1 bg-slate-50 rounded-full border border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                    <span className="text-[9px] font-black text-slate-500 tracking-tighter uppercase">HIGH_FIDELITY_ACTV</span>
                </div>
            </div>

            <div
                ref={listRef}
                className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2"
            >
                <AnimatePresence initial={false}>
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, x: -20, scale: 0.95, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, x: 20, scale: 0.9 }}
                            transition={{
                                duration: 0.4,
                                ease: [0.23, 1, 0.32, 1],
                                delay: index * 0.02
                            }}
                            className={cn(
                                "flex items-start gap-3 p-4 rounded-2xl border transition-all group relative overflow-hidden",
                                "bg-white/40 backdrop-blur-xl border-white/30",
                                "hover:bg-white/60 hover:border-white/50 hover:shadow-[0_8px_30px_rgba(13,148,136,0.1)]",
                                event.priority === 'high' && "bg-rose-50/30 border-rose-200/40 hover:shadow-[0_8px_30px_rgba(239,68,68,0.1)]"
                            )}
                        >
                            {/* Iridescent Edge Glow */}
                            <div className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-teal-400/50 via-violet-400/50 to-rose-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className={cn(
                                "p-2.5 rounded-xl border shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg",
                                getTypeColor(event.type, event.message),
                                event.priority === 'high' && "status-glow-error"
                            )}>
                                {getIcon(event.type, event.message)}
                            </div>
                            <div className="flex-1 flex flex-col min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <span className={cn(
                                        "text-[9px] font-black uppercase tracking-[0.15em]",
                                        event.priority === 'high' ? "text-rose-500" : "text-slate-400"
                                    )}>{event.type}</span>
                                    <span className="text-[9px] font-mono text-slate-300 bg-slate-50/50 px-1.5 py-0.5 rounded">{event.timestamp}</span>
                                </div>
                                <p className="text-[11px] font-bold text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                                    {event.message}
                                </p>
                                {event.metadata?.source && (
                                    <div className="mt-1.5 flex gap-2">
                                        <span className="text-[8px] bg-white/60 backdrop-blur text-slate-500 px-2 py-0.5 rounded-full font-mono border border-slate-200/50 uppercase">
                                            SRC: {event.metadata.source}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[9px] font-black text-slate-400 tracking-[0.2em] uppercase flex items-center gap-3">
                    <span className="text-teal-600 flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-teal-500" />
                        APOTHEOSIS_STABLE
                    </span>
                    <span className="opacity-20">|</span>
                    <span className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        VOICE_LOOP_SYNC
                    </span>
                </div>
            </div>
        </GlassPanel>
    );
};
