/**
 * verify-live-connection.cjs
 * 
 * PROOF OF DOMINION: Verifies real connection to Public.com 
 * and pulls actual account balance/orders.
 */

const PublicClient = require('./ai-fi/services/PublicClient.cjs');

async function verify() {
    console.log('🛡️ [VerifyLive] Starting Real-Time Connection Audit...');

    try {
        const result = await PublicClient.testConnection();

        if (result.success) {
            console.log('\n💎 [Status] TOTAL DOMINION: VERIFIED');
            console.log(`🏦 [Account] ID: ${result.account.accountId}`);
            console.log(`💰 [Balance] $${result.account.total_value}`);
            console.log(`💵 [Buying Power] $${result.account.buying_power}`);
            console.log(`📊 [Positions] ${result.account.positions.length} active assets`);
            console.log(`📋 [Orders] ${result.account.orders.length} open orders`);

            if (process.env.TRADING_MODE === 'LIVE') {
                console.log('\n🚀 [Trading Mode] LIVE - REAL MONEY EXECUTION ENABLED');
            } else {
                console.log('\n⚠️ [Trading Mode] SIMULATION (Check .env TRADING_MODE)');
            }
        } else {
            console.error('❌ [Status] CONNECTION FAILED:', result.error);
        }
    } catch (e) {
        console.error('❌ [Status] FATAL ERROR:', e.message);
    }
}

verify().catch(console.error);
