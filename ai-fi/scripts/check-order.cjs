
const PublicClient = require('../services/PublicClient.cjs');

async function checkOrder(orderId) {
    try {
        await PublicClient.ensureToken();
        const order = await PublicClient.getOrder(orderId);
        console.log(JSON.stringify(order, null, 2));
    } catch (e) {
        console.error(e.message);
    }
}

const orderId = process.argv[2] || '9792a9f1-b514-498f-a4d2-1408eb07e30a';
checkOrder(orderId);
