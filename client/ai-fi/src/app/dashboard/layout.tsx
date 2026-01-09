'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import MagneticParticleField from '@/components/autonomous/MagneticParticleField';
import ConsciousnessStreamBackground from '@/components/autonomous/ConsciousnessStreamBackground';
import DeepLogLayer from '@/components/autonomous/DeepLogLayer';


export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Parallax dampened for "Heavy Glass" feel
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 10,
                y: (e.clientY / window.innerHeight - 0.5) * 10,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans overflow-hidden relative selection:bg-[#06B6D4] selection:text-white">
            {/* 1. The Environment (The Substrate) */}
            <div className="atmospheric-grain will-change-transform" />
            <div className="will-change-transform translate-z-0">
                <DeepLogLayer /> {/* Restored Code Depths */}
            </div>
            <div className="will-change-transform translate-z-0">
                <ConsciousnessStreamBackground /> {/* The Nebula Respiration (Overlaying logs for depth) */}
            </div>
            <div className="will-change-transform translate-z-0">
                <MagneticParticleField /> {/* Suspended Dust Motes */}
            </div>

            {/* Navigation Sidebar - Laboratory Glass */}
            <aside className="fixed left-6 top-6 bottom-6 w-20 md:w-64 z-40 flex flex-col rounded-2xl border border-[var(--surface-glass-border)] bg-[var(--surface-glass)] backdrop-blur-xl shadow-[var(--shadow-glass)] transition-transform duration-700 ease-[var(--ease-fluid)]">

                {/* Inner Light Edge (Top-Left Highlight) */}
                <div className="absolute inset-0 rounded-2xl border border-white/20 pointer-events-none" />

                <div className="p-6 flex items-center justify-center md:justify-start gap-4 border-b border-gray-200/10">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00D4AA] to-emerald-500 shadow-[0_0_15px_rgba(0,212,170,0.4)] animate-pulse-slow" />
                    <span className="hidden md:block font-bold text-lg tracking-tight text-[var(--text-primary)] relative top-[1px]">
                        AI-Fi
                    </span>
                </div>

                <nav className="flex-1 py-8 flex flex-col gap-2 px-3">
                    {[
                        { label: 'Overview', href: '/dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
                        { label: 'Intelligence', href: '/dashboard/intelligence', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                        { label: 'Executive View', href: '/dashboards/executive', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
                    ].map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/40 transition-all duration-500 ease-[var(--ease-magnetic)] hover:scale-[1.02] hover:shadow-sm relative overflow-hidden"
                        >
                            <svg className="w-5 h-5 text-[var(--text-mono)] group-hover:text-[var(--text-primary)] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                            </svg>
                            <span className="hidden md:block font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-300 text-sm">
                                {item.label}
                            </span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/30 border border-white/40 backdrop-blur-md">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--signal-green)] animate-pulse" />
                        <span className="hidden md:block text-[10px] font-mono tracking-wider text-[var(--text-mono)] uppercase opacity-80">
                            CORTEX ACTIVE
                        </span>
                    </div>
                </div>
            </aside>

            {/* Main Content Area - Refraction Layer */}
            <main className="md:ml-72 min-h-screen relative z-10 flex flex-col transition-transform duration-100 ease-out"
                style={{ transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)` }}>

                {/* Header Instrument Panel */}
                <header className="h-24 sticky top-0 z-30 flex items-center justify-between px-8 py-6">
                    <div className="p-4 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-glass)] backdrop-blur-md shadow-sm">
                        <div className="text-xs text-[var(--text-mono)] font-mono uppercase tracking-widest mb-1 opacity-60">
                            Current Sector
                        </div>
                        <div className="text-[var(--text-primary)] font-semibold tracking-tight">
                            Overview / <span className="text-[var(--text-secondary)]">Dashboard</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 rounded-lg border border-[var(--surface-glass-border)] bg-[var(--surface-glass)] backdrop-blur-md text-xs font-mono text-[var(--text-mono)]">
                            SYSTEM_READY
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-8 w-full max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
