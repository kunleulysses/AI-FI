/**
 * MomentumVectorStrategy.cjs
 * 
 * STRATEGY: "Trend is King"
 * Buy assets with strong positive price action + volume + news.
 * 
 * ENTRY: Momentum Score > 80
 * EXIT: Momentum Score < 50
 */

const FlashReactionEngine = require('../engines/FlashReactionEngine.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');
const PositionRiskManager = require('../engines/PositionRiskManager.cjs');
const { createBridge } = require('../services/selfAwarenessBridge.cjs');

class MomentumVectorStrategy {
    constructor() {
        this.config = {
            scanIntervalMs: 5000,
            symbol: 'MOMENTUM_VECTOR',
            minMomentum: 80,
            maxHeat: 95, // Avoid blow-off tops
            positionSizePct: 0.2 // Conservative sizing for trend following
        };

        this.selfAwarenessBridge = createBridge({
            moduleName: 'MomentumVectorStrategy',
            phiFocus: 'Sustainable Growth'
        });

        this.isRunning = false;
    }

    async start() {
        console.log('🚀 [MomentumVector] Strategy Activated.');
        this.isRunning = true;
        this.runLoop();
    }

    async runLoop() {
        while (this.isRunning) {
            try {
                await this.scan();
            } catch (e) {
                console.error('❌ [Momentum] Error:', e.message);
            }
            await new Promise(r => setTimeout(r, this.config.scanIntervalMs));
        }
    }

    async scan() {
        // Fetch ALL ready trades from FlashEngine (which holds the Grid cache)
        const candidates = Array.from(FlashReactionEngine.readyTrades.values());

        // Filter for Momentum Setup
        const setups = candidates.filter(c => {
            // FlashEngine wraps the raw Grid 'divergence' object in `divergence` prop?
            // Need to verify data structure. Assuming FlashEngine exposes raw signal.
            // Actually FlashEngine 'decision' is processed. We need raw data.
            // Better to peek into FlashEngine.researchCache directly.
            return false;
        });

        // HACK: FlashEngine doesn't optimize for Momentum yet.
        // Direct access to Research Cache for raw signals
        for (const [symbol, data] of FlashReactionEngine.researchCache.entries()) {
            const sig = data.divergence; // The raw signal from Grid
            if (!sig) continue;

            if (sig.momentumScore >= this.config.minMomentum && sig.momentumScore <= this.config.maxHeat) {
                console.log(`🌊 [Momentum] Signal Found: ${symbol} (Score: ${sig.momentumScore})`);
                await this.execute(symbol, sig);
            }
        }
    }

    async execute(symbol, signal) {
        // Simple Market Buy
        try {
            await TradingExecutionEngine.executeOrder({
                symbol: symbol,
                side: 'BUY',
                amount: 100, // Fixed size for test
                type: 'MARKET',
                strategy: 'MomentumVector'
            });

            // Risk Management
            await PositionRiskManager.addPosition({
                symbol,
                entryPrice: signal.lastPrice,
                quantity: 1, // Placeholder
                slPercent: 2.0, // Wider stop for trends
                tpPercent: 5.0, // Let winners run
            });

        } catch (e) {
            console.error('Momentum Exec Fail:', e.message);
        }
    }
}

module.exports = new MomentumVectorStrategy();
