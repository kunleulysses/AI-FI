/**
 * KimchiRadar.cjs
 * 
 * HACK #33: "THE KIMCHI-RADAR" (The Arbitrageur)
 * 
 * Objective: Detect Asian Retail FOMO (The "Kimchi Premium").
 * Method: Real-time Upbit (KRW) vs Binance (USD) spread check.
 * Insight: Korea creates the pump. US sustains it.
 *          Premium > 5% = Super Bullish (or Local Top). 
 *          Premium < 0% = Dump incoming.
 */

const axios = require('axios');

class KimchiRadar {
    constructor() {
        this.upbitUrl = 'https://api.upbit.com/v1/ticker?markets=KRW-BTC';
        this.binanceUrl = 'https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT';
        // Need a live KRW-USD rate helper, usually from our FreePublicAPIs
        // For hack, we use a static or approximate rate, or fetch it.
        this.krwUsdRate = 0.00075; // Approx
    }

    async checkPremium() {
        console.log('🍜 [KimchiRadar] Measuring Korean FOMO...');

        try {
            const [upbitResp, binanceResp] = await Promise.all([
                axios.get(this.upbitUrl),
                axios.get(this.binanceUrl)
            ]);

            const btcKrw = upbitResp.data[0].trade_price;
            const btcUsd = parseFloat(binanceResp.data.price);

            // Convert Upbit price to USD
            // Ideally we fetch live forex rate from FreePublicAPIs
            const upbitUsd = btcKrw * this.krwUsdRate;

            const premium = ((upbitUsd - btcUsd) / btcUsd) * 100;

            // console.log(`   🍜 Upbit: $${Math.round(upbitUsd)} | Binance: $${Math.round(btcUsd)} | Premium: ${premium.toFixed(2)}%`);

            if (premium > 3.0) {
                console.log(`   🚀 HIGH KIMCHI PREMIUM (${premium.toFixed(2)}%). Korean Retail is Apeing.`);
                return { status: 'FOMO', premium };
            } else if (premium < -1.0) {
                console.log(`   📉 NEGATIVE PREMIUM (${premium.toFixed(2)}%). Korea is Selling.`);
                return { status: 'DUMP', premium };
            }

            return { status: 'NORMAL', premium };

        } catch (error) {
            console.warn(`⚠️ [KimchiRadar] Scan failed: ${error.message}`);
            return { status: 'UNKNOWN', premium: 0 };
        }
    }
}

module.exports = new KimchiRadar();
