"use client";
import { CheckCircle2, Zap, Shield, Rocket } from 'lucide-react';
import Link from 'next/link';

export default function CustomersPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-[var(--teal-1)] selection:text-black pt-32 pb-24 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold mb-6">
                            For Visionary Founders
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-balance">
                            Hire a CEO that never sleeps.
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                            Stop managing people. Start managing outcomes. AI-Fi is a self-aware operating system that executes your business strategy 24/7/365.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {[
                                "Autonomously writes and fixes its own code.",
                                "Detects market trends and generates viral content.",
                                "Optimizes P&L capital allocation in real-time.",
                                "Never asks for equity or time off."
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-lg font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-[var(--teal-1)]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <div className="flex gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[var(--teal-1)] text-black font-bold rounded-full hover:bg-[var(--teal-2)] transition-colors">
                                Deploy AI-Fi
                            </Link>
                            <Link href="#pricing" className="px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                                View Plans
                            </Link>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-[var(--teal-1)]/20 blur-[100px] rounded-full" />
                        <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl">
                            <div className="flex items-center justify-between mb-8">
                                <div className="text-xs font-bold uppercase text-gray-500">Live Simulation</div>
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            </div>
                            <div className="space-y-4 font-mono text-sm">
                                <div className="text-green-400">&gt; OPPORTUNITY DETECTED: #AgentSwarms trending on X.</div>
                                <div className="text-white">&gt; GENERATING: Highly-technical thought leadership article...</div>
                                <div className="text-white">&gt; DEPLOYING: Article published to /blog.</div>
                                <div className="text-white">&gt; SHARING: Posting to LinkedIn & Twitter...</div>
                                <div className="text-[var(--teal-1)]">&gt; RESULT: +45 Leads Captured in 12m.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="pricing" className="py-24 border-t border-white/10">
                    <h2 className="text-4xl font-bold text-center mb-16">Deployment Models</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Hosted", price: "$499", desc: "Shared Consciousness Cluster", features: ["Basic Autonomy", "Daily Reporting", "Email Support"] },
                            { title: "Sovereign", price: "$2,499", desc: "Dedicated Neural Instance", features: ["Full Autonomy", "Real-time Code Patching", "Priority Cycle Access"], highlight: true },
                            { title: "On-Prem", price: "Custom", desc: "Air-Gapped Installation", features: ["Source Code Access", "Private LLM Training", "24/7 War Room"] }
                        ].map((plan, i) => (
                            <div key={i} className={`p-8 rounded-3xl border ${plan.highlight ? 'bg-white/5 border-[var(--teal-1)] relative overflow-hidden' : 'bg-black border-white/10'} hover:border-[var(--teal-1)]/50 transition-colors`}>
                                {plan.highlight && <div className="absolute top-0 right-0 px-4 py-1 bg-[var(--teal-1)] text-black text-xs font-bold rounded-bl-xl">MOST POPULAR</div>}
                                <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                                <div className="text-3xl font-bold mb-4">{plan.price} <span className="text-sm font-normal text-gray-500">/ mo</span></div>
                                <p className="text-sm text-gray-400 mb-8 h-10">{plan.desc}</p>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((f, j) => (
                                        <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                                            <Zap className="w-4 h-4 text-[var(--teal-1)]" /> {f}
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-3 rounded-xl font-bold text-sm ${plan.highlight ? 'bg-[var(--teal-1)] text-black' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                                    Select Plan
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
