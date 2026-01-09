/**
 * FundingHunter.cjs
 * 
 * HACK #43: "THE FUNDING-HUNTER" (Squeeze Predictor)
 * 
 * Objective: Find crowded trades about to blow up.
 * Method: Monitoring Perpetual Funding Rates (Binance Futures).
 * Insight: Funding Rate < -0.1% = Shorts Paying Longs. 
 *          If Funding Rate hits -0.75%, Short Squeeze is GUARANTEED.
 */

const axios = require('axios');

class FundingHunter {
    constructor() {
        this.endpoint = 'https://fapi.binance.com/fapi/v1/premiumIndex';
    }

    async scanRates() {
        console.log('🩸 [FundingHunter] Searching for Squeezes...');

        try {
            const response = await axios.get(this.endpoint);
            const data = response.data; // Array of symbols
            const alerts = [];

            data.forEach(ticker => {
                const rate = parseFloat(ticker.lastFundingRate);
                const percent = rate * 100;

                if (percent < -0.05) { // Moderate squeeze risk
                    console.log(`   🧨 SQUEEZE RISK: ${ticker.symbol} Rate: ${percent.toFixed(4)}%`);
                    alerts.push({
                        symbol: ticker.symbol,
                        rate: percent,
                        type: 'SHORT_SQUEEZE_RISK'
                    });
                }
            });
            return alerts;

        } catch (e) {
            return [];
        }
    }
}

module.exports = new FundingHunter();
