#!/usr/bin/env node
/**
 * liquidate-all.cjs
 * 
 * EMERGENCY POSITION LIQUIDATOR
 * Closes all positions to unlock buying power for micro-trading
 */

const PublicClient = require('../services/PublicClient.cjs');

async function liquidateAll() {
    console.log('💰 [LIQUIDATOR] Starting position liquidation...\n');

    try {
        const account = await PublicClient.getAccount();
        console.log(`Current Balance: $${account.total_value}`);
        console.log(`Buying Power: $${account.buying_power}`);
        console.log(`Positions: ${account.positions.length}\n`);

        if (account.positions.length === 0) {
            console.log('✅ No positions to liquidate.');
            return;
        }

        for (const position of account.positions) {
            const symbol = position.instrument.symbol;
            const type = position.instrument.type;
            const quantity = parseFloat(position.quantity);
            const value = parseFloat(position.currentValue);

            console.log(`\n🔴 LIQUIDATING: ${symbol} (${type})`);
            console.log(`   Quantity: ${quantity}`);
            console.log(`   Value: $${value}`);

            try {
                const order = await PublicClient.placeOrder({
                    symbol,
                    side: 'SELL',
                    quantity: type === 'CRYPTO' ? quantity.toFixed(8) : Math.floor(quantity),
                    type: 'MARKET',
                    instrumentType: type
                });

                console.log(`   ✅ SOLD: Order ${order.orderId}`);
            } catch (error) {
                console.error(`   ❌ FAILED: ${error.message}`);
            }

            // Wait 300ms between orders to respect rate limits
            await new Promise(r => setTimeout(r, 300));
        }

        console.log('\n💰 [LIQUIDATOR] Liquidation complete!');

        // Check final balance
        await new Promise(r => setTimeout(r, 2000));
        const finalAccount = await PublicClient.getAccount();
        console.log(`\nFinal Balance: $${finalAccount.total_value}`);
        console.log(`Final Buying Power: $${finalAccount.buying_power}`);
        console.log(`Remaining Positions: ${finalAccount.positions.length}`);

    } catch (error) {
        console.error('❌ Liquidation failed:', error.message);
        process.exit(1);
    }
}

liquidateAll();
