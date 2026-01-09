/**
 * DevPulse.cjs
 * 
 * HACK #16: "THE DEV-PULSE" (True Crypto Velocity)
 * 
 * Objective: Distinguish "Dead Chains" from "Builders".
 * Method: GitHub public API.
 * Insight: Price follows Code. If they stop committing, sell the coin.
 */

const axios = require('axios');

class DevPulse {
    constructor() {
        this.baseUrl = 'https://api.github.com';
        // Map Tickers to Repos (This would be expanded in config)
        this.repoMap = {
            'SOL': 'solana-labs/solana',
            'ETH': 'ethereum/go-ethereum',
            'ADA': 'input-output-hk/cardano-node',
            'DOT': 'paritytech/polkadot',
            'AVAX': 'ava-labs/avalanchego',
            'LINK': 'smartcontractkit/chainlink'
        };
    }

    async checkActivity(ticker) {
        const repo = this.repoMap[ticker];
        if (!repo) return null;

        console.log(`👨‍💻 [DevPulse] Auditing Code Activity for ${ticker} (${repo})...`);

        try {
            // Get Commit Activity (Weekly frequency)
            // GET /repos/{owner}/{repo}/stats/code_frequency
            const url = `${this.baseUrl}/repos/${repo}/stats/code_frequency`;

            const response = await axios.get(url, {
                headers: { 'User-Agent': 'Market-Intelligence-Bot-v1' }
            });

            const data = response.data;
            if (!Array.isArray(data) || data.length === 0) return null;

            // Data is [timestamp, additions, deletions]
            // Get last 4 weeks
            const recentWeeks = data.slice(-4);

            let totalAdditions = 0;
            let totalDeletions = 0;

            recentWeeks.forEach(week => {
                totalAdditions += week[1];
                totalDeletions += Math.abs(week[2]);
            });

            const netVelocity = totalAdditions - totalDeletions;
            const status = totalAdditions > 5000 ? "HIGH_VELOCITY" : (totalAdditions > 1000 ? "BUILDING" : "STAGNANT");

            console.log(`   👨‍💻 Result: ${status} (+${totalAdditions} lines / 4w)`);

            return {
                ticker,
                repo,
                status,
                linesAdded: totalAdditions,
                velocityScore: Math.min(100, totalAdditions / 100) // Normalize roughly
            };

        } catch (error) {
            console.warn(`⚠️ [DevPulse] Failed to audit ${ticker}: ${error.message}`);
            return null;
        }
    }
}

module.exports = new DevPulse();
