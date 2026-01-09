/**
 * ListingHunter.cjs
 * 
 * HACK #30: "THE LISTING-HUNTER" (The Insider)
 * 
 * Objective: Detect new assets added to Coinbase/Binance DB before trade.
 * Method: Polling public exchange 'currencies' endpoints.
 * Insight: Asset ID appears in API -> Trading starts 24h later.
 */

const axios = require('axios');

class ListingHunter {
    constructor() {
        this.coinbaseUrl = 'https://api.exchange.coinbase.com/currencies';
        this.knownAssets = new Set();
        this.firstRun = true;
    }

    async checkNewListings() {
        console.log('📋 [ListingHunter] Checking Coinbase Database for new IDs...');

        try {
            const response = await axios.get(this.coinbaseUrl);
            const currencies = response.data; // Array of objects { id: 'BTC', ... }

            if (this.firstRun) {
                currencies.forEach(c => this.knownAssets.add(c.id));
                this.firstRun = false;
                // console.log(`   📋 Knowledge Base: ${this.knownAssets.size} assets tracked.`);
                return [];
            }

            const newFinds = [];
            currencies.forEach(c => {
                if (!this.knownAssets.has(c.id)) {
                    console.log(`   🚨 NEW ASSET DETECTED ON COINBASE: ${c.id}`);
                    this.knownAssets.add(c.id);
                    newFinds.push({
                        symbol: c.id,
                        exchange: 'COINBASE',
                        status: c.status || 'DETECTED'
                    });
                }
            });

            return newFinds;

        } catch (error) {
            console.warn(`⚠️ [ListingHunter] Scan failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new ListingHunter();
