/**
 * HyperDataConnector.cjs
 * 
 * THE FIREHOSE: Unified client for high-density market data.
 * Merges quotes, news, and sentiment from multiple high-bandwidth sources.
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

class HyperDataConnector {
    constructor() {
        this.config = {
            finnhubKey: process.env.FINNHUB_API_KEY,
            alphaVantageKey: process.env.ALPHA_VANTAGE_API_KEY,
            marketauxKey: process.env.MARKETAUX_API_KEY
        };

        this.endpoints = {
            finnhub: 'https://finnhub.io/api/v1',
            alphaVantage: 'https://www.alphavantage.co/query',
            marketaux: 'https://api.marketaux.com/v1',
            fearAndGreed: 'https://api.alternative.me/fng/'
        };

        // Cache and rate state
        this.lastCalls = new Map();
        this.cache = new Map();
        this.defaultTTL = 300000; // 5 minutes
    }

    /**
     * Unified fetch with rate handling
     */
    async fetchWithRateLimit(source, url, headers = {}) {
        const now = Date.now();
        const last = this.lastCalls.get(source) || 0;

        // Finnhub allows 60/min (1s)
        // Alpha Vantage allows 5/min (12s)
        const delay = source === 'alphaVantage' ? 12000 : 1000;

        if (now - last < delay) {
            await new Promise(r => setTimeout(r, delay - (now - last)));
        }

        try {
            const response = await fetch(url, { headers });
            this.lastCalls.set(source, Date.now());

            if (!response.ok) {
                const text = await response.text();
                throw new Error(`${source} Error ${response.status}: ${text.substring(0, 100)}`);
            }
            return await response.json();
        } catch (e) {
            console.error(`❌ [HyperData] ${source} Fail:`, e.message);
            return null;
        }
    }

    // ═══════════════════════════════════════════════════════════════
    // FINNHUB (SENTIMENT & NEWS)
    // ═══════════════════════════════════════════════════════════════

    async getFinnhubSentiment(symbol) {
        if (!this.config.finnhubKey) return null;
        const url = `${this.endpoints.finnhub}/news-sentiment?symbol=${symbol}&token=${this.config.finnhubKey}`;
        const data = await this.fetchWithRateLimit('finnhub', url);
        return data ? {
            sentiment: data.sentiment,
            buzz: data.buzz,
            sectorAvg: data.sectorAverageBullishPercent,
            companyAvg: data.companyBullishPercent,
            source: 'Finnhub AI'
        } : null;
    }

    async getFinnhubNews(symbol) {
        if (!this.config.finnhubKey) return null;
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        const url = `${this.endpoints.finnhub}/company-news?symbol=${symbol}&from=${yesterday}&to=${today}&token=${this.config.finnhubKey}`;
        return await this.fetchWithRateLimit('finnhub', url);
    }

    // ═══════════════════════════════════════════════════════════════
    // ALPHA VANTAGE (TECHNICALS & DENSITY)
    // ═══════════════════════════════════════════════════════════════

    async getAlphaIntraday(symbol) {
        if (!this.config.alphaVantageKey) return null;
        const url = `${this.endpoints.alphaVantage}?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${this.config.alphaVantageKey}`;
        return await this.fetchWithRateLimit('alphaVantage', url);
    }

    async getAlphaGlobalQuote(symbol) {
        if (!this.config.alphaVantageKey) return null;
        const url = `${this.endpoints.alphaVantage}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${this.config.alphaVantageKey}`;
        const data = await this.fetchWithRateLimit('alphaVantage', url);
        const quote = data?.['Global Quote'];
        return quote ? {
            price: parseFloat(quote['05. price']),
            changePercent: parseFloat(quote['10. change percent']),
            volume: parseInt(quote['06. volume']),
            source: 'Alpha Vantage'
        } : null;
    }

    // ═══════════════════════════════════════════════════════════════
    // FOREX (EXCHANGE RATES & TICK DATA)
    // ═══════════════════════════════════════════════════════════════

    async getForexRate(from, to = 'USD') {
        if (!this.config.alphaVantageKey) return null;
        const url = `${this.endpoints.alphaVantage}?function=CURRENCY_EXCHANGE_RATE&from_currency=${from}&to_currency=${to}&apikey=${this.config.alphaVantageKey}`;
        const data = await this.fetchWithRateLimit('alphaVantage', url);
        const rate = data?.['Realtime Currency Exchange Rate'];
        return rate ? {
            from: rate['1. From_Currency Code'],
            to: rate['3. To_Currency Code'],
            rate: parseFloat(rate['5. Exchange Rate']),
            lastUpdate: rate['6. Last Refreshed'],
            source: 'Alpha Vantage FX'
        } : null;
    }

    async getForexNews(symbol) {
        // Marketaux supports forex symbols
        return await this.getMarketNews(symbol);
    }

    // ═══════════════════════════════════════════════════════════════
    // MARKETAUX (GLOBAL CATALYSTS)
    // ═══════════════════════════════════════════════════════════════

    async getMarketNews(symbols) {
        if (!this.config.marketauxKey) return [];
        const symStr = Array.isArray(symbols) ? symbols.join(',') : symbols;
        const url = `${this.endpoints.marketaux}/news/all?symbols=${symStr}&filter_entities=true&language=en&api_token=${this.config.marketauxKey}`;
        const data = await this.fetchWithRateLimit('marketaux', url);
        return data?.data || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // NO-KEY UTILITIES (Fear & Greed)
    // ═══════════════════════════════════════════════════════════════

    async getFearAndGreed() {
        try {
            const data = await this.fetchWithRateLimit('alternativeMe', this.endpoints.fearAndGreed);
            if (data?.data?.[0]) {
                return {
                    value: parseInt(data.data[0].value),
                    classification: data.data[0].value_classification,
                    timestamp: data.data[0].timestamp
                };
            }
        } catch (e) { }
        return null;
    }

    // ═══════════════════════════════════════════════════════════════
    // AGGREGATION ENGINE
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get Hyper-Intelligence Snapshot for a symbol
     */
    async getHyperSnapshot(symbol) {
        console.log(`🧠 [HyperData] Synthesizing Hyper-Intelligence for ${symbol}...`);

        const [sentiment, quote, news, fng] = await Promise.all([
            this.getFinnhubSentiment(symbol),
            this.getAlphaGlobalQuote(symbol),
            this.getFinnhubNews(symbol),
            this.getFearAndGreed()
        ]);

        const sourcesFound = [sentiment, quote, news].filter(s => s !== null).length;

        return {
            symbol,
            timestamp: new Date().toISOString(),
            sources: sourcesFound,
            sentiment: sentiment || { note: 'No data' },
            marketData: quote || { note: 'No data' },
            recentNews: (news || []).slice(0, 3).map(n => ({ headline: n.headline, score: n.id })),
            globalContext: fng || { note: 'No data' },
            convictionScore: this.calculateConviction(sentiment, quote, fng)
        };
    }

    calculateConviction(sentiment, quote, fng) {
        let score = 50; // Neutral baseline
        if (!sentiment && !quote) return score;

        // Weight Sentiment (40%)
        if (sentiment?.sentiment?.bullishPercent) {
            score += (sentiment.sentiment.bullishPercent - 0.5) * 40;
        }

        // Weight Price Strength (30%)
        if (quote?.changePercent) {
            score += Math.min(15, quote.changePercent * 5);
        }

        // Weight Global Risk (30%)
        if (fng?.value) {
            // High greed increases risk, but technically sentiment is high.
            // In a bull run, high F&G is good. In a bubble, it's bad.
            // For general conviction, we want it between 30 (fear) and 80 (greed).
            if (fng.value < 20) score -= 10;
            if (fng.value > 85) score -= 10; // Bubble fatigue
        }

        return Math.min(100, Math.max(0, score));
    }
}

module.exports = new HyperDataConnector();
