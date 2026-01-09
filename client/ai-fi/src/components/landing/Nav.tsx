'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-6">
                <div className="relative bg-white/70 backdrop-blur-xl border border-black/[0.05] rounded-3xl px-6 py-3 shadow-sm">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3 text-slate-900 font-bold tracking-tight z-20">
                            <img src="/assets/logo.png" alt="AI-Fi Logo" className="w-8 h-8" />
                            <span className="text-xl">AI-Fi</span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-10 text-[13px] font-medium text-slate-500 uppercase tracking-wider">
                            <Link href="/about" className="hover:text-black transition-colors">About</Link>
                            <Link href="/launch" className="text-green-600 font-bold hover:text-green-500 transition-colors flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                $CRYPTO Launch
                            </Link>
                            <Link href="/trade" className="hover:text-black transition-colors">Terminal</Link>
                            <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
                        </div>

                        <div className="hidden md:block">
                            <a href="#contact" className="px-6 py-2.5 bg-slate-900 text-white text-[13px] font-bold rounded-full hover:bg-slate-800 transition-all shadow-md active:scale-95">
                                Get Access
                            </a>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden z-20 p-2 text-slate-900"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>

                    {/* Mobile Dropdown */}
                    {isOpen && (
                        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-3xl shadow-2xl flex flex-col gap-2 md:hidden animate-fade-up z-50">
                            <Link href="/launch" className="text-sm font-bold text-green-600 px-4 py-3 hover:bg-green-50 rounded-xl flex items-center gap-2" onClick={() => setIsOpen(false)}>
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                $CRYPTO Launch
                            </Link>
                            <Link href="/about" className="text-sm font-bold text-slate-600 px-4 py-3 hover:bg-slate-50 rounded-xl" onClick={() => setIsOpen(false)}>About</Link>
                            <Link href="/trade" className="text-sm font-bold text-slate-600 px-4 py-3 hover:bg-slate-50 rounded-xl" onClick={() => setIsOpen(false)}>Terminal</Link>
                            <Link href="/contact" className="text-sm font-bold text-slate-600 px-4 py-3 hover:bg-slate-50 rounded-xl" onClick={() => setIsOpen(false)}>Contact</Link>
                            <div className="h-px bg-slate-100 my-2" />
                            <Link href="/contact" className="w-full text-center px-6 py-4 bg-slate-900 text-white text-sm font-bold rounded-xl shadow-lg" onClick={() => setIsOpen(false)}>
                                Get Access
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};
