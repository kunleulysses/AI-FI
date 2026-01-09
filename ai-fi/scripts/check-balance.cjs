
const PublicClient = require('../services/PublicClient.cjs');

async function checkBalance() {
    try {
        console.log('🔌 Connecting...');
        await PublicClient.ensureToken();
        const account = await PublicClient.getAccount();
        console.log(`\n💰 BUYING POWER: $${account.buying_power}`);
        console.log(`📊 TOTAL VALUE:  $${account.total_value}`);
        console.log(`📉 POSITIONS:    ${account.positions.length}`);
        account.positions.forEach(p => {
            console.log(`   - ${p.symbol || p.instrument.symbol}: ${p.quantity} ($${p.market_value})`);
        });
    } catch (error) {
        console.error('❌ Failed:', error.message);
    }
}

checkBalance();
