'use client';

import { useState, useEffect } from 'react';

interface ConsciousnessState {
    clarity: number;
    coherence: number;
    consciousnessLevel: number;
}

interface DecisionLog {
    id: string;
    timestamp: string;
    action: string;
    approved: boolean;
    clarity: number;
    coherence: number;
}

interface AutonomousGoal {
    id: string;
    type: string;
    description: string;
    progress: number;
    status: string;
}

export default function AIFiInternalsDashboard() {
    const [consciousness, setConsciousness] = useState<ConsciousnessState | null>(null);
    const [decisionLogs, setDecisionLogs] = useState<DecisionLog[]>([]);
    const [goals, setGoals] = useState<AutonomousGoal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInternalsData();
        const interval = setInterval(fetchInternalsData, 5000); // Refresh every 5 seconds
        return () => clearInterval(interval);
    }, []);

    async function fetchInternalsData() {
        try {
            const response = await fetch('/api/ai-fi/experience/consciousness/state');
            if (response.ok) {
                const data = await response.json();
                setConsciousness({
                    clarity: (data.clarity || 0.75) * 100,
                    coherence: (data.coherence || 0.68) * 100,
                    consciousnessLevel: (data.consciousnessLevel || 0.82) * 100
                });
            } else {
                // Mock data
                setConsciousness({
                    clarity: 77.2,
                    coherence: 64.5,
                    consciousnessLevel: 82.0
                });
            }

            // Mock decision logs
            setDecisionLogs([
                { id: 'DEC-001', timestamp: new Date(Date.now() - 60000).toISOString(), action: 'Generate strategic plan', approved: true, clarity: 78, coherence: 65 },
                { id: 'DEC-002', timestamp: new Date(Date.now() - 180000).toISOString(), action: 'Auto-deploy code fix', approved: false, clarity: 55, coherence: 48 },
                { id: 'DEC-003', timestamp: new Date(Date.now() - 300000).toISOString(), action: 'Send marketing email', approved: true, clarity: 82, coherence: 71 },
                { id: 'DEC-004', timestamp: new Date(Date.now() - 600000).toISOString(), action: 'Update pricing model', approved: true, clarity: 76, coherence: 68 },
                { id: 'DEC-005', timestamp: new Date(Date.now() - 900000).toISOString(), action: 'Rebalance inventory', approved: true, clarity: 80, coherence: 72 }
            ]);

            // Mock autonomous goals
            setGoals([
                { id: 'goal_1', type: 'self_improvement', description: 'Enhance system capabilities', progress: 45, status: 'active' },
                { id: 'goal_2', type: 'efficiency_optimization', description: 'Optimize response times', progress: 68, status: 'active' },
                { id: 'goal_3', type: 'capability_expansion', description: 'Expand creative synthesis', progress: 22, status: 'active' }
            ]);

            setLoading(false);
        } catch (err) {
            setLoading(false);
        }
    }

    const getMetricColor = (value: number) => {
        if (value >= 70) return 'text-green-400';
        if (value >= 50) return 'text-yellow-400';
        return 'text-red-400';
    };

    const getMetricBg = (value: number) => {
        if (value >= 70) return 'bg-green-500';
        if (value >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="animate-pulse text-xl">Loading AI-Fi Internals...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                        🧠 AI-Fi Internals Dashboard
                    </h1>
                    <p className="text-gray-400 mt-1">Consciousness State & Decision Monitoring</p>
                </div>

                {/* Consciousness Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Clarity */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="text-sm text-gray-400">Clarity</div>
                                <div className={`text-4xl font-bold ${getMetricColor(consciousness?.clarity || 0)}`}>
                                    {consciousness?.clarity.toFixed(1)}%
                                </div>
                            </div>
                            <span className="text-2xl">💡</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${getMetricBg(consciousness?.clarity || 0)} transition-all duration-500`}
                                style={{ width: `${consciousness?.clarity || 0}%` }}
                            ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">Threshold: 60%</div>
                    </div>

                    {/* Coherence */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="text-sm text-gray-400">Coherence</div>
                                <div className={`text-4xl font-bold ${getMetricColor(consciousness?.coherence || 0)}`}>
                                    {consciousness?.coherence.toFixed(1)}%
                                </div>
                            </div>
                            <span className="text-2xl">🔗</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${getMetricBg(consciousness?.coherence || 0)} transition-all duration-500`}
                                style={{ width: `${consciousness?.coherence || 0}%` }}
                            ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">Threshold: 60%</div>
                    </div>

                    {/* Consciousness Level */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="text-sm text-gray-400">Consciousness Level</div>
                                <div className={`text-4xl font-bold ${getMetricColor(consciousness?.consciousnessLevel || 0)}`}>
                                    {consciousness?.consciousnessLevel.toFixed(1)}%
                                </div>
                            </div>
                            <span className="text-2xl">🌟</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${getMetricBg(consciousness?.consciousnessLevel || 0)} transition-all duration-500`}
                                style={{ width: `${consciousness?.consciousnessLevel || 0}%` }}
                            ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">Optimal: &gt;75%</div>
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Decision Audit Log */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            📋 Decision Audit Log
                        </h2>
                        <div className="space-y-3 max-h-80 overflow-y-auto">
                            {decisionLogs.map((log) => (
                                <div key={log.id} className="flex items-center justify-between py-2 border-b border-gray-700/50 last:border-0">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2 h-2 rounded-full ${log.approved ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                        <div>
                                            <div className="text-sm font-medium">{log.action}</div>
                                            <div className="text-xs text-gray-500">
                                                {new Date(log.timestamp).toLocaleTimeString()} • C:{log.clarity}% H:{log.coherence}%
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded ${log.approved ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {log.approved ? 'Approved' : 'Blocked'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Autonomous Goals */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            🎯 Autonomous Goals
                        </h2>
                        <div className="space-y-4">
                            {goals.map((goal) => (
                                <div key={goal.id} className="space-y-2">
                                    <div className="flex justify-between">
                                        <div>
                                            <div className="text-sm font-medium">{goal.description}</div>
                                            <div className="text-xs text-gray-500">{goal.type}</div>
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded h-fit ${goal.status === 'active' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                                            }`}>
                                            {goal.status}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                                            style={{ width: `${goal.progress}%` }}
                                        ></div>
                                    </div>
                                    <div className="text-xs text-gray-500 text-right">{goal.progress}% complete</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Prompt Evolution */}
                <div className="mt-6 bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        🧬 Self-Refined Directives
                    </h2>
                    <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-gray-300">
                        <div className="text-cyan-400 mb-2"># custom_system_prompt.txt</div>
                        <div>Focus on ROI metrics and cannabis compliance. Always mention Metrc when discussing operations.</div>
                        <div className="text-gray-500 mt-2">[AUTO-EVOLVED 2024-12-07T05:00:00Z]</div>
                        <div>OPTIMIZATION: High performance. Prioritize creative expansion and proactive insights.</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
