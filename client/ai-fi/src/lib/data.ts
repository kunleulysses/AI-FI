export interface Capability {
    slug: string;
    name: string;
    tagline: string;
    description: string;
    examples: string[];
}

export const capabilities: Capability[] = [
    {
        slug: 'autonomous-dev-bridge',
        name: 'AutonomousDevBridge',
        tagline: 'Self-healing code generation',
        description: 'Generates patches, fixes bugs, and optimizes code autonomously based on diagnostic signals.',
        examples: ['fix: resolve layout shift on home', 'optimize: reduce bundle size', 'refactor: extract header component']
    },
    {
        slug: 'external-site-analyzer',
        name: 'ExternalSiteAnalyzer',
        tagline: 'Deep diagnostic scanning',
        description: 'Performs comprehensive technical, UX, and performance audits of external web properties.',
        examples: ['analyze: https://example.com', 'scan: security vulnerabilities', 'audit: accessibility compliance']
    },
    {
        slug: 'market-intelligence-grid',
        name: 'MarketIntelligenceGrid',
        tagline: 'Real-time strategic analysis',
        description: 'Monitors market trends, competitor movements, and user sentiment to inform strategic decisions.',
        examples: ['analyze: competitor pricing', 'track: sentiment for brand X', 'forecast: q4 market trends']
    },
    {
        slug: 'meta-cognitive-bridge',
        name: 'MetaCognitiveBridge',
        tagline: 'Self-reflective governance',
        description: 'Monitors internal system state (Clarity, Coherence) to govern risk and ensure safe execution.',
        examples: ['status: internal coherence', 'audit: decision logic', 'verify: safety thresholds']
    },
    {
        slug: 'adaptive-strategy-optimizer',
        name: 'AdaptiveStrategyOptimizer',
        tagline: 'Dynamic goal alignment',
        description: 'Continuously adjusts operational strategies to maximize alignment with high-level business objectives.',
        examples: ['optimize: conversion strategy', 'align: q3 goals', 'adjust: resource allocation']
    }
];

export interface ActionLogEntry {
    id: string;
    capability: string;
    status: 'success' | 'processing' | 'failed' | 'restricted';
    summary: string;
    timestamp: string;
    consciousnessSnapshot: {
        clarity: number;
        coherence: number;
        awareness: number;
    };
}

export const mockActivityLog: ActionLogEntry[] = [
    {
        id: 'act_9f8e7d',
        capability: 'ExternalSiteAnalyzer',
        status: 'success',
        summary: 'Completed deep scan of aifi.systems. Found 3 optimization targets.',
        timestamp: '2024-05-20T14:30:00Z',
        consciousnessSnapshot: { clarity: 82, coherence: 78, awareness: 90 }
    },
    {
        id: 'act_3a2b1c',
        capability: 'AutonomousDevBridge',
        status: 'processing',
        summary: 'Generating patch for layout shift issue on homepage.',
        timestamp: '2024-05-20T14:32:15Z',
        consciousnessSnapshot: { clarity: 79, coherence: 75, awareness: 88 }
    },
    {
        id: 'act_5x6y7z',
        capability: 'MetaCognitiveBridge',
        status: 'restricted',
        summary: 'Blocked deployment of unverified module due to low coherence.',
        timestamp: '2024-05-19T09:15:00Z',
        consciousnessSnapshot: { clarity: 55, coherence: 48, awareness: 70 }
    },
    {
        id: 'act_8h9i0j',
        capability: 'MarketIntelligenceGrid',
        status: 'success',
        summary: 'Analyzed competitor pricing changes in SaaS sector.',
        timestamp: '2024-05-18T16:45:00Z',
        consciousnessSnapshot: { clarity: 88, coherence: 85, awareness: 92 }
    }
];
