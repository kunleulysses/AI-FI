/**
 * AppStoreMonitor.cjs
 * 
 * HACK #17: "THE APP-STORE" (Consumer Signal)
 * 
 * Objective: Detect viral consumer apps before Wall St.
 * Method: Apple RSS Feeds (Public XML/JSON).
 * Insight: If a public company's app spikes in "Top Free", earnings beat is likely.
 */

const axios = require('axios');

class AppStoreMonitor {
    constructor() {
        // Apple's RSS Generator: https://rss.applemarketingtools.com/
        this.feedUrl = 'https://rss.applemarketingtools.com/api/v2/us/apps/top-free/50/apps.json';
        this.watchlist = {
            'DUOL': 'Duolingo',
            'RDDT': 'Reddit',
            'META': ['Instagram', 'WhatsApp', 'Facebook', 'Threads'],
            'SNAP': 'Snapchat',
            'DASH': 'DoorDash',
            'UBER': 'Uber'
        };
    }

    async scanCharts() {
        console.log('📱 [AppStore] Scanning Top 50 US Free Apps...');

        try {
            const response = await axios.get(this.feedUrl);
            const feed = response.data.feed;
            const entries = feed.results; // Array of apps

            const detections = [];

            entries.forEach((app, index) => {
                const rank = index + 1;
                const name = app.name;
                const artist = app.artistName;

                // Check against watchlist
                for (const [ticker, keywords] of Object.entries(this.watchlist)) {
                    let match = false;
                    if (Array.isArray(keywords)) {
                        match = keywords.some(k => name.includes(k));
                    } else {
                        match = name.includes(keywords);
                    }

                    if (match) {
                        detections.push({
                            ticker,
                            appName: name,
                            rank,
                            artist
                        });
                    }
                }
            });

            console.log(`   📱 Found ${detections.length} watchlisted apps in Top 50.`);
            return detections;

        } catch (error) {
            console.warn(`⚠️ [AppStore] Scan failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new AppStoreMonitor();
