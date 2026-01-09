/**
 * FinancialNewsScraper.cjs
 * 
 * Expands AI-Fi's data dominion to include real-time financial news catalysts.
 * Leverages ElizaOS for web search and Gemini for semantic analysis.
 */

const ElizaOSBridge = require('./ElizaOSBridge.cjs');
const GeminiResearchBridge = require('./GeminiResearchBridge.cjs');

class FinancialNewsScraper {
    constructor() {
        this.newsCache = [];
        this.lastScan = 0;
        this.scanInterval = 15 * 60 * 1000; // 15 minutes
    }

    /**
     * Scrape market-moving news for a specific sector or overall market.
     */
    async scrapeBreakingNews(topic = 'stock market catalysts') {
        process.stdout.write(`🗞️ [NewsScraper] Scanning for breaking news on: ${topic}...\n`);

        try {
            // 1. Search for recent news using ElizaOS
            const searchQuery = `${topic} breaking news last 24h`;
            const searchResult = await ElizaOSBridge.searchWeb(searchQuery);

            if (!searchResult || !searchResult.success) {
                return { success: false, reason: 'Deep search failed' };
            }

            // 2. Synthesize and extract catalysts using Gemini
            const analysis = await GeminiResearchBridge.delegateTask(
                `Extract the top 3 most impactful financial news catalysts from these search results: ${JSON.stringify(searchResult.result)}. 
                For each, provide: 
                - Ticker/Sector impact
                - Sentiment (BULLISH/BEARISH/NEUTRAL)
                - Conviction Score (1-10)`
            );

            this.newsCache = Array.isArray(analysis.findings) ? analysis.findings : [analysis];
            this.lastScan = Date.now();

            return {
                success: true,
                catalysts: this.newsCache,
                timestamp: this.lastScan
            };

        } catch (error) {
            console.error('❌ [NewsScraper] Scraping failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    getLatestCatalysts() {
        return this.newsCache;
    }
}

module.exports = new FinancialNewsScraper();
