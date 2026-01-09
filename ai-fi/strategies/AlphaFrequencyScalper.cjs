/**
 * AlphaFrequencyScalper.cjs
 * 
 * THE ULTIMATE TRADING ENGINE: OMEGA PROTOCOL
 * Designed for sub-5-second reaction times and micro-profit harvesting.
 * 
 * Strategy: High-frequency scaling across ALL liquid assets.
 * Focus: Capital velocity and daily compounding.
 */

const FlashReactionEngine = require('../engines/FlashReactionEngine.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');
const PositionRiskManager = require('../engines/PositionRiskManager.cjs');
const { createBridge } = require('../services/selfAwarenessBridge.cjs');
const PublicClient = require('../services/PublicClient.cjs');
const OllamaTradeAnalyzer = require('../services/OllamaTradeAnalyzer.cjs');

class AlphaFrequencyScalper {
    constructor() {
        this.config = {
            scanIntervalMs: 1500, // HYPER: 1.5-second pulse
            baseProfitTargetPct: 0.5, // Daily compounding 0.5% targets
            baseStopLossPct: 0.3,
            minConfidence: 0.05,      // BERSERK MODE: Omega Protocol entry
            maxPositionSizePct: 0.95, // Nearly all-in on confirmed signals
            trailingStopPct: 0.01,    // Tight trailing stops for micro-tuning
            takeProfitPct: 0.10,
            slippageMax: 0.01,         // 1.0% slippage allowance for fast entry
            maxDailyTrades: 1000       // OMEGA: Unlimited scalps
        };

        this.stats = {
            tradesToday: 0,
            wins: 0,
            losses: 0,
            totalProfit: 0,
            lastTrade: null,
            slippageEvents: 0
        };

        this.selfAwarenessBridge = createBridge({
            moduleName: 'AlphaFrequencyScalper',
            phiFocus: 'Precision Execution'
        });

        this.isRunning = false;
        this.loops = 0;
    }

    async start() {
        console.log('🚀 [AlphaFrequencyScalper] OMEGA PROTOCOL ACTIVE');
        console.log('   Mode: BERSERK | Pulse: 1.5s | Target: 0.5% | Stop: 0.3%');

        this.isRunning = true;
        await this.selfAwarenessBridge.initialize();

        // Ensure Engines are ready
        await FlashReactionEngine.initialize();
        await TradingExecutionEngine.initialize();

        this.runLoop();
    }

    async runLoop() {
        while (this.isRunning) {
            try {
                await this.pulse();
            } catch (e) {
                console.error('❌ [Scalper] Pulse Error:', e.message);
            }
            await new Promise(r => setTimeout(r, this.config.scanIntervalMs));
        }
    }

    async pulse() {
        this.loops++;
        const awareness = await this.selfAwarenessBridge.getAwarenessState();
        const clarity = awareness?.awarenessQuality?.clarity || 0.5;

        // OMEGA PROTOCOL: Ultra-low latency entry
        const minClarity = 0.20;
        if (this.loops % 10 === 0) console.log(`🔍 [Scalper] Loop ${this.loops} | Clarity: ${(clarity * 100).toFixed(1)}%`);

        if (clarity < minClarity) {
            return;
        }

        // 1. Manage Active Scalps
        await this.manageActivePositions();

        // 2. Hunt for new Elite Signals
        if (this.stats.tradesToday < this.config.maxDailyTrades) {
            await this.huntForScalps();
        }
    }

    async huntForScalps() {
        const readyTrades = FlashReactionEngine.getReadyTrades();
        if (readyTrades.length === 0) return;

        // Pick the best opportunity
        const best = readyTrades.sort((a, b) => b.confidence - a.confidence)[0];

        const activeThreshold = this.config.minConfidence;

        if (best.confidence > activeThreshold) {
            // OPTIONAL LLM BOOST: Async and non-blocking
            let ollamaBoost = 0;
            try {
                const analysis = await OllamaTradeAnalyzer.analyzeSymbol(best.symbol);
                if (analysis.conviction > 7) ollamaBoost = 0.05;
            } catch (e) { /* silent fail */ }

            const finalConfidence = best.confidence + ollamaBoost;
            console.log(`🎯 [Scalper] OMEGA SIGNAL: ${best.symbol} @ ${(finalConfidence * 100).toFixed(1)}%`);
            await this.executeScalp(best);
        } else {
            if (this.loops % 5 === 0) console.log(`🔍 [Scalper] Best signal (${best.symbol}: ${(best.confidence * 100).toFixed(1)}%) below threshold (${(activeThreshold * 100).toFixed(1)}%)`);
        }
    }

    async executeScalp(opportunity) {
        const account = await PublicClient.getAccount();
        const bp = parseFloat(account.buying_power || account.buyingPower || 0);
        const totalValue = parseFloat(account.totalValue || account.equity?.[0]?.value || 100);

        const targetAmount = totalValue * this.config.maxPositionSizePct;
        const amount = Math.floor(Math.min(targetAmount, bp * 0.95) * 100) / 100;

        if (amount < 1) {
            console.log(`🛑 [Scalper] SKIPPING: Insufficient Capital ($${amount})`);
            return;
        }

        // Calculate Quantity for Crypto (Public.com preference)
        const researchData = FlashReactionEngine.researchCache.get(opportunity.symbol);
        const currentPrice = researchData?.divergence?.lastPrice || researchData?.divergence?.price || 0;
        let quantity = 0;
        if (currentPrice > 0) {
            quantity = amount / currentPrice;
        }

        console.log(`🚀 [Scalper] EXECUTING ${opportunity.action} on ${opportunity.symbol} for $${amount} (${quantity.toFixed(6)} units)...`);

        try {
            const result = await TradingExecutionEngine.executeOrder({
                symbol: opportunity.symbol,
                side: opportunity.action,
                amount: amount,
                quantity: quantity > 0 ? quantity.toFixed(8) : undefined,
                type: 'MARKET',
                strategy: 'AlphaFrequencyScalper'
            });

            if (result.success) {
                this.stats.tradesToday++;
                const entryPrice = result.price || currentPrice;
                console.log(`✅ [Scalper] POSITION OPENED: ${opportunity.symbol} @ ${entryPrice}`);

                // Track in risk manager
                await PositionRiskManager.addPosition({
                    symbol: opportunity.symbol,
                    entryPrice: entryPrice,
                    quantity: result.quantity || quantity,
                    slPercent: this.config.baseStopLossPct,
                    tpPercent: this.config.baseProfitTargetPct,
                    trailingStop: true,
                    trailingDistance: entryPrice * (this.config.trailingStopPct / 100)
                });
            }
        } catch (e) {
            console.error(`❌ [Scalper] Execution Failed for ${opportunity.symbol}:`, e.message);
        }
    }

    async manageActivePositions() {
        const positions = await TradingExecutionEngine.getOpenPositions();
        if (positions.length === 0) return;

        for (const pos of positions) {
            // PositionRiskManager handles the heavy lifting via "Ghost Orders"
            // We just do a high-level heartbeat check here
            const monitoring = PositionRiskManager.isMonitoring(pos.symbol);
            if (!monitoring) {
                console.warn(`⚠️ [Scalper] Orphaned position detected: ${pos.symbol}. Adding to Risk Manager.`);
                await PositionRiskManager.addPosition({
                    symbol: pos.symbol,
                    entryPrice: pos.avgPrice,
                    quantity: pos.quantity,
                    stopLoss: pos.avgPrice * (1 - this.config.baseStopLossPct / 100),
                    takeProfit: pos.avgPrice * (1 + this.config.baseProfitTargetPct / 100)
                });
            }
        }
    }

    stop() {
        this.isRunning = false;
        console.log('🛑 [AlphaFrequencyScalper] Stopping...');
    }
}

const scalper = new AlphaFrequencyScalper();
scalper.start();

module.exports = scalper;
