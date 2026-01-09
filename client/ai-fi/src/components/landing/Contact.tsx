'use client';

import React, { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export const Contact = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            const res = await fetch('/api/ai-fi/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, source: 'Landing Page Waitlist' }),
            });

            if (!res.ok) throw new Error('Failed to join');

            setStatus('success');
            setMessage("You're on the list. We'll signal you soon.");
            setEmail('');
        } catch (err) {
            setStatus('error');
            setMessage("Connection interruption. Please try again.");
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="py-24 md:py-60 px-6 relative bg-slate-950 text-white overflow-hidden text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(13,148,136,0.15),transparent_70%)]" />
            <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-[80px] font-black tracking-tighter leading-none mb-6 md:mb-10 text-white">Unlock Autonomy.</h2>
                <p className="text-lg md:text-2xl text-slate-400 mb-10 md:mb-16 font-medium">We are currently selecting 10 partners for the V5 Pilot.</p>

                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto relative">
                    <input
                        type="email"
                        placeholder="Work email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={status === 'loading' || status === 'success'}
                        className="flex-1 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-teal-500 transition-colors placeholder-slate-600 w-full disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading' || status === 'success'}
                        className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-slate-200 transition-all shadow-2xl active:scale-95 disabled:opacity-70 disabled:active:scale-100 min-w-[180px] flex items-center justify-center"
                    >
                        {status === 'loading' ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : status === 'success' ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-600" />
                        ) : (
                            'Join Waitlist'
                        )}
                    </button>

                    {/* Status Message */}
                    {status !== 'idle' && status !== 'loading' && (
                        <div className={`absolute -bottom-12 left-0 right-0 text-sm font-bold flex items-center justify-center gap-2 ${status === 'success' ? 'text-teal-400' : 'text-red-400'}`}>
                            {status === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            {message}
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
};
