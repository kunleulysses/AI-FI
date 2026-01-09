/**
 * LunarCrushSensor.cjs
 * 
 * Fetches crypto social sentiment from LunarCrush API.
 * FREE tier available with limited calls.
 * 
 * Replaces Reddit for crypto-specific sentiment.
 */

class LunarCrushSensor {
    constructor() {
        this.baseUrl = 'https://lunarcrush.com/api4/public';
        this.cache = new Map();
        this.cacheDuration = 5 * 60 * 1000; // 5 minute cache (rate limit friendly)
    }

    /**
     * Get sentiment for a specific crypto symbol
     * @param {string} symbol - Crypto symbol (e.g., 'BTC', 'ETH')
     */
    async getCryptoSentiment(symbol) {
        const cached = this.cache.get(symbol);
        if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
            return cached.data;
        }

        try {
            // LunarCrush v4 public endpoint
            const response = await fetch(`${this.baseUrl}/coins/${symbol.toLowerCase()}/time-series/v2`, {
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                // Try alternative endpoint
                return await this.getFallbackSentiment(symbol);
            }

            const data = await response.json();

            // Parse LunarCrush metrics
            const latest = data.data?.[0] || {};

            const result = {
                symbol,
                galaxyScore: latest.galaxy_score || 50,
                altRank: latest.alt_rank || 999,
                socialVolume: latest.social_volume || 0,
                socialScore: latest.social_score || 50,
                sentimentScore: (latest.sentiment || 50) / 100, // Normalize to 0-1
                percentile: latest.galaxy_score || 50,
                source: 'LunarCrush',
                timestamp: Date.now()
            };

            this.cache.set(symbol, { data: result, timestamp: Date.now() });
            return result;

        } catch (error) {
            console.error(`❌ [LunarCrush] Error for ${symbol}:`, error.message);
            return this.getDefaultSentiment(symbol);
        }
    }

    /**
     * Fallback: Use Fear & Greed Index for general crypto sentiment
     */
    async getFallbackSentiment(symbol) {
        try {
            const fgRes = await fetch('https://api.alternative.me/fng/');
            if (fgRes.ok) {
                const fgData = await fgRes.json();
                const fgValue = parseInt(fgData.data?.[0]?.value || 50, 10);

                return {
                    symbol,
                    galaxyScore: fgValue,
                    altRank: 0,
                    socialVolume: 0,
                    socialScore: fgValue,
                    sentimentScore: fgValue / 100,
                    percentile: fgValue,
                    source: 'Fear&Greed_Fallback',
                    timestamp: Date.now()
                };
            }
        } catch (e) { /* silent */ }

        return this.getDefaultSentiment(symbol);
    }

    /**
     * Get top trending crypto by social metrics
     */
    async getTrendingCrypto() {
        try {
            const response = await fetch(`${this.baseUrl}/coins/list/v2?sort=galaxy_score&limit=10`);
            if (!response.ok) return [];

            const data = await response.json();
            return data.data?.map(c => ({
                symbol: c.symbol,
                name: c.name,
                galaxyScore: c.galaxy_score,
                socialVolume: c.social_volume
            })) || [];
        } catch (e) {
            console.error('❌ [LunarCrush] Trending Error:', e.message);
            return [];
        }
    }

    getDefaultSentiment(symbol) {
        return {
            symbol,
            galaxyScore: 50,
            altRank: 999,
            socialVolume: 0,
            socialScore: 50,
            sentimentScore: 0.5,
            percentile: 50,
            source: 'LunarCrush_Default',
            timestamp: Date.now()
        };
    }
}

module.exports = new LunarCrushSensor();
