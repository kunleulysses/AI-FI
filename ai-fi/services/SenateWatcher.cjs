/**
 * SenateWatcher.cjs
 * 
 * HACK #15: "THE SENATE-WATCHER" (Political Insider)
 * 
 * Objective: Track US Congress trading activity.
 * Insight: Politicians often trade on non-public info.
 * Method: "The Hack of a Hack" - Instead of scraping the difficult house.gov site,
 * we pull clean JSON data from open-source aggregators who already do the hard work.
 */

const axios = require('axios');

class SenateWatcher {
    constructor() {
        // We piggyback on open data projects that scrape the clerks daily
        // Example: https://house-stock-watcher-data.s3-us-west-2.amazonaws.com/data/all_transactions.json
        // Or specific GitHub raw files.
        this.sources = {
            house: 'https://house-stock-watcher-data.s3-us-west-2.amazonaws.com/data/all_transactions.json',
            senate: 'https://senate-stock-watcher-data.s3-us-west-2.amazonaws.com/data/all_transactions.json'
        };
        this.cache = [];
    }

    async fetchInsiderTrades() {
        console.log('🏛️ [SenateWatcher] Checking for Congressional Alpha...');

        try {
            // Fetch House Data (Usually more frequent/degens than Senate)
            const response = await axios.get(this.sources.house);
            const trades = response.data;

            // Filter for "Recent" (last 30 days) and "Significant" (> $50k)
            const recentAlpha = trades.filter(t => {
                if (!t.transaction_date) return false;
                const tradeDate = new Date(t.transaction_date);
                const thirtyDaysAgo = new Date();
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

                // Parse amount (often ranges like "$15,001 - $50,000")
                const isBig = t.amount && (t.amount.includes('$50,001') || t.amount.includes('$100,001') || t.amount.includes('$250,001'));

                return tradeDate > thirtyDaysAgo && isBig;
            });

            const signals = recentAlpha.map(t => ({
                ticker: t.ticker,
                rep: t.representative || "Unknown Rep",
                type: t.type, // purchase/sale_full
                date: t.transaction_date,
                amount: t.amount,
                sector: t.asset_description // Often contains sector info
            }));

            console.log(`   🏛️ Found ${signals.length} high-value Congressional trades in last 30d.`);
            return signals;

        } catch (error) {
            console.warn(`⚠️ [SenateWatcher] Failed to fetch data: ${error.message}`);
            return [];
        }
    }
}

module.exports = new SenateWatcher();
