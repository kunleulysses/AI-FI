const IntelligenceLoadBalancer = require('../services/IntelligenceLoadBalancer.cjs');

async function main() {
    console.log('🧪 [Intelligence Sovereignty] Testing Quintuple-Failover Stack...');

    const prompt = "Analyze the recent volatility in BTC. Provide a concise JSON response with conviction (1-10) and reason.";

    // We expect Groq to be exhausted (from previous runs), so it should failover to Cerebras then Sambanova
    try {
        const result = await IntelligenceLoadBalancer.delegateTask(prompt);
        console.log('\n✅ TEST SUCCESSFUL');
        console.log(`Provider: ${result.provider.toUpperCase()}`);
        console.log('Result:', JSON.stringify(result.result, null, 2));
    } catch (error) {
        console.error('\n❌ TEST FAILED');
        console.error(error.message);
    }
}

main();
