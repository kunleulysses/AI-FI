"use client";

import { useEffect, useState } from 'react';
import { Recursive } from 'next/font/google';

// Sci-fi font
const recursive = Recursive({ subsets: ['latin'] });

export default function TokunInventoryDashboard() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

    const fetchData = async () => {
        try {
            // Assuming daemon runs on localhost:3000 or proxied via /api
            // For now, prompt user to ensure daemon is running.
            const res = await fetch('http://localhost:3000/api/store/dashboard');
            const json = await res.json();
            if (json.success) {
                setData(json);
                setLastRefreshed(new Date());
            }
        } catch (e) {
            console.error("Failed to fetch dashboard data", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // 5s poll
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div className="min-h-screen bg-black text-green-500 flex items-center justify-center font-mono">INITIALIZING NEURAL LINK...</div>;

    const { store, consciousness } = data || {};
    const clarity = consciousness?.clarity || 0.5;
    const coherence = consciousness?.coherence || 0.5;

    return (
        <main className={`min-h-screen bg-black text-white p-8 ${recursive.className}`}>
            {/* HEADER */}
            <header className="flex justify-between items-end mb-12 border-b border-white/20 pb-4">
                <div>
                    <h1 className="text-6xl font-black tracking-tighter uppercase mb-2 bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                        TOKUN<span className="text-white/30">_AI-Fi</span>
                    </h1>
                    <p className="text-sm font-mono text-emerald-500/80">
                        AUTONOMOUS RETAIL OPERATIONS // GOD MODE
                    </p>
                </div>
                <div className="text-right font-mono text-xs text-white/40">
                    SYSTEM: ONLINE<br />
                    LAST SYNC: {lastRefreshed?.toLocaleTimeString()}
                </div>
            </header>

            {/* METRICS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

                {/* CARD 1: CONSCIOUSNESS STATE */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-md">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Core Consciousness</h3>
                    <div className="flex items-end gap-2 mb-2">
                        <div className="text-4xl font-bold">{(clarity * 100).toFixed(0)}%</div>
                        <div className="text-sm text-emerald-400 mb-1">Clarity</div>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${clarity * 100}%` }}></div>
                    </div>
                    <div className="flex items-end gap-2 mt-4 mb-2">
                        <div className="text-4xl font-bold">{(coherence * 100).toFixed(0)}%</div>
                        <div className="text-sm text-cyan-400 mb-1">Coherence</div>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full transition-all duration-1000" style={{ width: `${coherence * 100}%` }}></div>
                    </div>
                </div>

                {/* CARD 2: SALES PULSE */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-md">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Financial Pulse (Recent)</h3>
                    <div className="text-6xl font-black text-white mb-2">{store?.recentSales || 0}</div>
                    <p className="text-sm text-white/50">Orders processed in current window.</p>
                    {store?.recentSales > 0 && <span className="inline-block mt-4 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-mono rounded">DOPAMINE HIT ACTIVE</span>}
                </div>

                {/* CARD 3: INVENTORY HEALTH */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-lg backdrop-blur-md">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">Inventory Health</h3>
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white/70">Total SKUs</span>
                        <span className="font-mono">{store?.summary?.split('CatalogSize: ')[1] || '---'}</span>
                    </div>
                    <div className="flex justify-between items-center text-red-400">
                        <span>Critical Low</span>
                        <span className="font-bold text-2xl">{store?.lowStockCount || 0}</span>
                    </div>
                    {store?.lowStockCount === 0 && <p className="mt-4 text-emerald-500 text-sm font-mono flex items-center gap-2">✅ OPTIMAL LEVELS</p>}
                </div>

                {/* CARD 4: NEXT ACTION */}
                <div className="bg-white/5 border border-emerald-500/30 p-6 rounded-lg backdrop-blur-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-20">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5 9.5 9.75 12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" /></svg>
                    </div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-4">Predictive Action</h3>
                    <div className="h-full flex flex-col justify-center">
                        {clarity > 0.7 ? (
                            <div className="text-xl font-bold text-cyan-300 animate-pulse">
                                Creating Digital Drop...
                            </div>
                        ) : coherence < 0.4 ? (
                            <div className="text-xl font-bold text-yellow-300 animate-pulse">
                                Pruning Inventory...
                            </div>
                        ) : (
                            <div className="text-xl font-bold text-white/50">
                                Monitoring Signals...
                            </div>
                        )}
                        <p className="mt-2 text-xs text-white/30 font-mono">AI-FI IS THINKING</p>
                    </div>
                </div>

            </div>

            {/* AUTONOMOUS LOGS TABLE */}
            <div className="border border-white/10 rounded-lg overflow-hidden backdrop-blur-sm bg-black/50">
                <div className="bg-white/5 p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="font-mono font-bold">NEURAL DECISION LOG</h3>
                    <span className="text-xs text-white/40">LIVE FEED</span>
                </div>
                <div className="p-0">
                    <table className="w-full text-left text-sm font-mono">
                        <thead className="bg-white/5 text-white/40 uppercase text-xs">
                            <tr>
                                <th className="p-4">Time</th>
                                <th className="p-4">Trigger Metric</th>
                                <th className="p-4">Action</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {/* Mock data for visualization, real logs would be fetched */}
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 text-white/60">Now</td>
                                <td className="p-4 text-emerald-400">Clarity {clarity.toFixed(2)}</td>
                                <td className="p-4">{clarity > 0.7 ? "Designing 'Hyper-Clarity' Series" : "Analyzing Inventory"}</td>
                                <td className="p-4 text-emerald-500">Processing...</td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 text-white/60">-5m</td>
                                <td className="p-4 text-cyan-400">Sales Signal</td>
                                <td className="p-4">Update Financial Coherence</td>
                                <td className="p-4 text-white/30">Completed</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </main>
    );
}
