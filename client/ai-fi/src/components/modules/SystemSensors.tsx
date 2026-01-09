'use client';

import React, { useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Plus, Trash2, Key, Database, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Integration {
    id: string;
    name: string;
    status: 'active' | 'inactive' | 'error';
    apiKey: string;
    telemetry?: string;
}

export const SystemSensors: React.FC = () => {
    const [integrations, setIntegrations] = useState<Integration[]>([
        { id: 'llm', name: 'Neural_Core', status: 'active', apiKey: 'Ollama_8B', telemetry: '0.42ms' },
        { id: 'market', name: 'Market_Pulse', status: 'active', apiKey: 'Coingecko', telemetry: 'BTC_SYNC' },
        { id: 'voice', name: 'Acoustic_Mesh', status: 'active', apiKey: 'ElevenLabs', telemetry: 'Ready' },
        { id: 'autonomy', name: 'Proactive_Daemon', status: 'inactive', apiKey: 'AIFi_Native', telemetry: 'Standby' },
    ]);

    // [WORLD-CLASS BRIDGE] Real plugin status fetch would go here
    /*
    useEffect(() => {
        const fetchStatus = async () => {
            const res = await fetch('/api/diag/plugins');
            const data = await res.json();
            // sync integrations state
        };
        fetchStatus();
    }, []);
    */

    const [isAdding, setIsAdding] = useState(false);
    const [newPlatform, setNewPlatform] = useState('');
    const [newKey, setNewKey] = useState('');

    const handleAdd = () => {
        if (!newPlatform || !newKey) return;
        setIntegrations([...integrations, {
            id: Date.now().toString(),
            name: newPlatform,
            status: 'active',
            apiKey: newKey.substring(0, 4) + '••••••',
            telemetry: 'CONNECTED'
        }]);
        setNewPlatform('');
        setNewKey('');
        setIsAdding(false);
    };

    return (
        <GlassPanel className="h-full p-6 flex flex-col bg-white/40">
            <div className="flex items-center justify-between mb-8 border-b border-slate-200/50 pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-50 rounded-lg">
                        <Database className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-slate-900 tracking-tight">INTELLIGENCE_MESH</h3>
                        <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Connectivity Matrix</p>
                    </div>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-teal-600 border border-transparent hover:border-slate-200"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2">
                {integrations.map(item => (
                    <div key={item.id} className="group relative flex items-center justify-between p-4 bg-white/60 hover:bg-white rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-premium transition-all cursor-pointer overflow-hidden">
                        {/* Status Beam */}
                        <div className={cn(
                            "absolute left-0 top-0 bottom-0 w-1 transition-all duration-500",
                            item.status === 'active' ? "bg-teal-500" : "bg-slate-200"
                        )} />

                        <div className="flex items-center gap-4 pl-2">
                            <div className="relative">
                                <div className={cn(
                                    "w-3 h-3 rounded-full",
                                    item.status === 'active' ? 'bg-teal-500' : 'bg-slate-200'
                                )} />
                                {item.status === 'active' && <div className="absolute inset-0 rounded-full animate-ping bg-teal-500/40" />}
                            </div>
                            <div>
                                <div className="text-[11px] font-black text-slate-800 tracking-tight flex items-center gap-2">
                                    {item.name}
                                    {item.telemetry && (
                                        <span className="text-[9px] font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded uppercase tracking-tighter animate-pulse">
                                            {item.telemetry}
                                        </span>
                                    )}
                                </div>
                                <div className="text-[9px] text-slate-500 font-mono tracking-tighter uppercase opacity-60">{item.apiKey}</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIntegrations(integrations.filter(i => i.id !== item.id));
                                }}
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-teal-400 transition-all" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between text-[10px] font-black tracking-widest text-slate-400 uppercase">
                    <span>MESH_STATUS</span>
                    <span className="text-teal-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                        OPTIMIZED_RESONANCE
                    </span>
                </div>
            </div>
        </GlassPanel>
    );
};
