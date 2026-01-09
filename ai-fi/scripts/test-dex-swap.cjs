
const DEX = require('../services/DEXExecutionService.cjs');

async function test() {
    console.log('🧪 Testing DEX Execution Service...');

    const startBal = await DEX.getUSDCBalance();
    console.log(`💰 USDC Balance (Before): ${startBal}`);

    await DEX.swapETHForUSDC('0.0001');

    const endBal = await DEX.getUSDCBalance();
    console.log(`💰 USDC Balance (After): ${endBal}`);
}

test().catch(console.error);
