const MarketGrid = require('./ai-fi/engines/MarketIntelligenceGrid.cjs');
const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

(async () => {
    console.log('🤖 [StrategyOracle] Calculating Realistic Projection...');

    // 1. Gather Data
    const [balanceData, hivemind] = await Promise.all([
        PublicClient.testConnection(),
        MarketGrid.getHivemindSentiment()
    ]);

    const balance = balanceData.account?.total_value || 100;
    const sentiment = hivemind?.sentiment || 'NEUTRAL';

    const prompt = `You are a Conservative Financial Advisor AI. 
Current Balance: $${balance}
Timeframe: 3 Days.
Market Sentiment: ${sentiment}.

Question: What is a REALISTIC maximum profit target for this period? 
Do not suggest high-risk gambling.
Give me a specific dollar amount (e.g., "$102") and a one-sentence reason why.`;

    console.log(`PROMPT: ${prompt}`);

    // 2. Query Local LLM
    try {
        // Stop server briefly to ensure CPU availability for honest answer
        require('child_process').execSync('pm2 stop ai-fi-server');

        const result = await ElizaOSBridge.generateLocal(prompt, 'llama3.1');

        // Restart server immediately
        require('child_process').execSync('pm2 start ai-fi-server');

        if (result.success) {
            console.log('\n🧠 [StrategyOracle] Realistic Projection:\n');
            console.log(result.response);
        } else {
            console.error('❌ [StrategyOracle] Llama failed:', result.error);
        }
    } catch (e) {
        console.error('❌ [StrategyOracle] Script Error:', e.message);
        // Ensure server is back up even if script fails
        try { require('child_process').execSync('pm2 start ai-fi-server'); } catch { }
    }

})();
