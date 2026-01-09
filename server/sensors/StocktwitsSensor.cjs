/**
 * StocktwitsSensor.cjs
 * 
 * Fetches real-time social sentiment from Stocktwits API.
 * FREE tier available - no API key required for basic access.
 * 
 * Replaces Reddit for stock-specific sentiment.
 */

class StocktwitsSensor {
    constructor() {
        this.baseUrl = 'https://api.stocktwits.com/api/2';
        this.cache = new Map();
        this.cacheDuration = 60 * 1000; // 1 minute cache
    }

    /**
     * Get sentiment for a specific stock symbol
     * @param {string} symbol - Stock ticker (e.g., 'NVDA', 'TSLA')
     * @returns {Object} Sentiment data
     */
    async getSymbolSentiment(symbol) {
        const cached = this.cache.get(symbol);
        if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
            return cached.data;
        }

        try {
            const response = await fetch(`${this.baseUrl}/streams/symbol/${symbol}.json`);

            if (!response.ok) {
                console.warn(`⚠️ [Stocktwits] API Error for ${symbol}: ${response.status}`);
                return this.getDefaultSentiment(symbol);
            }

            const data = await response.json();

            if (!data.messages || data.messages.length === 0) {
                return this.getDefaultSentiment(symbol);
            }

            // Analyze sentiment from messages
            let bullish = 0;
            let bearish = 0;
            let total = data.messages.length;

            for (const msg of data.messages) {
                if (msg.entities?.sentiment?.basic === 'Bullish') bullish++;
                if (msg.entities?.sentiment?.basic === 'Bearish') bearish++;
            }

            const sentimentScore = total > 0 ? ((bullish - bearish) / total) : 0;
            const result = {
                symbol,
                bullish,
                bearish,
                total,
                sentimentScore, // -1 to 1
                percentile: 50 + (sentimentScore * 50), // 0-100 scale
                source: 'Stocktwits',
                timestamp: Date.now()
            };

            this.cache.set(symbol, { data: result, timestamp: Date.now() });
            return result;

        } catch (error) {
            console.error(`❌ [Stocktwits] Error for ${symbol}:`, error.message);
            return this.getDefaultSentiment(symbol);
        }
    }

    /**
     * Get trending symbols on Stocktwits
     */
    async getTrending() {
        try {
            const response = await fetch(`${this.baseUrl}/trending/symbols.json`);
            if (!response.ok) return [];

            const data = await response.json();
            return data.symbols?.map(s => ({
                symbol: s.symbol,
                title: s.title,
                watchlistCount: s.watchlist_count
            })) || [];
        } catch (e) {
            console.error('❌ [Stocktwits] Trending Error:', e.message);
            return [];
        }
    }

    getDefaultSentiment(symbol) {
        return {
            symbol,
            bullish: 0,
            bearish: 0,
            total: 0,
            sentimentScore: 0,
            percentile: 50,
            source: 'Stocktwits_Default',
            timestamp: Date.now()
        };
    }
}

module.exports = new StocktwitsSensor();
