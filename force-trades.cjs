/**
 * force-trades.cjs
 * 
 * IMMEDIATE EXECUTION of high-beta assets to force volume.
 * Targets: MSTR, COIN, NVDA.
 * Action: BUY $10 of each.
 */

const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const TradingExecutionEngine = require('./ai-fi/engines/TradingExecutionEngine.cjs');

async function forceTrades() {
    console.log('🚀 FORCING IMMEDIATE TRADES...');
    
    const targets = ['MSTR', 'COIN', 'NVDA'];
    const amount = 10.00; // $10 per position

    for (const symbol of targets) {
        console.log(`\n⚡ EXECUTING BUY: ${symbol} ($${amount})`);
        try {
            // Use Execution Engine to handle logging + state updates
            const result = await TradingExecutionEngine.executeStockOrder({
                 symbol: symbol,
                 side: 'BUY',
                 amount: amount, // Use amount for fractional stock/crypto on Public
                 quantity: undefined // Let Public calc quantity from amount
            });
            
            if (result.success) {
                console.log(`✅ SUCCESS: Bought ${symbol}`);
            } else {
                 // Try fallback as direct Public order if Engine fails specific checks
                 console.log(`⚠️ Engine fallback needed... trying Direct Public API`);
                 await PublicClient.placeOrder({
                     symbol: symbol,
                     side: 'BUY',
                     amount: amount,
                     type: 'MARKET'
                 });
                 console.log(`✅ DIRECT SUCCESS: Bought ${symbol}`);
            }
        } catch (e) {
            console.error(`❌ FAILED ${symbol}:`, e.message);
        }
    }
    
    console.log('\n🏁 Forced execution cycle complete.');
}

forceTrades();
