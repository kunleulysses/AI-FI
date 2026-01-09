'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import MagneticParticleField from '@/components/autonomous/MagneticParticleField';
import ConsciousnessStreamBackground from '@/components/autonomous/ConsciousnessStreamBackground';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 2,
                y: (e.clientY / window.innerHeight - 0.5) * 2,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-[#FAFAFA] text-slate-900 selection:bg-cyan-500/30 font-sans overflow-hidden relative">
            {/* Atmospheric Texture (Phase 8) */}
            <div className="atmospheric-grain" />

            {/* Dynamic Background (Liquid Intelligence) - Layer 3 (Deepest) */}
            <div
                className="absolute inset-0 transition-transform duration-700 ease-out"
                style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }}
            >
                <ConsciousnessStreamBackground />
            </div>

            {/* Layer 2 (Middle) */}
            <div
                className="absolute inset-0 transition-transform duration-500 ease-out"
                style={{ transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)` }}
            >
                <MagneticParticleField />
            </div>

            {/* Layer 1 (Ambient Blobs) */}
            <div
                className="fixed inset-0 z-0 pointer-events-none transition-transform duration-300 ease-out"
                style={{ transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -60}px)` }}
            >
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-100/40 rounded-full blur-[120px] animate-pulse-slow mix-blend-multiply" />
                {/* Brand Accent Blob (#00D4AA) */}
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#00D4AA]/10 rounded-full blur-[120px] animate-pulse-slow delay-1000 mix-blend-multiply" />
            </div>

            {/* Glass Sidebar (Scientific Frost) - Cascading Entrance */}
            <aside className="fixed left-0 top-0 h-full w-20 md:w-64 z-40 flex flex-col border-r border-slate-200 bg-white/60 backdrop-blur-xl transition-all duration-300 animate-crystallize" style={{ animationDelay: '0.1s' }}>
                <div className="p-6 flex items-center justify-center md:justify-start gap-3 border-b border-slate-200/50">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00D4AA] to-purple-500 shadow-[0_0_15px_rgba(0,212,170,0.3)]" />
                    <span className="hidden md:block font-bold text-xl tracking-tight text-slate-900">
                        AI-Fi
                    </span>
                </div>

                <nav className="flex-1 py-8 flex flex-col gap-2 px-3">
                    {[
                        { label: 'Overview', href: '/dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
                        { label: 'Intelligence', href: '/dashboard/intelligence', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                        { label: 'Memory', href: '/dashboard/memory', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
                    ].map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <svg className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                            </svg>
                            <span className="hidden md:block font-medium text-slate-500 group-hover:text-slate-900 transition-colors">
                                {item.label}
                            </span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-200/50">
                    <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-100/50 border border-slate-200/50">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="hidden md:block text-xs font-mono text-slate-500">
                            CORTEX ACTIVE
                        </span>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="md:ml-64 min-h-screen relative z-10 flex flex-col">
                {/* Top Navigation / Header - Cascading Entrance */}
                <header className="h-16 border-b border-slate-200/50 bg-white/40 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6 animate-crystallize" style={{ animationDelay: '0.3s' }}>
                    <div className="text-sm text-slate-500 breadcrumbs">
                        Dashboard <span className="mx-2 text-slate-300">/</span> <span className="text-slate-900 font-medium">Overview</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                            <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                    </div>
                </header>

                {/* Canvas */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto w-full max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
