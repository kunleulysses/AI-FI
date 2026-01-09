import React from 'react';
import Link from 'next/link';

export const Footer = () => (
    <footer className="py-12 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
                <img src="/assets/logo.png" alt="AI-Fi Logo" className="w-8 h-8" />
                <span className="font-black text-2xl tracking-tighter text-landing-text-main">AI-Fi</span>
                <div className="h-4 w-px bg-slate-200" />
                <span className="text-landing-text-sub text-xs font-bold uppercase tracking-widest">© 2025 AI-Fi Systems</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 md:gap-10 text-[11px] font-bold text-landing-text-sub uppercase tracking-widest text-center sm:text-left">
                <Link href="/privacy" className="hover:text-black transition-colors">Privacy</Link>
                <Link href="/terms" className="hover:text-black transition-colors">Terms</Link>
                <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-landing-text-sub uppercase tracking-widest">Global Status</span>
                <span className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
            </div>
        </div>
    </footer>
);
