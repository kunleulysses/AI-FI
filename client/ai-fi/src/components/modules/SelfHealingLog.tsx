'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

const MOCK_LOGS = [
    { text: "OPTIMIZING_NEURAL_PATHWAYS...", type: 'system' },
    { text: "RECALIBRATING_VISUAL_CORTEX << 40ms", type: 'success' },
    { text: "DETECTED_RESIDUAL_LATENCY: 0.002ms", type: 'warning' },
    { text: "APPLYING_SELF_HEAL_PATCH_V9.2", type: 'action' },
    { text: "INTEGRITY_CHECK_PASSED", type: 'success' },
    { text: "SYNCING_WITH_OMNI_GRID", type: 'system' },
    { text: "GENERATING_NEW_UI_NODES...", type: 'process' },
    { text: "RENDER_CYCLE_COMPLETE", type: 'success' }
];

export const SelfHealingLog: React.FC = () => {
    const [logs, setLogs] = useState<any[]>([]);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        const addLog = () => {
            const randomLog = MOCK_LOGS[Math.floor(Math.random() * MOCK_LOGS.length)];
            const id = Math.random().toString(36).substr(2, 9);
            const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, fractionalSecondDigits: 3 });

            setLogs(prev => {
                const newLogs = [...prev, { ...randomLog, id, timestamp }];
                if (newLogs.length > 8) return newLogs.slice(1);
                return newLogs;
            });
        };

        interval = setInterval(addLog, 1500 + Math.random() * 2000); // Organic timing

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="absolute bottom-6 right-6 z-0 pointer-events-none overflow-hidden">
            <div className="glass-ultra-panel p-4 w-[400px] border-l-2 border-teal-500/50 relative overflow-hidden">
                {/* Scanning Light Effect */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-50 animate-scan-fast" />

                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
                    <Terminal className="w-3 h-3 text-teal-400/80" />
                    <span className="text-[10px] font-mono tracking-widest text-teal-400/60 uppercase">
                        AUTONOMOUS_KERNEL_LOG
                    </span>
                    <div className="ml-auto flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500/30" />
                    </div>
                </div>

                <div className="space-y-1.5 font-mono text-[9px] relative">
                    {/* Fading Mask for older logs */}
                    <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/10 to-transparent z-10 pointer-events-none" />

                    <AnimatePresence mode='popLayout'>
                        {logs.map((log) => (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, x: 20, height: 0 }}
                                animate={{ opacity: 1, x: 0, height: 'auto' }}
                                exit={{ opacity: 0, x: -20, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-2"
                            >
                                <span className="text-slate-500 opacity-50">[{log.timestamp}]</span>
                                <span className={cn(
                                    "flex-1 tracking-tight",
                                    log.type === 'system' && "text-slate-400",
                                    log.type === 'success' && "text-teal-400/80",
                                    log.type === 'warning' && "text-amber-400/80",
                                    log.type === 'action' && "text-violet-400/90 font-bold",
                                    log.type === 'process' && "text-cyan-400/80 typing-cursor-mini"
                                )}>
                                    {log.type === 'action' && '> '}{log.text}
                                </span>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={bottomRef} />
                </div>
            </div>
        </div>
    );
};
