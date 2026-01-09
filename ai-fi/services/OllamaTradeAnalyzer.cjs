const { getGoogleAIServices } = require('./GoogleAIServices.cjs');

class OllamaTradeAnalyzer {
    constructor() {
        this.cache = new Map();
        this.cacheTTL = 30 * 1000; // 30s cache
    }

    /**
     * Analyze a trade opportunity using Gemini
     * Returns conviction score 0-1 and reasoning
     */
    async analyzeTrade(symbol, technicals, sentiment) {
        const cacheKey = `${symbol}-${Date.now() / 60000 | 0}`;
        if (this.cache.has(cacheKey)) return this.cache.get(cacheKey);

        const prompt = `You are a professional day trader. Analyze this trade:

Symbol: ${symbol}
Technical Signal: ${technicals.signalStrength}/100
Institutional Volume: ${technicals.institutionalVolume || 'Unknown'}
Retail Sentiment: ${sentiment || 'Neutral'}
Price Action: ${technicals.recommendation?.action || 'HOLD'}

Give me ONLY:
1. Conviction score (0.0-1.0)
2. One-line reason

Format: SCORE|REASON
Example: 0.85|Strong institutional accumulation with bullish breakout

Your analysis:`;

        try {
            const googleServices = await getGoogleAIServices();
            const aiResult = await googleServices.generateText(prompt, 'gemini-2.5-pro');

            if (!aiResult.success) {
                throw new Error(aiResult.error);
            }

            const text = aiResult.text.trim();

            // Parse response
            const match = text.match(/(0\.\d+|\d+\.\d+)\s*\|(.+)/);
            if (match) {
                const result = {
                    conviction: Math.min(1.0, Math.max(0.0, parseFloat(match[1]))),
                    reason: match[2].trim(),
                    source: 'gemini-cloud'
                };
                this.cache.set(cacheKey, result);
                setTimeout(() => this.cache.delete(cacheKey), this.cacheTTL);
                return result;
            }

            // Fallback parsing
            const convictionMatch = text.match(/(\d+\.?\d*)/);
            const conviction = convictionMatch ? parseFloat(convictionMatch[1]) : 0.5;

            const result = {
                conviction: Math.min(1.0, conviction),
                reason: text.substring(0, 100),
                source: 'gemini-cloud'
            };
            this.cache.set(cacheKey, result);
            setTimeout(() => this.cache.delete(cacheKey), this.cacheTTL);
            return result;

        } catch (error) {
            console.warn(`[GeminiTradeAnalyzer] Analysis failed for ${symbol}:`, error.message);
            return { conviction: 0.5, reason: 'Intelligence unavailable', source: 'fallback' };
        }
    }

    /**
     * Quick sentiment analysis
     */
    async quickSentiment(symbol, newsSnippet) {
        const prompt = `Analyze sentiment for ${symbol}: "${newsSnippet}"
Reply with ONLY: BULLISH, BEARISH, or NEUTRAL`;

        try {
            const googleServices = await getGoogleAIServices();
            const aiResult = await googleServices.generateText(prompt, 'gemini-2.5-flash');

            if (!aiResult.success) return 'NEUTRAL';

            const sentiment = aiResult.text.trim().toUpperCase();

            if (sentiment.includes('BULLISH')) return 'BULLISH';
            if (sentiment.includes('BEARISH')) return 'BEARISH';
            return 'NEUTRAL';

        } catch (error) {
            return 'NEUTRAL';
        }
    }

    /**
     * Pattern recognition - identify chart patterns
     */
    async recognizePattern(priceHistory) {
        const prompt = `Price sequence (last 10 candles): ${priceHistory.join(', ')}

Identify the pattern:
- Head and Shoulders
- Double Bottom
- Bull Flag
- Triangle
- None

Reply with ONLY the pattern name.`;

        try {
            const googleServices = await getGoogleAIServices();
            const aiResult = await googleServices.generateText(prompt, 'gemini-2.5-flash');

            if (!aiResult.success) return 'None';
            return aiResult.text.trim();

        } catch (error) {
            return 'None';
        }
    }
}

module.exports = new OllamaTradeAnalyzer();
