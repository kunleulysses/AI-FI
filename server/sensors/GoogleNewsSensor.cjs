/**
 * GoogleNewsSensor.cjs
 * Parses XML RSS from Google News for macro narrative.
 * "Macro Scope"
 */

const https = require('https');
// We do a simple regex parse for XML to avoid heavy xml2js dependency if possible
// Ideally we would use a library, but sticking to lightweight node.

class GoogleNewsSensor {
    constructor() {
        this.rssUrl = 'https://news.google.com/rss/search?q=crypto+finance+economy&hl=en-US&gl=US&ceid=US:en';
        this.cache = {};
        this.lastFetch = 0;
        this.cacheDuration = 600000; // 10 mins
    }

    async getMacroContext(query = 'crypto finance economy') {
        const cacheKey = query;
        const now = Date.now();
        const cached = this.cache[cacheKey];

        if (cached && (now - cached.timestamp < this.cacheDuration)) {
            return cached.data;
        }

        console.log(`🌍 [GoogleNewsSensor] Reading Headlines for: "${query}"...`);

        try {
            const xml = await this.fetchRSS(query);
            const items = this.parseRSS(xml);

            const context = {
                topic: 'Finance/Crypto',
                headlines: items.slice(0, 5).map(i => i.title),
                keyEvents: []
            };

            // Heuristic keyword tagging
            const text = context.headlines.join(' ').toLowerCase();
            if (text.includes('fed') || text.includes('rate')) context.keyEvents.push('Federal Reserve');
            if (text.includes('regulation') || text.includes('sec')) context.keyEvents.push('Regulation');
            if (text.includes('war') || text.includes('conflict')) context.keyEvents.push('Geopolitical Conflict');
            if (text.includes('etf')) context.keyEvents.push('ETF Flows');

            if (text.includes('etf')) context.keyEvents.push('ETF Flows');

            this.cache[cacheKey] = {
                data: context,
                timestamp: now
            };
            // this.lastFetch = now; // Deprecated

            console.log(`🌍 [GoogleNewsSensor] Detected Events: [${context.keyEvents.join(', ')}]`);
            return context;

        } catch (e) {
            console.error('🌍 [GoogleNewsSensor] Failed:', e.message);
            return { error: 'News unavailable' };
        }
    }

    fetchRSS(query) {
        const encoded = encodeURIComponent(query);
        const url = `https://news.google.com/rss/search?q=${encoded}&hl=en-US&gl=US&ceid=US:en`;
        return new Promise((resolve, reject) => {
            https.get(url, (res) => {
                let data = '';
                res.on('data', c => data += c);
                res.on('end', () => resolve(data));
            }).on('error', reject);
        });
    }

    parseRSS(xml) {
        // Very primitive regex parser for <item><title>...</title></item>
        const items = [];
        const itemRegex = /<item>[\s\S]*?<\/item>/g;
        const titleRegex = /<title>(.*?)<\/title>/;

        const matches = xml.match(itemRegex);
        if (matches) {
            for (const match of matches) {
                const t = match.match(titleRegex);
                if (t && t[1]) {
                    items.push({ title: t[1].replace('<![CDATA[', '').replace(']]>', '') });
                }
            }
        }
        return items;
    }
}

module.exports = new GoogleNewsSensor();
