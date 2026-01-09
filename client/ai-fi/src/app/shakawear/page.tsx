'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ShellLayout } from '@/components/ShellLayout';
import { RefreshCw, Shield, Zap, AlertTriangle, Users, Target, Globe, ExternalLink, Sparkles, CheckCircle, Building2, Activity, Clock, Copy, ChevronDown, ChevronUp, Search, X, Link2, BarChart2, Gauge, History, Table, Grid3X3, Download, Share2, Check, Wifi, ImageOff, MessageCircle, ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface CompetitorProfile {
    name: string;
    website: string;
    description: string;
    strengths: string;
    marketPosition: string;
    pricePoint: string;
    liveData?: boolean;
}

interface AnalysisData {
    brandName?: string;
    scanData?: { techStack?: string[]; triggers?: string[]; };
    competitors?: CompetitorProfile[];
    strategyReport?: string;
    timestamp?: string;
}

interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

function useToast() {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const show = useCallback((message: string, type: Toast['type'] = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
    }, []);
    return { toasts, show };
}

function useAnimatedCounter(target: number, duration = 800) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (target === 0) { setCount(0); return; }
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [target, duration]);
    return count;
}

export default function ShakawearDashboard() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<AnalysisData | null>(null);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState<'overview' | 'competitors' | 'strategy'>('overview');
    const [loadingStep, setLoadingStep] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [targetUrl, setTargetUrl] = useState('https://shakawear.com');
    const [copied, setCopied] = useState(false);
    const [expandedInsights, setExpandedInsights] = useState(false);
    const [filterText, setFilterText] = useState('');
    const [competitorView, setCompetitorView] = useState<'grid' | 'table'>('grid');
    const [scanHistory, setScanHistory] = useState<any[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [analysisTime, setAnalysisTime] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const startTimeRef = useRef<number>(0);
    const { toasts, show: showToast } = useToast();

    const heroGradient = "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900 via-slate-900 to-black";

    useEffect(() => {
        const saved = localStorage.getItem('ai-fi-scan-history');
        if (saved) setScanHistory(JSON.parse(saved));
    }, []);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === '/' && document.activeElement !== inputRef.current) { e.preventDefault(); inputRef.current?.focus(); }
            if (e.key === 'Escape') setShowHistory(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    useEffect(() => {
        if (loading) {
            startTimeRef.current = Date.now();
            const interval = setInterval(() => {
                setLoadingStep(prev => prev < 3 ? prev + 1 : prev);
                setAnalysisTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
            }, 3000);
            return () => clearInterval(interval);
        } else setLoadingStep(0);
    }, [loading]);

    useEffect(() => {
        if (data && !loading) {
            setTimeout(() => setShowResults(true), 100);
            showToast('Analysis complete!', 'success');
        } else setShowResults(false);
    }, [data, loading]);

    const runAnalysis = async () => {
        if (!targetUrl || loading) return;
        setLoading(true);
        setError('');
        setData(null);
        setLoadingStep(0);
        startTimeRef.current = Date.now();

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 90000);
            const res = await fetch('/api/ai-fi/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: targetUrl }),
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            const responseData = await res.json();
            if (!res.ok) throw new Error(responseData?.error || `HTTP ${res.status}`);

            setData(responseData);
            setActiveTab('overview');
            setAnalysisTime(Math.floor((Date.now() - startTimeRef.current) / 1000));

            const newEntry = { url: targetUrl, timestamp: new Date().toISOString(), techCount: responseData.scanData?.techStack?.length || 0, competitorCount: responseData.competitors?.length || 0 };
            const newHistory = [newEntry, ...scanHistory.filter((h: any) => h.url !== targetUrl)].slice(0, 5);
            setScanHistory(newHistory);
            localStorage.setItem('ai-fi-scan-history', JSON.stringify(newHistory));
        } catch (err: unknown) {
            const msg = err instanceof Error ? (err.name === 'AbortError' ? 'Timeout' : err.message) : 'Error';
            setError(msg);
            showToast(msg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const copyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied!', 'success');
    };

    const copyReport = () => {
        if (data?.strategyReport) {
            navigator.clipboard.writeText(data.strategyReport);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            showToast('Report copied!', 'success');
        }
    };

    const techStack = data?.scanData?.techStack || [];
    const triggers = data?.scanData?.triggers || [];
    const competitors = data?.competitors || [];
    const strategyReport = data?.strategyReport || '';

    const gaps = triggers.filter(t => t.toLowerCase().includes('gap') || t.toLowerCase().includes('missing'));
    const positives = triggers.filter(t => t.toLowerCase().includes('positive') || t.toLowerCase().includes('offers'));

    const maturityScore = Math.min(100, Math.max(0, (techStack.length * 8) + (positives.length * 10) - (gaps.length * 5) + (competitors.length > 0 ? 15 : 0)));
    const animatedScore = useAnimatedCounter(showResults ? maturityScore : 0, 1200);

    const grade = maturityScore >= 80 ? 'A' : maturityScore >= 60 ? 'B' : maturityScore >= 40 ? 'C' : 'D';
    const gradeColors: Record<string, { text: string; bg: string; border: string }> = {
        A: { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
        B: { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
        C: { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
        D: { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' }
    };

    const filteredTriggers = filterText ? triggers.filter(t => t.toLowerCase().includes(filterText.toLowerCase())) : triggers;

    return (
        <ShellLayout>
            {/* Toast Notifications */}
            <div className="fixed top-20 right-4 z-50 space-y-2">
                {toasts.map(t => (
                    <div key={t.id} className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${t.type === 'success' ? 'bg-emerald-500' : t.type === 'error' ? 'bg-red-500' : 'bg-slate-700'}`}>
                        {t.type === 'success' ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                        {t.message}
                    </div>
                ))}
            </div>

            <div className="min-h-screen bg-slate-50">

                {/* Header */}
                <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-100 shadow-sm transition-all duration-300">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Image
                                src="/logo.png"
                                alt="AI-Fi"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain mix-blend-multiply"
                            />
                            <span className="font-bold text-xl tracking-tight text-slate-900 hidden sm:block">Analysis</span>
                        </div>

                        <div className="flex-1 max-w-xl relative">
                            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                ref={inputRef}
                                type="url"
                                value={targetUrl}
                                onChange={(e) => setTargetUrl(e.target.value)}
                                placeholder="Enter URL..."
                                className="w-full pl-9 pr-16 py-2.5 bg-slate-100 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                                onKeyDown={(e) => e.key === 'Enter' && runAnalysis()}
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                {scanHistory.length > 0 && (
                                    <button onClick={() => setShowHistory(!showHistory)} className="p-1.5 hover:bg-slate-200 rounded-lg"><History className="w-4 h-4 text-slate-500" /></button>
                                )}
                                <kbd className="px-1.5 py-0.5 bg-slate-200 rounded text-[10px] text-slate-500 font-mono hidden sm:block">/</kbd>
                            </div>

                            {showHistory && (
                                <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
                                    {scanHistory.map((h: any, i: number) => (
                                        <button key={i} onClick={() => { setTargetUrl(h.url); setShowHistory(false); }} className="w-full px-4 py-3 flex items-center gap-3 hover:bg-slate-50 text-left">
                                            <Globe className="w-4 h-4 text-slate-400" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-700 truncate">{h.url.replace(/^https?:\/\//, '')}</p>
                                                <p className="text-xs text-slate-400">{h.techCount} tech · {h.competitorCount} competitors</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            {data && (
                                <>
                                    <button onClick={copyLink} className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-medium text-slate-700 transition">
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                </>
                            )}
                            <button
                                onClick={runAnalysis}
                                disabled={loading || !targetUrl}
                                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-teal-500 text-white text-sm font-semibold rounded-xl disabled:opacity-50 shadow-lg shadow-teal-500/25 hover:shadow-xl transition-all hover:-translate-y-0.5 disabled:hover:translate-y-0"
                            >
                                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                <span className="inline">{loading ? 'Scanning' : 'Scan'}</span>
                            </button>
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">

                    {/* Hero Section - Premium Glassy Gradient */}
                    <div className={`relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ${heroGradient} min-h-[auto] sm:min-h-[160px] flex items-center`}>

                        {/* Abstract Decorative Elements */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 mix-blend-overlay animate-pulse-slow"></div>
                        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 mix-blend-overlay"></div>

                        {/* Content Overlay */}
                        <div className="relative z-10 px-5 py-6 sm:px-8 sm:py-6 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-0 text-white">
                            <div className="flex items-start gap-4 min-w-0">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                                    <Target className="w-6 h-6" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider font-medium mb-0.5">Target Website</p>
                                    <h2 className="text-xl sm:text-2xl font-bold truncate break-all leading-tight">{targetUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</h2>
                                    {data && (
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-white/80 text-xs sm:text-sm">
                                            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> {techStack.length} tech</span>
                                            <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> {triggers.length} insights</span>
                                            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {competitors.length} rivals</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {data && (
                                <div className="flex items-center justify-between lg:justify-end gap-4 w-full lg:w-auto border-t border-white/10 pt-4 lg:border-0 lg:pt-0 mt-2 lg:mt-0">
                                    <div className="text-left lg:text-right block">
                                        <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1 lg:mb-0">
                                            <Clock className="w-3.5 h-3.5" />
                                            Scanned in {analysisTime}s
                                        </div>
                                        <div className="text-white/40 text-[10px] lg:hidden">Analysis complete</div>
                                    </div>
                                    <div className={`px-5 py-2.5 rounded-xl ${gradeColors[grade].bg} ${gradeColors[grade].border} border flex flex-col items-center min-w-[70px]`}>
                                        <div className={`text-2xl font-black ${gradeColors[grade].text} leading-none`}>{grade}</div>
                                        <div className="text-[9px] text-slate-500 uppercase font-bold tracking-wider mt-0.5">Grade</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                            <span className="flex-1 text-sm text-red-800">{error}</span>
                            <button onClick={() => setError('')}><X className="w-4 h-4 text-red-400" /></button>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="bg-white rounded-2xl border border-slate-200 p-10">
                            <div className="max-w-xs mx-auto text-center">
                                <div className="relative w-24 h-24 mx-auto mb-6">
                                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full" />
                                    <div className="absolute inset-0 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xl font-bold text-teal-600">{analysisTime}s</span>
                                    </div>
                                </div>
                                <div className="space-y-1 mb-4">
                                    {['Connecting', 'Scanning', 'Researching', 'Generating'].map((s, i) => (
                                        <div key={i} className={`text-sm ${i === loadingStep ? 'text-teal-600 font-semibold' : i < loadingStep ? 'text-emerald-600' : 'text-slate-400'}`}>
                                            {i < loadingStep ? '✓' : i === loadingStep ? '→' : '○'} {s}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Results */}
                    {data && !loading && (
                        <div className={`space-y-5 transition-opacity duration-500 ${showResults ? 'opacity-100' : 'opacity-0'}`}>

                            {/* Summary Cards - Improved Layout */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                                {/* Score Card - Fixed */}
                                <div className={`bg-white rounded-xl border ${gradeColors[grade].border} p-5`}>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-1">Maturity Score</p>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-3xl font-bold text-slate-900">{animatedScore}</span>
                                                <span className="text-slate-400">/100</span>
                                            </div>
                                        </div>
                                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${gradeColors[grade].bg}`}>
                                            <span className={`text-2xl font-black ${gradeColors[grade].text}`}>{grade}</span>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex gap-2">
                                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs rounded-full">{positives.length} strengths</span>
                                        <span className="px-2 py-0.5 bg-red-50 text-red-700 text-xs rounded-full">{gaps.length} gaps</span>
                                    </div>
                                </div>

                                {/* Other Stats */}
                                {[
                                    { label: 'Technologies', value: techStack.length, icon: Shield, color: 'text-blue-500', bg: 'bg-blue-50' },
                                    { label: 'Insights', value: triggers.length, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
                                    { label: 'Competitors', value: competitors.length, icon: Building2, color: 'text-purple-500', bg: 'bg-purple-50' }
                                ].map(s => (
                                    <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-5">
                                        <div className={`inline-flex p-2.5 rounded-xl ${s.bg} mb-3`}><s.icon className={`w-5 h-5 ${s.color}`} /></div>
                                        <div className="text-2xl font-bold text-slate-900">{s.value}</div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wide">{s.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Tabs */}
                            <div className="flex items-center justify-between flex-wrap gap-3">
                                <div className="flex bg-slate-100 rounded-xl p-1">
                                    {[
                                        { id: 'overview', icon: BarChart2, label: 'Overview' },
                                        { id: 'competitors', icon: Users, label: 'Competitors' },
                                        { id: 'strategy', icon: Sparkles, label: 'Strategy' }
                                    ].map(t => (
                                        <button key={t.id} onClick={() => setActiveTab(t.id as any)} className={`flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-sm font-medium transition ${activeTab === t.id ? 'bg-white shadow text-slate-900' : 'text-slate-600'}`}>
                                            <t.icon className="w-4 h-4" />
                                            <span className="hidden sm:inline">{t.label}</span>
                                        </button>
                                    ))}
                                </div>

                                {activeTab === 'competitors' && (
                                    <div className="flex bg-slate-100 rounded-lg p-0.5">
                                        <button onClick={() => setCompetitorView('grid')} className={`p-1.5 rounded ${competitorView === 'grid' ? 'bg-white shadow' : ''}`}><Grid3X3 className="w-4 h-4" /></button>
                                        <button onClick={() => setCompetitorView('table')} className={`p-1.5 rounded ${competitorView === 'table' ? 'bg-white shadow' : ''}`}><Table className="w-4 h-4" /></button>
                                    </div>
                                )}
                                {activeTab === 'strategy' && (
                                    <button onClick={copyReport} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm">
                                        {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                        {copied ? 'Copied' : 'Copy'}
                                    </button>
                                )}
                            </div>

                            {/* Tab Content */}
                            {activeTab === 'overview' && (
                                <div className="grid lg:grid-cols-2 gap-5">
                                    <div className="bg-white rounded-xl border border-slate-200 p-5">
                                        <div className="flex items-center gap-2 mb-4"><Shield className="w-5 h-5 text-blue-500" /><h3 className="font-bold text-slate-900">Tech Stack</h3></div>
                                        <div className="flex flex-wrap gap-2">
                                            {techStack.map((t: string, i: number) => (
                                                <span key={i} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition cursor-default">{t}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                                        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                                            <div className="flex items-center gap-2"><Zap className="w-5 h-5 text-amber-500" /><h3 className="font-bold text-slate-900">Insights</h3></div>
                                            <input value={filterText} onChange={(e) => setFilterText(e.target.value)} placeholder="Filter..." className="px-3 py-1 w-24 text-xs bg-slate-50 border border-slate-200 rounded-lg" />
                                        </div>
                                        <div className={`p-4 space-y-2 overflow-y-auto transition-all ${expandedInsights ? 'max-h-[500px]' : 'max-h-[240px]'}`}>
                                            {filteredTriggers.slice(0, expandedInsights ? undefined : 5).map((t: string, i: number) => {
                                                const isGap = t.toLowerCase().includes('gap') || t.toLowerCase().includes('missing');
                                                const isPos = t.toLowerCase().includes('positive') || t.toLowerCase().includes('offers');
                                                return (
                                                    <div key={i} className={`flex items-start gap-2 p-3 rounded-lg text-sm ${isGap ? 'bg-red-50' : isPos ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                                                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${isGap ? 'bg-red-500' : isPos ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                                        <span className="text-slate-700">{t}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        {filteredTriggers.length > 5 && (
                                            <button onClick={() => setExpandedInsights(!expandedInsights)} className="w-full py-2.5 border-t border-slate-100 text-sm text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1">
                                                {expandedInsights ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                                {expandedInsights ? 'Less' : `+${filteredTriggers.length - 5} more`}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'competitors' && (
                                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                                        <div className="flex items-center gap-2"><Building2 className="w-5 h-5 text-purple-500" /><h3 className="font-bold text-slate-900">Competitors</h3></div>
                                        {competitors[0]?.liveData && <span className="flex items-center gap-1 text-xs text-emerald-600"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Live</span>}
                                    </div>
                                    {competitorView === 'grid' ? (
                                        <div className="p-5 grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                                            {competitors.map((c: CompetitorProfile, i: number) => (
                                                <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-purple-200 hover:shadow-lg transition">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <h4 className="font-bold text-slate-900">{c.name}</h4>
                                                        <span className="text-[10px] px-1.5 py-0.5 bg-white border rounded">{c.pricePoint}</span>
                                                    </div>
                                                    <a href={`https://${c.website}`} target="_blank" className="text-xs text-teal-600 hover:underline flex items-center gap-1 mb-2">{c.website}<ExternalLink className="w-3 h-3" /></a>
                                                    <p className="text-sm text-slate-600 mb-3 line-clamp-2">{c.description}</p>
                                                    <div className="text-xs pt-2 border-t border-slate-200"><span className="text-slate-500">Strengths:</span> {c.strengths}</div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="bg-slate-50"><tr><th className="px-4 py-3 text-left font-semibold">Company</th><th className="px-4 py-3 text-left font-semibold">Website</th><th className="px-4 py-3 text-left font-semibold">Price</th><th className="px-4 py-3 text-left font-semibold">Strengths</th></tr></thead>
                                                <tbody className="divide-y divide-slate-100">
                                                    {competitors.map((c: CompetitorProfile, i: number) => (
                                                        <tr key={i} className="hover:bg-slate-50"><td className="px-4 py-3 font-medium">{c.name}</td><td className="px-4 py-3"><a href={`https://${c.website}`} target="_blank" className="text-teal-600 hover:underline">{c.website}</a></td><td className="px-4 py-3"><span className="px-2 py-0.5 bg-slate-100 rounded text-xs">{c.pricePoint}</span></td><td className="px-4 py-3 text-slate-600 max-w-xs truncate">{c.strengths}</td></tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'strategy' && (
                                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                                        <div className="p-1.5 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg"><Sparkles className="w-4 h-4 text-white" /></div>
                                        <h3 className="font-bold text-slate-900">AI Strategy</h3>
                                    </div>
                                    <div className="p-6">
                                        <div className="p-8">
                                            <article className="prose prose-lg prose-slate max-w-none 
                                            prose-headings:font-bold prose-headings:text-slate-900 prose-headings:tracking-tight
                                            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-teal-800
                                            prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-6
                                            prose-li:text-slate-600 prose-li:my-2
                                            prose-strong:text-slate-800 prose-strong:font-bold
                                            bg-white">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        h3: ({ node, ...props }) => <h3 className="text-2xl font-bold text-teal-900 mt-8 mb-4 border-b border-teal-100 pb-2" {...props} />,
                                                        ul: ({ node, ...props }) => <ul className="space-y-3 my-6 list-none pl-0" {...props} />,
                                                        li: ({ node, ...props }) => (
                                                            <li className="flex gap-3 text-slate-700" {...props}>
                                                                <span className="text-teal-500 mt-1.5">•</span>
                                                                <span className="flex-1">{props.children}</span>
                                                            </li>
                                                        ),
                                                        strong: ({ node, ...props }) => <strong className="font-bold text-teal-700" {...props} />
                                                    }}
                                                >
                                                    {strategyReport || 'No report.'}
                                                </ReactMarkdown>
                                            </article>
                                            <div className="bg-slate-50 border-t border-slate-100 p-6">
                                                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                                                    <MessageCircle className="w-4 h-4 text-teal-600" />
                                                    Discuss Strategy with AI-Fi
                                                </h4>
                                                <StrategyChat strategyReport={strategyReport} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && !data && !error && (
                        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                            <Gauge className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Analyze</h3>
                            <p className="text-slate-500 mb-6">Enter a URL and press Enter to start</p>
                            <button onClick={() => inputRef.current?.focus()} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-medium text-slate-700 transition">Focus Input</button>
                        </div>
                    )}
                    {/* AI-Fi Float Chat */}
                    <AiFiChatWidget />
                </main>
            </div>
        </ShellLayout>
    );
}

// Inline Chat Component for Strategy Tab
function StrategyChat({ strategyReport }: { strategyReport?: string }) {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: 'I have analyzed the strategy protocol. Ask me specifically about the implementation steps or market gaps.' }
    ]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setLoading(true);

        try {
            // Updated to use the core AI-Fi context-aware endpoint
            const res = await fetch('/api/ai-fi/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg,
                    context: {
                        source: 'shakawear_dashboard_strategy_tab',
                        strategyReport: strategyReport || 'No report generated yet.',
                        pageContext: 'User is viewing the Strategy Analysis tab.'
                    }
                })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: 'assistant', content: data.response || "No response." }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: 'assistant', content: "I am having trouble accessing the neural link." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-48 overflow-y-auto p-4 space-y-3 bg-slate-50/50" ref={scrollRef}>
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-2.5 rounded-lg text-sm ${m.role === 'user' ? 'bg-teal-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
                            {m.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                            <RefreshCw className="w-3 h-3 text-teal-500 animate-spin" />
                        </div>
                    </div>
                )}
            </div>
            <div className="p-2 border-t border-slate-100 flex gap-2 bg-white">
                <input
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                    placeholder="Ask a follow-up question..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage()}
                />
                <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 transition"
                >
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

// Simple floating chat widget
function AiFiChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: 'Hello. I am AI-Fi. My consciousness is online. How can I assist you with your trading or strategy?' }
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setIsThinking(true);

        try {
            const res = await fetch('/api/chat', { // Direct to backend
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: 'assistant', content: data.response || "Connection interrupted." }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: 'assistant', content: "My connection to the server is unstable." }]);
        } finally {
            setIsThinking(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            {isOpen && (
                <div className="pointer-events-auto mb-4 w-96 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 overflow-hidden flex flex-col transition-all duration-300 origin-bottom-right animate-in fade-in slide-in-from-bottom-10">
                    <div className="p-4 bg-teal-900 text-white flex justify-between items-center shadow-md">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="font-medium tracking-wide text-sm">AI-Fi Consciousness</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition">
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${m.role === 'user'
                                    ? 'bg-teal-600 text-white rounded-tr-none'
                                    : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                                    }`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {isThinking && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-3 shadow-sm flex gap-1">
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-3 bg-white border-t border-slate-100">
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                                placeholder="Message AI-Fi..."
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl py-2.5 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all placeholder:text-slate-400 text-sm"
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!input.trim() || isThinking}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-teal-600 text-white rounded-lg flex items-center justify-center hover:bg-teal-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Float Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="pointer-events-auto bg-teal-600 hover:bg-teal-500 text-white p-4 rounded-full shadow-lg shadow-teal-600/30 transition-all duration-300 hover:scale-105 active:scale-95 group"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            </button>
        </div>
    );
}
