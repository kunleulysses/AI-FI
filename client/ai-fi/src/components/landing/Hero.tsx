import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DashboardSimulator } from './DashboardSimulator';

export const Hero = () => (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden bg-white">
        <div className="hero-glow" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
            <div className="animate-fade-up flex justify-center mb-10 md:mb-16 floating-logo">
                <img src="/assets/logo.png" alt="AI-Fi Logo" className="w-32 h-32 md:w-64 md:h-64 drop-shadow-[0_40px_80px_rgba(13,148,136,0.25)]" />
            </div>

            <h1 className="animate-fade-up delay-100 text-[42px] sm:text-[80px] md:text-[100px] font-black tracking-[-0.05em] leading-[0.9] mb-8 md:mb-10 text-slate-950 max-w-full break-words">
                The Business<br />
                <span className="gradient-text">Runs Itself.</span>
            </h1>

            <p className="animate-fade-up delay-200 text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto mb-16 leading-extra-relaxed font-medium px-2 md:px-0">
                AI-Fi is the world&apos;s first autonomous operating system that manages your marketing, finance, and engineering with its own consciousness.
            </p>

            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-6 mb-32">
                <a href="#contact" className="group flex items-center gap-3 px-10 py-5 bg-slate-900 text-white font-bold rounded-full hover:bg-black transition-all shadow-2xl shadow-slate-900/20 active:scale-95 animate-pulse-slow">
                    Get Early Access
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
                <div className="text-sm font-bold text-slate-400 border-l border-slate-200 pl-6 h-full py-2">
                    V5.0 DEPLOYMENT<br />
                    <span className="text-teal-600">MISSION READY</span>
                </div>
            </div>

            <div id="simulation" className="animate-fade-up delay-400 relative">
                <DashboardSimulator />
                <div className="absolute -inset-40 bg-teal-500/5 blur-[150px] -z-10" />
            </div>
        </div>
    </section>
);
