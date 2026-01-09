/**
 * WikipediaTrendSensor.cjs
 * 
 * THE "ATTENTION" LOOPHOLE:
 * Tracks page views on Wikipedia to measure "Retail Normie" interest.
 * Spikes in "Bitcoin" or "NVIDIA" page views often correlate with retail FOMO.
 * 
 * Source: Wikimedia REST API (Free, Public, Unlimited).
 */

class WikipediaTrendSensor {
    constructor() {
        this.baseUrl = 'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/all-agents';
        this.cache = new Map();
    }

    /**
     * Get Page Views for the last 30 days
     */
    async getAttentionScore(term) {
        // Map symbol to Wiki Article
        const article = this.mapSymbolToArticle(term);
        if (!article) return null;

        const cacheKey = `wiki-${article}`;
        if (this.cache.has(cacheKey)) return this.cache.get(cacheKey);

        try {
            // Get dates for API
            const today = new Date();
            const start = new Date(today);
            start.setDate(today.getDate() - 30); // 30 day trend

            const startStr = start.toISOString().split('T')[0].replace(/-/g, '');
            const endStr = today.toISOString().split('T')[0].replace(/-/g, '');

            const url = `${this.baseUrl}/${article}/daily/${startStr}/${endStr}`;

            const response = await fetch(url, {
                headers: { 'User-Agent': 'AIFI-Bot/1.0 (Public Research)' }
            });

            if (!response.ok) return null;

            const data = await response.json();
            const items = data.items || [];

            if (items.length < 2) return null;

            // Calculate Trend
            const recent = items.slice(-3); // Last 3 days
            const old = items.slice(0, 3); // 30 days ago

            const recentAvg = recent.reduce((a, b) => a + b.views, 0) / recent.length;
            const oldAvg = old.reduce((a, b) => a + b.views, 0) / old.length;

            const trend = ((recentAvg - oldAvg) / oldAvg) * 100; // % Change

            const result = {
                term,
                article,
                dailyViews: Math.round(recentAvg),
                trendPercent: parseFloat(trend.toFixed(1)),
                attentionStatus: trend > 20 ? 'SPIKING' : (trend < -20 ? 'DROPPING' : 'STABLE'),
                source: 'Wikimedia API'
            };

            this.cache.set(cacheKey, result);
            console.log(`📖 [WikiSensor] ${article}: ${result.dailyViews} views/day (${result.attentionStatus})`);
            return result;

        } catch (e) {
            console.warn(`[WikiSensor] Failed for ${term}:`, e.message);
            return null;
        }
    }

    mapSymbolToArticle(symbol) {
        const map = {
            'BTC': 'Bitcoin',
            'ETH': 'Ethereum',
            'SOL': 'Solana_(blockchain_platform)',
            'DOGE': 'Dogecoin',
            'NVDA': 'Nvidia',
            'TSLA': 'Tesla,_Inc.',
            'AAPL': 'Apple_Inc.',
            'AMD': 'Advanced_Micro_Devices',
            'GME': 'GameStop',
            'AMC': 'AMC_Theatres'
        };
        return map[symbol.toUpperCase()] || null;
    }
}

module.exports = new WikipediaTrendSensor();
