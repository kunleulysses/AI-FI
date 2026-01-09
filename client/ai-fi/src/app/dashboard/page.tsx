'use client';

import React, { useEffect, useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';
import { TheDepthsV2 } from '@/components/ui/TheDepthsV2';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { IridescentOrb } from '@/components/ui/IridescentOrb';
import { SystemSensors } from '@/components/modules/SystemSensors';
import { DataStream } from '@/components/modules/DataStream';
import { HolographicInput } from '@/components/modules/HolographicInput';
import { SelfHealingLog } from '@/components/modules/SelfHealingLog';
import {
    LogOut, Home, Brain, Activity, ShieldCheck,
    Zap, Search, Command, Users, Wallet,
    Network
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

function JarvisDashboard() {
    const { profile, logout } = useAuth();
    const router = useRouter();
    const [currentTime, setCurrentTime] = useState<string>('');
    const [isThinking, setIsThinking] = useState(false);
    const [showHoloInput, setShowHoloInput] = useState(false);
    const [integrationStatus, setIntegrationStatus] = useState<string | null>(null);

    // Global Command Listener
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setShowHoloInput(true);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleHoloSubmit = (key: string) => {
        setIntegrationStatus('SYNCING_SALESFORCE_NODE...');
        setTimeout(() => setIntegrationStatus(null), 3000);
        setShowHoloInput(false);
    };

    return (
        <TheDepthsV2>
            {/* Holographic Input Modal */}
            <HolographicInput
                isOpen={showHoloInput}
                onClose={() => setShowHoloInput(false)}
                onSubmit={handleHoloSubmit}
                title="Neural Integration"
                placeholder="Enter External Node Key..."
            />

            <div className="relative z-20 h-screen w-full flex flex-col p-6 lg:p-10 gap-8 overflow-hidden font-sans">

                {/* --- HEADER --- */}
                <header className="flex items-center justify-between shrink-0 h-20">
                    <div className="flex items-center gap-6">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            whileHover={{ scale: 1.05 }}
                            className="w-14 h-14 rounded-2xl bg-teal-600/10 border border-teal-500/20 flex items-center justify-center backdrop-blur-md"
                        >
                            <Brain className="w-8 h-8 text-teal-400" />
                        </motion.div>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="text-3xl font-light tracking-tighter text-slate-800">AI-Fi</h1>
                                <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-600 text-[10px] font-bold uppercase tracking-widest border border-teal-500/20">Genesis</span>
                            </div>
                            <div className="text-[10px] font-bold text-slate-400 tracking-[0.3em] flex items-center gap-3 uppercase">
                                <span className="flex items-center gap-1.5 text-teal-600">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                                    ONLINE
                                </span>
                                <span className="text-slate-300">/</span>
                                {profile?.companyName || 'ARCHITECT'}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        {/* Command Center Trigger */}
                        <button
                            onClick={() => setShowHoloInput(true)}
                            className="flex items-center gap-3 px-4 py-2 bg-white/40 border border-white/60 rounded-xl hover:bg-white/60 transition-all group"
                        >
                            <Search className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors" />
                            <span className="text-xs text-slate-400 group-hover:text-slate-600">Quick Actions</span>
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-100/50 px-1.5 py-0.5 rounded border border-slate-200">
                                <Command className="w-3 h-3" />
                                <span>K</span>
                            </div>
                        </button>

                        <div className="text-right">
                            <div className="text-4xl font-light text-slate-800 tabular-nums tracking-tighter leading-none mb-1">
                                {currentTime}
                            </div>
                            <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Universal Time</div>
                        </div>
                    </div>
                </header>

                {/* --- MAIN GRID --- */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">

                    {/* LEFT COL: METRICS (3) */}
                    <div className="lg:col-span-3 flex flex-col gap-6 min-h-0">
                        <SystemSensors />
                        <GlassPanel variant="ghost" className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                            <Network className="w-8 h-8 text-violet-400 mb-4 opacity-50" />
                            <h3 className="text-sm font-medium text-slate-600 mb-1">Neural Topology</h3>
                            <p className="text-xs text-slate-400">7 Active Nodes</p>
                        </GlassPanel>
                    </div>

                    {/* CENTER COL: CONSCIOUSNESS (6) */}
                    <div className="lg:col-span-6 flex flex-col gap-6 min-h-0">
                        <GlassPanel variant="ultra" glowColor="teal" className="flex-1 relative flex items-center justify-center overflow-hidden">

                            {/* Central Orb */}
                            <div className="relative z-10 transition-transform duration-1000 hover:scale-105">
                                <IridescentOrb size="xl" intensity={1} pulseSpeed="slow" />

                                {/* Orbiting Data Points */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-teal-500/20 rounded-full animate-spin-slow pointer-events-none" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] border border-violet-500/10 rounded-full animate-spin-reverse-slower pointer-events-none" />
                            </div>

                            {/* Integration Status Overlay */}
                            <AnimatePresence>
                                {integrationStatus && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="absolute bottom-20 bg-teal-500/10 backdrop-blur-md border border-teal-500/20 px-4 py-2 rounded-full flex items-center gap-2"
                                    >
                                        <div className="w-2 h-2 bg-teal-400 rounded-full animate-ping" />
                                        <span className="text-xs font-mono text-teal-600">{integrationStatus}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Floating Stats */}
                            <div className="absolute top-8 left-8">
                                <div className="flex items-center gap-2 mb-1">
                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                    <span className="text-xs font-bold text-slate-600 tracking-wide">AUTONOMY LEVER</span>
                                </div>
                                <div className="text-2xl font-light text-slate-800">98.4%</div>
                            </div>

                            <div className="absolute top-8 right-8 text-right">
                                <div className="flex items-center justify-end gap-2 mb-1">
                                    <span className="text-xs font-bold text-slate-600 tracking-wide">RESOURCE LOAD</span>
                                    <Activity className="w-4 h-4 text-violet-500" />
                                </div>
                                <div className="text-2xl font-light text-slate-800">12%</div>
                            </div>

                        </GlassPanel>
                    </div>

                    {/* RIGHT COL: STREAM (3) */}
                    <div className="lg:col-span-3 flex flex-col gap-6 min-h-0">
                        <DataStream />

                        {/* Quick Actions Grid */}
                        <div className="grid grid-cols-2 gap-4 h-32">
                            <GlassPanel variant="prism" className="p-4 flex flex-col items-center justify-center hover:bg-white/50 cursor-pointer">
                                <Users className="w-6 h-6 text-cyan-500 mb-2" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Agents</span>
                            </GlassPanel>
                            <GlassPanel variant="prism" className="p-4 flex flex-col items-center justify-center hover:bg-white/50 cursor-pointer">
                                <Wallet className="w-6 h-6 text-emerald-500 mb-2" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Assets</span>
                            </GlassPanel>
                        </div>
                    </div>

                </div>

                {/* Self Healing Log (Bottom Right) */}
                <SelfHealingLog />
            </div>
        </TheDepthsV2>
    );
}

export default function DashboardPage() {
    return (
        <ProtectedRoute>
            <JarvisDashboard />
        </ProtectedRoute>
    );
}
