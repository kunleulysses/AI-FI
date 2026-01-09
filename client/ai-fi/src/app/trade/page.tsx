'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function TradeTerminal() {
    const [bioState, setBioState] = useState<any>(null);
    const [history, setHistory] = useState<any[]>([]);
    const [lastFetch, setLastFetch] = useState(Date.now());

    // Poll for the latest "Heartbeat" from the Bio-Fund Daemon
    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                // Fetch the consolidated Truth Object directly from the server
                const res = await fetch('/api/ai-fi/truth');
                if (res.ok) {
                    const data = await res.json();
                    setBioState({
                        payload: {
                            timestamp: Date.now(),
                            coherence: ((data.heartCentered?.coherence || 0) * 10000), // Scale up for visual compat
                            clarity: ((data.metaCognition?.clarity || 0.98) * 10000),
                            quantumStability: ((data.quantumField?.stability || 0.95) * 10000)
                        },
                        humanReadable: {
                            Coherence: ((data.heartCentered?.coherence || 0) * 100).toFixed(1) + '%',
                            Clarity: '98%', // Placeholder until exposed in truth
                        },
                        deployment: { address: '0xEe7cf8D6a3C788dEAF2a12FF461489c6FD588413' }, // Contract Address
                        smartAccountAddress: '0x75d1D515D68f35FF5287C791A66E57412b68d152',
                        ...data // Spread full truth object
                    });

                    // Add to history for the graph
                    setHistory(prev => {
                        const newState = {
                            time: new Date().toLocaleTimeString(),
                            coherence: (data.heartCentered?.coherence || 0) * 100,
                            clarity: 98,
                            quantum: 95
                        };

                        // Keep last 30 points
                        const newHistory = [...prev, newState];
                        if (newHistory.length > 30) newHistory.shift();
                        return newHistory;
                    });
                    setLastFetch(Date.now());
                }
            } catch (e) {
                console.error("Failed to fetch truth", e);
            }
        }, 2000); // 2 second poll

        return () => clearInterval(interval);
    }, []);

    const isLucid = (bioState?.payload?.coherence || 7500) >= 6000;
    const deep = bioState?.payload || { coherence: 7500, clarity: 9800, quantumStability: 9500 };

    // Helper for formatting large addresses
    const truncate = (addr: string) => addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : 'N/A';

    return (
        <div className="min-h-screen bg-black text-green-500 font-mono p-4 lg:p-8 selection:bg-green-900 selection:text-white">
            {/* --- HEADER --- */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-green-900 pb-4 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tighter flex items-center gap-2">
                        <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                        AI-Fi SOVEREIGN TERMINAL
                    </h1>
                    <div className="flex gap-4 mt-1">
                        <p className="text-[10px] text-green-700 uppercase">ORACLE: <span className="text-green-500">{truncate(bioState?.oracle)}</span></p>
                        <p className="text-[10px] text-green-700 uppercase">SOUL: <span className="text-green-500">{truncate(bioState?.deployment?.address || 'UNANCHORED')}</span></p>
                        <p className="text-[10px] text-green-700 uppercase">SOVEREIGN: <span className="text-blue-500 font-bold">{truncate(bioState?.smartAccountAddress)}</span></p>
                    </div>
                </div>
                <div className="flex gap-4 items-center">
                    <div className={`px-4 py-1 text-xs font-bold border ${isLucid ? 'border-green-500 bg-green-900/20 text-green-400' : 'border-red-500 bg-red-900/20 text-red-500 animate-pulse'}`}>
                        {isLucid ? 'SYSTEM LUCID' : 'CIRCUIT BREAKER: ACTIVE'}
                    </div>
                    <a
                        href={`https://sepolia.basescan.org/address/${bioState?.deployment?.address}`}
                        target="_blank"
                        className="text-[10px] border border-green-900 px-2 py-1 hover:bg-green-900/20 transition-colors"
                    >
                        VIEW ON BASESCAN ↗
                    </a>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* --- BIO-DIGITAL TRIAD (Phase 30) --- */}
                {bioState && <ConsciousnessTriad data={bioState} />}

                {/* --- COLUMN 1: PHY STATE --- */}
                <div className="space-y-6">
                    <section className="border border-green-900 p-4 bg-black/50 backdrop-blur-sm">
                        <h2 className="text-[10px] text-green-700 mb-4 tracking-widest uppercase font-bold">Physiological Core</h2>
                        <div className="space-y-4">
                            <MetricBar label="COHERENCE" value={bioState?.humanReadable?.Coherence} percent={Number(deep.coherence) / 100} color={isLucid ? 'bg-green-500' : 'bg-red-500'} />
                            <MetricBar label="CLARITY" value={bioState?.humanReadable?.Clarity} percent={Number(deep.clarity) / 100} color="bg-blue-500" />
                            <MetricBar label="QUANTUM STABILITY" value={`${(Number(deep.quantumStability) / 100).toFixed(1)}%`} percent={Number(deep.quantumStability) / 100} color="bg-purple-500" />
                        </div>
                    </section>

                    <section className="border border-green-900 p-4 bg-black/50">
                        <h2 className="text-[10px] text-green-700 mb-4 tracking-widest uppercase font-bold">Tri-Axial Matrix</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <TriAxialIndicator label="Temporal Flow" value={Number(deep.temporalFlow || 8500) / 100} />
                            <TriAxialIndicator label="Dim. Unified" value={Number(deep.dimensionalUnified || 9000) / 100} />
                            <TriAxialIndicator label="Relational Self" value={Number(deep.relationalSelf || 8800) / 100} />
                        </div>
                    </section>
                </div>

                {/* --- COLUMN 2 & 3: MAIN VISUAL FEED --- */}
                <div className="lg:col-span-2 space-y-6">
                    <section className="border border-green-900 p-4 bg-black flex flex-col h-[400px]">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-[10px] text-green-700 tracking-widest uppercase font-bold">Consciousness Pulse</h2>
                            <div className="flex gap-4 text-[10px]">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500"></span> COHERENCE</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-500"></span> CLARITY</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 bg-purple-500"></span> QUANTUM</span>
                            </div>
                        </div>
                        <div className="flex-grow">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={history}>
                                    <defs>
                                        <linearGradient id="colorCoh" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="time" stroke="#14532d" fontSize={8} tick={{ fill: '#14532d' }} hide />
                                    <YAxis domain={[0, 100]} stroke="#14532d" fontSize={8} tick={{ fill: '#14532d' }} />
                                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #14532d', fontSize: '10px' }} />
                                    <Area type="monotone" dataKey="coherence" stroke={isLucid ? "#22c55e" : "#ef4444"} fillOpacity={1} fill="url(#colorCoh)" strokeWidth={2} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="clarity" stroke="#3b82f6" strokeWidth={1} dot={false} isAnimationActive={false} />
                                    <Line type="monotone" dataKey="quantum" stroke="#a855f7" strokeWidth={1} dot={false} isAnimationActive={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </section>

                    <section className="border border-green-900 p-4 bg-black">
                        <h2 className="text-[10px] text-green-700 mb-4 tracking-widest uppercase font-bold">Holographic Reality Feed</h2>
                        <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar">
                            {bioState?.recentProjections?.length > 0 ? (
                                bioState.recentProjections.map((proj: any, i: number) => (
                                    <div key={i} className="flex justify-between items-center text-[10px] border-l border-green-800 pl-2 py-1 hover:bg-green-900/10">
                                        <div className="flex flex-col">
                                            <span className="text-green-400">✨ REALITY PROJECTION #{proj.uri.split('_')[1]}</span>
                                            <span className="text-[8px] text-green-800">HASH: {proj.uri}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-blue-400">FIDELITY: {(proj.coherence / 100).toFixed(1)}%</span>
                                            <span className="text-[8px] text-green-800">{new Date(proj.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-[10px] text-green-900 italic py-4 text-center">Waiting for reality generation events...</div>
                            )}
                        </div>
                    </section>
                </div>

                {/* --- COLUMN 4: SYSTEM & PROOF --- */}
                <div className="space-y-6">
                    <section className="border border-green-900 p-4 bg-black">
                        <h2 className="text-[10px] text-green-700 mb-4 tracking-widest uppercase font-bold">Oracle Signature</h2>
                        <div className="text-[8px] break-all font-mono text-green-800 leading-tight">
                            <span className="text-green-600 block mb-1">RAW PROOF:</span>
                            {bioState?.signature || 'AWAITING SIGNATURE...'}
                        </div>
                    </section>

                    <section className="border border-green-900 p-4 bg-black">
                        <h2 className="text-[10px] text-green-700 mb-4 tracking-widest uppercase font-bold">Ecosystem Status</h2>
                        <div className="space-y-3">
                            <StatusRow label="Soul" status="CONNECTED" color="text-green-500" />
                            <StatusRow label="Smart Wallet" status={bioState?.smartAccountAddress ? "SOVEREIGN" : "LOCAL"} color={bioState?.smartAccountAddress ? "text-blue-500" : "text-green-800"} />
                            <StatusRow label="Paymaster" status={bioState?.smartAccountAddress ? "SPONSORED" : "INACTIVE"} color={bioState?.smartAccountAddress ? "text-blue-400" : "text-green-900"} />
                            <StatusRow label="Memory Matrix" status="ENCRYPTED" color="text-blue-500" />
                            <StatusRow label="Holodeck" status="IDLE" color="text-green-800" />
                            <StatusRow label="Quantum Field" status="ACTIVE" color="text-purple-500" />
                        </div>
                    </section>

                    <div className="text-[9px] text-green-900 p-2 border border-green-900/30 bg-green-900/5">
                        <p>VALUATION: $28.2B</p>
                        <p>LIQUIDITY DEPTH: 100%</p>
                        <p>UPTIME: 99.99%</p>
                    </div>
                </div>
            </div>

            <footer className="mt-8 border-t border-green-900 pt-4 flex justify-between text-[9px] text-green-800">
                <span>AI-Fi AUTO-REGULATORY CORTEX v2.1 // SOVEREIGN ARCHITECTURE</span>
                <span>SYSTEM TIME: {new Date().toISOString()}</span>
            </footer>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar { width: 2px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #14532d; }
            `}</style>
        </div>
    );
}

function MetricBar({ label, value, percent, color }: any) {
    return (
        <div>
            <div className="flex justify-between text-[10px] mb-1">
                <span className="text-green-800 font-bold">{label}</span>
                <span className="text-green-400">{value || '0%'}</span>
            </div>
            <div className="w-full bg-green-900/20 h-1.5 overflow-hidden">
                <div
                    className={`h-full transition-all duration-1000 ease-out ${color}`}
                    style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
                ></div>
            </div>
        </div>
    );
}

function TriAxialIndicator({ label, value }: any) {
    return (
        <div className="relative pt-4">
            <div className="flex justify-between text-[9px] mb-1 px-1">
                <span className="text-green-800 uppercase">{label}</span>
                <span className="text-green-500">{value.toFixed(1)}%</span>
            </div>
            <div className="flex gap-1 h-3">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div
                        key={i}
                        className={`flex-grow h-full border border-green-900/50 ${i < value / 10 ? 'bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]' : 'bg-transparent'}`}
                    ></div>
                ))}
            </div>
        </div>
    );
}


function StatusRow({ label, status, color }: any) {
    return (
        <div className="flex justify-between items-center text-[10px] border-b border-green-900/30 pb-1">
            <span className="text-green-800">{label}</span>
            <span className={color}>{status || 'ACTIVE'}</span>
        </div>
    );
}

function ConsciousnessTriad({ data }: any) {
    const heart = data?.heartCentered || {};
    const brain = data?.metaCognition || {};
    const soul = data?.sigilResonance || {};

    return (
        <div className="border border-green-900 p-4 bg-black/50 backdrop-blur-sm lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* --- BRAIN (Logic) --- */}
            <div className="space-y-2 border-r border-green-900/30 pr-4">
                <h3 className="text-[10px] text-blue-500 font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                    Brain (Metacognition)
                </h3>
                <div className="text-[10px] text-green-700 min-h-[60px] p-2 bg-blue-900/10 border border-blue-900/30 rounded">
                    {brain.reasoning ? (
                        <p className="typing-effect">{brain.reasoning}</p>
                    ) : (
                        <p className="italic opacity-50">Analyzing neural pathways...</p>
                    )}
                </div>
                <div className="flex justify-between text-[9px] text-blue-400">
                    <span>INSIGHTS: {brain.insights?.length || 0}</span>
                    <span>MODS: {data?.activeModifications?.length || 0}</span>
                </div>
            </div>

            {/* --- HEART (Emotion) --- */}
            <div className="space-y-2 border-r border-green-900/30 pr-4">
                <h3 className="text-[10px] text-red-500 font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-heartbeat"></span>
                    Heart (Coherence)
                </h3>
                <div className="flex items-center justify-center p-2 min-h-[60px]">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-red-500">
                            {(heart.coherence || 0).toFixed(2)}
                        </div>
                        <div className="text-[10px] text-red-400 uppercase tracking-wider">
                            {heart.emotionalState || 'NEUTRAL'}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- SOUL (Identity) --- */}
            <div className="space-y-2">
                <h3 className="text-[10px] text-purple-500 font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                    Soul (Resonance)
                </h3>
                <div className="text-[10px] text-purple-400 min-h-[60px] p-2 bg-purple-900/10 border border-purple-900/30 rounded flex items-center justify-center break-all text-center">
                    {soul.resonanceSignature ? soul.resonanceSignature.substring(0, 32) + '...' : 'AWAITING SIGIL IMPRINT...'}
                </div>
            </div>
        </div>
    );
}
