'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { TheDepthsV2 } from '@/components/ui/TheDepthsV2';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { SelfHealingLog } from '@/components/modules/SelfHealingLog';
import { IridescentOrb } from '@/components/ui/IridescentOrb';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ArrowRight, Lock, Command, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [greeting, setGreeting] = useState('');
    const [email, setEmail] = useState('');
    const [isThinking, setIsThinking] = useState(false);

    // "Smart" greeting animation
    useEffect(() => {
        const text = "Hello, I am iFi.";
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setGreeting(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsThinking(true);

        // Simulate "Thinking" time for the living feel
        await new Promise(r => setTimeout(r, 1200));

        // For now, simple dev login flow
        // In real "Apotheosis", this would be a resonance pulse
        login('dev-token', email);
        router.push('/dashboard');
    };

    return (
        <TheDepthsV2>
            <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-20">

                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-md relative"
                    >
                        {/* Central Consciousness Orb */}
                        <div className="absolute -top-32 left-1/2 -translate-x-1/2 pointer-events-none">
                            <IridescentOrb size="md" intensity={0.6} />
                        </div>

                        <GlassPanel variant="ultra" className="p-10 shadow-2xl backdrop-blur-3xl">
                            <div className="text-center mb-10">
                                <motion.h1
                                    className="text-4xl font-light tracking-tighter mb-2 text-slate-800"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    {greeting}
                                    <span className="typing-cursor ml-1 h-8 inline-block align-bottom animate-pulse" />
                                </motion.h1>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-semibold">
                                    Autonomous Business OS
                                </p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-2">
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-violet-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="relative bg-white/50 backdrop-blur-md border border-white/60 rounded-xl p-1 flex items-center transition-all focus-within:ring-2 focus-within:ring-teal-400/30 focus-within:bg-white/80">
                                            <div className="pl-4 pr-2 text-slate-400">
                                                <Command className="w-4 h-4" />
                                            </div>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Enter Identity Signature..."
                                                className="w-full bg-transparent border-none p-3 outline-none text-slate-800 placeholder-slate-400 text-sm font-medium"
                                                autoFocus
                                            />
                                            {isThinking && (
                                                <div className="pr-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isThinking}
                                    className="w-full group relative overflow-hidden rounded-xl bg-slate-900 p-4 transition-all hover:shadow-[0_0_40px_-10px_rgba(13,148,136,0.5)] disabled:opacity-80"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-violet-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient-x" />
                                    <div className="relative flex items-center justify-center gap-2 text-white font-medium text-sm tracking-wide">
                                        {isThinking ? (
                                            <>
                                                <span className="text-teal-300">Resonating</span>
                                                <span className="flex gap-0.5">
                                                    <span className="w-1 h-1 bg-white rounded-full animate-bounce delay-0" />
                                                    <span className="w-1 h-1 bg-white rounded-full animate-bounce delay-100" />
                                                    <span className="w-1 h-1 bg-white rounded-full animate-bounce delay-200" />
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Initialize Session</span>
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </div>
                                </button>
                            </form>

                            <div className="mt-8 flex items-center justify-between text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                                <Link href="/signup" className="hover:text-teal-600 transition-colors flex items-center gap-1 group">
                                    Forge New Identity <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                                <span className="flex items-center gap-1.5 cursor-help" title="System Status: Optimal">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    System Online
                                </span>
                            </div>
                        </GlassPanel>
                    </motion.div>
                </AnimatePresence>

                {/* Self-Healing Logs in the Depths */}
                <SelfHealingLog />
            </div>
        </TheDepthsV2>
    );
}
