/**
 * MassiveClient.cjs - PRODUCTION GRADE
 * 
 * Full Integration for Massive.com Market Data API (formerly Polygon.io)
 * 
 * CAPABILITIES:
 * - Stocks: Aggregates, Trades, Quotes, Snapshots, Tickers
 * - Options: Contracts, Quotes, Snapshots
 * - Crypto: Tickers, Trades, Aggregates
 * - Forex: Pairs, Quotes, Aggregates
 * - Indices: Snapshots
 * - Reference Data: Tickers, Exchanges, Holidays
 * 
 * Documentation: https://massive.com/docs
 * 
 * Required: MASSIVE_API_KEY
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

class MassiveClient {
    constructor() {
        this.apiKey = process.env.MASSIVE_API_KEY;
        this.baseUrl = 'https://api.massive.com';

        // Rate limiting for free tier (5 requests per minute)
        this.requestQueue = [];
        this.rateLimitMs = 12000; // 12 seconds between requests = 5/min
        this.lastRequestTime = 0;
        this.rateLimitEnabled = true;

        if (!this.apiKey) {
            console.error('❌ [MassiveClient] MASSIVE_API_KEY not configured');
        }
    }

    // ═══════════════════════════════════════════════════════════════
    // STOCKS - Market Data
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get aggregates (OHLCV bars) for a stock
     * @param {string} ticker - Stock ticker (e.g., "AAPL")
     * @param {string} multiplier - Size of timespan (e.g., "1")
     * @param {string} timespan - "minute", "hour", "day", "week", "month"
     * @param {string} from - Start date (YYYY-MM-DD)
     * @param {string} to - End date (YYYY-MM-DD)
     */
    async getStockAggregates(ticker, multiplier = '1', timespan = 'day', from, to) {
        const endpoint = `/v2/aggs/ticker/${ticker}/range/${multiplier}/${timespan}/${from}/${to}`;
        const response = await this.request(endpoint, { adjusted: 'true', sort: 'asc', limit: 50000 });
        return response.results || [];
    }

    /**
     * Get last trade for a stock
     */
    async getLastTrade(ticker) {
        const endpoint = `/v2/last/trade/${ticker}`;
        return await this.request(endpoint);
    }

    /**
     * Get last quote (NBBO) for a stock
     */
    async getLastQuote(ticker) {
        const endpoint = `/v2/last/nbbo/${ticker}`;
        return await this.request(endpoint);
    }

    /**
     * Get previous day's OHLCV
     */
    async getPreviousClose(ticker) {
        const endpoint = `/v2/aggs/ticker/${ticker}/prev`;
        const response = await this.request(endpoint);
        return response.results?.[0] || null;
    }

    /**
     * Get daily open/close for a specific date
     */
    async getDailyOpenClose(ticker, date) {
        const endpoint = `/v1/open-close/${ticker}/${date}`;
        return await this.request(endpoint);
    }

    /**
     * Get snapshot of all tickers (market overview)
     */
    async getAllTickersSnapshot() {
        const endpoint = `/v2/snapshot/locale/us/markets/stocks/tickers`;
        const response = await this.request(endpoint);
        return response.tickers || [];
    }

    /**
     * Get snapshot for a specific ticker
     */
    async getTickerSnapshot(ticker) {
        const endpoint = `/v2/snapshot/locale/us/markets/stocks/tickers/${ticker}`;
        return await this.request(endpoint);
    }

    /**
     * Get top gainers
     */
    async getGainers() {
        const endpoint = `/v2/snapshot/locale/us/markets/stocks/gainers`;
        const response = await this.request(endpoint);
        return response.tickers || [];
    }

    /**
     * Get top losers
     */
    async getLosers() {
        const endpoint = `/v2/snapshot/locale/us/markets/stocks/losers`;
        const response = await this.request(endpoint);
        return response.tickers || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // REFERENCE DATA
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get ticker details (company info, market cap, etc.)
     */
    async getTickerDetails(ticker) {
        const endpoint = `/v3/reference/tickers/${ticker}`;
        const response = await this.request(endpoint);
        return response.results || null;
    }

    /**
     * Search/list tickers
     */
    async searchTickers(query, options = {}) {
        const params = {
            search: query,
            market: options.market || 'stocks',
            active: options.active !== false ? 'true' : 'false',
            limit: options.limit || 100
        };
        const endpoint = `/v3/reference/tickers`;
        const response = await this.request(endpoint, params);
        return response.results || [];
    }

    /**
     * Get stock splits
     */
    async getStockSplits(ticker) {
        const endpoint = `/v3/reference/splits`;
        const response = await this.request(endpoint, { ticker });
        return response.results || [];
    }

    /**
     * Get dividends
     */
    async getDividends(ticker) {
        const endpoint = `/v3/reference/dividends`;
        const response = await this.request(endpoint, { ticker });
        return response.results || [];
    }

    /**
     * Get market holidays
     */
    async getMarketHolidays() {
        const endpoint = `/v1/marketstatus/upcoming`;
        return await this.request(endpoint);
    }

    /**
     * Get current market status
     */
    async getMarketStatus() {
        const endpoint = `/v1/marketstatus/now`;
        return await this.request(endpoint);
    }

    // ═══════════════════════════════════════════════════════════════
    // CRYPTO
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get crypto aggregates
     */
    async getCryptoAggregates(ticker, multiplier = '1', timespan = 'day', from, to) {
        // Crypto tickers are formatted as X:BTCUSD
        const formattedTicker = ticker.includes(':') ? ticker : `X:${ticker}USD`;
        const endpoint = `/v2/aggs/ticker/${formattedTicker}/range/${multiplier}/${timespan}/${from}/${to}`;
        const response = await this.request(endpoint, { adjusted: 'true', sort: 'asc' });
        return response.results || [];
    }

    /**
     * Get crypto snapshot
     */
    async getCryptoSnapshot(ticker) {
        const formattedTicker = ticker.includes(':') ? ticker : `X:${ticker}USD`;
        const endpoint = `/v2/snapshot/locale/global/markets/crypto/tickers/${formattedTicker}`;
        return await this.request(endpoint);
    }

    /**
     * Get all crypto tickers snapshot
     */
    async getAllCryptoSnapshot() {
        const endpoint = `/v2/snapshot/locale/global/markets/crypto/tickers`;
        const response = await this.request(endpoint);
        return response.tickers || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // OPTIONS
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get options contracts for an underlying
     */
    async getOptionsContracts(underlyingTicker, options = {}) {
        const params = {
            underlying_ticker: underlyingTicker,
            contract_type: options.contractType,
            expiration_date: options.expirationDate,
            limit: options.limit || 100
        };
        const endpoint = `/v3/reference/options/contracts`;
        const response = await this.request(endpoint, params);
        return response.results || [];
    }

    /**
     * Get options snapshot for underlying
     */
    async getOptionsSnapshot(underlyingTicker) {
        const endpoint = `/v3/snapshot/options/${underlyingTicker}`;
        const response = await this.request(endpoint);
        return response.results || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // FOREX
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get forex aggregates
     */
    async getForexAggregates(fromCurrency, toCurrency, multiplier = '1', timespan = 'day', from, to) {
        const ticker = `C:${fromCurrency}${toCurrency}`;
        const endpoint = `/v2/aggs/ticker/${ticker}/range/${multiplier}/${timespan}/${from}/${to}`;
        const response = await this.request(endpoint, { adjusted: 'true', sort: 'asc' });
        return response.results || [];
    }

    /**
     * Get forex snapshot
     */
    async getForexSnapshot(fromCurrency, toCurrency) {
        const ticker = `C:${fromCurrency}${toCurrency}`;
        const endpoint = `/v2/snapshot/locale/global/markets/forex/tickers/${ticker}`;
        return await this.request(endpoint);
    }

    // ═══════════════════════════════════════════════════════════════
    // INDICES
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get index snapshot
     */
    async getIndexSnapshot(ticker) {
        const formattedTicker = ticker.startsWith('I:') ? ticker : `I:${ticker}`;
        const endpoint = `/v3/snapshot/indices`;
        const response = await this.request(endpoint, { 'ticker.any_of': formattedTicker });
        return response.results?.[0] || null;
    }

    // ═══════════════════════════════════════════════════════════════
    // NEWS & SENTIMENT
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get ticker news
     */
    async getTickerNews(ticker, limit = 10) {
        const endpoint = `/v2/reference/news`;
        const response = await this.request(endpoint, { ticker, limit, order: 'desc' });
        return response.results || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // FINANCIALS
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get company financials
     */
    async getFinancials(ticker, options = {}) {
        const params = {
            ticker,
            timeframe: options.timeframe || 'quarterly',
            limit: options.limit || 4
        };
        const endpoint = `/vX/reference/financials`;
        const response = await this.request(endpoint, params);
        return response.results || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // INSTITUTIONAL FLOW (AI-Fi Special)
    // ═══════════════════════════════════════════════════════════════

    /**
     * Analyze volume for institutional activity
     * High volume + low price movement = accumulation
     * High volume + high price movement = distribution
     */
    async analyzeInstitutionalFlow(ticker) {
        try {
            const [snapshot, prev] = await Promise.all([
                this.getTickerSnapshot(ticker),
                this.getPreviousClose(ticker)
            ]);

            const tick = snapshot?.ticker || {};
            const today = tick.day || {};
            const prevDay = prev || {};

            const volumeChange = prevDay.v ? ((today.v - prevDay.v) / prevDay.v) * 100 : 0;
            const priceChange = prevDay.c ? ((today.c - prevDay.c) / prevDay.c) * 100 : 0;

            // Institutional accumulation signal
            const isAccumulation = volumeChange > 50 && Math.abs(priceChange) < 2;
            const isDistribution = volumeChange > 50 && Math.abs(priceChange) > 5;

            return {
                ticker,
                volume: today.v,
                volumeChange: volumeChange.toFixed(2),
                priceChange: priceChange.toFixed(2),
                currentPrice: today.c,
                vwap: today.vw,
                signal: isAccumulation ? 'ACCUMULATION' : isDistribution ? 'DISTRIBUTION' : 'NEUTRAL',
                confidence: Math.min(100, Math.abs(volumeChange) / 2)
            };
        } catch (e) {
            return { ticker, error: e.message };
        }
    }

    // ═══════════════════════════════════════════════════════════════
    // REQUEST HANDLER
    // ═══════════════════════════════════════════════════════════════

    async request(endpoint, params = {}) {
        if (!this.apiKey) throw new Error('MASSIVE_API_KEY required');

        // Rate limiting - wait if needed
        if (this.rateLimitEnabled) {
            const now = Date.now();
            const timeSinceLastRequest = now - this.lastRequestTime;
            if (timeSinceLastRequest < this.rateLimitMs) {
                const waitTime = this.rateLimitMs - timeSinceLastRequest;
                console.log(`[MassiveClient] Rate limiting: waiting ${(waitTime / 1000).toFixed(1)}s...`);
                await new Promise(resolve => setTimeout(resolve, waitTime));
            }
            this.lastRequestTime = Date.now();
        }

        const url = new URL(`${this.baseUrl}${endpoint}`);
        url.searchParams.set('apiKey', this.apiKey);

        for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, value);
            }
        }

        try {
            console.log(`[MassiveClient] GET ${endpoint}`);
            const response = await fetch(url.toString());

            // Handle rate limit response
            if (response.status === 429) {
                console.warn('[MassiveClient] Rate limited. Waiting 60s before retry...');
                await new Promise(resolve => setTimeout(resolve, 60000));
                return this.request(endpoint, params); // Retry once
            }

            if (!response.ok) {
                const text = await response.text();
                throw new Error(`Massive API Error ${response.status}: ${text}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`❌ [MassiveClient] Request failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Test connection
     */
    async testConnection() {
        console.log('\n[MassiveClient] ═══════════════════════════════════════');
        console.log('[MassiveClient] TESTING CONNECTION');
        console.log('[MassiveClient] ═══════════════════════════════════════');
        console.log(`  API Key: ${this.apiKey ? '✓ Set' : '✗ Missing'}`);

        try {
            // Test with AAPL ticker details
            const aapl = await this.getTickerDetails('AAPL');
            console.log(`  📊 Ticker Data: ✓ (${aapl.name})`);
            console.log(`  💰 Market Cap: $${(aapl.market_cap / 1e12).toFixed(2)}T`);

            // Test market status
            const status = await this.getMarketStatus();
            console.log(`  🏛️ Market: ${status.market}`);

            // Test aggregates
            const today = new Date().toISOString().split('T')[0];
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            const bars = await this.getStockAggregates('AAPL', '1', 'day', weekAgo, today);
            console.log(`  📈 Historical Data: ✓ (${bars.length} bars)`);

            console.log('[MassiveClient] ═══════════════════════════════════════\n');
            return { success: true };
        } catch (e) {
            console.error(`  ❌ Error: ${e.message}`);
            console.log('[MassiveClient] ═══════════════════════════════════════\n');
            return { success: false, error: e.message };
        }
    }
}

module.exports = new MassiveClient();
