const PublicClient = require('./ai-fi/services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function nuclearOption() {
    console.log('☢️ NUCLEAR GHOST ORDER ELIMINATION PROTOCOL');
    console.log('============================================\n');

    await PublicClient.ensureToken();
    const accountId = PublicClient.accountId;

    // Try every possible order-related endpoint
    const endpoints = [
        `/userapigateway/trading/${accountId}/orders`,
        `/userapigateway/trading/${accountId}/orders/pending`,
        `/userapigateway/trading/${accountId}/orders/open`,
        `/userapigateway/trading/${accountId}/orders/working`,
        `/userapigateway/trading/${accountId}/orders/active`,
        `/userapigateway/trading/${accountId}/pending-orders`,
        `/userapigateway/trading/${accountId}/open-orders`,
        `/userapigateway/trading/orders`,
        `/userapigateway/trading/v2/orders`,
        `/userapigateway/trading/${accountId}/crypto/orders`,
        `/userapigateway/crypto/${accountId}/orders`,
    ];

    console.log('🔍 PROBING ORDER ENDPOINTS...\n');
    for (const ep of endpoints) {
        try {
            const res = await PublicClient.request('GET', ep);
            console.log(`✅ ${ep}:`);
            console.log(JSON.stringify(res, null, 2));
        } catch (e) {
            if (!e.message.includes('404')) {
                console.log(`⚠️ ${ep}: ${e.message.slice(0, 100)}`);
            }
        }
    }

    // Extract ALL AAVE-related order IDs from logs and cancel them
    console.log('\n\n🎯 TARGETED AAVE CANCELLATION...\n');
    const { execSync } = require('child_process');

    // Get AAVE-specific order IDs from logs
    let aaveIds = [];
    try {
        const raw = execSync('grep -h "AAVE" /home/macpro/.pm2/logs/*.log | grep -oE "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}" | sort -u').toString();
        aaveIds = raw.split('\n').filter(id => id.length === 36);
        console.log(`Found ${aaveIds.length} AAVE-related order IDs to terminate.`);
    } catch (e) {
        console.log('No AAVE IDs found in logs.');
    }

    let terminated = 0;
    for (const id of aaveIds) {
        try {
            await PublicClient.cancelOrder(id);
            terminated++;
            console.log(`✅ TERMINATED: ${id}`);
        } catch (e) {
            // Silent fail for already-cancelled
        }
    }
    console.log(`\n💀 Terminated ${terminated} AAVE-related orders.`);

    // Final verification
    console.log('\n\n🧪 VERIFICATION: Attempting AAVE sell...\n');
    try {
        const account = await PublicClient.getAccount();
        const aave = account.positions.find(p => p.instrument?.symbol === 'AAVE-CRYPTO');
        if (aave) {
            console.log(`AAVE Position: ${aave.quantity} @ $${aave.lastPrice?.lastPrice}`);
            const sellResult = await PublicClient.placeOrder({
                symbol: 'AAVE-CRYPTO',
                side: 'SELL',
                quantity: String(aave.quantity),
                type: 'MARKET',
                instrumentType: 'CRYPTO'
            });
            console.log('✅✅✅ AAVE SELL SUCCESSFUL! ✅✅✅');
            console.log(JSON.stringify(sellResult, null, 2));
        } else {
            console.log('No AAVE position found.');
        }
    } catch (e) {
        console.log(`❌ AAVE SELL STILL BLOCKED: ${e.message}`);
        console.log('\n⚠️ RECOMMENDATION: Manual intervention via Public.com web UI required.');
        console.log('   Navigate to: https://public.com/account/activity');
        console.log('   Look for: Any pending/open orders for AAVE');
    }
}

nuclearOption();
