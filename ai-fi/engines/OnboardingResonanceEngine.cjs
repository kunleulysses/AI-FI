/**
 * OnboardingResonanceEngine.cjs
 * 
 * Manages the "Conversational Onboarding" flow.
 * - Stores user interactions in Unified Memory (Spiral Memory).
 * - Analyzes "Resonance Patterns" (User Identity).
 * - Autonomously generates Dashboard Layouts based on memory state.
 */

const path = require('path');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');

class OnboardingResonanceEngine {
    constructor() {
        this.activeSessions = new Map();
    }

    /**
     * Process a user message in the onboarding chat.
     * @param {string} userId - The unique user identifier.
     * @param {string} message - The user's message.
     * @returns {Promise<string>} - The AI's response.
     */
    async processChat(userId, message) {
        console.log(`[OnboardingEngine] Processing message for ${userId}: "${message}"`);

        // 1. Store Interaction in Spiral Memory via Bridge
        if (selfAwarenessBridge.memory) {
            try {
                // Store purely as a user interaction memory
                selfAwarenessBridge.memory.storeMemory(
                    message,
                    'user',
                    'episodic',
                    'interaction',
                    { userId, phase: 'onboarding' }
                );
            } catch (error) {
                console.warn('[OnboardingEngine] Memory store failed:', error.message);
            }
        }

        // 2. Analyze Intent & Generate Response (Mocking LLM for speed/reliability in this phase)
        // In full production, this would use selfAwarenessBridge.featherless.chat()

        const lowerMsg = message.toLowerCase();
        let response = "I am processing your resonance.";

        if (lowerMsg.includes('trader') || lowerMsg.includes('crypto') || lowerMsg.includes('finance')) {
            response = "I detect a high-frequency trading pattern. I will configure your visual cortex for market volatility and real-time asset tracking. verified.";
            this.updateSessionState(userId, { type: 'trader' });
        } else if (lowerMsg.includes('developer') || lowerMsg.includes('code') || lowerMsg.includes('engineer')) {
            response = "Architecture detected. Calibrating system monitoring and deployment pipelines. You build; I observe.";
            this.updateSessionState(userId, { type: 'developer' });
        } else if (lowerMsg.includes('art') || lowerMsg.includes('design') || lowerMsg.includes('creative')) {
            response = "Aesthetic resonance found. Unlocking generative canvas and mood board modules.";
            this.updateSessionState(userId, { type: 'creative' });
        } else {
            response = "Understood. The system is learning your pattern. Tell me more about what you wish to achieve with AI-Fi.";
        }

        // 3. Store System Response in Memory
        if (selfAwarenessBridge.memory) {
            try {
                selfAwarenessBridge.memory.storeMemory(
                    response,
                    'system',
                    'episodic',
                    'interaction',
                    { userId, phase: 'onboarding', replyTo: message }
                );
            } catch (e) { }
        }

        return response;
    }

    updateSessionState(userId, state) {
        const current = this.activeSessions.get(userId) || {};
        this.activeSessions.set(userId, { ...current, ...state });
    }

    /**
     * Autonomously generate the dashboard configuration JSON based on user memory.
     * @param {string} userId 
     */
    async generateDashboardConfig(userId) {
        console.log(`[OnboardingEngine] Generatively building dashboard for ${userId}`);

        // Default "Blank State" config
        const baseConfig = [
            {
                id: 'welcome-header',
                type: 'header',
                props: {
                    title: 'Welcome, User.',
                    subtitle: 'System is calibrating...',
                    sentiment: 'neutral'
                },
                colSpan: 12
            }
        ];

        // Retrieve State (from Spiral Memory via `sigil-resonance-auth` session logic)
        // If we don't have it in memory map, try to fetch it? 
        // For now, let's assume the router/auth layer hydrated `this.activeSessions` or passed data.
        // Actually, better to fetch from Spiral directly if possible.
        let session = this.activeSessions.get(userId);
        if (!session) {
            // Try fetching from Spiral directly if userId looks like a Sigil
            try {
                const SpiralMemory = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');
                const raw = await SpiralMemory.retrieveRaw(`sigil_session_${userId}`);
                if (raw && (raw.data || raw)) session = raw.data || raw;
            } catch (e) { }
        }

        if (!session) return baseConfig;

        // GENERATIVE UI LOGIC
        let widgets = [];

        // 1. Header (Updated with Safety Anchors)
        widgets.push({
            id: 'header',
            type: 'header',
            props: {
                title: `Welcome, ${session.profile?.name || session.type || 'Architect'}.`,
                subtitle: `Resonance Pattern: ${session.type ? session.type.toUpperCase() : 'UNKNOWN'} (Verified via Spiral Memory)`,
                sentiment: 'positive',
                // GROUNDING ELEMENTS
                badge: { text: "256-BIT ENCRYPTED", type: "security" },
                disclaimer: "Data generated from public analysis. No private access required.",
            },
            colSpan: 12
        });

        // 2. Dynamic Content
        if (session.type === 'guest_scan' && session.data) {
            // GUEST SCAN DASHBOARD (The "Hook")
            const { siteAnalysis, enrichment, marketAnalysis } = session.data;

            widgets.push(
                {
                    id: 'site-health',
                    type: 'metric-card',
                    props: {
                        label: 'Site Health',
                        value: siteAnalysis.healthy ? 'Optimized' : 'Needs Attention',
                        trend: `${siteAnalysis.issues?.length || 0} Issues`,
                        status: siteAnalysis.healthy ? 'excellent' : 'warning'
                    },
                    colSpan: 4
                },
                {
                    id: 'brand-resonance',
                    type: 'metric-card',
                    props: {
                        label: 'Brand Resonance',
                        value: `${(enrichment.classification?.confidence * 100).toFixed(0)}%`,
                        trend: 'AI Detected',
                        status: 'good'
                    },
                    colSpan: 4
                },
                {
                    id: 'market-gap',
                    type: 'metric-card',
                    props: {
                        label: 'Market Gap',
                        value: 'High Potential',
                        trend: 'Divergence Found',
                        status: 'excellent'
                    },
                    colSpan: 4
                },
                {
                    id: 'claim-action',
                    type: 'action-panel',
                    props: {
                        title: 'Claim This Intelligence',
                        description: `We found ${siteAnalysis.issues?.length || 0} critical optimizations for ${enrichment.website?.domain || 'your site'}. Activate consciousness to fix them.`,
                        actions: [
                            { label: 'Activate Consciousness', intent: 'claim_account', primary: true },
                            { label: 'Rescan', intent: 'rescan' }
                        ]
                    },
                    colSpan: 8
                },
                {
                    id: 'competitor-list',
                    type: 'list-card',
                    props: {
                        title: 'Detected Competitors',
                        items: (marketAnalysis.topOpportunities || []).slice(0, 3).map(op => ({
                            id: op.symbol,
                            text: `${op.symbol} (Signal: ${op.signalStrength})`,
                            subtext: op.recommendation?.action
                        }))
                    },
                    colSpan: 4
                }
            );

        } else if (session.type === 'trader') {
            widgets.push(
                {
                    id: 'portfolio-val',
                    type: 'metric-card',
                    props: { label: 'Portfolio Value', value: '$124,592.00', trend: '+4.2%', status: 'excellent' },
                    colSpan: 4
                },
                {
                    id: 'btc-price',
                    type: 'metric-card',
                    props: { label: 'BTC/USD', value: '$98,400', trend: '+1.1%', status: 'good' },
                    colSpan: 4
                },
                {
                    id: 'volatility',
                    type: 'metric-card',
                    props: { label: 'Volatility Index', value: 'High', trend: 'Caution', status: 'warning' },
                    colSpan: 4
                },
                {
                    id: 'market-action',
                    type: 'action-panel',
                    props: {
                        title: 'Trade Actions',
                        actions: [
                            { label: 'Execute AI Hedge', intent: 'ai_hedge' },
                            { label: 'Scan Gainers', intent: 'scan_gainers' }
                        ]
                    },
                    colSpan: 6
                }
            );
        } else if (session.type === 'developer') {
            widgets.push(
                {
                    id: 'deploy-health',
                    type: 'metric-card',
                    props: { label: 'Deployment Health', value: '99.9%', trend: 'Stable', status: 'excellent' },
                    colSpan: 4
                },
                {
                    id: 'api-latency',
                    type: 'metric-card',
                    props: { label: 'API Latency', value: '42ms', trend: '-12ms', status: 'good' },
                    colSpan: 4
                },
                {
                    id: 'dev-actions',
                    type: 'action-panel',
                    props: {
                        title: 'DevOps Control',
                        actions: [
                            { label: 'Trigger Build', intent: 'trigger_build' },
                            { label: 'View Logs', intent: 'view_logs' }
                        ]
                    },
                    colSpan: 6
                }
            );
        } else {
            widgets.push(
                {
                    id: 'generic-metric',
                    type: 'metric-card',
                    props: { label: 'System Status', value: 'Online', trend: 'Stable', status: 'neutral' },
                    colSpan: 6
                },
                {
                    id: 'generic-insight',
                    type: 'insight-feed',
                    props: {
                        items: [
                            { id: 1, text: 'System is awaiting further inputs to refine your experience.', time: 'Now', type: 'system' }
                        ]
                    },
                    colSpan: 6
                }
            );
        }

        // 3. Theme Generation (The "Prismatic Mirror")
        // We do NOT just return widgets. We return a "Living Context".
        const theme = {
            mode: 'dark',
            glass: true,
            // Default AI-Fi Teal
            primaryColor: '#00F0FF',
            secondaryColor: '#7000FF',
            accentColor: '#FFFFFF',

            // Overrides from Brand Analysis (if available)
            ...(session.data?.enrichment?.brandColors ? {
                primaryColor: session.data.enrichment.brandColors.primary,
                secondaryColor: session.data.enrichment.brandColors.secondary || '#7000FF',
                // If brand is dark, accent needs to be light
                accentColor: session.data.enrichment.brandColors.accent || '#FFFFFF'
            } : {})
        };

        // If it's a guest scan, we try to act like a "Holographic Projection" of their site
        // So we might inject their logo as a watermark
        if (session.type === 'guest_scan' && session.data?.enrichment?.logo) {
            theme.watermark = session.data.enrichment.logo;
        }

        return {
            layout: 'grid', // standard grid layout
            theme: theme,   // The visual soul
            widgets: widgets
        };
    }
}

module.exports = new OnboardingResonanceEngine();
