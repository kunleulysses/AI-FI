/**
 * YahooFinanceSensor.cjs
 * 
 * THE "RAW" LOOPHOLE: 
 * Scrapes Yahoo Finance's internal API endpoints using axios with spoofed headers.
 * 
 * Provides "Deep Stats" (Market Cap, PE, Beta, Dividend) often hidden behind paywalls.
 */

const axios = require('axios');

class YahooFinanceSensor {
    constructor() {
        this.baseUrl = 'https://query1.finance.yahoo.com/v8/finance';
        this.cache = new Map();
        this.cacheDuration = 300000; // 5 mins
        // Updated Headers - More "Generic Browser"
        this.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/115.0',
            'Accept': '*/*',
            'Accept-Language': 'en-US,en;q=0.5',
            'Origin': 'https://finance.yahoo.com',
            'Referer': 'https://finance.yahoo.com/quote/AAPL'
        };
    }

    /**
     * Get Deep Fundamentals (The stuff Public.com charges for or hides)
     */
    async getDeepStats(symbol) {
        const cacheKey = `stats-${symbol}`;
        if (this.cache.has(cacheKey) && Date.now() - this.cache.get(cacheKey).timestamp < this.cacheDuration) {
            return this.cache.get(cacheKey).data;
        }

        try {
            // Strategy A: Quote Summary (Rich Data)
            const url = `${this.baseUrl}/quoteSummary/${symbol}?modules=financialData,defaultKeyStatistics,summaryDetail`;
            const response = await axios.get(url, { headers: this.headers, timeout: 8000 });
            const result = response.data.quoteSummary?.result?.[0];

            if (result) {
                const stats = {
                    symbol,
                    price: result.financialData?.currentPrice?.raw,
                    marketCap: result.summaryDetail?.marketCap?.raw,
                    peRatio: result.summaryDetail?.trailingPE?.raw,
                    beta: result.defaultKeyStatistics?.beta?.raw,
                    shortRatio: result.defaultKeyStatistics?.shortRatio?.raw,
                    source: 'Yahoo v8 (Summary)'
                };
                this.cache.set(cacheKey, { data: stats, timestamp: Date.now() });
                return stats;
            }
        } catch (e) {
            // console.warn(`[Yahoo] Summary failed for ${symbol}, trying fallback...`);
        }

        try {
            // Strategy B: Chart Endpoint (Lean Data, but reliable)
            const url = `${this.baseUrl}/chart/${symbol}?interval=1d&range=1d`;
            const response = await axios.get(url, { headers: this.headers, timeout: 8000 });
            const meta = response.data.chart?.result?.[0]?.meta;

            if (meta) {
                const stats = {
                    symbol,
                    price: meta.regularMarketPrice,
                    previousClose: meta.previousClose,
                    marketCap: null, // Chart doesn't give cap
                    peRatio: null,
                    source: 'Yahoo v8 (Chart Fallback)'
                };
                this.cache.set(cacheKey, { data: stats, timestamp: Date.now() });
                return stats;
            }
        } catch (error) {
            return null;
        }
        return null;
    }

    /**
     * Get Candles (Historical)
     */
    async getHistory(symbol, interval = '1d', range = '1mo') {
        try {
            const url = `${this.baseUrl}/chart/${symbol}?interval=${interval}&range=${range}`;
            const response = await axios.get(url, { headers: this.headers, timeout: 5000 });

            const data = response.data.chart?.result?.[0];

            if (!data) return [];

            const timestamps = data.timestamp;
            const quotes = data.indicators.quote[0];

            return timestamps.map((t, i) => ({
                time: new Date(t * 1000).toISOString(),
                open: quotes.open[i],
                high: quotes.high[i],
                low: quotes.low[i],
                close: quotes.close[i],
                volume: quotes.volume[i]
            })).filter(c => c.close !== null);
        } catch (e) {
            return [];
        }
    }
}

module.exports = new YahooFinanceSensor();
