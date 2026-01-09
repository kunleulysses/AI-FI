const PublicClient = require('../services/PublicClient.cjs');

async function manualSell() {
    try {
        console.log('📉 FORCING MANUAL SELL (DOT) with CANCEL (v3)...');

        // 1. Get exact position
        const positions = await PublicClient.getPositions();
        const dot = positions.find(p => p.instrument.symbol === 'DOT-CRYPTO');

        if (!dot) {
            console.log('❌ DOT position not found!');
            return;
        }
        console.log(`📦 Found DOT: ${dot.quantity}`);

        // 1.5 CANCEL EXISTING ORDERS
        console.log('🛑 Cancelling existing orders first...');
        const account = await PublicClient.getAccount();
        const orderList = account.orders || [];

        const openOrders = orderList.filter(o => {
            const sym = o.instrument?.symbol || o.symbol;
            return sym === 'DOT-CRYPTO' && ['NEW', 'PENDING', 'Working'].includes(o.status || o.state);
        });

        console.log(`Open Orders found: ${openOrders.length}`);

        for (const order of openOrders) {
            console.log(`   - Cancelling ${order.id || order.orderId} (${order.type || order.orderType})`);
            await PublicClient.cancelOrder(order.id || order.orderId);
            await new Promise(r => setTimeout(r, 1500)); // Wait for API
        }

        // 2. Execute Order
        console.log('🚀 Executing Market Sell...');
        const result = await PublicClient.placeOrder({
            symbol: 'DOT-CRYPTO',
            side: 'SELL',
            quantity: dot.quantity, // Sell ALL
            type: 'MARKET'
        });

        console.log('✅ ORDER RESULT:', JSON.stringify(result, null, 2));

    } catch (e) {
        console.error('❌ SELL FAILED:', e.message);
        console.error(e);
    }
}
manualSell();
