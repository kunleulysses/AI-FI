const PublicClient = require('../services/PublicClient.cjs');

async function testPlaceOrderPayload() {
    console.log('🧪 Testing PlaceOrder Payload Normalization...');

    // Mock the request method to intercept the payload
    const originalRequest = PublicClient.request;
    let capturedPayload = null;

    PublicClient.request = async (method, endpoint, payload) => {
        capturedPayload = payload;
        return { orderId: 'mock-order-id', status: 'SUCCESS' };
    };

    const testOrders = [
        { symbol: 'BTC', side: 'BUY', amount: 20 },
        { symbol: 'ETH-CRYPTO', side: 'SELL', quantity: 0.1 },
        { symbol: 'AAPL', side: 'BUY', quantity: 1 }
    ];

    for (const order of testOrders) {
        console.log(`\nTesting order: ${JSON.stringify(order)}`);
        await PublicClient.placeOrder(order);

        console.log('Captured Payload:', JSON.stringify(capturedPayload, null, 2));

        const isCrypto = PublicClient.isCrypto(order.symbol);
        const expectedSymbol = (isCrypto && !order.symbol.includes('-CRYPTO')) ? `${order.symbol}-CRYPTO` : order.symbol;

        if (capturedPayload.instrument.symbol !== expectedSymbol) {
            console.error(`❌ Symbol normalization failed! Expected ${expectedSymbol}, got ${capturedPayload.instrument.symbol}`);
        } else {
            console.log(`✅ Symbol normalized correctly: ${capturedPayload.instrument.symbol}`);
        }

        if (isCrypto && capturedPayload.instrument.type !== 'CRYPTO') {
            console.error(`❌ Type detection failed! Expected CRYPTO, got ${capturedPayload.instrument.type}`);
        } else if (!isCrypto && capturedPayload.instrument.type !== 'EQUITY') {
            console.error(`❌ Type detection failed! Expected EQUITY, got ${capturedPayload.instrument.type}`);
        } else {
            console.log(`✅ Type detected correctly: ${capturedPayload.instrument.type}`);
        }
    }

    // Restore original request
    PublicClient.request = originalRequest;
}

testPlaceOrderPayload().catch(console.error);
