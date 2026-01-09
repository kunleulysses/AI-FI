const PublicClient = require('./services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function fullLiquidation() {
    console.log('🧹 [Liquidation] Cleaning up pending orders...');
    try {
        const portfolio = await PublicClient.getAccount();
        if (portfolio.orders && portfolio.orders.length > 0) {
            for (const order of portfolio.orders) {
                console.log(`❌ Cancelling order: ${order.orderId}`);
                await PublicClient.cancelOrder(order.orderId);
            }
        }

        console.log('🔍 [Liquidation] Scanning for open positions...');
        const positions = await PublicClient.getPositions();

        for (const pos of positions) {
            const symbol = pos.instrument.symbol;
            const side = 'SELL';
            const isCrypto = pos.instrument.type === 'CRYPTO' || symbol.includes('CRYPTO');

            // For Crypto: Sell by AMOUNT (Value), not Quantity to avoid precision errors
            // For Equity: Sell by Quantity
            const payload = {
                symbol: symbol,
                side: side,
                type: 'MARKET',
                instrumentType: isCrypto ? 'CRYPTO' : 'EQUITY'
            };

            if (isCrypto) {
                // Sell total value minus 1% buffer for safety/fees? Or just try full quantity?
                // Public API usually prefers 'amount' for crypto buy/sell
                // But for full liquidation, existing quantity is safer if supported.
                // Let's try selling by QUANTITY first as that clears the book.
                payload.quantity = pos.quantity;
                console.log(`🚀 [Liquidation] Selling CRYPTO: ${symbol} (Qty: ${pos.quantity})`);
            } else {
                payload.quantity = pos.quantity;
                console.log(`🚀 [Liquidation] Selling EQUITY: ${symbol} (Qty: ${pos.quantity})`);
            }

            try {
                const order = await PublicClient.placeOrder(payload);
                console.log(`✅ [Liquidation] SOLD ${symbol}. Order ID:`, order.orderId);
            } catch (err) {
                console.error(`❌ [Liquidation] Failed to sell ${symbol}:`, err.message);
            }
        }

        console.log('🏁 [Liquidation] Process Complete.');

    } catch (e) {
        console.error('❌ [Liquidation] Failed:', e.message);
    }
}

fullLiquidation();
