/**
 * RedditSensor.cjs - Robust Proxy Rotation Version
 */
const https = require('https');

class RedditSensor {
    constructor() {
        this.subreddits = ['cryptocurrency', 'wallstreetbets', 'satoshiStreetBets'];
        // List of public LibReddit/Redlib instances
        this.proxies = [
            'l.opnxng.com',
            'libreddit.privacy.com.de',
            'r.nf',
            'reddit.invak.id',
            'snoo.habedieeh.re',
            'reddit.ideale.ydns.eu',
            'rx.zyxlab.xyz'
        ];
        this.cache = {};
        this.lastFetch = 0;
        this.cacheDuration = 300000; // 5 mins
    }

    async getHivemindSentiment() {
        const now = Date.now();
        if (this.cache.sentiment && (now - this.lastFetch < this.cacheDuration)) {
            return this.cache.sentiment;
        }

        console.log('👽 [RedditSensor] Scanning the Hivemind (Multi-Proxy)...');

        const posts = [];
        for (const sub of this.subreddits) {
            try {
                // RACE: Try all proxies at once, take first win
                // Map proxies to fetch promises
                const promises = this.proxies.map(proxy => this.fetchSubreddit(sub, proxy));

                // Promise.any returns the first fulfilled promise
                const subPosts = await Promise.any(promises);

                posts.push(...subPosts);
                // console.log(`   ✓ Fetched r/${sub} via FASTEST proxy`);
            } catch (aggregateError) {
                console.warn(`⚠️ [RedditSensor] All proxies failed for r/${sub}`);
            }
        }

        // Basic Keyword Analysis
        const keywords = {
            bullish: ['moon', 'pump', 'buy', 'long', 'yolo', 'gem', 'rocket', 'hodl'],
            bearish: ['crash', 'dump', 'sell', 'short', 'rip', 'scam', 'rekt', 'fud']
        };

        const analysis = {
            totalPosts: posts.length,
            topKeywords: [],
            sentiment: 'NEUTRAL',
            sentimentScore: 0
        };

        if (posts.length === 0) return analysis;

        const combinedText = posts.map(p => (p.title + ' ' + (p.selftext || '')).toLowerCase()).join(' ');

        let bullCount = 0;
        let bearCount = 0;

        for (const word of keywords.bullish) {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            const match = combinedText.match(regex);
            if (match) bullCount += match.length;
        }

        for (const word of keywords.bearish) {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            const match = combinedText.match(regex);
            if (match) bearCount += match.length;
        }

        // Avoid division by zero
        let score = 0;
        if (bullCount + bearCount > 0) {
            score = (bullCount - bearCount) / (bullCount + bearCount);
        }

        analysis.sentimentScore = score;
        if (score > 0.1) analysis.sentiment = 'BULLISH';
        if (score > 0.4) analysis.sentiment = 'EUPHORIC';
        if (score < -0.1) analysis.sentiment = 'BEARISH';
        if (score < -0.4) analysis.sentiment = 'PANIC';

        analysis.bullCount = bullCount;
        analysis.bearCount = bearCount;

        this.cache.sentiment = analysis;
        this.lastFetch = now;

        console.log(`👽 [RedditSensor] Sentiment: ${analysis.sentiment} (Score: ${score.toFixed(2)} | Posts: ${posts.length})`);
        return analysis;
    }

    fetchSubreddit(sub, hostname) {
        return new Promise((resolve, reject) => {
            const options = {
                hostname: hostname,
                path: `/r/${sub}/hot.json?limit=10`,
                method: 'GET',
                headers: {
                    'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
                },
                timeout: 2500 // 2.5s timeout (Fail Fast)
            };

            const req = https.request(options, (res) => {
                if (res.statusCode !== 200) {
                    res.resume();
                    return reject(new Error(`Status ${res.statusCode}`));
                }

                let data = '';
                res.on('data', (chunk) => data += chunk);
                res.on('end', () => {
                    try {
                        // Check if response starts with < (HTML error page)
                        if (data.trim().startsWith('<')) {
                            return reject(new Error('Received HTML instead of JSON'));
                        }
                        const json = JSON.parse(data);
                        if (json.data && json.data.children) {
                            resolve(json.data.children.map(c => c.data));
                        } else {
                            resolve([]);
                        }
                    } catch (e) {
                        reject(e);
                    }
                });
            });

            req.on('error', reject);
            req.on('timeout', () => {
                req.destroy();
                reject(new Error('Timeout'));
            });
            req.end();
        });
    }
}

module.exports = new RedditSensor();
