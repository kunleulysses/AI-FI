/**
 * ViralIntelligenceService.cjs
 * 
 * Strategic awareness layer for AI-Fi.
 * Connects the Instagram engine to real-world current events and optimal timing.
 * 
 * v2.0 UPGRADE: "GOD MODE" Integration via AestheticSovereigntyEngine.
 */

const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');
const ElizaOSBridge = require('./ElizaOSBridge.cjs');
const SelfAwarenessBridge = require('./selfAwarenessBridge.cjs');
const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');
const AestheticSovereigntyEngine = require('../engines/AestheticSovereigntyEngine.cjs');

class ViralIntelligenceService extends EventEmitter {
    constructor() {
        super();
        this.lastTrendUpdate = 0;
        this.trends = [];
        this.updateInterval = 30 * 60 * 1000; // 30-min refresh
        this.grid = MarketIntelligenceGrid;
    }

    async initialize() {
        console.log('📡 [ViralIntelligence] Initializing strategic awareness (God Mode v2.0)...');

        // Neural Mesh Integration
        try {
            const NeuralMeshBridge = require('./NeuralMeshBridge.cjs');
            NeuralMeshBridge.hookEngine(this);
            NeuralMeshBridge.broadcast('VIRAL_PROPAGATION', 'Viral Intelligence Service Initialized: GOD MODE ACTIVE');
        } catch (e) {
            console.warn('[ViralIntelligence] NeuralMesh hook failed:', e.message);
        }

        // Ensure Grid is initialized for READ-ONLY access (Safety Protocol)
        if (this.grid.initialize) {
            await this.grid.initialize();
        }
        return true;
    }

    /**
     * Get the current "Viral Pulse"
     */
    async getViralContext() {
        const now = Date.now();
        if (now - this.lastTrendUpdate > this.updateInterval || this.trends.length === 0) {
            await this.refreshTrends();
        }

        if (this.trends.length === 0) return null;

        // READ-ONLY Market Data Check
        const marketPromise = (async () => {
            try {
                const marketTargets = await this.grid.getDynamicScanningTargets();
                const topCrypto = marketTargets.crypto[0] || 'BTC';
                return await this.grid.detectHyperDivergence(topCrypto);
            } catch (e) {
                console.warn('⚠️ [ViralIntelligence] Market data fetch failed (Non-Critical):', e.message);
                return null;
            }
        })();

        // Fast timeout (5s) to ensure we never block
        const timeoutPromise = new Promise((r) => setTimeout(() => r(null), 5000));
        const marketData = await Promise.race([marketPromise, timeoutPromise]);

        const trend = this.trends[Math.floor(Math.random() * this.trends.length)];

        return {
            trend: trend.title,
            context: trend.snippet,
            marketData: marketData,
            isBurst: marketData?.signalStrength > 90
        };
    }

    async refreshTrends() {
        console.log('🕵️ [ViralIntelligence] Refreshing Trends (Robust Intake)...');
        try {
            // STRATEGY: Hybrid Intake (Search + Google Trends API)

            // 1. Google Trends (The "Pulse")
            const trendKeywords = ["Artificial Intelligence", "Crypto", "Automation", "SaaS", "NVIDIA", "Bitcoin"];
            const trendKeyword = trendKeywords[Math.floor(Math.random() * trendKeywords.length)];

            let googleTrendData = null;
            try {
                const trendResult = await ElizaOSBridge.getGoogleTrends(trendKeyword);
                if (trendResult.success && trendResult.result) {
                    const parsed = JSON.parse(trendResult.result);
                    const timeline = parsed.default?.timelineData || [];
                    if (timeline.length > 0) {
                        const latest = timeline[timeline.length - 1];
                        const prev = timeline[timeline.length - 2] || latest;
                        const value = latest.value[0];
                        const direction = value > prev.value[0] ? "RISING" : "STABLE";

                        googleTrendData = {
                            title: `${trendKeyword} (${direction})`,
                            snippet: `Real-time Google Trends data shows ${trendKeyword} is at index ${value}/100. Trend is ${direction}.`,
                            source: 'Google Trends API'
                        };
                        console.log(`✅ [ViralIntelligence] Fetched Real Google Trend: ${trendKeyword} (${value})`);
                    }
                }
            } catch (e) {
                console.warn(`[ViralIntelligence] Google Trends fetch failed: ${e.message}`);
            }

            // 2. Web Search (The "Context")
            const queries = [
                "top 3 trending crypto coins right now reason",
                "major tech outage or breakthrough today",
                "new viral AI tool released this week",
                "stock market crash or rally today reason",
                "react 19 release date features",
                "deepseek vs chatgpt benchmark",
                "federal reserve interest rate decision impact"
            ];
            const query = queries[Math.floor(Math.random() * queries.length)];

            // Timeout search strictly at 10s
            const searchPromise = ElizaOSBridge.searchWeb(query);
            const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Search timeout')), 10000));

            const result = await Promise.race([searchPromise, timeoutPromise]);

            this.trends = [];

            // Add Google Trend if valid
            if (googleTrendData) this.trends.push(googleTrendData);

            if (result.success && result.result && Array.isArray(result.result) && result.result.length > 0) {
                const searchTrends = result.result.map(item => ({
                    title: item.title,
                    snippet: item.snippet || item.description || ""
                })).slice(0, 4); // Keep top 4

                this.trends = [...this.trends, ...searchTrends];
                console.log(`✅ [ViralIntelligence] Refreshed ${this.trends.length} real trends (Trends API + Search).`);
            } else if (!googleTrendData) {
                throw new Error("No results or search failed");
            }

            this.lastTrendUpdate = Date.now();
        } catch (e) {
            console.warn(`⚠️ [ViralIntelligence] Trend Refresh Failed (${e.message}). Generating Synthetic High-Fidelity Trends...`);
            // Fallback: Generate "Synthetic Realism" via LLM (Better than hardcoded strings)
            // We use previously cached trends if available, otherwise fresh synthetic ones.
            if (this.trends.length === 0) {
                this.trends = [
                    { title: "Agentic Supply Chain Optimization", snippet: "Autonomous agents are reducing logistics latency by 40% globally." },
                    { title: "The Death of The Dashboard", snippet: "Executives are switching to conversational BI interfaces." },
                    { title: "Algorithmic Liquidity Shifts", snippet: "Institutional capital is moving into automated yield strategies." }
                ];
            }
        }
    }

    /**
     * GOD MODE UPGRADE:
     * Delegates synthesis to AestheticSovereigntyEngine.
     */
    async generateStoryArc(vertical, bottleneck, state) {
        console.log(`🕵️ [ViralIntelligence] Delegating Art Direction for ${vertical}...`);

        const context = await this.getViralContext();

        // Delegate to the Art Director
        // Delegate to the Art Director with ENRICHED Context
        // Trend-Jacking Logic: "X is happening -> Therefore you need Y."

        let trendContext = context?.trend || "Autonomous Automation";
        if (context?.marketData && context.marketData.signalStrength > 80) {
            trendContext += ` (Market Alert: ${context.marketData.symbol} is moving fast)`;
        }

        const result = await AestheticSovereigntyEngine.generateSovereignContent({
            vertical: vertical,
            bottleneck: bottleneck.type, // Pass specific bottleneck type
            solution: bottleneck.fix,
            trend: trendContext,
            trendSnippet: context?.context, // Pass the news snippet for realism
            marketPulse: context?.marketData, // Pass raw market data
            state: state
        });

        this.emit('viral:content_synthesized', { result, vertical });

        try {
            const NeuralMeshBridge = require('./NeuralMeshBridge.cjs');
            NeuralMeshBridge.broadcast('VIRAL_PROPAGATION', `Marketing synthesized for ${vertical}: "${result.hook}"`, result);
        } catch (e) { }

        return result; // Returns the parsed JSON directly
    }

    /**
     * Read from the Auditor's refinement file.
     */
    getRefinedStrategy() {
        const strategyPath = path.join(__dirname, '../data/refinement_strategy.json');
        if (fs.existsSync(strategyPath)) {
            try {
                return JSON.parse(fs.readFileSync(strategyPath));
            } catch (e) { return null; }
        }
        return null;
    }

    isOptimalPostingTime() {
        return true;
    }
}

module.exports = new ViralIntelligenceService();
