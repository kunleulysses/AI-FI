/**
 * TradingViewScanner.cjs
 * 
 * THE "CHARTIST" LOOPHOLE (Hack #13)
 * 
 * Objective: Offload heavy Technical Analysis (TA) computation to TradingView's servers.
 * Why calc RSI locally when TV has already done it for 10,000 tickers?
 * 
 * Endpoint: https://scanner.tradingview.com/
 * Cost: $0
 */

const axios = require('axios');

class TradingViewScanner {
    constructor() {
        this.baseUrl = 'https://scanner.tradingview.com';
    }

    /**
     * Scan for assets matching specific technical criteria.
     * @param {string} market - 'america' (Stocks), 'crypto' (Crypto)
     * @param {string} filterType - 'oversold', 'overbought', 'bullish_divergence'
     */
    async scan(market = 'crypto', filterType = 'standard') {
        console.log(`📡 [TV-Scanner] Hitting Private Endpoint for ${market}...`);

        let url = `${this.baseUrl}/${market}/scan`;

        // Payload construction is the "Magic" here.
        // We ask for columns that represent indicators (RSI, MACD, etc)
        const payload = {
            "filter": this.getFilter(filterType),
            "options": { "lang": "en" },
            "symbols": { "query": { "types": [] } },
            "columns": [
                "name",
                "close",
                "volume",
                "relative_volume_10d_calc", // Relative Vol
                "RSI", // RSI 14
                "MACD.macd",
                "MACD.signal",
                "change",
                "market_cap_basic"
            ],
            "sort": { "sortBy": "relative_volume_10d_calc", "sortOrder": "desc" },
            "range": [0, 50] // Top 50 results
        };

        try {
            const response = await axios.post(url, payload, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
                    'Origin': 'https://www.tradingview.com',
                    'Referer': 'https://www.tradingview.com/'
                }
            });

            if (response.data && response.data.data) {
                const results = response.data.data.map(item => this.formatResult(item));
                console.log(`✅ [TV-Scanner] Found ${results.length} technical matches.`);
                return results;
            }
            return [];

        } catch (error) {
            console.warn(`⚠️ [TV-Scanner] Scan failed: ${error.message}`);
            return [];
        }
    }

    getFilter(type) {
        // Simple logic filters constructed in their query language
        if (type === 'oversold') {
            return [
                { "left": "RSI", "operation": "less", "right": 30 }
            ];
        }
        if (type === 'overbought') {
            return [
                { "left": "RSI", "operation": "greater", "right": 70 }
            ];
        }
        // Default: Significant volume + positive change
        return [
            { "left": "volume", "operation": "nempty" },
            { "left": "change", "operation": "greater", "right": 0 }
        ];
    }

    formatResult(raw) {
        // Map raw array to named object
        const d = raw.d;
        return {
            symbol: d[0],
            price: d[1],
            volume: d[2],
            relVolume: d[3],
            rsi: d[4],
            macd: { line: d[5], signal: d[6] },
            change: d[7],
            marketCap: d[8]
        };
    }
}

module.exports = new TradingViewScanner();
