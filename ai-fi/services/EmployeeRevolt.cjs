/**
 * EmployeeRevolt.cjs
 * 
 * HACK #28: "THE EMPLOYEE-REVOLT" (Labor Signal)
 * 
 * Objective: Detect Strikes/Unionization/Layoffs early.
 * Method: Scraping employee subreddits (r/AmazonDSC, r/Starbucks).
 * Insight: "My manager is firing everyone" posted on Reddit = Stock Dump tomorrow.
 */

const RedditSensor = require('../../server/sensors/RedditSensor.cjs');

class EmployeeRevolt {
    constructor() {
        this.targets = [
            { sub: 'AmazonDSPDrivers', ticker: 'AMZN' },
            { sub: 'WalmartEmployees', ticker: 'WMT' },
            { sub: 'starbucks', ticker: 'SBUX' },
            { sub: 'TeslaMotors', ticker: 'TSLA' } // Often employees vent here
        ];
        this.keywords = ['layoff', 'fired', 'cut hours', 'union', 'strike', 'pay cut'];
    }

    async checkMorale() {
        console.log('✊ [EmployeeRevolt] Scanning Worker Sentiment...');
        const alerts = [];

        for (const target of this.targets) {
            try {
                // Reuse our existing Reddit Proxy Hack
                const posts = await RedditSensor.fetchSubreddit(target.sub);

                let negativeHits = 0;
                posts.forEach(post => {
                    const text = (post.title + ' ' + post.selftext).toLowerCase();
                    if (this.keywords.some(k => text.includes(k))) {
                        negativeHits++;
                    }
                });

                // Threshold: If > 10% of "hot" posts are complaints, it's a revolt
                const sentimentScore = negativeHits / posts.length;
                if (sentimentScore > 0.15) { // 15% negativity
                    console.log(`   🚨 ${target.ticker}: High Worker Unrest detected in r/${target.sub}`);
                    alerts.push({
                        ticker: target.ticker,
                        risk: 'HIGH',
                        source: `r/${target.sub}`,
                        note: 'Strike/Layoff chatter detected'
                    });
                }

            } catch (e) {
                // Fail silent
            }
        }
        return alerts;
    }
}

module.exports = new EmployeeRevolt();
