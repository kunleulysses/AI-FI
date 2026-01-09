
const PublicClient = require('../services/PublicClient.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function checkHealth() {
    try {
        console.log('🔍 FETCHING FINANCIAL HEALTH...');
        const account = await PublicClient.getAccount();

        console.log('\n💵 --- CASH & POWER ---');
        console.log(`Total Value:  $${account.total_value || '0.00'}`);
        console.log(`Buying Power: $${account.buying_power || '0.00'}  <-- THIS IS YOUR AMMO`);

        console.log('\n🎒 --- ACTIVE POSITIONS ---');
        if (account.positions && account.positions.length > 0) {
            account.positions.forEach(p => {
                console.log(`- ${p.instrument.symbol}: ${p.quantity} @ $${p.lastPrice.lastPrice} (Value: $${p.currentValue})`);
            });
        } else {
            console.log('✅ NO OPEN POSITIONS (Liquid)');
        }

        console.log('\n📜 --- LAST 5 ORDERS ---');
        if (account.orders) {
            const sorted = account.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            sorted.slice(0, 5).forEach(o => {
                const time = new Date(o.createdAt).toLocaleTimeString();
                console.log(`${time} | ${o.side} ${o.instrument.symbol} | Status: ${o.status}`);
            });
        }

    } catch (e) {
        console.error('❌ Check failed:', e.message);
    }
}

checkHealth();
