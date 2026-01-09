const PublicClient = require('../services/PublicClient.cjs');

async function forceReset() {
    console.log('🧨 STARTING FORCE RESET...');

    try {
        // 1. CANCEL ALL ORDERS
        const account = await PublicClient.getAccount();
        console.log(`Found ${account.orders.length} open orders.`);

        for (const order of account.orders) {
            if (['NEW', 'PENDING', 'PARTIALLY_FILLED'].includes(order.status)) {
                console.log(`❌ Cancelling Order: ${order.orderId} (${order.instrument.symbol})`);
                await PublicClient.cancelOrder(order.orderId);
                await new Promise(r => setTimeout(r, 500));
            }
        }

        console.log('✅ All orders cancelled. Waiting 5s for settlement...');
        await new Promise(r => setTimeout(r, 5000));

        // 2. LIQUIDATE ALL POSITIONS
        const freshAccount = await PublicClient.getAccount();
        console.log(`\nLiquidating ${freshAccount.positions.length} positions...`);

        for (const position of freshAccount.positions) {
            const { symbol, type } = position.instrument;
            const quantity = parseFloat(position.quantity);

            console.log(`🔴 SELLING: ${symbol} (${quantity})`);

            try {
                await PublicClient.placeOrder({
                    symbol,
                    side: 'SELL',
                    quantity: type === 'CRYPTO' ? quantity.toFixed(8) : Math.floor(quantity),
                    type: 'MARKET',
                    instrumentType: type
                });
                console.log('   ✅ SOLD');
            } catch (e) {
                console.log(`   ❌ ERROR: ${e.message}`);
            }
            await new Promise(r => setTimeout(r, 500));
        }

        console.log('\n🎉 FORCE RESET COMPLETE.');

    } catch (e) {
        console.error('CRITICAL ERROR:', e);
    }
}

forceReset();
