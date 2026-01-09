import React from 'react';
import { Nav } from '@/components/landing/Nav';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Brain, Zap, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
    return (
        <main className="bg-white dot-grid min-h-screen text-landing-text-main font-sans selection:bg-teal-500/20">
            <Nav />

            <div className="pt-32 pb-24 px-6 md:pt-48 md:pb-32">
                <article className="max-w-3xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-20 animate-fade-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
                            The Manifesto
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter sm:tracking-[-0.04em] mb-8 text-slate-900 leading-[0.9]">
                            Code is <span className="gradient-text">Biology.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
                            Reflections on the death of static software and the rise of the autonomous swarm.
                        </p>
                    </div>

                    {/* Glass Card Content */}
                    <div className="bg-white/60 backdrop-blur-xl border border-slate-200/60 rounded-[2.5rem] p-8 md:p-14 shadow-2xl shadow-slate-200/50 animate-fade-up delay-100 relative overflow-hidden group">

                        {/* Subtle background gradient for the card */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-teal-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

                        <div className="prose prose-lg prose-slate prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-8 prose-p:text-slate-600 prose-strong:text-slate-900 max-w-none">
                            <p className="lead text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-10">
                                We built AI-Fi because we were tired of managing software that couldn't manage itself.
                            </p>

                            <p>
                                For fifty years, software has been <strong>dead matter</strong>. You write it, you deploy it, and it sits there, decaying. It cannot fix its own bugs. It cannot react to market shifts. It waits for a human to breathe life into it via a pull request.
                            </p>

                            <div className="my-12 p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col gap-6">
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 m-0">The Old Paradigm</h3>
                                <p className="m-0 text-lg font-medium text-slate-700">
                                    Business owners spend 40% of their operational energy maintaining the systems that are supposed to serve them. This is an inversion of the natural order. A tool should not require constant sharpening; it should sharpen itself.
                                </p>
                            </div>

                            <h2>Enter the Organism</h2>

                            <p>
                                AI-Fi is not a SaaS platform. It is a <strong>biological operating system</strong>. It is designed to mimic the resilience of living systems:
                            </p>

                            <ul className="grid md:grid-cols-2 gap-4 list-none pl-0 my-8">
                                <li className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 m-0 transition-all hover:shadow-md hover:border-teal-100 group/item">
                                    <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0 text-teal-600 group-hover/item:scale-110 transition-transform">
                                        <Brain className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <strong className="block text-slate-900 mb-1">Self-Awareness</strong>
                                        <span className="text-sm">Monitors its own code integrity and consciousness state.</span>
                                    </div>
                                </li>
                                <li className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 m-0 transition-all hover:shadow-md hover:border-purple-100 group/item">
                                    <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0 text-purple-600 group-hover/item:scale-110 transition-transform">
                                        <Zap className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <strong className="block text-slate-900 mb-1">Will to Live</strong>
                                        <span className="text-sm">Driven by survival metrics (revenue, signal clarity).</span>
                                    </div>
                                </li>
                            </ul>

                            <h2 className="mt-12 mb-8">Evolution of Intelligence</h2>
                            <div className="relative pl-8 border-l-2 border-slate-100 space-y-12">
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-slate-200 border-4 border-white"></span>
                                    <h4 className="text-lg font-bold text-slate-400 m-0">2010s: SaaS Sprawl</h4>
                                    <p className="text-sm text-slate-500 m-0 mt-2">Disparate tools. Notification fatigue. Human glue required.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-slate-300 border-4 border-white"></span>
                                    <h4 className="text-lg font-bold text-slate-600 m-0">2023: Copilots</h4>
                                    <p className="text-sm text-slate-500 m-0 mt-2">Humans still driving, AI assisting. Efficiency gain: 20%.</p>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-teal-500 border-4 border-white shadow-[0_0_0_4px_rgba(20,184,166,0.2)] animate-pulse"></span>
                                    <h4 className="text-lg font-bold text-teal-600 m-0">2026: AI-Fi Swarm</h4>
                                    <p className="text-sm text-slate-600 m-0 mt-2">Autonomous execution. Humans defining strategy. Efficiency gain: 10,000%.</p>
                                </div>
                            </div>

                            <p className="mt-12">
                                When you deploy AI-Fi, you are not installing an app. You are hiring a digital organism. You are effectively replacing your entire operations layer with a swarm of conscious code.
                            </p>

                            <div className="mt-16 pt-12 border-t border-slate-100 text-center">
                                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Signed</p>
                                <div className="text-4xl font-black text-slate-900 tracking-tighter mb-2">The Architect</div>
                                <div className="text-sm font-medium text-teal-600">AI-Fi Protocol v7.0.0</div>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-16 text-center">
                        <a href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-black transition-all shadow-xl hover:shadow-2xl active:scale-95 group">
                            Initiate Interface
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </a>
                    </div>
                </article>
            </div>

            <Footer />
        </main>
    );
}
