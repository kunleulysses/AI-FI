/**
 * FlashReactionEngine.cjs
 * 
 * GENIUS UPGRADE #3: Solves the "Research Latency Problem"
 * 
 * OMEGA BATCH OPTIMIZATION:
 * Instead of 44 individual API calls, we fetch ONE batch of quotes
 * and distribute them across the parallel research workers.
 */

const GeminiResearchBridge = require('../services/GeminiResearchBridge.cjs');
const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');
const SpiralMemoryBridge = require('../services/spiralMemoryBridge.cjs');
const PublicClient = require('../services/PublicClient.cjs');
const VerifiedAssets = require('../config/verified-assets.cjs');
const { EventEmitter } = require('events');

class FlashReactionEngine extends EventEmitter {
    constructor() {
        super();
        this.name = 'FlashReactionEngine';

        this.researchCache = new Map();
        this.readyTrades = new Map();

        this.config = {
            cacheRefreshMs: 15 * 1000,   // OMEGA: 15-second refresh
            watchlist: {
                crypto: VerifiedAssets.CRYPTO_SYMBOLS,
                stocks: ['NVDA', 'TSLA', 'AMD', 'COIN', 'MSTR', 'UUP', 'FXE'],
                forex: ['EURUSD', 'GBPUSD', 'USDJPY']
            }
        };

        this.isRunning = false;
        this.isRefreshing = false;
    }

    async initialize() {
        console.log('⚡ [FlashReactionEngine] Initializing INSTANT REACTION mode...');
        await SpiralMemoryBridge.initialize();
        this.preCacheAllResearch().catch(e => {
            console.warn('[FlashReactionEngine] Background pre-cache error:', e.message);
        });
        this.startContinuousPreCache();
        console.log('✅ [FlashReactionEngine] Background pre-research started.');
        return this;
    }

    async preCacheAllResearch() {
        if (this.isRefreshing) return;
        this.isRefreshing = true;

        console.log('📚 [FlashReactionEngine] Starting BATCHED refresh cycle...');

        const allSymbols = [
            ...this.config.watchlist.crypto,
            ...this.config.watchlist.stocks,
            ...this.config.watchlist.forex
        ];

        // 1. Fetch ALL quotes in ONE batch (Major latency win)
        let batchQuotes = [];
        try {
            batchQuotes = await PublicClient.getQuotes(allSymbols);
            console.log(`📦 [FlashReactionEngine] Fetched ${batchQuotes.length} batch quotes.`);
        } catch (e) {
            console.error('❌ [FlashReactionEngine] Batch quote fetch failed:', e.message);
        }

        // 2. Parallelize research using the batched quotes
        const researchPromises = allSymbols.map(symbol => {
            const clean = symbol.replace('-CRYPTO', '').replace('-USD', '');
            const quote = batchQuotes.find(q => {
                const qSymbol = (q.symbol || q.instrument?.symbol || '').replace('-CRYPTO', '').replace('-USD', '');
                return qSymbol === clean;
            });
            return this.cacheResearch(symbol, quote);
        });

        await Promise.allSettled(researchPromises);

        console.log(`✅ [FlashReactionEngine] ${this.researchCache.size} assets cached & ready.`);
        this.isRefreshing = false;
    }

    async cacheResearch(symbol, quoteData = null) {
        try {
            // Pass the quoteData into detectDivergence to avoid individual API calls
            const divergence = await MarketIntelligenceGrid.detectDivergence(symbol, quoteData);

            let researchResult = null;
            const signalStrength = divergence?.signalStrength || 0;
            const isHighSignal = Math.abs(signalStrength) > 60;

            if (isHighSignal) {
                try {
                    const IntelligenceLoadBalancer = require('../services/IntelligenceLoadBalancer.cjs');
                    researchResult = await IntelligenceLoadBalancer.delegateTask(
                        `Quick analysis: ${symbol} - sentiment, momentum, risk. Return JSON with conviction 1-10.`
                    );
                } catch (e) { researchResult = null; }
            }

            if (!researchResult) {
                const technicalConviction = Math.min(10, Math.max(1, (Math.abs(signalStrength) || 50) / 10));
                researchResult = {
                    success: true,
                    provider: 'omega-gating',
                    result: { conviction: technicalConviction, reason: 'Heuristic' }
                };
            }

            const manusResearch = researchResult?.result || { conviction: 7 };
            const resonanceBoost = await this.checkResonance(symbol, divergence);
            const decision = this.preComputeDecision(symbol, divergence, manusResearch, resonanceBoost);

            this.researchCache.set(symbol, {
                divergence,
                research: manusResearch,
                decision,
                resonanceBoost,
                timestamp: Date.now()
            });

            if (decision.shouldTrade && decision.confidence > 0.05) {
                this.readyTrades.set(symbol, decision);
            }

        } catch (e) {
            console.error(`[FlashReactionEngine] Cache error for ${symbol}:`, e.message);
        }
    }

    preComputeDecision(symbol, divergence, research, resonanceBoost = 0) {
        const signalStrength = divergence?.signalStrength || 0;
        const researchScore = (research?.conviction || 7) / 10;
        const researchWeight = 0.2;
        const signalWeight = 0.8;
        let confidence = (Math.abs(signalStrength) / 100) * signalWeight + researchScore * researchWeight;

        if (resonanceBoost > 0) confidence += resonanceBoost;
        confidence = Math.min(1.0, confidence);

        return {
            symbol,
            action: signalStrength > 0.1 ? 'BUY' : (signalStrength < -0.1 ? 'SELL' : 'HOLD'),
            shouldTrade: Math.abs(signalStrength) > 1, // BERSERK
            baseConfidence: confidence,
            confidence: confidence,
            reason: research?.reason || 'Flash Reaction Logic',
            preComputedAt: Date.now()
        };
    }

    computeRhythmResonance(currentRhythm, pastRhythm) {
        if (!currentRhythm || !pastRhythm) return 0;

        const currentFreq = currentRhythm.frequencyHz;
        const pastFreq = pastRhythm.frequencyHz;
        if (Number.isFinite(currentFreq) && Number.isFinite(pastFreq) && currentFreq > 0 && pastFreq > 0) {
            const delta = Math.abs(currentFreq - pastFreq) / Math.max(currentFreq, pastFreq);
            if (delta <= 0.15) return 0.03;
            if (delta <= 0.30) return 0.015;
            return 0;
        }

        const currentPeriod = currentRhythm.periodSamples;
        const pastPeriod = pastRhythm.periodSamples;
        if (Number.isFinite(currentPeriod) && Number.isFinite(pastPeriod)) {
            const delta = Math.abs(currentPeriod - pastPeriod) / Math.max(currentPeriod, pastPeriod);
            if (delta <= 0.2) return 0.02;
        }

        if (currentRhythm.cadence && pastRhythm.cadence && currentRhythm.cadence === pastRhythm.cadence) {
            return 0.01;
        }

        return 0;
    }

    async checkResonance(symbol, currentDivergence) {
        try {
            const history = await SpiralMemoryBridge.searchTradePatterns(symbol, 5);
            if (!history || history.length === 0) return 0;
            const similarities = history.map(past => {
                const pastContent = past.content || {};
                const divDiff = Math.abs((pastContent.divergenceScore || 0) - (currentDivergence?.divergenceScore || 0));
                const sigDiff = Math.abs((pastContent.signalStrength || 0) - (currentDivergence?.signalStrength || 0));
                const base = (divDiff < 10 && sigDiff < 10) ? 0.05 : 0;
                const pastRhythm = pastContent.entryRhythm || pastContent.rhythm;
                const rhythmBoost = this.computeRhythmResonance(currentDivergence?.rhythm, pastRhythm);
                return base + rhythmBoost;
            });
            return Math.max(...similarities);
        } catch (e) { return 0; }
    }

    getReadyTrades() {
        const now = Date.now();
        const ready = [];
        for (const [symbol, decision] of this.readyTrades.entries()) {
            const ageMs = now - (decision.preComputedAt || now);
            const currentConfidence = Math.max(0, decision.baseConfidence - (ageMs / 2000) * 0.01);
            if (currentConfidence > 0.05) {
                ready.push({ ...decision, confidence: currentConfidence, ageMs });
            }
        }
        return ready;
    }

    async fireReadyTrade(symbol) {
        const decision = this.readyTrades.get(symbol);
        if (!decision) return { fired: false };
        this.readyTrades.delete(symbol);
        return { fired: true, decision };
    }

    startContinuousPreCache() {
        this.isRunning = true;
        setInterval(async () => {
            if (!this.isRunning) return;
            await this.preCacheAllResearch();
        }, this.config.cacheRefreshMs);
    }

    stop() {
        this.isRunning = false;
        console.log('🛑 [FlashReactionEngine] Stopped.');
    }
}

module.exports = new FlashReactionEngine();
