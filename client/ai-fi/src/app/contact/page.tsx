'use client';

import React, { useState } from 'react';
import { Nav } from '@/components/landing/Nav';
import { Footer } from '@/components/landing/Footer';
import { Mail, Send, ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [responseMsg, setResponseMsg] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message, source: 'Direct Interface' }),
            });

            if (!res.ok) throw new Error('Failed');

            setStatus('success');
            setResponseMsg("We've received your message and will get back to you shortly.");
            setName('');
            setEmail('');
            setMessage('');
        } catch (err) {
            setStatus('error');
            setResponseMsg("Something went wrong. Please try again.");
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <main className="bg-white min-h-screen text-slate-900 font-sans selection:bg-teal-100 dot-grid">
            <Nav />

            <div className="pt-28 pb-20 px-4 md:pt-48 md:pb-32">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                    {/* Left Column: Context */}
                    <div className="animate-fade-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 md:mb-8 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
                            Online
                        </div>

                        <h1 className="text-4xl md:text-7xl font-black tracking-tighter sm:tracking-[-0.04em] mb-6 md:mb-8 leading-[0.9] text-slate-900">
                            Get in <br className="hidden md:block" />
                            <span className="gradient-text">Touch.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-500 mb-10 md:mb-12 max-w-lg leading-relaxed font-medium">
                            Have questions or want to work together? We'd love to hear from you.
                        </p>

                        <div className="space-y-4 md:space-y-6">
                            <a href="mailto:hello@aifi.systems" className="flex items-center gap-4 md:gap-6 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all group cursor-pointer">
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors text-slate-400">
                                    <Mail className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 group-hover:text-teal-600 transition-colors">General Inquiries</div>
                                    <div className="text-base md:text-lg font-bold text-slate-900">hello@aifi.systems</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="animate-fade-up delay-100 flex flex-col gap-6 w-full">
                        <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-[2rem] p-6 md:p-10 shadow-xl shadow-slate-200/50 relative overflow-hidden">

                            {/* Form Status Content */}
                            {status === 'success' ? (
                                <div className="min-h-[400px] flex flex-col items-center justify-center text-center animate-fade-in">
                                    <div className="w-20 h-20 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent.</h3>
                                    <p className="text-slate-500 mb-8 max-w-xs mx-auto">{responseMsg}</p>
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="text-sm font-bold text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-2"
                                    >
                                        Send another message
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                                    <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900">
                                        <div className="w-1.5 h-6 md:w-2 md:h-8 bg-teal-500 rounded-full" />
                                        Send a Message
                                    </h3>

                                    <div className="grid md:grid-cols-2 gap-5 md:gap-6">
                                        <div className="group">
                                            <label className="block text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-teal-600 transition-colors">Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all placeholder-slate-400 text-sm md:text-base"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="block text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-teal-600 transition-colors">Email</label>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all placeholder-slate-400 text-sm md:text-base"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <label className="block text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2 group-focus-within:text-teal-600 transition-colors">Message</label>
                                        <textarea
                                            rows={5}
                                            required
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all placeholder-slate-400 resize-none text-sm md:text-base"
                                            placeholder="How can we help?"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full py-4 md:py-5 bg-slate-900 text-white font-black text-xs md:text-sm uppercase tracking-widest rounded-xl hover:bg-black transition-all shadow-xl shadow-slate-900/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-2"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message
                                                <Send className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>

                                    {status === 'error' && (
                                        <div className="text-red-500 text-xs font-bold text-center flex items-center justify-center gap-2 mt-4 animate-in fade-in slide-in-from-top-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {responseMsg}
                                        </div>
                                    )}
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
