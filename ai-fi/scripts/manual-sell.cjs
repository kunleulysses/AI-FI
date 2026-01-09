const NeuralScout = require('../services/NeuralScout.cjs');
const PublicClient = require('../services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

async function panicSell() {
    console.log('🚨 [PANIC] INITIATING NEURAL-GUIDED HARD SELL...');
    try {
        // 1. Consult the scout (True Audit)
        console.log('👁️ Consulting Neural Scout...');
        const truth = await NeuralScout.auditTruth();

        if (!truth) {
            console.error('❌ Scout failed. Aborting for safety.');
            return;
        }

        const btcPos = truth.real.positions.find(p => (p.instrument?.symbol || p.symbol).includes('BTC'));

        if (!btcPos) {
            console.log('✅ Scout confirms: No BTC Position found. You are liquid.');
            return;
        }

        const quantity = parseFloat(btcPos.quantity || 0);
        console.log(`📉 FOUND BTC: ${quantity} units`);

        // 2. Kill all open orders first (Stop Losses)
        console.log('❌ Cancelling open orders...');
        if (truth.real.orders.length > 0) {
            for (const o of truth.real.orders) {
                console.log(`   - Order ${o.id || o.orderId}: ${o.status || 'UNKNOWN'}`);
                if (!['FILLED', 'CANCELLED', 'REJECTED', 'EXPIRED'].includes(o.status)) {
                    console.log(`     🔪 Killing Order ${o.id || o.orderId}...`);
                    try {
                        await PublicClient.cancelOrder(o.id || o.orderId);
                    } catch (err) {
                        console.log(`     ⚠️ Cancel failed: ${err.message}`);
                    }
                }
            }
        }

        console.log('⏳ Waiting 3s for cancellation to propagate...');
        await new Promise(r => setTimeout(r, 3000));

        // 3. FORCE SELL
        console.log('🚀 EXECUTING MARKET SELL...');
        const payload = {
            symbol: btcPos.instrument?.symbol || btcPos.symbol,
            side: 'SELL',
            quantity: quantity,
            type: 'MARKET',
            instrumentType: 'CRYPTO'
        };

        const result = await PublicClient.placeOrder(payload);
        console.log('✅ SOLD. Order ID:', result.orderId);

        // 4. Exorcise any remaining ghosts immediately after sell
        await NeuralScout.exorciseGhosts();

        console.log('💤 Exiting in 3s...');

    } catch (e) {
        console.error('❌ FATAL ERROR:', e.message);
    }
}

panicSell();
