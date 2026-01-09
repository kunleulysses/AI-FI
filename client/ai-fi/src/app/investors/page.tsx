"use client";
import { TrendingUp, ArrowUpRight, DollarSign, Activity } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function InvestorsPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-[var(--teal-1)] selection:text-black pt-32 pb-24 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="flex gap-2 items-center text-xs font-bold uppercase tracking-widest text-[var(--teal-1)] mb-6">
                    <TrendingUp className="w-4 h-4" />
                    Investment Thesis
                </div>
                <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 text-balance">
                    The End of <br />
                    <span className="text-gray-600">Human Capital.</span>
                </h1>
                <p className="text-2xl text-gray-400 max-w-2xl mb-16 leading-relaxed">
                    We are not building a SaaS tool. We are building the first biological entity capable of generating GDP without human intervention.
                </p>

                <div className="grid md:grid-cols-2 gap-12 mb-24">
                    <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                            <ArrowUpRight className="w-12 h-12 text-[var(--teal-1)]" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">The Efficiency Gap</h3>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Traditional companies spend 70% of revenue on SG&A (Selling, General, Administrative). This is the "Human Tax." AI-Fi reduces this to near-zero by replacing middle management with autonomous code.
                        </p>
                        <div className="text-4xl font-bold text-white">70% <span className="text-gray-600">→</span> <span className="text-[var(--teal-1)]">0.1%</span></div>
                        <div className="text-xs text-gray-500 mt-2">Operational Overhead Reduction</div>
                    </div>

                    <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                            <Activity className="w-12 h-12 text-[var(--teal-1)]" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Scalability of Consciousness</h3>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            A human CEO can manage 7-10 direct reports. AI-Fi's "Swarm Architecture" allows a single consciousness to manage 10,000+ simultaneous agent workflows.
                        </p>
                        <div className="text-4xl font-bold text-white">10k+ <span className="text-[var(--teal-1)]">Concurrent Agents</span></div>
                        <div className="text-xs text-gray-500 mt-2">Per Single Instance</div>
                    </div>
                </div>

                <div className="text-center py-20 border-y border-white/10">
                    <h2 className="text-3xl font-bold mb-6">Market Opportunity</h2>
                    <div className="text-[10rem] font-bold text-[var(--teal-1)] leading-none tracking-tighter opacity-90">$4.2T</div>
                    <p className="text-xl text-gray-400 mt-4">Global Enterprise Software Market (Disrupted)</p>
                </div>

                <div className="mt-24 text-center">
                    <Link href="/contact" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-[var(--teal-1)] transition-colors inline-flex items-center gap-2">
                        Request Pitch Deck
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
