const MarketGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');
const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

(async () => {
    console.log('🤖 [StrategyOracle] Gathering Intelligence...');

    // 1. Gather Data
    const [balanceData, hivemind, macro, cryptoQuotes] = await Promise.all([
        PublicClient.testConnection(),
        MarketGrid.getHivemindSentiment(),
        MarketGrid.getMacroContext(),
        PublicClient.getQuotes(['BTC', 'ETH', 'SOL'])
    ]);

    const context = {
        portfolio: {
            balance: balanceData.account.total_value,
            currency: 'USD'
        },
        marketConditions: {
            crypto: cryptoQuotes,
            sentiment: hivemind?.sentiment || 'UNKNOWN',
            sentimentScore: hivemind?.sentimentScore || 0,
            trendingTopics: hivemind?.topKeywords || [],
            macroEvents: macro?.keyEvents || []
        },
        goal: {
            target: 800,
            timeframe: '72 hours',
            multiplier: '8x'
        }
    };

    console.log('🤖 [StrategyOracle] Context Built. Asking Llama 3.1...');
    // Log context for debugging
    // console.log(JSON.stringify(context, null, 2));

    const prompt = `
You are a High-Frequency Trading Strategist AI.
Analyze the following context and determine the feasibility of the goal.

CONTEXT:
${JSON.stringify(context)}

GOAL:
Turn ${context.portfolio.balance} into ${context.goal.target} in ${context.goal.timeframe}.

TASK:
1. Estimate the probability of success (0-100%).
2. Suggest a high-risk strategy (Leverage? Options? Meme coins?).
3. Be brutally honest about the risks.

Respond in JSON format:
{
  "probability": "5%",
  "strategy": "...",
  "risk_assessment": "...",
  "recommendation": "..."
}
`;

    // 2. Query Local LLM
    const result = await ElizaOSBridge.generateLocal(prompt, 'llama3.1');

    if (result.success) {
        console.log('\n🧠 [StrategyOracle] Llama 3.1 Response:\n');
        console.log(result.response);
    } else {
        console.error('❌ [StrategyOracle] Llama failed to respond.');
    }

})();
