/**
 * ETFFrontrunner.cjs
 * 
 * HACK #19: "THE ETF-FRONTRUNNER" (Institutional Copycat)
 * 
 * Objective: Front-run retail copycats of ARK/Blackrock.
 * Method: Processing Daily CSV holdings files.
 * Insight: We buy when *they* buy, not when the news reports it.
 */

const axios = require('axios');

class ETFFrontrunner {
    constructor() {
        // ARK Invest publishes these daily. 
        // Note: URL structure often changes or requires easy form bypass.
        // This is a representative structure for the "Hack".
        this.sources = [
            {
                ticker: 'ARKK',
                url: 'https://ark-funds.com/wp-content/uploads/funds-etf-csv/ARK_INNOVATION_ETF_ARKK_HOLDINGS.csv'
            }
        ];
        this.prevHoldings = new Map(); // In-memory "Yesterday" state
    }

    async scanHoldings() {
        console.log('🦅 [ETF-Frontrunner] Downloading Institutional CSVs...');

        for (const fund of this.sources) {
            try {
                // In production hack, we need User-Agent rotation to bypass WAF
                const response = await axios.get(fund.url, {
                    headers: { 'User-Agent': 'Mozilla/5.0' },
                    timeout: 5000
                });

                const csvText = response.data;
                const lines = csvText.split('\n');

                // Classic CSV parsing (skipping headers)
                const currentHoldings = {};

                lines.forEach(line => {
                    const cols = line.split(',');
                    if (cols.length < 5) return;

                    const date = cols[0];
                    const fundTicker = cols[1];
                    const company = cols[2];
                    const ticker = cols[3];
                    const shares = parseFloat(cols[5]); // Assuming col 5 is shares

                    if (ticker && !isNaN(shares)) {
                        currentHoldings[ticker] = shares;
                    }
                });

                // Diff with previous state (if exists)
                if (this.prevHoldings.has(fund.ticker)) {
                    const old = this.prevHoldings.get(fund.ticker);
                    this.detectMoves(fund.ticker, old, currentHoldings);
                }

                // Update state
                this.prevHoldings.set(fund.ticker, currentHoldings);
                console.log(`   🦅 ${fund.ticker}: Parsed ${Object.keys(currentHoldings).length} positions.`);

            } catch (error) {
                console.warn(`   ⚠️ ${fund.ticker} fetch failed (Needs updated URL): ${error.message}`);
            }
        }
    }

    detectMoves(fundName, oldSet, newSet) {
        // Compare shares
        for (const [ticker, newShares] of Object.entries(newSet)) {
            const oldShares = oldSet[ticker] || 0;
            const diff = newShares - oldShares;

            if (diff > 0) {
                console.log(`   🚨 BUY ALERT [${fundName}]: Bought ${diff} shares of ${ticker}`);
            } else if (diff < 0) {
                console.log(`   🚨 SELL ALERT [${fundName}]: Sold ${Math.abs(diff)} shares of ${ticker}`);
            }
        }
    }
}

module.exports = new ETFFrontrunner();
