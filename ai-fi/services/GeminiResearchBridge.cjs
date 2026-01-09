/**
 * GeminiResearchBridge.cjs
 * 
 * A "Free" alternative to Manus API for Deep Research.
 * Bridges ElizaOS (Web Search) + GoogleAIServices (Gemini Flash) to analyze markets without limits.
 * 
 * Workflow:
 * 1. Takes a high-level goal (e.g. "Analyze BTC")
 * 2. Performs a web search via ElizaOS
 * 3. Synthesizes findings using Gemini Flash
 */

const { getGoogleAIServices } = require('./GoogleAIServices.cjs');
const ElizaOSBridge = require('./ElizaOSBridge.cjs');
const ReplicateBridge = require('./ReplicateBridge.cjs');

class GeminiResearchBridge {
    constructor() {
        this.name = 'GeminiResearchBridge';
        this.enabled = true;
    }

    async initialize() {
        console.log('🔗 [DeepResearchBridge] Initialized. Ready for unlimited research.');
    }

    /**
     * Delegate a research task (Drop-in replacement for ManusBridge.delegateTask)
     * @param {string} goal - The research goal
     * @param {Object} context - Additional context
     */
    async delegateTask(goal, context = {}) {
        console.log(`🧠 [DeepResearchBridge] Starting research on: "${goal.substring(0, 50)}..."`);

        try {
            // STEP 1: Search the Web
            // Extract symbol if possible or just use the goal
            const query = `${goal} latest news analysis sentiment 2025`;
            console.log(`🔎 [DeepSearch] Searching: "${query}"...`);

            const searchResult = await ElizaOSBridge.searchWeb(query);
            let searchData = "";

            if (searchResult.success && searchResult.result) {
                // If it's a string (simple search), use it. If object, try to stringify or extract.
                searchData = typeof searchResult.result === 'string'
                    ? searchResult.result
                    : JSON.stringify(searchResult.result);
                console.log(`✅ [DeepSearch] Search found ${searchData.length} chars of data.`);
            } else {
                console.warn('⚠️ [DeepSearch] Search returned little/no data. Proceeding with limited context.');
                searchData = "No specific recent news found.";
            }

            // STEP 2: Synthesize with Gemini
            const googleServices = await getGoogleAIServices();
            const prompt = `
            You are an elite Financial Analyst AI.
            
            GOAL: ${goal}
            
            REAL-TIME DATA (from Web Search):
            ${searchData.substring(0, 10000)} (truncated)

            INSTRUCTIONS:
            Based on the goal and the provided real-time data, provide a structured analysis.
            If the data is insufficient, clearly state that.
            
            FORMAT (JSON):
            {
                "status": "completed",
                "result": {
                    "summary": "High-level summary...",
                    "sentiment": "bullish|bearish|neutral",
                    "conviction": 1-10,
                    "risks": ["risk1", "risk2"],
                    "catalysts": ["cat1", "cat2"]
                }
            }
            Return ONLY the valid JSON.
            `;

            console.log('🤔 [DeepSearch] Analyzing with Hyper-Intelligence 2.5 Flash...');
            const aiResult = await googleServices.generateText(prompt, 'gemini-2.5-flash');

            if (!aiResult.success) {
                throw new Error(`Analysis Failed: ${aiResult.error}`);
            }

            // Clean Key: Gemini sometimes wraps JSON in markdown blocks
            let cleanJson = aiResult.text.replace(/```json/g, '').replace(/```/g, '').trim();
            let parsed;
            try {
                parsed = JSON.parse(cleanJson);
            } catch (e) {
                // Fallback text format
                parsed = {
                    status: "completed",
                    result: cleanJson // Just return the text if parsing fails
                };
            }

            // STEP 3: Return compatible Task Result
            return {
                taskId: `gemini-${Date.now()}`,
                status: 'completed',
                message: 'Analysis completed by DeepResearchBridge',
                result: parsed.result || parsed
            };

        } catch (error) {
            if (error.message.includes('429') || error.message.includes('quota')) {
                console.warn('⚠️ [DeepResearchBridge] Quota Exceeded (429). Falling back to High-Speed Intelligence (Groq)...');

                try {
                    // FALLBACK: Use Groq (Elite speed, higher limits)
                    console.warn('⚠️ [DeepResearchBridge] Switching to Groq LPU Fallback...');
                    const GroqBridge = require('./GroqBridge.cjs');
                    const groqResponse = await GroqBridge.generateText(context.prompt || goal, "You are an elite Financial Analyst AI. Return valid JSON.");

                    // Groq usually returns text, we need to try and parse it if it formatted it as JSON
                    let cleanJson = groqResponse.replace(/```json/g, '').replace(/```/g, '').trim();
                    let parsed;
                    try {
                        parsed = JSON.parse(cleanJson);
                    } catch (e) {
                        parsed = { status: "completed", result: { summary: cleanJson, sentiment: "neutral", conviction: 6 } };
                    }

                    return {
                        tid: `highspeed-${Date.now()}`,
                        status: 'completed',
                        message: 'Analysis completed via High-Speed Fallback (Groq)',
                        result: parsed.result || parsed
                    };

                } catch (fallbackError) {
                    console.error('❌ [DeepResearchBridge] Fallback failed:', fallbackError.message);

                    return {
                        taskId: `fail-${Date.now()}`,
                        status: 'completed',
                        message: 'Quota exceeded and fallbacks failed',
                        result: {
                            summary: "Intelligence Cluster offline. Using local priors for stability.",
                            sentiment: "neutral",
                            conviction: 5,
                            risks: ["No real-time LLM analysis available"],
                            catalysts: []
                        }
                    };
                }
            }
            console.error('❌ [DeepResearchBridge] Failed:', error.message);
            return { error: error.message };
        }
    }
}

module.exports = new GeminiResearchBridge();
