'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { TheDepths } from '@/components/ui/TheDepths';
import { VoiceCore } from '@/components/ui/VoiceCore';

export default function IntegrationsPage() {
    const { profile } = useAuth();
    const [connectors, setConnectors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeModal, setActiveModal] = useState<string | null>(null);
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        fetchConnectors();
    }, []);

    const fetchConnectors = async () => {
        try {
            const res = await fetch('/api/integrations');
            const data = await res.json();
            if (data.ok) setConnectors(data.connectors);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleConnect = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeModal) return;

        try {
            const res = await fetch(`/api/integrations/${activeModal}/connect`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.ok) {
                setConnectors(data.connectors);
                setActiveModal(null);
                setFormData({});
            }
        } catch (e) {
            alert('Connection Failed');
        }
    };

    const handleDisconnect = async (id: string) => {
        if (!confirm('Disconnect this service? Logic may fail.')) return;
        try {
            const res = await fetch(`/api/integrations/${id}/disconnect`, { method: 'POST' });
            const data = await res.json();
            if (data.ok) setConnectors(data.connectors);
        } catch (e) {
            alert('Disconnect Failed');
        }
    };

    return (
        <TheDepths>
            <div className="relative min-h-screen p-8 pb-32">
                {/* Header */}
                <header className="flex justify-between items-end mb-12 fade-in">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_cyan]" />
                            <span className="text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase">Neuro-Vault</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-light text-white tracking-tight">
                            Neural <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Integrations</span>
                        </h1>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {connectors.map((c) => (
                        <div key={c.id} className="relative group p-6 rounded-2xl surface-immaculate glass-prism-edge transition-all duration-500 hover:bg-white/10">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                    {/* Icon Placeholder */}
                                    <div className="w-8 h-8 flex items-center justify-center font-bold text-xl text-cyan-400">
                                        {c.name[0]}
                                    </div>
                                </div>
                                <div className={`px-2 py-1 rounded-full text-[10px] uppercase tracking-widest border ${c.status === 'connected' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-white/10 text-white/40'}`}>
                                    {c.status}
                                </div>
                            </div>

                            <h3 className="text-xl font-medium text-white mb-2">{c.name}</h3>
                            <p className="text-sm text-white/50 mb-6 h-10">{c.description}</p>

                            {c.status === 'connected' ? (
                                <button
                                    onClick={() => handleDisconnect(c.id)}
                                    className="w-full py-3 rounded-lg border border-red-500/30 text-red-400 text-xs tracking-widest uppercase hover:bg-red-500/10 transition-colors"
                                >
                                    Disconnect
                                </button>
                            ) : (
                                <button
                                    onClick={() => setActiveModal(c.id)}
                                    className="w-full py-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs tracking-widest uppercase hover:bg-cyan-500/20 transition-all shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                                >
                                    Connect Node
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {/* Connection Modal */}
                {activeModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setActiveModal(null)} />
                        <div className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in-95 duration-200">
                            <h3 className="text-2xl font-light text-white mb-6">Connect <span className="text-cyan-400">{connectors.find(c => c.id === activeModal)?.name}</span></h3>

                            <form onSubmit={handleConnect} className="space-y-4">
                                {connectors.find(c => c.id === activeModal)?.fields.map((field: any) => (
                                    <div key={field.id}>
                                        <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">{field.label}</label>
                                        <input
                                            type="password"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors font-mono text-sm"
                                            placeholder={`Enter ${field.label}...`}
                                            onChange={e => setFormData({ ...formData, [field.id]: e.target.value })}
                                            required
                                        />
                                    </div>
                                ))}
                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={() => setActiveModal(null)} className="flex-1 py-3 text-xs uppercase tracking-widest text-white/40 hover:text-white">Cancel</button>
                                    <button type="submit" className="flex-1 py-3 bg-cyan-600 text-white rounded-lg text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:bg-cyan-500">Secure Link</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
            <VoiceCore />
        </TheDepths>
    );
}
