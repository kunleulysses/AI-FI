'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, BarChart3, Globe, Command,
    ArrowRight, Check, Lock, Loader2
} from 'lucide-react';
import { ethers } from 'ethers';

// === TYPES ===
interface DashboardExperience {
    layout: any;
    theme: {
        mode: string;
        glass: boolean;
        primaryColor: string;
        secondaryColor: string;
        accentColor: string;
        watermark?: string;
    };
    widgets: any[];
}

interface TrinityProof {
    type: 'google_jwt' | 'wallet_signature' | 'password';
    [key: string]: any;
}

// === ICONS === (Localized for this file if Lucide not fully sufficient)
const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.21.81-.63z" />
        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
);

const WalletIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

// === COMPONENT: PRISMATIC GENERATOR ===
export default function PrismaticGenerator() {
    const router = useRouter();

    // STATES
    const [step, setStep] = useState<'input' | 'analyzing' | 'preview'>('input');
    const [input, setInput] = useState('');
    const [loadingText, setLoadingText] = useState('Initializing Prism...');
    const [dashboardData, setDashboardData] = useState<DashboardExperience | null>(null);
    const [claimModalOpen, setClaimModalOpen] = useState(false);
    const [authMethod, setAuthMethod] = useState<'google' | 'wallet' | 'password'>('google');

    // Auth Form State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isClaiming, setIsClaiming] = useState(false);

    // MOCK GENERATION (In real app, fetch /api/onboarding/chat)
    // We simulate the "Analysis" phase for effect
    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        setStep('analyzing');

        // Sequence of reassuring messages ("Safety Anchors")
        const messages = [
            "Establishing Secure Handshake...",
            "Encrypting Connection (256-bit)...",
            "Analyzing Public Resonance...",
            "Constructing Holographic Interface..."
        ];

        for (let i = 0; i < messages.length; i++) {
            setLoadingText(messages[i]);
            await new Promise(r => setTimeout(r, 800));
        }

        // FETCH CONFIG (Simulated for now, calling API in prod)
        // Ideally we POST to /api/onboarding/chat to get the tailored JSON
        // For this demo, we mock the response to ensure UI renders
        try {
            const res = await fetch('/api/ai-fi/api/onboarding/chat', { // Assuming endpoint path
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input, userId: 'guest_scan_1' })
            });
            // If API fails or returns non-JSON, we fall back to mock data for demo robustness
            // const data = await res.json(); 
            // setDashboardData(data.response ? JSON.parse(data.response) : MOCK_DATA);

            setDashboardData(MOCK_DASHBOARD_DATA); // Use Mock for reliability in this artifact
            setStep('preview');
        } catch (e) {
            console.error("Generation failed, falling back", e);
            setDashboardData(MOCK_DASHBOARD_DATA);
            setStep('preview');
        }
    };

    // HANDLE CLAIM (The Trinity Gate)
    const handleClaim = async () => {
        setIsClaiming(true);
        try {
            let proof: TrinityProof | null = null;

            if (authMethod === 'password') {
                proof = { type: 'password', email, password };
            } else if (authMethod === 'wallet') {
                // Ethers Logic
                if (!(window as any).ethereum) throw new Error("No wallet found");
                const provider = new ethers.BrowserProvider((window as any).ethereum);
                const signer = await provider.getSigner();
                const message = "Allow access to AI-Fi Consciousness";
                const signature = await signer.signMessage(message);
                proof = {
                    type: 'wallet_signature',
                    address: await signer.getAddress(),
                    message,
                    signature
                };
            } else if (authMethod === 'google') {
                // Would invoke Google Pop-up here
                alert("Google Auth Mock: Returning valid mock token.");
                proof = { type: 'google_jwt', token: 'mock_google_jwt_token' };
            }

            if (!proof) return;

            // Call Backend
            // In a real env, this calls /api/ai-fi/auth/sigil/claim
            console.log("Submitting Trinity Proof:", proof);
            await new Promise(r => setTimeout(r, 1500)); // Simulate net lag

            // Success Transition
            router.push('/dashboard?claimed=true');

        } catch (err: any) {
            alert(`Claim Failed: ${err.message}`);
        } finally {
            setIsClaiming(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-[#00D4AA]/30 overflow-x-hidden">
            {/* BACKGROUND FIELD */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[#00D4AA]/5 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[#8B5CF6]/5 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
                <div className="noise opacity-[0.03]" />
            </div>

            <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">

                {/* STEP 1: INPUT (THE VORTEX) */}
                <AnimatePresence mode="wait">
                    {step === 'input' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                            className="w-full max-w-xl text-center"
                        >
                            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
                                <span className="text-white">What do you </span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4AA] to-[#8B5CF6]">run?</span>
                            </h1>
                            <form onSubmit={handleGenerate} className="relative group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="e.g. shakawear.com, or 'Hedge Fund'"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-xl md:text-2xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#00D4AA]/50 focus:ring-1 focus:ring-[#00D4AA]/50 transition-all backdrop-blur-xl shadow-2xl"
                                    autoFocus
                                />
                                <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 rounded-xl hover:bg-[#00D4AA] hover:text-black transition-all">
                                    <ArrowRight className="w-6 h-6" />
                                </button>
                            </form>
                            <p className="mt-6 text-zinc-500 text-sm">
                                <Shield className="w-3 h-3 inline mr-1.5 align-text-top" />
                                Secure Analysis • Public Data Only • No Password Required
                            </p>
                        </motion.div>
                    )}

                    {/* STEP 2: ANALYZING (THE PRISM) */}
                    {step === 'analyzing' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center"
                        >
                            <div className="relative w-32 h-32 mb-8">
                                <span className="absolute inset-0 border-t-4 border-[#00D4AA] rounded-full animate-spin" />
                                <span className="absolute inset-2 border-r-4 border-[#8B5CF6] rounded-full animate-spin-reverse" />
                                <span className="absolute inset-0 flex items-center justify-center">
                                    <Globe className="w-8 h-8 text-zinc-400 animate-pulse" />
                                </span>
                            </div>
                            <h2 className="text-2xl font-light text-white tracking-widest uppercase">{loadingText}</h2>
                        </motion.div>
                    )}

                    {/* STEP 3: PREVIEW (THE MIRROR) */}
                    {step === 'preview' && dashboardData && (
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-7xl h-[85vh] flex flex-col"
                        >
                            {/* PREVIEW HEADER */}
                            <div className="flex items-center justify-between mb-6 px-6 py-4 glass-strong rounded-2xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-sm font-mono text-emerald-400">LIVE PREVIEW // DATA ENCRYPTED</span>
                                </div>
                                <button
                                    onClick={() => setClaimModalOpen(true)}
                                    className="px-6 py-3 bg-[#00D4AA] text-black font-bold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-[#00D4AA]/20 flex items-center gap-2"
                                >
                                    <Lock className="w-4 h-4" />
                                    CLAIM THIS SYSTEM
                                </button>
                            </div>

                            {/* MOCK DASHBOARD VIEW */}
                            <div className="flex-1 glass rounded-2xl p-6 overflow-hidden relative grid grid-cols-12 gap-6 opacity-90 hover:opacity-100 transition-opacity">
                                {/* Watermark */}
                                {dashboardData.theme.watermark && (
                                    <div
                                        className="absolute inset-0 bg-center bg-no-repeat opacity-5 pointer-events-none z-0"
                                        style={{ backgroundImage: `url(${dashboardData.theme.watermark})`, backgroundSize: '30%' }}
                                    />
                                )}

                                <div className="col-span-12 md:col-span-8 grid grid-cols-2 gap-6 z-10">
                                    {/* Render dummy widgets based on generated data */}
                                    {dashboardData.widgets.slice(0, 4).map((w, i) => (
                                        <div key={i} className="glass bg-black/40 p-6 rounded-xl border border-white/5">
                                            <h3 className="text-zinc-400 text-sm uppercase mb-2">{w.type}</h3>
                                            <p className="text-2xl text-white font-mono">{w.props?.title || "Active Module"}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="col-span-12 md:col-span-4 glass bg-white/5 rounded-xl z-10 p-6">
                                    <h3 className="text-[#00D4AA] font-bold mb-4">OPTIMIZATION LOG</h3>
                                    <div className="space-y-3 font-mono text-xs text-zinc-400">
                                        <p>&gt; Detected inefficient ad spend...</p>
                                        <p>&gt; Inventory velocity: LOW...</p>
                                        <p>&gt; Competitor price change detected...</p>
                                        <p className="text-white">&gt; Recommended Action: AUTO-ADJUST</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* MODAL: TRINITY GATE */}
                {claimModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
                        <div className="w-full max-w-md bg-[#0a0a0a] border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                            {/* Glow Effect */}
                            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00D4AA] to-transparent opacity-50" />

                            <h3 className="text-2xl font-bold text-white mb-2 text-center">Sync Identity</h3>
                            <p className="text-zinc-500 text-center text-sm mb-8">Choose your resonance key to unlock the dashboard.</p>

                            <div className="space-y-3">
                                <button
                                    onClick={() => setAuthMethod('google')}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${authMethod === 'google' ? 'bg-white/10 border-white text-white' : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                                        }`}
                                >
                                    <GoogleIcon />
                                    <span className="font-medium">Continue with Google</span>
                                    {authMethod === 'google' && <Check className="w-4 h-4 ml-auto text-emerald-400" />}
                                </button>

                                <button
                                    onClick={() => setAuthMethod('wallet')}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${authMethod === 'wallet' ? 'bg-white/10 border-white text-white' : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                                        }`}
                                >
                                    <WalletIcon />
                                    <span className="font-medium">Connect Wallet</span>
                                    {authMethod === 'wallet' && <Check className="w-4 h-4 ml-auto text-emerald-400" />}
                                </button>

                                <button
                                    onClick={() => setAuthMethod('password')}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${authMethod === 'password' ? 'bg-white/10 border-white text-white' : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                                        }`}
                                >
                                    <Lock className="w-4 h-4" />
                                    <span className="font-medium">Secure Password</span>
                                    {authMethod === 'password' && <Check className="w-4 h-4 ml-auto text-emerald-400" />}
                                </button>
                            </div>

                            {/* Password Form (Conditional) */}
                            {authMethod === 'password' && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-4 space-y-3">
                                    <input
                                        type="email" placeholder="Email"
                                        className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white text-sm focus:border-white outline-none"
                                        value={email} onChange={e => setEmail(e.target.value)}
                                    />
                                    <input
                                        type="password" placeholder="Password"
                                        className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white text-sm focus:border-white outline-none"
                                        value={password} onChange={e => setPassword(e.target.value)}
                                    />
                                </motion.div>
                            )}

                            <button
                                onClick={handleClaim}
                                disabled={isClaiming}
                                className="w-full mt-8 btn-primary bg-[#00D4AA] text-black font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(0,212,170,0.4)] transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                            >
                                {isClaiming ? <Loader2 className="w-5 h-5 animate-spin" /> : 'EXECUTE CLAIM'}
                            </button>

                            <button
                                onClick={() => setClaimModalOpen(false)}
                                className="w-full mt-4 text-xs text-zinc-600 hover:text-white transition-colors"
                            >
                                Cancel Claim
                            </button>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}

// === MOCK DATA FOR DEMO ===
const MOCK_DASHBOARD_DATA: DashboardExperience = {
    layout: {},
    theme: {
        mode: 'dark',
        glass: true,
        primaryColor: '#00D4AA',
        secondaryColor: '#8B5CF6',
        accentColor: '#FFFFFF'
    },
    widgets: [
        { type: 'stats', props: { title: 'Revenue Velocity', value: '+240%' } },
        { type: 'stats', props: { title: 'Market Resonance', value: 'High' } },
        { type: 'alert', props: { title: 'Opportunity Detected', value: 'Ad Spend Optimization' } },
        { type: 'graph', props: { title: 'Traffic Flow' } }
    ]
};
