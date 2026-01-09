
const PublicClient = require('../services/PublicClient.cjs');

async function listOrders() {
    try {
        await PublicClient.ensureToken();
        const account = await PublicClient.getAccount();
        // Sort by createdAt descending
        const orders = account.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        console.log('--- RECENT ORDERS ---');
        orders.slice(0, 5).forEach(o => {
            console.log(`${o.createdAt} | ${o.side} ${o.instrument.symbol} | ${o.status} | Qty: ${o.quantity}`);
        });
    } catch (e) {
        console.error(e.message);
    }
}

listOrders();
