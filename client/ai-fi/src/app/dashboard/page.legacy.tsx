'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// === SVG FILTERS (MASTERPIECE AESTHETICS) ===
const SVGFilters = () => (
    <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true" focusable="false">
        <defs>
            <filter id="liquid-filter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" result="goo" />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
            <filter id="displacement-filter">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" result="noise" seed="2" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="35" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="noise-filter">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.07" />
                </feComponentTransfer>
            </filter>
            {/* Living Metal Refraction */}
            <filter id="living-metal">
                <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="5" result="noise" />
                <feDiffuseLighting in="noise" lightingColor="#00D4AA" surfaceScale="5">
                    <feDistantLight azimuth="45" elevation="60" />
                </feDiffuseLighting>
                <feComposite in="SourceGraphic" operator="arithmetic" k1="0.5" k2="0.5" k3="0.5" />
            </filter>
        </defs>
    </svg>
);

// === ICONS ===
const Icons = {
    Logo: () => (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <defs>
                <linearGradient id="logo-prism" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="#0F172A" />
                    <stop offset="1" stopColor="#334155" />
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <circle cx="16" cy="16" r="15" stroke="url(#logo-prism)" strokeWidth="1.5" className="opacity-20" />
            <circle cx="16" cy="16" r="6" fill="url(#logo-prism)" filter="url(#glow)" />
        </svg>
    ),
    Arrow: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>,
    Check: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>,
    Play: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>,
    Zap: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
    Shield: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    Cpu: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" /></svg>,
    Activity: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
    TrendingUp: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 6l-9.5 9.5-5-5L1 18" /><path d="M17 6h6v6" /></svg>,
    Users: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>,
    Mail: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 6L2 7" /></svg>,
    Lock: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>,
    Star: ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
};

// === SOVEREIGN NODE NETWORK (SVG GRAPH) ===
const SovereignNodeNetwork = () => {
    const [nodes, setNodes] = useState<{ x: number; y: number; active: boolean; pulse: boolean }[]>([]);

    useEffect(() => {
        const newNodes = Array.from({ length: 15 }).map(() => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            active: Math.random() > 0.4,
            pulse: false
        }));
        setNodes(newNodes);

        const interval = setInterval(() => {
            setNodes(prev => {
                const updated = [...prev];
                const activeIndex = Math.floor(Math.random() * updated.length);
                updated[activeIndex].pulse = true;
                setTimeout(() => {
                    updated[activeIndex].pulse = false;
                }, 1000);
                return updated.map(node => ({
                    ...node,
                    active: Math.random() > 0.6
                }));
            });
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                    <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00D4AA" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#00D4AA" stopOpacity="0" />
                    </radialGradient>
                </defs>
                {nodes.map((node, i) => (
                    <React.Fragment key={i}>
                        {nodes.slice(i + 1).map((other, j) => {
                            const dist = Math.hypot(node.x - other.x, node.y - other.y);
                            if (dist < 25) {
                                return (
                                    <line
                                        key={j}
                                        x1={node.x} y1={node.y}
                                        x2={other.x} y2={other.y}
                                        stroke={node.active && other.active ? "#00D4AA" : "#CBD5E1"}
                                        strokeWidth={node.pulse || other.pulse ? "0.3" : "0.08"}
                                        className="transition-all duration-1000 ease-hydraulic"
                                        style={{ opacity: node.active && other.active ? 1 : 0.15 }}
                                    />
                                );
                            }
                            return null;
                        })}
                        <circle
                            cx={node.x} cy={node.y} r={node.pulse ? "1.2" : "0.4"}
                            fill={node.active ? "#00D4AA" : "#94A3B8"}
                            className="transition-all duration-700 ease-tactile"
                        >
                            {node.pulse && <animate attributeName="r" values="0.4;2.5;0.4" dur="1s" repeatCount="1" />}
                        </circle>
                        {node.pulse && (
                            <circle
                                cx={node.x} cy={node.y} r="4"
                                fill="url(#node-glow)"
                                className="animate-ping opacity-40"
                            />
                        )}
                    </React.Fragment>
                ))}
            </svg>
        </div>
    );
};

// === ANIMATED COUNTER ===
const AnimatedCounter = ({ end, suffix = '' }: { end: number; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                let start = 0;
                const step = end / 125;
                const timer = setInterval(() => {
                    start += step;
                    if (start >= end) {
                        setCount(end);
                        clearInterval(timer);
                    } else {
                        setCount(Math.floor(start));
                    }
                }, 16);
                observer.disconnect();
            }
        }, { threshold: 0.5 });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

// === NAVIGATION ===
const Nav = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const navLinks = [
        { label: 'Features', href: '#product' },
        { label: 'How It Works', href: '#demo' },
        { label: 'Pricing', href: '/contact' },
        { label: 'About', href: '/about' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ease-hydraulic ${scrolled ? 'py-3' : 'py-8'}`}>
            <div className="max-w-[1600px] mx-auto px-8">
                <div className={`glass-steel rounded-[40px] px-12 py-5 flex items-center justify-between transition-all duration-1000 ease-hydraulic relative ${scrolled ? 'shadow-[0_50px_100px_-25px_rgba(0,0,0,0.12)] bg-white/95 border-white/80' : 'bg-white/70 border-white/60'}`}>

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-4 relative z-50 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-[#00D4AA]/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="filter-displacement group-hover:scale-110 transition-transform duration-700 ease-hydraulic">
                                <Icons.Logo />
                            </div>
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-[#00D4AA] transition-colors duration-500">AI-Fi</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-12">
                        {navLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.href}
                                className="relative text-[11px] font-black uppercase tracking-[0.5em] text-slate-500 hover:text-slate-900 transition-all duration-500 group py-2"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00D4AA] group-hover:w-full transition-all duration-500 ease-hydraulic" />
                            </a>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-5">
                        <Link href="/contact" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-slate-900 transition-colors px-6 py-3">
                            Contact
                        </Link>
                        <a href="mailto:access@aifi.systems" className="group relative glass-steel px-10 py-4 bg-slate-900 border-none rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_40px_80px_-20px_rgba(0,212,170,0.4)]">
                            <span className="relative z-10 text-white font-black uppercase tracking-[0.5em] text-[10px]">Get Started</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-hydraulic" />
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden relative z-50 p-3 rounded-2xl hover:bg-slate-100 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <div className="w-7 h-7 flex flex-col justify-center gap-1.5">
                            <div className={`h-[2px] w-full bg-slate-900 transition-all duration-500 ease-hydraulic ${mobileMenuOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
                            <div className={`h-[2px] w-full bg-slate-900 transition-all duration-500 ease-hydraulic ${mobileMenuOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
                        </div>
                    </button>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="absolute top-full left-4 right-4 mt-4 glass-steel rounded-3xl p-8 lg:hidden shadow-2xl border-white/60">
                            <div className="flex flex-col gap-6">
                                {navLinks.map((link, i) => (
                                    <a key={i} href={link.href} className="text-lg font-black text-slate-900 hover:text-[#00D4AA] transition-colors">{link.label}</a>
                                ))}
                                <div className="pt-6 border-t border-slate-200">
                                    <a href="mailto:access@aifi.systems" className="block w-full text-center bg-slate-900 text-white font-black uppercase tracking-widest text-sm py-4 rounded-2xl">Get Started</a>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

// === HERO ===
const Hero = () => (
    <section className="relative min-h-[110vh] flex items-center justify-center px-10 pt-48 pb-32 overflow-hidden bg-white">
        <div className="layer-refraction" />
        <div className="prism-flare" />
        <div className="mesh-gradient-animate opacity-40" />
        <SovereignNodeNetwork />

        {/* Masterpiece Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-[-5%] left-[-5%] w-[110%] h-[110%] bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.12)_0%,transparent_60%)] animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[110%] h-[110%] bg-[radial-gradient(circle_at_center,rgba(51,65,85,0.08)_0%,transparent_60%)] animate-pulse-slow delay-1000" />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto text-center px-6">
            {/* Masterpiece Emblem */}
            <div className="relative inline-block mb-40 animate-float filter-displacement">
                <div className="absolute inset-x-[-180px] inset-y-[-180px] bg-[radial-gradient(circle,rgba(0,212,170,0.2)_0%,transparent_70%)] rounded-full blur-[120px] animate-pulse"></div>
                <div className="relative glass-steel p-10 rounded-[64px] shadow-[0_120px_180px_-40px_rgba(0,0,0,0.2)] group hover:scale-105 transition-transform duration-1000 ease-hydraulic border-white/40">
                    <img
                        src="/logo-3d.png"
                        alt="AI-Fi Institutional"
                        className="relative w-80 h-80 md:w-[32rem] md:h-[32rem] mx-auto drop-shadow-[0_80px_120px_rgba(0,212,170,0.4)] group-hover:drop-shadow-[0_100px_150px_rgba(0,212,170,0.6)] transition-all duration-1000"
                    />
                </div>
            </div>

            <div className="animate-fade-up delay-100 mb-24">
                <div className="inline-flex items-center gap-8 px-14 py-6 glass-steel rounded-full border-white/60 shadow-2xl backdrop-blur-[80px]">
                    <div className="relative w-5 h-5">
                        <div className="absolute inset-0 bg-[#00D4AA] rounded-full animate-ping opacity-50" />
                        <div className="absolute inset-1.5 bg-[#00D4AA] rounded-full shadow-[0_0_20px_#00D4AA]" />
                    </div>
                    <span className="text-[12px] font-black uppercase tracking-[1em] text-slate-500">Autonomous Enterprise Protocol</span>
                </div>
            </div>

            <h1 className="animate-fade-up delay-200 text-[10rem] sm:text-[14rem] md:text-[20rem] lg:text-[28rem] font-black tracking-tighter leading-[0.65] mb-28 text-slate-900 filter-liquid relative">
                The business<br />
                <span className="text-liquid-chrome drop-shadow-[0_30px_60px_rgba(0,212,170,0.3)]">runs itself.</span>
            </h1>

            <p className="animate-fade-up delay-300 text-4xl md:text-7xl text-slate-400 max-w-[90rem] mx-auto mb-40 font-light leading-[1.02] tracking-tight">
                Self-managing infrastructure that automates growth, optimizes operations, and mitigates risk—with <span className="text-slate-900 font-medium">absolute autonomy</span>.
            </p>

            <a href="#vault" className="group relative glass-steel px-28 py-14 bg-slate-900 border-none rounded-[56px] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_100px_200px_-40px_rgba(0,0,0,0.5)] hover:shadow-[0_120px_240px_-40px_rgba(0,212,170,0.6)]">
                <div className="relative z-10 flex items-center gap-10 text-white font-black text-4xl tracking-tighter">
                    See How It Works
                    <Icons.Arrow className="w-12 h-12 transition-transform group-hover:translate-x-8 ease-hydraulic" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-hydraulic" />
            </a>
        </div>
    </section>
);

// === NEURAL MAP (VISUALIZING THE SYSTEM) ===
const NeuralMap = () => (
    <section className="relative py-80 px-10 bg-white overflow-hidden">
        <div className="mesh-gradient-animate opacity-20" />
        <div className="max-w-[1440px] mx-auto relative z-10">
            <div className="text-center mb-64">
                <div className="inline-block px-10 py-3 glass-steel rounded-full border-slate-200/60 shadow-xl bg-white/40 text-slate-500 text-[11px] font-black uppercase tracking-[0.6em] mb-12">
                    Integrated Intelligence
                </div>
                <h2 className="text-8xl md:text-[14rem] font-black text-slate-900 tracking-tighter mb-10 leading-[0.8]">Master Protocol.</h2>
                <p className="text-slate-400 text-3xl md:text-5xl max-w-5xl mx-auto font-light leading-tight tracking-tight">Four autonomous engines, one unified objective: Total Business Sovereignty.</p>
            </div>

            <div className="relative h-[1000px] w-full flex items-center justify-center">
                {/* Central Brain Circle */}
                <div className="absolute w-[600px] h-[600px] glass-steel rounded-full flex items-center justify-center animate-pulse-slow shadow-[0_120px_200px_-40px_rgba(0,0,0,0.1)] border-white filter-displacement">
                    <div className="text-center p-20 scale-125">
                        <div className="scale-150 mb-12"><Icons.Logo /></div>
                        <h3 className="text-5xl font-black text-slate-900 tracking-tighter">AI-Fi Core</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.8em] mt-6">Autonomous Control</p>
                    </div>
                </div>

                {/* Orbiting Engines */}
                {[
                    { label: "Market Intelligence", icon: Icons.TrendingUp, pos: "top-[-120px] left-1/2 -track-translate-x-1/2", delay: "0s", desc: "Sub-ms Opportunity Analysis" },
                    { label: "Strategic Growth", icon: Icons.Zap, pos: "bottom-[-120px] left-1/2 -track-translate-x-1/2", delay: "0.5s", desc: "Automated Capital Scaling" },
                    { label: "Autonomous Execution", icon: Icons.Cpu, pos: "left-[-120px] top-1/2 -translate-y-1/2", delay: "1s", desc: "Verified Transaction Processing" },
                    { label: "Institutional Integrity", icon: Icons.Shield, pos: "right-[-120px] top-1/2 -translate-y-1/2", delay: "1.5s", desc: "Predictive Risk Mitigation" }
                ].map((engine, i) => (
                    <div key={i} className={`absolute ${engine.pos} group cursor-pointer z-30`}>
                        <div className="glass-steel p-16 rounded-[80px] flex flex-col items-center gap-8 group-hover:scale-110 transition-all duration-1000 shadow-[0_80px_120px_-30px_rgba(0,0,0,0.1)] border-white/80 ease-hydraulic" style={{ animationDelay: engine.delay }}>
                            <engine.icon className="w-20 h-20 text-[#00D4AA]" />
                            <div className="text-center">
                                <span className="text-2xl font-black text-slate-900 block tracking-tighter">{engine.label}</span>
                                <span className="text-[10px] font-black text-slate-400 block mt-3 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-700 whitespace-nowrap">{engine.desc}</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Connecting Lines (Masterpiece Physics) */}
                <div className="absolute inset-[-150px] border-[1px] border-slate-200/40 rounded-full animate-spin-slow pointer-events-none opacity-40 ease-hydraulic" />
                <div className="absolute inset-0 border-[2px] border-slate-300/20 rounded-full animate-spin-reverse pointer-events-none opacity-30 ease-hydraulic" />
            </div>
        </div>
    </section>
);

// === LIVE TICKER ===
const LiveTicker = () => (
    <div className="absolute top-0 left-0 right-0 h-8 bg-[#00D4AA]/5 border-b border-[#00D4AA]/10 overflow-hidden flex items-center">
        <div className="animate-ticker flex items-center gap-12 whitespace-nowrap text-[9px] font-black uppercase tracking-[0.2em] text-[#00D4AA]/60">
            {Array.from({ length: 10 }).map((_, i) => (
                <React.Fragment key={i}>
                    <span>SYS_OPT_ACTIVE</span>
                    <span>•</span>
                    <span>LATENCY: 0.4ms</span>
                    <span>•</span>
                    <span>CAPITAL_DEPLOY: +94%</span>
                    <span>•</span>
                    <span>PROTOCOL_V4</span>
                    <span>•</span>
                </React.Fragment>
            ))}
        </div>
    </div>
);

// === SOVEREIGN VAULT (ROI SIMULATION) ===
const SovereignVault = () => (
    <section id="vault" className="relative py-48 px-6 bg-slate-950 overflow-hidden selection:bg-white/10 selection:text-white group/section">
        <SovereignNodeNetwork />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.1)_0%,transparent_80%)]" />
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/4 w-[1000px] h-[1000px] bg-[#00D4AA]/10 blur-[200px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-slate-700/10 blur-[150px] rounded-full animate-pulse-slow delay-1000" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
            <div className="text-center mb-48">
                <div className="inline-block px-8 py-3 glass-steel rounded-full border-white/10 text-[#00D4AA] text-[10px] font-black uppercase tracking-[0.5em] mb-10 bg-white/5 shadow-[0_0_30px_-5px_rgba(0,212,170,0.3)]">
                    Command Center
                </div>
                <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-8 leading-[0.85] group-hover/section:text-[#00D4AA]/10 transition-colors duration-1000">Total Control.</h2>
                <p className="text-slate-400 text-xl md:text-3xl max-w-4xl mx-auto font-light leading-relaxed">Real-time monitoring. Instant insights. Complete control over your autonomous operations.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="space-y-12">
                    {[
                        { title: "92% Cost Savings", desc: "Automate repetitive tasks. Eliminate manual oversight. Cut operational costs dramatically.", icon: Icons.TrendingUp, color: "#00D4AA" },
                        { title: "Automatic Growth", desc: "The engine executes rapid strategic evolutions with zero fatigue.", icon: Icons.Zap, color: "#00F2FF" },
                        { title: "Risk Protection", desc: "Built-in safeguards monitor everything. Automatic alerts before problems become crises.", icon: Icons.Shield, color: "#64748B" }
                    ].map((item, i) => (
                        <div key={i} className="glass-steel bg-white/[0.03] border-white/10 p-12 rounded-[48px] hover:bg-white/[0.06] transition-all duration-700 group cursor-default shadow-2xl hover:border-[#00D4AA]/30">
                            <div className="flex gap-8 items-start">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-500 shadow-inner" style={{ color: item.color }}>
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white mb-3 tracking-tight">{item.title}</h3>
                                    <p className="text-slate-400 text-lg leading-relaxed font-light">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="relative group/vault">
                    <div className="absolute inset-[-40px] bg-[#00D4AA]/20 blur-[100px] opacity-0 group-hover/vault:opacity-100 transition-opacity duration-1000" />
                    <div className="glass-steel bg-white/[0.03] border-white/15 p-2 rounded-[64px] shadow-[0_80px_150px_-40px_rgba(0,0,0,0.5)] relative z-10 backdrop-blur-[40px] overflow-hidden prism-border">
                        <div className="bg-slate-900 rounded-[60px] relative overflow-hidden border border-white/5 h-full">
                            <LiveTicker />
                            <div className="p-16 pt-24">
                                <div className="absolute top-10 right-10 flex items-center gap-4">
                                    <div className="relative w-3 h-3">
                                        <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-50" />
                                        <div className="absolute inset-0.5 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
                                    </div>
                                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.4em]">LIVE</span>
                                </div>

                                <div className="mt-8 space-y-20">
                                    <div>
                                        <div className="text-slate-500 text-[9px] font-black uppercase tracking-[0.6em] mb-4">Total Savings This Month</div>
                                        <div className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-none flex items-baseline">
                                            $<AnimatedCounter end={47} /><span className="text-4xl text-slate-400">,</span><AnimatedCounter end={892} />
                                        </div>
                                    </div>

                                    <div className="h-64 w-full flex items-end gap-3 pb-8 border-b border-white/10 relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#00D4AA]/10 to-transparent pointer-events-none" />
                                        {[45, 65, 40, 95, 70, 85, 60, 98, 75, 90, 50, 80].map((h, i) => (
                                            <div key={i} className="flex-1 bg-white/[0.05] rounded-t-xl transition-all duration-[1500ms] group/bar hover:bg-[#00D4AA]/50 relative overflow-hidden ease-hydraulic" style={{ height: `${h}%` }}>
                                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00D4AA] to-transparent h-0 group-hover/bar:h-full transition-all duration-700" />
                                            </div>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="glass-steel p-8 rounded-3xl bg-white/5 border-white/10 text-center hover:bg-white/10 transition-colors">
                                            <div className="text-slate-500 text-[9px] font-black uppercase tracking-[0.4em] mb-3">Tasks Automated</div>
                                            <div className="text-4xl font-black text-white tracking-tighter">2,847</div>
                                        </div>
                                        <div className="glass-steel p-8 rounded-3xl bg-white/5 border-white/10 text-center hover:bg-white/10 transition-colors">
                                            <div className="text-slate-500 text-[9px] font-black uppercase tracking-[0.4em] mb-3">Errors Prevented</div>
                                            <div className="text-4xl font-black text-white tracking-tighter">156</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

// === THE BENTO STORY (ROI FOCUS) ===
const BentoStory = () => (
    <section id="demo" className="relative py-80 px-10 bg-slate-50/50 overflow-hidden">
        <div className="mesh-gradient-animate opacity-[0.25]" />
        <div className="max-w-[1600px] mx-auto relative z-10">
            <div className="text-center mb-64">
                <div className="inline-block px-12 py-4 glass-steel rounded-full border-slate-200/60 shadow-xl bg-white/60 text-slate-500 text-[11px] font-black uppercase tracking-[0.8em] mb-12">
                    How It Works
                </div>
                <h2 className="text-7xl md:text-[12rem] font-black text-slate-900 tracking-tighter mb-12 leading-[0.75]">Real Results.<br /><span className="text-[#00D4AA]">Zero Guesswork.</span></h2>
                <p className="text-slate-400 text-2xl md:text-4xl max-w-5xl mx-auto font-light leading-relaxed tracking-tight">Your business runs 24/7. Our autonomous engine handles strategy, execution, and optimization—so you don't have to.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                {/* 1. Strategy Engine */}
                <div className="md:col-span-8 glass-steel relative overflow-hidden group shadow-[0_100px_180px_-50px_rgba(0,0,0,0.12)] p-20 bg-white/80 border-white/90 rounded-[64px]">
                    <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#00D4AA]/15 blur-[180px] rounded-full animate-pulse-slow" />
                    <div className="relative z-10 flex flex-col xl:flex-row gap-16 items-center h-full">
                        <div className="flex-1">
                            <div className="w-24 h-24 rounded-3xl bg-[#00D4AA]/10 flex items-center justify-center mb-12 shadow-inner">
                                <Icons.TrendingUp className="w-12 h-12 text-[#00D4AA]" />
                            </div>
                            <h3 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter">Continuous Optimization</h3>
                            <p className="text-slate-500 text-xl md:text-2xl leading-relaxed mb-12 font-light">The system tests thousands of variations per day. It finds what works, scales winners, and kills losers—automatically.</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="glass-steel p-10 rounded-[48px] bg-white/90 shadow-sm border-white text-center">
                                    <div className="text-5xl font-black text-slate-900 tracking-tighter">92%</div>
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.5em] mt-3">Overhead Cut</div>
                                </div>
                                <div className="glass-steel p-10 rounded-[48px] bg-white/90 shadow-sm border-white text-center">
                                    <div className="text-5xl font-black text-slate-900 tracking-tighter">7.4x</div>
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.5em] mt-3">Efficiency Gain</div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 w-full h-full min-h-[480px] glass-steel rounded-[56px] p-16 bg-white/60 border-slate-200/50 shadow-inner flex flex-col justify-between">
                            <div className="flex justify-between items-center mb-12">
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Live Optimization</span>
                                <span className="px-6 py-2 bg-[#00D4AA] text-white rounded-full text-[9px] font-black tracking-[0.3em]">RUNNING</span>
                            </div>
                            <div className="space-y-10">
                                {[
                                    { label: 'Email A/B Test', score: 94, winner: true },
                                    { label: 'Pricing Strategy', score: 87, winner: false },
                                    { label: 'Ad Creative v3', score: 78, winner: false },
                                ].map((test, i) => (
                                    <div key={i} className="space-y-4">
                                        <div className="flex justify-between text-xs font-black text-slate-600 uppercase tracking-wider">
                                            <span>{test.label}</span>
                                            <span className={test.winner ? 'text-[#00D4AA]' : 'text-slate-400'}>{test.score}% Confidence</span>
                                        </div>
                                        <div className="h-4 w-full bg-slate-200/60 rounded-full overflow-hidden shadow-inner">
                                            <div className={`h-full rounded-full ${test.winner ? 'bg-[#00D4AA]' : 'bg-slate-300'} transition-all duration-[2000ms] ease-hydraulic`} style={{ width: `${test.score}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="text-center text-xs font-black text-[#00D4AA] mt-10 tracking-[0.3em] uppercase animate-pulse">Winner Detected → Scaling...</div>
                        </div>
                    </div>
                </div>

                {/* 2. Risk Protection */}
                <div className="md:col-span-4 glass-steel flex flex-col justify-between group shadow-[0_100px_180px_-50px_rgba(0,0,0,0.12)] p-20 bg-white/80 border-white/90 rounded-[64px]">
                    <div>
                        <div className="w-24 h-24 rounded-3xl bg-slate-900/10 flex items-center justify-center mb-12 shadow-inner">
                            <Icons.Shield className="w-12 h-12 text-slate-900" />
                        </div>
                        <h3 className="text-5xl font-black text-slate-900 mb-8 tracking-tighter">Built-In Safety</h3>
                        <p className="text-slate-500 text-xl leading-relaxed font-light">Automated guardrails prevent bad decisions. If something looks risky, the system pauses and alerts you—before damage is done.</p>
                    </div>
                    <div className="mt-16 glass-steel p-12 rounded-[48px] flex items-center gap-8 bg-emerald-50/60 border-emerald-200/60 shadow-xl group-hover:scale-105 transition-all duration-700">
                        <div className="relative w-20 h-20 flex-shrink-0">
                            <div className="absolute inset-0 bg-emerald-500/20 blur-2xl animate-pulse" />
                            <Icons.Check className="w-20 h-20 text-emerald-500 filter drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]" />
                        </div>
                        <div>
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.5em] mb-2">System Health</div>
                            <div className="text-4xl font-black text-emerald-600 tracking-tighter">All Clear</div>
                        </div>
                    </div>
                </div>

                {/* 3. Scale & CTA */}
                <div className="md:col-span-12 glass-steel group overflow-hidden shadow-[0_120px_220px_-50px_rgba(0,0,0,0.15)] p-24 md:p-32 bg-white/90 border-white rounded-[64px]">
                    <div className="flex flex-col xl:flex-row gap-24 items-center">
                        <div className="xl:w-1/2">
                            <h2 className="text-6xl md:text-9xl font-black text-slate-900 mb-10 tracking-tighter leading-[0.85]">Scale Without Limits.</h2>
                            <p className="text-slate-500 text-2xl md:text-3xl leading-relaxed mb-16 font-light tracking-tight">From startup to enterprise. Our infrastructure handles millions of decisions per second. You focus on the vision—we handle the execution.</p>
                            <a href="mailto:access@aifi.systems" className="group/btn relative inline-flex items-center gap-8 text-white font-black uppercase tracking-[0.5em] text-sm bg-slate-900 px-12 py-6 rounded-full shadow-[0_50px_80px_-20px_rgba(0,0,0,0.4)] hover:shadow-[#00D4AA]/30 hover:scale-105 transition-all duration-700">
                                Book a Demo <Icons.Arrow className="w-6 h-6 group-hover/btn:translate-x-4 transition-transform" />
                            </a>
                        </div>
                        <div className="xl:w-1/2 w-full glass-steel p-2 rounded-[64px] bg-slate-200/50 shadow-inner">
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { v: "99.99%", l: "Uptime" },
                                    { v: "<1ms", l: "Response Time" },
                                    { v: "10M+", l: "Decisions/Day" },
                                    { v: "24/7", l: "Autonomous" }
                                ].map((s, i) => (
                                    <div key={i} className="bg-white/95 p-12 md:p-16 rounded-[56px] text-center shadow-lg group-hover:scale-105 transition-all duration-700" style={{ transitionDelay: `${i * 100}ms` }}>
                                        <div className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter">{s.v}</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.5em] mt-4">{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

// === FOOTER ===
const Footer = () => {
    const footerSections = [
        {
            title: 'Company',
            links: [
                { label: 'About', href: '/about' },
                { label: 'Investors', href: '/investors' },
                { label: 'Careers', href: 'mailto:careers@aifi.systems' },
                { label: 'Contact', href: '/contact' },
            ]
        },
        {
            title: 'Resources',
            links: [
                { label: 'Documentation', href: '/about' },
                { label: 'API Reference', href: '/about' },
                { label: 'Changelog', href: '/about' },
            ]
        },
        {
            title: 'Legal',
            links: [
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/privacy' },
                { label: 'Security', href: '/privacy' },
                { label: 'Compliance', href: '/privacy' },
            ]
        },
    ];

    return (
        <footer className="relative py-40 px-10 bg-slate-950 overflow-hidden">
            <SovereignNodeNetwork />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,212,170,0.1)_0%,transparent_60%)]" />

            <div className="max-w-[1600px] mx-auto relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-20 pb-32 border-b border-white/10">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-5 group mb-10">
                            <div className="filter-displacement group-hover:scale-110 transition-transform duration-700">
                                <Icons.Logo />
                            </div>
                            <span className="text-4xl font-black tracking-tighter text-white group-hover:text-[#00D4AA] transition-colors">AI-Fi</span>
                        </Link>
                        <p className="text-slate-400 text-lg leading-relaxed mb-12 max-w-sm">
                            The world's first autonomous enterprise operating system. Self-managing infrastructure for the next era of business.
                        </p>

                        {/* Newsletter */}
                        <div className="mb-12">
                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 mb-4">Stay Updated</p>
                            <div className="flex gap-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#00D4AA]/50 transition-colors"
                                />
                                <button className="bg-[#00D4AA] hover:bg-[#00F2FF] text-slate-900 font-black text-xs uppercase tracking-widest px-6 rounded-xl transition-colors">
                                    Subscribe
                                </button>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            {['Twitter', 'LinkedIn', 'GitHub'].map((social, i) => (
                                <a key={i} href="#" className="w-12 h-12 glass-steel bg-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#00D4AA] hover:bg-white/10 transition-all duration-500">
                                    <span className="text-xs font-black">{social[0]}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {footerSections.map((section, i) => (
                        <div key={i}>
                            <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-white mb-8">{section.title}</h4>
                            <ul className="space-y-5">
                                {section.links.map((link, j) => (
                                    <li key={j}>
                                        <a href={link.href} className="text-slate-400 hover:text-[#00D4AA] transition-colors text-sm font-medium">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-16 flex flex-col lg:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">All Systems Operational</span>
                        </div>
                    </div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">
                        © 2025 AI-Fi Autonomous Systems. All rights reserved.
                    </div>
                    <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">
                        <a href="/privacy" className="hover:text-[#00D4AA] transition-colors">Privacy</a>
                        <a href="/privacy" className="hover:text-[#00D4AA] transition-colors">Terms</a>
                        <a href="/privacy" className="hover:text-[#00D4AA] transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// === MAIN PAGE ===
export default function Home() {
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            document.documentElement.style.setProperty('--mouse-x', `${x}%`);
            document.documentElement.style.setProperty('--mouse-y', `${y}%`);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative z-10 overflow-x-hidden selection:bg-[#00D4AA]/20 selection:text-[#00D4AA] font-sans antialiased">
            <SVGFilters />
            <Nav />
            <Hero />
            <div className="relative z-10">
                <NeuralMap />
                <SovereignVault />
                <BentoStory />
            </div>
            <Footer />
        </div>
    );
}

// === HELPER STYLES & COMPONENTS ===
// (Icons remain unchanged, AnimatedCounter integrated into main flow)

// === HELPER STYLES ===
// (Icons and AnimatedCounter remain mostly the same but styled for the new aesthetic)
