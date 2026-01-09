'use client';

import React, { useEffect, useRef, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { motion } from 'framer-motion';
import { Terminal, Shield, Cpu } from 'lucide-react';

export const TerminalLink: React.FC = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Bridging to Real Backend Logs via SSE
        const eventSource = new EventSource('/api/logs/stream');

        eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                const logMsg = `> ${data.timestamp} | ${data.type}_${data.message}`;
                setLogs(prev => [...prev.slice(-100), logMsg]);
            } catch (err) {
                console.error('Failed to parse log event:', err);
            }
        };

        eventSource.onerror = () => {
            console.warn('Log SSE connection failed. Standing by for retry...');
            eventSource.close();
        };

        return () => eventSource.close();
    }, []);

    useEffect(() => {
        if (endRef.current) {
            endRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    return (
        <GlassPanel variant="default" className="h-full flex flex-col overflow-hidden bg-slate-950/[0.02] border-slate-200/40">
            <div className="flex items-center justify-between p-4 border-b border-slate-200/50 bg-white/40">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                    </div>
                    <div className="text-[10px] font-black text-slate-500 tracking-widest uppercase flex items-center gap-2">
                        <Terminal className="w-3 h-3 text-teal-600" />
                        SYSTEM_CONSOLE
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Shield className="w-3 h-3 text-teal-400 opacity-50" />
                    <Cpu className="w-3 h-3 text-teal-400 opacity-50" />
                </div>
            </div>

            <div className="flex-1 p-5 overflow-y-auto font-mono text-[10px] space-y-1.5 text-slate-600 bg-slate-50/20 custom-scrollbar">
                {logs.length === 0 && (
                    <div className="flex items-center gap-2 opacity-50 italic">
                        <span className="animate-pulse">_</span> STANDBY_FOR_STREAM...
                    </div>
                )}
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-2 group">
                        <span className="text-teal-600/40 group-hover:text-teal-600 font-bold">#</span>
                        <span className="opacity-70 group-hover:opacity-100 transition-opacity uppercase tracking-tighter">
                            {log}
                        </span>
                    </div>
                ))}
                <div ref={endRef} />
            </div>

            <div className="p-3 bg-white/60 border-t border-slate-200/50 flex items-center justify-between">
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-teal-500"
                        animate={{ width: ['20%', '60%', '40%', '80%', '10%'] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    />
                </div>
            </div>
        </GlassPanel>
    );
};
