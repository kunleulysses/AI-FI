const MarketGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');
const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

(async () => {
    console.log('🤖 [StrategyOracle] Gathering Intelligence (LITE_MODE)...');

    // 1. Gather Data (Still gather it, but summarize it)
    const [balanceData, hivemind] = await Promise.all([
        PublicClient.testConnection(),
        MarketGrid.getHivemindSentiment()
    ]);

    const balance = balanceData.account?.total_value || 100;
    const sentiment = hivemind?.sentiment || 'NEUTRAL';
    const score = hivemind?.sentimentScore || 0;

    console.log('🤖 [StrategyOracle] Context Built. Asking Llama 3.1 (Short Prompt)...');

    // DRASTICALLY SIMPLIFIED PROMPT
    const prompt = `You are a Trading AI. 
Current Balance: $${balance}
Goal: $800 in 3 days (800% return).
Market Sentiment: ${sentiment} (Score: ${score.toFixed(2)}).

Is this realistic? Answer in one sentence. Then list one high-risk method.`;

    console.log(`PROMPT: ${prompt}`);

    // 2. Query Local LLM
    try {
        const result = await ElizaOSBridge.generateLocal(prompt, 'llama3.1');

        if (result.success) {
            console.log('\n🧠 [StrategyOracle] Llama 3.1 Response:\n');
            console.log(result.response);
        } else {
            console.error('❌ [StrategyOracle] Llama failed:', result.error);
        }
    } catch (e) {
        console.error('❌ [StrategyOracle] Script Error:', e.message);
    }

})();
