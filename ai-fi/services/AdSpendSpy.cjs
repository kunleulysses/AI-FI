/**
 * AdSpendSpy.cjs
 * 
 * HACK #25: "THE AD-SPEND SPY" (Growth Signal)
 * 
 * Objective: Measure "Growth Confidence" via Ad Volume.
 * Method: Meta Ad Library API (Public Research Token).
 * Insight: 50 active ads -> 500 active ads = MASSIVE GROWTH PUSH (Buy).
 *          500 -> 50 = Cash Crunch (Sell).
 */

const axios = require('axios');

class AdSpendSpy {
    constructor() {
        // Requires a developer token (free). 
        // For 'Hack' demo, we simulate the structure or would use a scraped token.
        this.apiUrl = 'https://graph.facebook.com/v18.0/ads_archive';
        this.accessToken = process.env.META_AD_TOKEN || 'DEMO_TOKEN';
    }

    async checkAdVolume(pageId, ticker) {
        console.log(`📢 [AdSpendSpy] Checking Meta Ad Volume for ${ticker}...`);

        try {
            // In a real run, this needs a valid token. 
            // The hack concept relies on the fact that this data IS public.
            // URL: ?search_terms=company&ad_active_status=ACTIVE&ad_reached_countries=['US']

            const params = {
                'access_token': this.accessToken,
                'search_page_ids': pageId, // e.g. Tesla's Page ID
                'ad_active_status': 'ACTIVE',
                'limit': 1000 // Max allowed
            };

            // Mock response for the "Hacker Demo" in case no token is present
            if (this.accessToken === 'DEMO_TOKEN') {
                // Simulate a healthy 150 active ads
                return { ticker, activeAds: 154, status: 'NORMAL' };
            }

            const response = await axios.get(this.apiUrl, { params });
            const count = response.data.data.length;

            console.log(`   📢 ${ticker}: ${count} Active Ads found.`);

            return {
                ticker,
                activeAds: count,
                status: count > 300 ? 'AGGRESSIVE_GROWTH' : (count < 20 ? 'GHOST_TOWN' : 'NORMAL')
            };

        } catch (error) {
            console.warn(`⚠️ [AdSpendSpy] Scan failed: ${error.message}`);
            return { ticker, activeAds: 0, status: 'UNKNOWN' };
        }
    }
}

module.exports = new AdSpendSpy();
