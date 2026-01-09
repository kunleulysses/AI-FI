/**
 * MeanReversionElasticity.cjs
 * 
 * STRATEGY: "Rubber Band Effect"
 * Buy assets that have crashed too hard (Oversold).
 * Short assets that have pumped too hard (Overbought).
 * 
 * ENTRY: Reversion Score > 80 (Extreme Extension)
 */

const FlashReactionEngine = require('../engines/FlashReactionEngine.cjs');
const TradingExecutionEngine = require('../engines/TradingExecutionEngine.cjs');
const PositionRiskManager = require('../engines/PositionRiskManager.cjs');

class MeanReversionElasticity {
    constructor() {
        this.config = {
            scanIntervalMs: 5000,
            minReversion: 80,
            positionSizePct: 0.1 // High risk, small size
        };
        this.isRunning = false;
    }

    async start() {
        console.log('🪃 [MeanReversion] Strategy Activated.');
        this.isRunning = true;
        this.runLoop();
    }

    async runLoop() {
        while (this.isRunning) {
            try {
                await this.scan();
            } catch (e) { console.error(e); }
            await new Promise(r => setTimeout(r, this.config.scanIntervalMs));
        }
    }

    async scan() {
        for (const [symbol, data] of FlashReactionEngine.researchCache.entries()) {
            const sig = data.divergence;
            if (!sig) continue;

            if (sig.reversionScore >= this.config.minReversion) {
                console.log(`🪃 [MeanReversion] Elastic Snap Detect: ${symbol} (Score: ${sig.reversionScore})`);

                // Determine direction based on price change
                const change = sig.institutional?.volumeChange || 0;
                const side = change > 0 ? 'SELL' : 'BUY'; // Fade the move

                console.log(`   -> FADING the move: ${side} ${symbol} (Change: ${change}%)`);
                await this.execute(symbol, side, sig);
            }
        }
    }

    async execute(symbol, side, signal) {
        try {
            await TradingExecutionEngine.executeOrder({
                symbol: symbol,
                side: side,
                amount: 50, // Small test size
                type: 'MARKET',
                strategy: 'MeanReversionElasticity'
            });

            // Risk Management
            await PositionRiskManager.addPosition({
                symbol,
                entryPrice: signal.lastPrice,
                quantity: 1, // Placeholder
                slPercent: 1.0, // Tight stop for knives
                tpPercent: 3.0, // Quick scalp
            });

        } catch (e) {
            console.error('Reversion Exec Fail:', e.message);
        }
    }
}

module.exports = new MeanReversionElasticity();
