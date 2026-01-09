
import React, { useEffect, useRef, useState } from 'react';
import { Send, Terminal, AlertTriangle, CheckCircle, Zap, Shield, Search } from 'lucide-react';

interface LogEntry {
    id: string;
    timestamp: Date;
    type: 'analysis' | 'action' | 'insight' | 'system' | 'defense' | 'healing';
    message: string;
    interactive?: boolean;
    data?: any;
}

interface CommandStreamProps {
    logs: LogEntry[];
    onCommand: (cmd: string) => void;
    onIntervene: (entryId: string, action: string) => void;
    isProcessing: boolean;
}

export function CommandStream({ logs, onCommand, onIntervene, isProcessing }: CommandStreamProps) {
    const [input, setInput] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);
    const [selectedEntry, setSelectedEntry] = useState<string | null>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        onCommand(input.trim());
        setInput('');
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'analysis': return <Search className="w-4 h-4 text-blue-400" />;
            case 'action': return <Zap className="w-4 h-4 text-yellow-400" />;
            case 'defense': return <Shield className="w-4 h-4 text-purple-400" />;
            case 'healing': return <CheckCircle className="w-4 h-4 text-green-400" />;
            case 'system': return <Terminal className="w-4 h-4 text-gray-400" />;
            default: return <div className="w-1.5 h-1.5 rounded-full bg-gray-500" />;
        }
    };

    return (
        <div className="flex flex-col h-full bg-[var(--graphite)] rounded-xl border border-[var(--border)] overflow-hidden shadow-2xl relative">
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
                    <span className="text-xs font-mono text-white/60">NEURAL_STREAM_ACTIVE</span>
                </div>
                <div className="text-[10px] font-mono text-white/40">V.1.2.0</div>
            </div>

            {/* Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {logs.length === 0 && (
                    <div className="text-white/30 text-center italic mt-20">Waiting for neural activity...</div>
                )}

                {logs.map((log) => (
                    <div
                        key={log.id}
                        className={`group relative pl-4 border-l-2 transition-all duration-300 ${log.type === 'defense' ? 'border-purple-500 bg-purple-500/5' :
                                log.type === 'healing' ? 'border-green-500 bg-green-500/5' :
                                    log.type === 'action' ? 'border-yellow-500' :
                                        'border-transparent hover:border-white/20'
                            }`}
                        onClick={() => log.interactive && setSelectedEntry(selectedEntry === log.id ? null : log.id)}
                    >
                        <div className="flex items-start gap-3 py-1">
                            <span className="text-white/30 text-[10px] whitespace-nowrap pt-0.5">
                                {log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </span>
                            <span className="mt-0.5 opacity-80">{getIcon(log.type)}</span>
                            <div className="flex-1">
                                <span className={`text-white/90 break-words ${log.interactive ? 'cursor-pointer hover:text-[var(--teal-1)]' : ''}`}>
                                    {log.message}
                                </span>

                                {/* Intervention Menu */}
                                {selectedEntry === log.id && log.interactive && (
                                    <div className="mt-2 flex gap-2 animate-fade-in-down">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); onIntervene(log.id, 'approve'); setSelectedEntry(null); }}
                                            className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded hover:bg-green-500/30 border border-green-500/30"
                                        >
                                            Authorize
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); onIntervene(log.id, 'deny'); setSelectedEntry(null); }}
                                            className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded hover:bg-red-500/30 border border-red-500/30"
                                        >
                                            Deny
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); onIntervene(log.id, 'analyze'); setSelectedEntry(null); }}
                                            className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded hover:bg-blue-500/30 border border-blue-500/30"
                                        >
                                            Analyze
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            {/* Command Input */}
            <div className="p-4 bg-black/40 border-t border-white/10">
                <form onSubmit={handleSubmit} className="flex gap-3 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--teal-1)] font-mono">{'>'}</span>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Issue direct command..."
                        className="w-full bg-transparent border border-white/20 rounded-lg pl-8 pr-12 py-3 text-white font-mono focus:outline-none focus:border-[var(--teal-1)] focus:ring-1 focus:ring-[var(--teal-1)] placeholder-white/20 transition-all"
                        disabled={isProcessing}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isProcessing}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-white/50 hover:text-[var(--teal-1)] disabled:opacity-30 transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
