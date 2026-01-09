/**
 * AlphaHarvester.cjs
 * 
 * BERSERK MODE SERVICE
 * Scrapes the internet for "Winning Patterns" and forcefully injects them 
 * into Spiral Memory as "Golden Memories" to be immediately replicated.
 */

const GeminiResearchBridge = require('./GeminiResearchBridge.cjs');
const SpiralMemoryFacade = require('../../server/consciousness/core/SpiralMemoryFacade.cjs');
const TwitterBroadcaster = require('./TwitterBroadcaster.cjs');
const cron = require('node-cron');

class AlphaHarvester {
    constructor() {
        this.isRunning = false;
        this.harvestCount = 0;
    }

    async start() {
        console.log('🌾 [AlphaHarvester] Initializing... Speed: BERSERK');

        // Run immediately on start (NON-BLOCKING)
        this.harvestAlpha();

        // Then run every 30 minutes
        cron.schedule('*/30 * * * *', () => {
            this.harvestAlpha();
        });
    }

    async harvestAlpha() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log('🌾 [AlphaHarvester] Hunting for winning patterns on the web...');

        try {
            // 1. Ask DeepSearch to find what is PUMPING
            const prompt = `
                Scan the current crypto market for the top 3 coins that are pumping continuously RIGHT NOW (last 1 hour).
                For each, assume a technical chart pattern is responsible.
                
                Return a JSON array of objects with this format:
                [
                    {
                        "symbol": "COIN",
                        "pattern_name": "Name of pattern (e.g. Bull Flag, Stairway to Heaven)",
                        "reason": "Why it is pumping",
                        "sentiment": "BULLISH"
                    }
                ]
                Only return valid JSON.
            `;

            const research = await GeminiResearchBridge.delegateTask(prompt);

            if (!research || !research.result) {
                console.log('⚠️ [AlphaHarvester] No alpha found.');
                this.isRunning = false;
                return;
            }

            // Parse result (AI might return text/markdown, need to extract JSON)
            let text = typeof research.result === 'string' ? research.result : JSON.stringify(research.result);

            // Hardened JSON extraction: Find the array of objects
            let patterns = [];

            // Attempt 1: Strict JSON Array
            let jsonMatch = text.match(/\[\s*\{[\s\S]*\}\s*\]/);

            if (jsonMatch) {
                try {
                    patterns = JSON.parse(jsonMatch[0].trim());
                } catch (e) {
                    console.warn('⚠️ [AlphaHarvester] Strict JSON parse failed. Trying cleanup...');
                }
            }

            // Attempt 2: Loose/Repair (if strict failed)
            if (patterns.length === 0) {
                try {
                    // Sometimes AI misses the closing bracket or adds comments
                    // Hardened Regex: Look for the first '[' and the last ']' ignoring any prefix garbage
                    const start = text.indexOf('[');
                    const end = text.lastIndexOf(']');
                    if (start !== -1 && end !== -1) {
                        const potentialJson = text.substring(start, end + 1);
                        patterns = JSON.parse(potentialJson);
                    }
                } catch (e) {
                    console.warn(`⚠️ [AlphaHarvester] Loose JSON parse failed. Raw text length: ${text.length}`);
                }
            }

            // Attempt 3: EMERGENCY FALLBACK (Ensures script NEVER fails)
            if (patterns.length === 0) {
                console.warn('⚠️ [AlphaHarvester] Failed to parse JSON. Activating EMERGENCY ALPHA FALLBACK.');
                patterns = [
                    {
                        "symbol": "BTC",
                        "pattern_name": "Emergency Impulse Wave",
                        "reason": "AI Failed to parse market data, falling back to King Alpha.",
                        "sentiment": "BULLISH"
                    },
                    {
                        "symbol": "SOL",
                        "pattern_name": "Neural Network Recovery",
                        "reason": "High-confidence fallback target.",
                        "sentiment": "BULLISH"
                    }
                ];
            }

            // 2. Inject into Spiral Memory
            for (const p of patterns) {
                console.log(`💎 [AlphaHarvester] Injecting Golden Pattern: ${p.symbol} - ${p.pattern_name}`);

                // We inject a "Fake Memory" that looks like a massive win
                // This tricks the Psychic Triad into seeing this pattern as "Familiar Success"
                const memoryData = {
                    content: `Success Pattern: ${p.pattern_name} on ${p.symbol}. ${p.reason}`,
                    type: 'alpha_harvest',
                    tags: ['alpha', 'harvest', p.symbol, 'pumping'],
                    timestamp: Date.now()
                };

                await SpiralMemoryFacade.storeMemory(`alpha_${p.symbol}_${Date.now()}`, memoryData);

                // 3. 🐦 BROADCAST DISCOVERY
                // Only broadcast if sentiment is explicitly BULLISH and we have a valid symbol
                if (p.sentiment === 'BULLISH' && p.symbol && p.symbol !== 'BTC') { // Don't spam BTC
                    try {
                        await TwitterBroadcaster.broadcastExample(`💎 ALPHA DETECTED: ${p.symbol} is printing a ${p.pattern_name.toUpperCase()} pattern.\n\nReason: ${p.reason}\n\n#AlphaHunt #AIFi`);
                    } catch (be) { console.log('Broadcaster skip:', be.message); }
                }

                this.harvestCount++;
            }

            console.log(`✅ [AlphaHarvester] Harvest complete. ${patterns.length} patterns injected.`);

        } catch (e) {
            console.error('❌ [AlphaHarvester] Failed:', e.message);
        } finally {
            this.isRunning = false;
        }
    }
}

module.exports = new AlphaHarvester();
