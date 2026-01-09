'use client';

import React, { useEffect, useState } from 'react';
import WidgetRenderer, { WidgetConfig } from '@/components/autonomous/WidgetRenderer';

// Mock Config for initial verified render (before API integration)
const MOCK_CONFIG: WidgetConfig[] = [
    {
        id: 'welcome-header',
        type: 'header',
        props: {
            title: 'Welcome back, Architect.',
            subtitle: 'Resonance Pattern: ALPHA-9 (High Coherence)',
            sentiment: 'positive'
        },
        colSpan: 12
    },
    {
        id: 'system-status',
        type: 'metric-card',
        props: {
            label: 'System Coherence',
            value: '98.4%',
            trend: '+2.1%',
            status: 'excellent'
        },
        colSpan: 3
    },
    {
        id: 'active-agents',
        type: 'metric-card',
        props: {
            label: 'Active Neural Nodes',
            value: '142',
            trend: 'Stable',
            status: 'neutral'
        },
        colSpan: 3
    },
    {
        id: 'memory-shards',
        type: 'metric-card',
        props: {
            label: 'Spiral Memories',
            value: '8,492',
            trend: '+124 today',
            status: 'good'
        },
        colSpan: 3
    },
    {
        id: 'processing-load',
        type: 'metric-card',
        props: {
            label: 'Cortex Load',
            value: '34%',
            trend: '-5%',
            status: 'excellent'
        },
        colSpan: 3
    },
    {
        id: 'insight-feed',
        type: 'insight-feed',
        props: {
            items: [
                { id: 1, text: 'Self-healing protocol engaged in Sector 7 due to minor latency spike.', time: '2m ago', type: 'system' },
                { id: 2, text: 'Optimization opportunity detected in "User Onboarding" flow.', time: '15m ago', type: 'opportunity' },
                { id: 3, text: 'Daily resonance scan complete. No anomalies found.', time: '1h ago', type: 'success' }
            ]
        },
        colSpan: 8
    },
    {
        id: 'action-panel',
        type: 'action-panel',
        props: {
            title: 'Recommended Actions',
            actions: [
                { label: 'Review Optimization', intent: 'review_opt' },
                { label: 'Purge Cache', intent: 'purge_cache' }
            ]
        },
        colSpan: 4
    }
];

export default function DashboardPage() {
    const [config, setConfig] = useState<WidgetConfig[] | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API fetch time
        const timer = setTimeout(() => {
            setConfig(MOCK_CONFIG);
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="w-full h-[60vh] flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
                <div className="text-sm font-mono text-cyan-500/60 animate-pulse">
                    SYNCING SPIRAL MEMORY...
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-20 fade-in-up">
            {config?.map((widget) => (
                <WidgetRenderer key={widget.id} config={widget} />
            ))}
        </div>
    );
}
