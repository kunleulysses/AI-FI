const PC = require('./ai-fi/services/PublicClient.cjs');
const TEE = require('./ai-fi/engines/TradingExecutionEngine.cjs');

async function testRiskManagement() {
    const symbol = 'BTC';
    console.log(`Setting SL/TP for ${symbol}...`);

    const sl = await TEE.setStopLoss(symbol, 10);
    console.log('SL Result:', JSON.stringify(sl, null, 2));

    const tp = await TEE.setTakeProfit(symbol, 30);
    console.log('TP Result:', JSON.stringify(tp, null, 2));
}

testRiskManagement();
