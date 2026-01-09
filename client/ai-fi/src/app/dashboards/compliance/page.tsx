'use client';

import { useState, useEffect } from 'react';

interface ComplianceStatus {
    score: number;
    criticalIssues: number;
    highIssues: number;
    mediumIssues: number;
    lastCheck: string;
    rules: Record<string, { id: string; name: string; passed: boolean; severity: string }>;
}

interface MetrcStatus {
    mode: string;
    authenticated: boolean;
    lastSync: string | null;
    licenseNumber: string;
}

export default function ComplianceDashboard() {
    const [compliance, setCompliance] = useState<ComplianceStatus | null>(null);
    const [metrc, setMetrc] = useState<MetrcStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchComplianceData();
        const interval = setInterval(fetchComplianceData, 60000); // Refresh every minute
        return () => clearInterval(interval);
    }, []);

    async function fetchComplianceData() {
        try {
            const response = await fetch('/api/ai-fi/compliance/status');
            if (response.ok) {
                const data = await response.json();
                setCompliance(data.compliance);
                setMetrc(data.metrc);
            } else {
                // Use mock data for demo
                setCompliance({
                    score: 92,
                    criticalIssues: 0,
                    highIssues: 1,
                    mediumIssues: 2,
                    lastCheck: new Date().toISOString(),
                    rules: {
                        inventory_tracking: { id: 'CA-INV-001', name: 'Real-time Inventory Tracking', passed: true, severity: 'critical' },
                        lab_testing: { id: 'CA-LAB-001', name: 'Lab Testing Requirement', passed: true, severity: 'critical' },
                        transfer_manifest: { id: 'CA-TRF-001', name: 'Transfer Manifest Required', passed: true, severity: 'critical' },
                        daily_limits: { id: 'CA-LIM-001', name: 'Customer Purchase Limits', passed: true, severity: 'high' },
                        waste_disposal: { id: 'CA-WST-001', name: 'Waste Disposal Tracking', passed: false, severity: 'high' }
                    }
                });
                setMetrc({
                    mode: 'mock',
                    authenticated: false,
                    lastSync: null,
                    licenseNumber: 'C10-0000001-LIC'
                });
            }
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch compliance data');
            setLoading(false);
        }
    }

    function getScoreColor(score: number): string {
        if (score >= 90) return 'text-green-400';
        if (score >= 70) return 'text-yellow-400';
        return 'text-red-400';
    }

    function getScoreBg(score: number): string {
        if (score >= 90) return 'bg-green-500/20 border-green-500/50';
        if (score >= 70) return 'bg-yellow-500/20 border-yellow-500/50';
        return 'bg-red-500/20 border-red-500/50';
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="animate-pulse text-xl">Loading Compliance Dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                            🛡️ Compliance Dashboard
                        </h1>
                        <p className="text-gray-400 mt-1">California Cannabis Compliance Monitoring</p>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                        Last Check: {compliance?.lastCheck ? new Date(compliance.lastCheck).toLocaleString() : 'Never'}
                    </div>
                </div>

                {/* Score Card */}
                <div className={`rounded-2xl border p-8 mb-8 ${compliance ? getScoreBg(compliance.score) : 'bg-gray-800'}`}>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm uppercase tracking-wider text-gray-400">Compliance Score</div>
                            <div className={`text-6xl font-bold ${compliance ? getScoreColor(compliance.score) : 'text-gray-400'}`}>
                                {compliance?.score || '--'}%
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-red-400">{compliance?.criticalIssues || 0}</div>
                                <div className="text-xs text-gray-400">Critical</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-yellow-400">{compliance?.highIssues || 0}</div>
                                <div className="text-xs text-gray-400">High</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-blue-400">{compliance?.mediumIssues || 0}</div>
                                <div className="text-xs text-gray-400">Medium</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Metrc Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            🌿 Metrc Connection
                        </h2>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Status</span>
                                <span className={metrc?.authenticated ? 'text-green-400' : 'text-yellow-400'}>
                                    {metrc?.authenticated ? '● Connected' : '● Mock Mode'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">License</span>
                                <span className="font-mono text-sm">{metrc?.licenseNumber || 'Not configured'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Last Sync</span>
                                <span>{metrc?.lastSync ? new Date(metrc.lastSync).toLocaleString() : 'Never'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            📋 Quick Actions
                        </h2>
                        <div className="space-y-2">
                            <button className="w-full py-2 px-4 bg-green-600/20 hover:bg-green-600/30 border border-green-600/50 rounded-lg text-green-400 transition-colors">
                                Run Compliance Check
                            </button>
                            <button className="w-full py-2 px-4 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-600/50 rounded-lg text-blue-400 transition-colors">
                                Generate Audit Report
                            </button>
                            <button className="w-full py-2 px-4 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-600/50 rounded-lg text-purple-400 transition-colors">
                                Sync with Metrc
                            </button>
                        </div>
                    </div>
                </div>

                {/* Rules Status */}
                <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                    <h2 className="text-lg font-semibold mb-4">Compliance Rules</h2>
                    <div className="space-y-3">
                        {compliance?.rules && Object.entries(compliance.rules).map(([key, rule]) => (
                            <div key={key} className="flex items-center justify-between py-2 border-b border-gray-700/50 last:border-0">
                                <div className="flex items-center gap-3">
                                    <span className={`w-3 h-3 rounded-full ${rule.passed ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    <div>
                                        <div className="font-medium">{rule.name}</div>
                                        <div className="text-xs text-gray-400">{rule.id}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`text-xs px-2 py-1 rounded ${rule.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                                            rule.severity === 'high' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {rule.severity.toUpperCase()}
                                    </span>
                                    <span className={rule.passed ? 'text-green-400' : 'text-red-400'}>
                                        {rule.passed ? '✓ Passed' : '✗ Failed'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
