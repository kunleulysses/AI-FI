/**
 * PublicClient.cjs - PRODUCTION GRADE
 * 
 * Full Integration for Public.com Trading API
 * Implements ALL available endpoints for autonomous trading
 * 
 * CAPABILITIES:
 * - Account Management (portfolio, history, balances)
 * - Market Data (quotes, option chains, greeks)
 * - Order Execution (single-leg, multi-leg, cancel)
 * - Preflight Calculations (cost estimates before execution)
 * - Instrument Discovery (all tradable symbols)
 * 
 * Required Environment Variables:
 * - PUBLIC_SECRET_KEY: Your secret key (for token exchange)
 * - PUBLIC_ACCOUNT_ID: Your trading account ID
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

class PublicClient {
    // CENTRALIZED CRYPTO LIST (Verified support on Public.com)
    static CRYPTO_SYMBOLS = [
        'BTC', 'ETH', 'SOL', 'AVAX', 'MATIC', 'ARB', 'OP', 'LINK', 'UNI', 'AAVE',
        'DOGE', 'SHIB', 'LTC', 'DOT', 'TRX', 'BCH', 'XRP', 'ADA', 'FIL', 'APT',
        'LDO', 'NEAR', 'TIA', 'INJ', 'PEPE', 'WIF', 'BONK', 'JUP', 'PYTH',
        'RNDR', 'FET', 'DAI', 'USDC', 'USDT'
    ];

    constructor() {
        this.secretKey = process.env.PUBLIC_SECRET_KEY || process.env.PUBLIC_ACCESS_TOKEN;
        this.accountId = process.env.PUBLIC_ACCOUNT_ID;
        this.baseUrl = 'https://api.public.com';
        this.accessToken = null;
        this.tokenExpiry = null;
        this.historyFile = path.join(__dirname, '../../data/order_history.jsonl');

        // Ensure data directory exists
        const dir = path.dirname(this.historyFile);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        // RATE LIMITING - Prevent 429 errors
        this.requestQueue = [];
        this.isProcessingQueue = false;
        this.minRequestInterval = 1000; // Increased to 1000ms between requests (1 req/sec)
        this.lastRequestTime = 0;
        this.rateLimitRetries = 5; // Increased to 5 retries
        this.rateLimitBackoff = 2000; // Increased base backoff to 2s

        // Instance reference to static list for backward compatibility
        this.CRYPTO_SYMBOLS = PublicClient.CRYPTO_SYMBOLS;

        if (!this.secretKey) {
            console.error('❌ [PublicClient] PUBLIC_SECRET_KEY not configured');
        }
        if (!this.accountId) {
            console.error('❌ [PublicClient] PUBLIC_ACCOUNT_ID not configured');
        }
    }

    /**
     * Persist order ID to local history (Anti-Ghosting Mechanism)
     */
    logOrder(orderId, symbol, side, type) {
        const entry = JSON.stringify({
            timestamp: new Date().toISOString(),
            orderId,
            symbol,
            side,
            type
        });

        try {
            fs.appendFileSync(this.historyFile, entry + '\n');
        } catch (e) {
            console.error(`⚠️ Failed to log order history: ${e.message}`);
        }
    }

    /**
     * Check if a symbol is a cryptocurrency
     */
    isCrypto(symbol) {
        if (!symbol) return false;
        const clean = symbol.replace('-CRYPTO', '').toUpperCase();
        return this.CRYPTO_SYMBOLS.includes(clean) || symbol.includes('-CRYPTO');
    }

    // ═══════════════════════════════════════════════════════════════
    // AUTHENTICATION
    // ═══════════════════════════════════════════════════════════════

    /**
     * Exchange secret key for access token (valid 24h)
     */
    async refreshAccessToken() {
        if (!this.secretKey) throw new Error('PUBLIC_SECRET_KEY required');

        // console.log('[PublicClient] Refreshing access token...');

        const response = await fetch(`${this.baseUrl}/userapiauthservice/personal/access-tokens`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                validityInMinutes: 1440,
                secret: this.secretKey
            })
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Token exchange failed ${response.status}: ${text}`);
        }

        const data = await response.json();
        this.accessToken = data.accessToken;
        this.tokenExpiry = Date.now() + (1440 * 60 * 1000);

        // console.log('[PublicClient] ✓ Access token obtained (valid 24h)');
        return this.accessToken;
    }

    async ensureToken() {
        if (!this.accessToken || Date.now() > (this.tokenExpiry - 60000)) {
            await this.refreshAccessToken();
        }
        return this.accessToken;
    }

    async getHeaders() {
        await this.ensureToken();
        return {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': 'AI-Fi/2.0'
        };
    }

    // ═══════════════════════════════════════════════════════════════
    // ACCOUNT MANAGEMENT
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get all accounts for authenticated user
     * GET /userapigateway/trading/account
     */
    async getAccounts() {
        const response = await this.request('GET', '/userapigateway/trading/account');
        return response.accounts || [];
    }

    /**
     * Get account portfolio (balance, positions, buying power, orders)
     * GET /userapigateway/trading/{accountId}/portfolio/v2
     */
    async getAccount() {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const endpoint = `/userapigateway/trading/${this.accountId}/portfolio/v2`;
        const response = await this.request('GET', endpoint);

        // Parse equity array
        let totalValueNum = 0;
        let totalValue = '0.00';
        if (Array.isArray(response?.equity)) {
            const totalEquity = response.equity.find(e => e.type === 'TOTAL');
            if (totalEquity && totalEquity.value !== undefined) {
                totalValue = totalEquity.value;
            } else {
                // FALLBACK: Sum all components
                totalValueNum = response.equity.reduce((sum, e) => sum + parseFloat(e.value || 0), 0);
                totalValue = totalValueNum.toFixed(2);
            }
        }

        // Parse buying power
        let buyingPower = '0.00';
        if (response?.buyingPower) {
            buyingPower = response.buyingPower.buyingPower ||
                response.buyingPower.cashOnlyBuyingPower ||
                response.buyingPower.optionsBuyingPower || '0.00';
        }

        return {
            id: response.accountId, // Standardize ID
            accountId: response.accountId, // Legacy support
            accountType: response.accountType,
            totalValue: totalValue,
            total_value: totalValue, // Legacy
            buyingPower: buyingPower, // Standardize camelCase
            buying_power: buyingPower, // Legacy
            optionsBuyingPower: response?.buyingPower?.optionsBuyingPower || '0.00',
            equity: response?.equity || [],
            positions: response?.positions || [],
            orders: response?.orders || [],
            raw: response
        };
    }

    /**
     * Get positions only
     */
    async getPositions() {
        const account = await this.getAccount();
        return account.positions;
    }

    /**
     * Get account history with optional filtering
     * GET /userapigateway/trading/{accountId}/history
     */
    async getHistory(options = {}) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const params = new URLSearchParams();
        if (options.start) params.append('start', options.start);
        if (options.end) params.append('end', options.end);
        if (options.pageSize) params.append('pageSize', options.pageSize);
        if (options.nextToken) params.append('nextToken', options.nextToken);

        const query = params.toString() ? `?${params.toString()}` : '';
        const endpoint = `/userapigateway/trading/${this.accountId}/history${query}`;

        return await this.request('GET', endpoint);
    }

    // ═══════════════════════════════════════════════════════════════
    // INSTRUMENTS & MARKET DATA
    // ═══════════════════════════════════════════════════════════════

    /**
     * Get all tradable instruments
     * GET /userapigateway/trading/instruments
     */
    async getInstruments(filters = {}) {
        const params = new URLSearchParams();
        if (filters.typeFilter) params.append('typeFilter', filters.typeFilter);
        if (filters.tradingFilter) params.append('tradingFilter', filters.tradingFilter);

        const query = params.toString() ? `?${params.toString()}` : '';
        const response = await this.request('GET', `/userapigateway/trading/instruments${query}`);
        return response.instruments || [];
    }

    /**
     * Get specific instrument details
     * GET /userapigateway/trading/instruments/{symbol}/{type}
     */
    async getInstrument(symbol, type = 'EQUITY') {
        const endpoint = `/userapigateway/trading/instruments/${symbol}/${type}`;
        return await this.request('GET', endpoint);
    }

    /**
     * Get real-time quotes for instruments
     * POST /userapigateway/marketdata/{accountId}/quotes
     */
    async getQuotes(instruments) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        // Normalize instruments to array of {symbol, type}
        let normalized = instruments
            .filter(i => i)
            .map(i => {
                if (typeof i !== 'string') return i;
                const type = this.isCrypto(i) ? 'CRYPTO' : 'EQUITY';
                return { symbol: i, type };
            });

        if (normalized.length === 0) return [];

        const endpoint = `/userapigateway/marketdata/${this.accountId}/quotes`;

        try {
            const response = await this.request('POST', endpoint, { instruments: normalized });
            if (response.quotes && response.quotes.length > 0) {
                return response.quotes.map(q => ({
                    symbol: q.instrument?.symbol || q.symbol,
                    type: q.instrument?.type || 'EQUITY',
                    price: parseFloat(q.last || q.price || 0),
                    lastPrice: parseFloat(q.last || q.price || 0),
                    bid: parseFloat(q.bid || 0),
                    ask: parseFloat(q.ask || 0),
                    volume: parseFloat(q.volume || 0),
                    changePercent: parseFloat(q.change || 0)
                }));
            }
            return response.quotes || [];
        } catch (error) {
            // v3.0: Graceful recovery for 400 errors (often due to specific symbol/type mapping issues)
            if (error.message.includes('400')) {
                console.warn(`⚠️ [PublicClient] Sequential fallback for batch of ${normalized.length} symbols due to 400 error.`);
                const results = [];
                for (const inst of normalized) {
                    try {
                        const single = await this.request('POST', endpoint, { instruments: [inst] });
                        if (single.quotes?.[0]) {
                            const q = single.quotes[0];
                            results.push({
                                symbol: q.instrument?.symbol || q.symbol,
                                type: q.instrument?.type || 'EQUITY',
                                price: parseFloat(q.last || q.price || 0),
                                lastPrice: parseFloat(q.last || q.price || 0),
                                bid: parseFloat(q.bid || 0),
                                ask: parseFloat(q.ask || 0),
                                volume: parseFloat(q.volume || 0),
                                changePercent: parseFloat(q.change || 0)
                            });
                        }
                    } catch (e) {
                        console.error(`❌ [PublicClient] Failed to fetch quote for ${inst.symbol}: ${e.message}`);
                    }
                }
                return results;
            }
            throw error;
        }
    }

    /**
     * Get option expiration dates
     * POST /userapigateway/marketdata/{accountId}/option-expirations
     */
    async getOptionExpirations(symbol, type = 'EQUITY') {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const endpoint = `/userapigateway/marketdata/${this.accountId}/option-expirations`;
        const response = await this.request('POST', endpoint, {
            instrument: { symbol, type }
        });

        return {
            baseSymbol: response.baseSymbol,
            expirations: response.expirations || []
        };
    }

    /**
     * Get option chain for specific expiration
     * POST /userapigateway/marketdata/{accountId}/option-chain
     */
    async getOptionChain(symbol, expirationDate, type = 'EQUITY') {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const endpoint = `/userapigateway/marketdata/${this.accountId}/option-chain`;
        const response = await this.request('POST', endpoint, {
            instrument: { symbol, type },
            expirationDate
        });

        return {
            baseSymbol: response.baseSymbol,
            calls: response.calls || [],
            puts: response.puts || []
        };
    }

    /**
     * Get option greeks
     * GET /userapigateway/option-details/{accountId}/greeks
     */
    async getOptionGreeks(osiSymbols) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const symbols = Array.isArray(osiSymbols) ? osiSymbols.join(',') : osiSymbols;
        const endpoint = `/userapigateway/option-details/${this.accountId}/greeks?osiSymbols=${encodeURIComponent(symbols)}`;
        const response = await this.request('GET', endpoint);
        return response.greeks || [];
    }

    // ═══════════════════════════════════════════════════════════════
    // ORDER PREFLIGHT (Cost Estimates)
    // ═══════════════════════════════════════════════════════════════

    /**
     * Preflight single-leg order (get estimates before execution)
     * POST /userapigateway/trading/{accountId}/preflight/single-leg
     */
    async preflightOrder(order) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const payload = {
            instrument: {
                symbol: order.symbol,
                type: order.instrumentType || (this.isCrypto(order.symbol) ? 'CRYPTO' : 'EQUITY')
            },
            orderSide: (order.side || 'BUY').toUpperCase(),
            orderType: (order.type || 'MARKET').toUpperCase(),
            expiration: {
                timeInForce: order.timeInForce || 'DAY',
                expirationTime: order.expirationTime
            }
        };

        // Use quantity OR amount (mutually exclusive)
        if (order.amount) {
            payload.amount = String(order.amount);
        } else if (order.quantity) {
            payload.quantity = String(order.quantity);
        }

        if (order.limitPrice) payload.limitPrice = String(order.limitPrice);
        if (order.stopPrice) payload.stopPrice = String(order.stopPrice);
        if (order.openCloseIndicator) payload.openCloseIndicator = order.openCloseIndicator;

        const endpoint = `/userapigateway/trading/${this.accountId}/preflight/single-leg`;
        return await this.request('POST', endpoint, payload);
    }

    /**
     * Preflight multi-leg order
     * POST /userapigateway/trading/{accountId}/preflight/multi-leg
     */
    async preflightMultiLegOrder(order) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const payload = {
            orderType: (order.type || 'LIMIT').toUpperCase(),
            expiration: {
                timeInForce: order.timeInForce || 'DAY'
            },
            quantity: String(order.quantity),
            limitPrice: String(order.limitPrice),
            legs: order.legs.map(leg => ({
                instrument: {
                    symbol: leg.symbol,
                    type: leg.instrumentType || 'OPTION'
                },
                side: leg.side.toUpperCase(),
                openCloseIndicator: leg.openClose || 'OPEN',
                ratioQuantity: leg.ratio || 1
            }))
        };

        const endpoint = `/userapigateway/trading/${this.accountId}/preflight/multi-leg`;
        return await this.request('POST', endpoint, payload);
    }

    // ═══════════════════════════════════════════════════════════════
    // ORDER EXECUTION
    // ═══════════════════════════════════════════════════════════════

    /**
     * Place a single-leg order
     * POST /userapigateway/trading/{accountId}/order
     * 
     * PRODUCTION WARNING: This executes REAL trades with REAL money!
     */
    async placeOrder(order) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        // Generate unique order ID
        const orderId = order.orderId || this.generateUUID();

        const isCryptoOrder = order.instrumentType === 'CRYPTO' || this.isCrypto(order.symbol);
        const normalizedSymbol = (isCryptoOrder && !order.symbol.includes('-CRYPTO')) ? `${order.symbol}-CRYPTO` : order.symbol;

        const payload = {
            orderId,
            instrument: {
                symbol: normalizedSymbol,
                type: isCryptoOrder ? 'CRYPTO' : 'EQUITY'
            },
            orderSide: (order.side || 'BUY').toUpperCase(),
            orderType: (order.type || 'MARKET').toUpperCase(),
            expiration: {
                timeInForce: order.timeInForce || 'DAY'
            }
        };

        // Use top-level quantity OR amount (Standard Schema)
        if (order.quantity) {
            payload.quantity = String(order.quantity);
        } else if (order.amount) {
            payload.amount = String(parseFloat(order.amount).toFixed(2));
        }

        if (order.limitPrice) payload.limitPrice = String(order.limitPrice);
        if (order.stopPrice) payload.stopPrice = String(order.stopPrice);
        if (order.equityMarketSession) payload.equityMarketSession = order.equityMarketSession;
        if (order.openCloseIndicator) payload.openCloseIndicator = order.openCloseIndicator;

        console.log(`[PublicClient] 🚀 PLACING ORDER: ${order.side} ${order.symbol}`);
        console.log(`[PublicClient] 📦 PAYLOAD:`, JSON.stringify(payload, null, 2));

        // 🛡️ GHOST ORDER PROTECTION: Log ID before sending
        this.logOrder(orderId, normalizedSymbol, payload.orderSide, payload.orderType);

        const endpoint = `/userapigateway/trading/${this.accountId}/order`;
        const response = await this.request('POST', endpoint, payload);

        console.log(`[PublicClient] ✓ Order submitted: ${response.orderId}`);
        return response;
    }

    /**
     * Place a multi-leg order (options strategies)
     * POST /userapigateway/trading/{accountId}/order/multileg
     */
    async placeMultiLegOrder(order) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const orderId = order.orderId || this.generateUUID();

        const payload = {
            orderId,
            quantity: order.quantity,
            type: 'LIMIT', // Only LIMIT allowed for multi-leg
            limitPrice: String(order.limitPrice),
            expiration: {
                timeInForce: order.timeInForce || 'DAY'
            },
            legs: order.legs.map(leg => ({
                instrument: {
                    symbol: leg.symbol,
                    type: leg.instrumentType || 'OPTION'
                },
                side: leg.side.toUpperCase(),
                openCloseIndicator: leg.openClose || 'OPEN',
                ratioQuantity: leg.ratio || 1
            }))
        };

        console.log(`[PublicClient] 🚀 PLACING MULTI-LEG ORDER: ${order.legs.length} legs`);

        const endpoint = `/userapigateway/trading/${this.accountId}/order/multileg`;
        const response = await this.request('POST', endpoint, payload);

        console.log(`[PublicClient] ✓ Multi-leg order submitted: ${response.orderId}`);
        return response;
    }

    /**
     * Get order status
     * GET /userapigateway/trading/{accountId}/order/{orderId}
     */
    async getOrder(orderId) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        const endpoint = `/userapigateway/trading/${this.accountId}/order/${orderId}`;
        return await this.request('GET', endpoint);
    }

    /**
     * Cancel an order
     * DELETE /userapigateway/trading/{accountId}/order/{orderId}
     */
    async cancelOrder(orderId) {
        if (!this.accountId) throw new Error('PUBLIC_ACCOUNT_ID required');

        console.log(`[PublicClient] ❌ CANCELLING ORDER: ${orderId}`);

        const endpoint = `/userapigateway/trading/${this.accountId}/order/${orderId}`;
        await this.request('DELETE', endpoint);

        console.log(`[PublicClient] ✓ Cancel request submitted`);
        return { success: true, orderId };
    }

    // ═══════════════════════════════════════════════════════════════
    // UTILITIES
    // ═══════════════════════════════════════════════════════════════

    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    async request(method, endpoint, body = null) {
        // RATE LIMIT THROTTLE
        const now = Date.now();
        const timeSinceLastRequest = now - this.lastRequestTime;
        if (timeSinceLastRequest < this.minRequestInterval) {
            await new Promise(r => setTimeout(r, this.minRequestInterval - timeSinceLastRequest));
        }

        const url = `${this.baseUrl}${endpoint}`;
        const headers = await this.getHeaders();

        // QUEUE MONITORING
        if (this.requestQueue && this.requestQueue.length > 5) {
            console.log(`⚠️ [PublicClient] Request Queue Depth: ${this.requestQueue.length}`);
        }

        const options = { method, headers };
        if (body) options.body = JSON.stringify(body);

        let retries = this.rateLimitRetries;
        let backoff = this.rateLimitBackoff;

        while (retries > 0) {
            try {
                console.log(`[PublicClient] ${method} ${endpoint}`);
                this.lastRequestTime = Date.now();

                const response = await fetch(url, options);
                const text = await response.text();

                if (text.includes('<!DOCTYPE') || text.includes('<html')) {
                    throw new Error(`API returned HTML (Status: ${response.status}). Check credentials.`);
                }

                // HANDLE TEXT-BASED THROTTLING (Non-JSON 429)
                if (text.includes('Throttled') || response.status === 429 || response.status === 503) {
                    retries--;
                    if (retries === 0) {
                        throw new Error(`Rate limit exceeded after ${this.rateLimitRetries} retries`);
                    }
                    // Add Jitter: Randomize backoff slightly (0-500ms) to prevent thundering herd
                    const jitter = Math.floor(Math.random() * 500);
                    const waitTime = backoff + jitter;

                    console.warn(`⚠️ [PublicClient] Rate limited (Throttled/429/503). Waiting ${waitTime}ms... (${retries} retries left)`);
                    await new Promise(r => setTimeout(r, waitTime));
                    backoff *= 1.5; // Gentler exponential backoff (1.5x instead of 2x)
                    continue;
                }

                if (!response.ok) {
                    throw new Error(`Public API Error ${response.status}: ${text}`);
                }

                return text ? JSON.parse(text) : {};

            } catch (error) {
                // If it's a rate limit error and we have retries, continue loop
                if ((error.message.includes('429') || error.message.includes('Throttled')) && retries > 0) {
                    continue;
                }
                console.error(`❌ [PublicClient] Request failed: ${error.message}`);
                throw error;
            }
        }
    }

    /**
     * Test all connections
     */
    async testConnection() {
        console.log('\n[PublicClient] ═══════════════════════════════════════');
        console.log('[PublicClient] TESTING CONNECTION');
        console.log('[PublicClient] ═══════════════════════════════════════');
        console.log(`  Secret Key: ${this.secretKey ? '✓ Set' : '✗ Missing'}`);
        console.log(`  Account ID: ${this.accountId ? '✓ ' + this.accountId : '✗ Missing'}`);

        try {
            await this.ensureToken();
            console.log('  Access Token: ✓ Obtained');

            const account = await this.getAccount();
            console.log(`  💰 Total Value: $${account.total_value}`);
            console.log(`  💵 Buying Power: $${account.buying_power}`);
            console.log(`  📊 Positions: ${account.positions.length}`);
            console.log(`  📋 Open Orders: ${account.orders.length}`);

            // Test market data access
            const quotes = await this.getQuotes(['AAPL']);
            console.log(`  📈 Market Data: ${quotes.length > 0 ? '✓ Connected' : '⚠️ No data'}`);

            console.log('[PublicClient] ═══════════════════════════════════════\n');
            return { success: true, account };
        } catch (e) {
            console.error(`  ❌ Error: ${e.message}`);
            console.log('[PublicClient] ═══════════════════════════════════════\n');
            return { success: false, error: e.message };
        }
    }
    async getGainers() {
        console.log('[PublicClient] Fetching Top Gainers (Market Snapshot)...');
        try {
            const apiKey = process.env.MASSIVE_API_KEY || process.env.POLYGON_API_KEY;
            if (apiKey) {
                const baseUrl = process.env.MASSIVE_API_KEY ? 'https://api.massive.com' : 'https://api.polygon.io';
                const url = `${baseUrl}/v2/snapshot/locale/us/markets/stocks/gainers?apiKey=${apiKey}`;
                const response = await fetch(url);
                if (response.ok) {
                    const data = await response.json();
                    if (data.tickers) {
                        return data.tickers.map(t => ({
                            ticker: t.ticker,
                            symbol: t.ticker,
                            change_percent: t.todaysChangePerc,
                            last: t.day?.c || 0,
                            volume: t.day?.v || 0,
                            lastTrade: { p: t.day?.c || 0 }
                        }));
                    }
                }
            }
        } catch (error) {
            console.warn('[PublicClient] getGainers API call failed, using baseline:', error.message);
        }

        // Reliable baseline tickers if API fails or no key
        return ['AAPL', 'NVDA', 'TSLA', 'AMD', 'MSFT', 'META', 'AMZN', 'GOOGL'].map(t => ({
            ticker: t,
            symbol: t,
            change_percent: 0,
            last: 0,
            volume: 0,
            lastTrade: { p: 0 }
        }));
    }
}

module.exports = new PublicClient();
