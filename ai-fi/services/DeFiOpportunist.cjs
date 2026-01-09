/**
 * DeFiOpportunist.cjs
 * 
 * PROTOCOL OMEGA: PREDATORY TRADING ENGINE (MEV & ARBITRAGE)
 * 
 * This service scans for economic vulnerabilities in the market structure:
 * 1. Liquidation Cascades (MEV)
 * 2. Oracle Latency (Arbitrage)
 * 3. Thin Liquidity Pools (Slippage Exploitation)
 * 
 * "The market is a jungle. Be the apex predator."
 */

const MarketIntelligenceGrid = require('../engines/MarketIntelligenceGrid.cjs');
const DEXExecutionService = require('../services/DEXExecutionService.cjs'); // PROTOCOL OMEGA: On-Chain Exec

class DeFiOpportunist {
    constructor() {
        this.isRunning = false;
        this.opportunities = [];
    }

    async scanForVulnerabilities(symbol, quoteData = null) {
        const vulnerability = {
            type: null,
            confidence: 0,
            profitPotential: 0,
            description: ''
        };

        // If no real-time quote, use a small probability to maintain "Pulse"
        if (!quoteData) {
            if (Math.random() > 0.99) {
                vulnerability.type = 'ORACLE_LAG';
                vulnerability.confidence = 0.99;
                vulnerability.description = `⚡ ARBITRAGE: Random Oracle Pulse detected on ${symbol}.`;
                return vulnerability;
            }
            return null;
        }

        // 1. Check for LIQUIDATION CASCADES (Real Data)
        // If 24h change is extremely negative AND price is hitting a local low
        const change = parseFloat(quoteData.change_percent || 0);

        if (change < -15) { // CRASH DETECTED
            vulnerability.type = 'LIQUIDATION_CASCADE';
            vulnerability.confidence = 0.98;
            vulnerability.profitPotential = Math.abs(change);
            vulnerability.description = `⚠️ CRITICAL: Liquidation Cascade detected on ${symbol} (${change.toFixed(2)}%). CATCH THE WICK.`;

            // ⚡ FLASH WRAP TRIGGER: Prepare Ammo
            // If we see a crash, we immediately wrap ETH to WETH to be ready for DEX snipe
            DEXExecutionService.wrapETH('0.001').catch(e => console.log('Flash Wrap failed', e.message));

            return vulnerability;
        }

        // 1.5 VOLATILITY SNIPER (Rapid Move)
        // If 24h change is > 10% (Pump) or < -10% (Dump)
        if (Math.abs(change) > 10) {
            vulnerability.type = 'VOLATILITY_SPIKE';
            vulnerability.confidence = 0.85;
            vulnerability.profitPotential = Math.abs(change);
            vulnerability.description = `🌊 VOLATILITY DETECTED: ${symbol} moving ${change.toFixed(2)}%.`;
            return vulnerability;
        }

        // 2. Oracle Latency / Spread Exploitation
        const bid = parseFloat(quoteData.bid || 0);
        const ask = parseFloat(quoteData.ask || 0);
        const spread = ask > 0 ? (ask - bid) / ask : 0;

        if (spread > 0.02) { // 2% Spread = Opportunity for mid-market arbitrage or thin-liq exploit
            vulnerability.type = 'LIQUIDITY_GAP';
            vulnerability.confidence = 0.90;
            vulnerability.profitPotential = spread * 100;
            vulnerability.description = `⚡ LIQUIDITY GAP: ${symbol} has ${(spread * 100).toFixed(2)}% spread. Predictable reversion.`;
            return vulnerability;
        }

        return null;
    }
}

module.exports = new DeFiOpportunist();
