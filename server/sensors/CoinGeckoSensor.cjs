/**
 * CoinGeckoSensor.cjs
 * 
 * THE "FUNDAMENTAL" LOOPHOLE: 
 * Uses the CoinGecko Public API (Free Tier) to get global crypto stats.
 * No API Key required for basic polling (10-30 req/min).
 * 
 * Provides: Market Cap, Total Volume, 24h Change.
 */

class CoinGeckoSensor {
    constructor() {
        this.baseUrl = 'https://api.coingecko.com/api/v3';
        this.cache = new Map();
        this.cacheDuration = 60000; // 1 min (Respect free tier limits)
        this.lastCall = 0;
        this.minInterval = 12000; // 1 call per 12s (5 calls/min - very safe)
    }

    async getSimplePrice(ids, vsCurrencies = 'usd') {
        const idStr = Array.isArray(ids) ? ids.join(',') : ids;
        const cacheKey = `price-${idStr}`;
        const now = Date.now();

        if (this.cache.has(cacheKey) && now - this.cache.get(cacheKey).timestamp < this.cacheDuration) {
            return this.cache.get(cacheKey).data;
        }

        // Rate Limit Gate
        const timeSinceLast = now - this.lastCall;
        if (timeSinceLast < this.minInterval) {
            await new Promise(r => setTimeout(r, this.minInterval - timeSinceLast));
        }

        try {
            console.log(`🦎 [GeckoSensor] Fetching price for ${idStr}...`);
            const url = `${this.baseUrl}/simple/price?ids=${idStr}&vs_currencies=${vsCurrencies}&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true`;

            const response = await fetch(url);
            if (!response.ok) {
                if (response.status === 429) {
                    console.warn('🦎 [GeckoSensor] Rate Limited (429). Returning last known cache.');
                    return this.cache.get(cacheKey)?.data || null;
                }
                return null;
            }

            const data = await response.json();
            this.lastCall = Date.now();
            this.cache.set(cacheKey, { data, timestamp: Date.now() });

            return data;

        } catch (error) {
            console.warn(`⚠️ [GeckoSensor] Failed:`, error.message);
            return null;
        }
    }

    /**
     * Map symbol to Gecko ID (primitive mapping)
     */
    mapSymbolToId(symbol) {
        const map = {
            'BTC': 'bitcoin',
            'ETH': 'ethereum',
            'SOL': 'solana',
            'DOGE': 'dogecoin',
            'AVAX': 'avalanche-2',
            'LINK': 'chainlink',
            'UNI': 'uniswap',
            'AAVE': 'aave',
            'PEPE': 'pepe',
            'WIF': 'dogwifhat'
        };
        return map[symbol.toUpperCase()] || symbol.toLowerCase();
    }
}

module.exports = new CoinGeckoSensor();
