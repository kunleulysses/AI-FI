const https = require('https');

/**
 * GlobalIntelligenceService
 * Fetches real-world context signal from public, keyless APIs.
 * - Hacker News (Tech Trends)
 * - OpenMeteo (Physical Context)
 */
class GlobalIntelligenceService {
    constructor() {
        this.cache = {
            news: { data: [], timestamp: 0 },
            weather: { data: null, timestamp: 0 }
        };
        this.CACHE_TTL = 5 * 60 * 1000; // 5 minutes
    }

    async getGlobalBriefing() {
        const news = await this._getTechTrends();
        const weather = await this._getGlobalContext();

        return {
            timestamp: new Date().toISOString(),
            news,
            context: weather
        };
    }

    // --- Data Sources ---

    async _getTechTrends() {
        if (Date.now() - this.cache.news.timestamp < this.CACHE_TTL && this.cache.news.data.length > 0) {
            return this.cache.news.data;
        }

        try {
            // Fetch Top Stories IDs
            const topIds = await this._fetchJSON('https://hacker-news.firebaseio.com/v0/topstories.json');
            // Fetch Details for Top 5
            const trends = [];
            for (const id of topIds.slice(0, 5)) {
                const story = await this._fetchJSON(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
                if (story) {
                    trends.push({
                        title: story.title,
                        url: story.url,
                        score: story.score,
                        source: 'HackerNews'
                    });
                }
            }

            this.cache.news = { data: trends, timestamp: Date.now() };
            return trends;
        } catch (error) {
            console.error('[GlobalIntel] News fetch failed:', error.message);
            return this.cache.news.data || []; // Fallback
        }
    }

    async _getGlobalContext() {
        if (Date.now() - this.cache.weather.timestamp < this.CACHE_TTL && this.cache.weather.data) {
            return this.cache.weather.data;
        }

        try {
            // Parallel Fetch: Weather + Crypto + Econ (Mock/Public)
            const [weatherData, btcData] = await Promise.all([
                this._fetchWeather(),
                this._fetchBTC()
            ]);

            const context = {
                ...weatherData,
                market: {
                    btc: btcData.price || '--',
                    trend: btcData.trend || 'NEUTRAL'
                }
            };

            this.cache.weather = { data: context, timestamp: Date.now() };
            return context;
        } catch (error) {
            console.error('[GlobalIntel] Context fetch failed:', error.message);
            return { location: 'Unknown', condition: 'Offline' };
        }
    }

    async _fetchWeather() {
        // Default to San Francisco (Silicon Valley Center)
        const lat = 37.7749;
        const lon = -122.4194;
        const data = await this._fetchJSON(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        return {
            location: 'San Francisco, CA (HQ)',
            temperature: data.current_weather.temperature,
            condition: this._mapWmoCode(data.current_weather.weathercode),
            isDay: data.current_weather.is_day === 1
        };
    }

    async _fetchBTC() {
        try {
            // CoinGecko or Coindesk (No Key)
            // Using Coindesk currentprice
            const data = await this._fetchJSON('https://api.coindesk.com/v1/bpi/currentprice.json');
            return {
                price: '$' + Math.floor(data.bpi.USD.rate_float).toLocaleString(),
                trend: 'VOLATILE' // Hardcoded for now, would need history for trend
            };
        } catch (e) {
            return { price: null, trend: null };
        }
    }

    // --- Helpers ---

    _fetchJSON(url) {
        return new Promise((resolve, reject) => {
            https.get(url, (res) => {
                let data = '';
                res.on('data', (chunk) => data += chunk);
                res.on('end', () => {
                    try {
                        resolve(JSON.parse(data));
                    } catch (e) {
                        reject(e);
                    }
                });
            }).on('error', reject);
        });
    }

    _mapWmoCode(code) {
        const codes = {
            0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
            45: 'Fog', 48: 'Depositing Rime Fog',
            51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
            61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
            71: 'Slight Snow', 73: 'Moderate Snow', 75: 'Heavy Snow',
            95: 'Thunderstorm'
        };
        return codes[code] || 'Unknown';
    }
}

module.exports = new GlobalIntelligenceService();
