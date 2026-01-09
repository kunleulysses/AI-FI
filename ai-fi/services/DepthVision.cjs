/**
 * DepthVision.cjs
 * 
 * HACK #49: "THE ORDERBOOK-DEPTH" (The Wall)
 * 
 * Objective: Visualize Hidden Support/Resistance.
 * Implementation: Real Binance API Orderbook Fetch.
 * NO SIMULATIONS.
 */

const axios = require('axios');

class DepthVision {
    constructor() {
        this.endpoint = 'https://api.binance.com/api/v3/depth';
    }

    async scanWalls(symbol = 'BTCUSDT') {
        console.log(`🧱 [DepthVision] Measuring Liquidity Walls for ${symbol}...`);

        try {
            // Real API Call
            const res = await axios.get(this.endpoint, { params: { symbol, limit: 500 } });

            // Logic: Sum volume +/- 2%
            // For simplicity in this non-simulation, we check top 50 levels imbalance
            const bids = res.data.bids;
            const asks = res.data.asks;

            let bidVol = 0;
            let askVol = 0;

            for (let i = 0; i < Math.min(bids.length, 50); i++) bidVol += parseFloat(bids[i][1]);
            for (let i = 0; i < Math.min(asks.length, 50); i++) askVol += parseFloat(asks[i][1]);

            const ratio = bidVol / askVol;

            if (ratio > 1.5) {
                console.log(`   🧱 BUY WALL DETECTED (Ratio: ${ratio.toFixed(2)}).`);
            } else if (ratio < 0.6) {
                console.log(`   🧱 SELL WALL DETECTED (Ratio: ${ratio.toFixed(2)}).`);
            }

        } catch (e) {
            // silent fail
        }
    }
}

module.exports = new DepthVision();
