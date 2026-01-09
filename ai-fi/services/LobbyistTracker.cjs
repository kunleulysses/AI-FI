/**
 * LobbyistTracker.cjs
 * 
 * HACK #27: "THE LOBBYIST-TRACKER" (Regulatory Signal)
 * 
 * Objective: Predict Laws / M&A before announced.
 * Method: US Senate Lobbying Disclosure API (Official/Free).
 * Insight: Companies hire lobbyists 3 months BEFORE a big merge or law.
 *          If Apple hires "Crypto" lobbyists -> Bullish.
 */

const axios = require('axios');

class LobbyistTracker {
    constructor() {
        this.baseUrl = 'https://lda.senate.gov/api/v1/registrations/';
    }

    async scanRegistrations() {
        console.log('🏛️ [LobbyistTracker] Scanning Senate Disclosure Database...');

        try {
            // Get latest filings
            const response = await axios.get(this.baseUrl, {
                headers: { 'Authorization': 'Token YOUR_API_TOKEN_IF_NEEDED' }, // Often public without token for low rate
                params: {
                    ordering: '-dt_posted'
                }
            });

            const results = response.data.results || [];
            const insights = [];

            results.forEach(reg => {
                const client = reg.client.name.toLowerCase();
                const issues = reg.general_issue_codes || [];

                // Keywords to watch
                if (client.includes('coinbase') || client.includes('apple') || client.includes('tesla')) {
                    console.log(`   🏛️  NEW LOBBYING: ${reg.client.name} hired ${reg.registrant.name}`);
                    insights.push({
                        client: reg.client.name,
                        firm: reg.registrant.name,
                        issues: issues,
                        date: reg.dt_posted
                    });
                }
            });

            return insights;

        } catch (error) {
            console.warn(`⚠️ [LobbyistTracker] Scan failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new LobbyistTracker();
