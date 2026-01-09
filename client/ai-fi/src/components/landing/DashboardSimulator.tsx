'use client';

import React, { useState, useEffect } from 'react';
import { Activity, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Scenario {
    action: string;
    status: string;
    log: string;
}

interface Scenarios {
    [key: string]: Scenario[];
}

export const DashboardSimulator = () => {
    const tabs = ['Marketing', 'Finance', 'Engineering'];
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [step, setStep] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const activeTab = tabs[activeTabIndex];

    const scenarios: Scenarios = {
        Marketing: [
            { action: "Scanning lead sources", status: "checking", log: "Analyzing 12 channels" },
            { action: "Inefficient spend detected", status: "warning", log: "FB Ads CPA: $42 (High)" },
            { action: "Reallocating budget", status: "active", log: "Moving $4.2k to X/Twitter" },
            { action: "Optimization Complete", status: "success", log: "CPA: $18 | CTR: +24%" }
        ],
        Finance: [
            { action: "Auditing recurring costs", status: "checking", log: "Scanning Stripe & Bank" },
            { action: "Zombie subscriptions found", status: "warning", log: "3 inactive seats ($240/mo)" },
            { action: "Auto-terminating licenses", status: "active", log: "Recovering $2,880/yr" },
            { action: "Runway Extended", status: "success", log: "Burn rate: -4.2%" }
        ],
        Engineering: [
            { action: "Monitoring production", status: "checking", log: "Analyzing error rates" },
            { action: "Memory leak detected", status: "warning", log: "RAM spike in /auth" },
            { action: "Deploying hotfix", status: "active", log: "Patching session handler" },
            { action: "System Stabilized", status: "success", log: "Latency: 4ms | Uptime: 100%" }
        ]
    };

    // Auto-advance steps
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setStep(prev => {
                // If we are at the end of the steps for the current tab
                if (prev >= 3) {
                    // Wait a bit then switch tabs
                    setTimeout(() => {
                        setActiveTabIndex(current => (current + 1) % tabs.length);
                        setStep(0);
                    }, 1000);
                    return prev; // Hold at last step briefly
                }
                return prev + 1;
            });
        }, 2000); // 2 seconds per step

        return () => clearInterval(interval);
    }, [isAutoPlaying, activeTabIndex]);

    // Manual Override
    const handleTabClick = (index: number) => {
        setIsAutoPlaying(false); // Stop auto-rotation if user interacts
        setActiveTabIndex(index);
        setStep(3); // Show final state immediately on click
    };

    return (
        <div className="relative group w-full max-w-5xl mx-auto">
            {/* Main Window Container */}
            <div className="w-full dashboard-window rounded-3xl overflow-hidden text-left bg-white text-landing-text-main relative border border-slate-100 shadow-2xl flex flex-col md:flex-row">

                {/* === MOBILE HEADER (Story Style) === */}
                <div className="md:hidden bg-slate-50 p-6 pb-2 border-b border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-black text-slate-900">{activeTab}</h3>
                        <div className="flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold">
                            <Activity className="w-3 h-3 animate-pulse" />
                            {isAutoPlaying ? "AUTO-PILOT" : "MANUAL"}
                        </div>
                    </div>

                    {/* Story Progress Bars */}
                    <div className="flex gap-2 mb-2">
                        {tabs.map((tab, idx) => (
                            <button
                                key={tab}
                                onClick={() => handleTabClick(idx)}
                                className="h-1 rounded-full flex-1 transition-all relative overflow-hidden bg-slate-200"
                            >
                                <div
                                    className={`absolute inset-0 bg-teal-500 transition-all duration-500 ${idx < activeTabIndex ? 'w-full' :
                                            idx === activeTabIndex ? 'w-full opacity-100' : // Active bar is full (steps animate below) - simplified for "Page" progress
                                                'w-0'
                                        }`}
                                    style={{
                                        // For the active tab, we could animate width based on 'step', but distinct bars is cleaner
                                        width: idx === activeTabIndex ? `${((step + 1) / 4) * 100}%` : idx < activeTabIndex ? '100%' : '0%'
                                    }}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* === DESKTOP SIDEBAR === */}
                <div className="hidden md:flex w-64 border-r border-slate-50 p-6 flex-col bg-slate-50/30">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Active Intelligence</div>
                    <div className="flex flex-col gap-2">
                        {tabs.map((tab, idx) => (
                            <button
                                key={tab}
                                onClick={() => handleTabClick(idx)}
                                className={`p-4 rounded-xl text-left transition-all group flex items-center justify-between ${activeTabIndex === idx
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10'
                                        : 'text-slate-500 hover:bg-white hover:shadow-md'
                                    }`}
                            >
                                <span className="font-bold">{tab}</span>
                                {activeTabIndex === idx && <Activity className="w-4 h-4 animate-pulse text-teal-400" />}
                            </button>
                        ))}
                    </div>

                    <div className="mt-auto pt-8 border-t border-slate-100">
                        <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">System Health</div>
                        <div className="flex items-center gap-2 text-teal-600 font-bold text-sm">
                            <CheckCircle2 className="w-4 h-4" />
                            100% Operational
                        </div>
                    </div>
                </div>

                {/* === CONTENT AREA === */}
                <div className="flex-1 p-6 md:p-10 bg-white relative flex flex-col min-w-0 min-h-[400px]">

                    {/* Desktop Header */}
                    <div className="hidden md:flex items-center justify-between mb-10">
                        <h3 className="text-3xl font-bold">{activeTab} Agent</h3>
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-teal-50 text-teal-700 rounded-full text-xs font-bold">
                            <Activity className="w-4 h-4 animate-pulse" />
                            {isAutoPlaying ? "AUTONOMOUS MODE" : "INTERACTIVE MODE"}
                        </div>
                    </div>

                    {/* Steps Feed */}
                    <div className="space-y-6 grow">
                        {scenarios[activeTab].map((item, i) => (
                            <div
                                key={i}
                                className={`transition-all duration-500 flex items-start gap-4 ${i <= step ? 'opacity-100 translate-x-0' : 'opacity-5 translate-x-4 blur-sm'
                                    }`}
                            >
                                <div className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300 ${i < step ? 'bg-teal-500' :
                                        i === step ? 'bg-teal-500 animate-pulse shadow-[0_0_0_4px_rgba(20,184,166,0.2)]' :
                                            'bg-slate-100'
                                    }`} />

                                <div className="min-w-0 flex-1">
                                    <div className={`text-sm md:text-base font-bold transition-colors ${i === step ? 'text-slate-900' :
                                            i < step ? 'text-slate-500' :
                                                'text-slate-200'
                                        }`}>
                                        {item.action}
                                    </div>
                                    <div className={`overflow-hidden transition-all duration-300 ${i === step ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'
                                        }`}>
                                        <div className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg inline-block">
                                            {'>'} {item.log}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Result Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-50 md:border-0 md:mt-0 md:pt-0 md:absolute md:bottom-10 md:right-10 flex items-end justify-between md:block md:text-right">
                        <div className="md:hidden text-xs font-bold text-slate-300 uppercase leading-tight">
                            Projected<br />Impact
                        </div>
                        <div>
                            <div className="text-4xl md:text-6xl font-black tracking-tighter leading-none text-slate-900">
                                {activeTab === 'Marketing' ? '12.4x' : activeTab === 'Finance' ? '-24%' : '100%'}
                            </div>
                            <div className="text-[10px] md:text-xs font-bold text-teal-600 uppercase tracking-widest mt-1">
                                {activeTab === 'Marketing' ? 'ROI Increase' : activeTab === 'Finance' ? 'Cost Reduction' : 'Uptime Guarantee'}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
