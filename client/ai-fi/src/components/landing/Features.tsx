import React from 'react';
import { Search, BarChart3, Code } from 'lucide-react';

export const Features = () => (
    <section id="capabilities" className="py-20 md:py-40 px-6 max-w-7xl mx-auto border-t border-slate-100 bg-white">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
            <div className="group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-slate-900/20 group-hover:scale-110 transition-transform duration-300">
                    <Search className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-landing-text-main group-hover:text-teal-600 transition-colors">Autonomous Marketing</h3>
                <p className="text-landing-text-sub leading-relaxed font-medium">AI-Fi scans cultural trends, generates memes, writes SEO pillar content, and posts across all channels 24/7 without human oversight.</p>
            </div>
            <div className="group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-teal-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-landing-text-main group-hover:text-teal-600 transition-colors">Causal Finance</h3>
                <p className="text-landing-text-sub leading-relaxed font-medium">It doesn't just track data—it understands cause and effect. It auto-exits flat positions and reallocates capital to growth automatically.</p>
            </div>
            <div className="group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-slate-200 text-slate-900 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-slate-200/20 group-hover:scale-110 transition-transform duration-300">
                    <Code className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-landing-text-main group-hover:text-teal-600 transition-colors">Self-Healing Code</h3>
                <p className="text-landing-text-sub leading-relaxed font-medium">The system builds its own tools. It writes patches for its own bugs and deploys performance optimizations while monitoring its own heartbeat.</p>
            </div>
        </div>
    </section>
);
