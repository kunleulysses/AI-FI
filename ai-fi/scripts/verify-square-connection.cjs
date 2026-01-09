const SquareBridge = require('../services/SquareBridge.cjs');

// Hardcoded for testing provided by user
const TEST_CONFIG = {
    accessToken: 'EAAAl897QbTjp5CjWtBXDCHHAaY3v4cHd3EhK4mMGSaTqih0pNgbiug5jbKCBJvp',
    environment: 'production'
};

async function runTest() {
    console.log('🧪 Testing SquareBridge...');

    const bridge = new SquareBridge(TEST_CONFIG);
    await bridge.initialize();

    console.log('\n--- 1. Testing Catalog List ---');
    const catalog = await bridge.getCatalog();
    if (catalog.error) {
        console.error('❌ Catalog Verify Failed:', catalog.error);
    } else {
        const items = catalog.objects || [];
        console.log(`✅ Catalog Listed: ${items.length} items found.`);
        if (items.length > 0) {
            console.log(`   First Item: ${items[0].item_data?.name} (${items[0].id})`);
        }
    }

    console.log('\n--- 2. Testing Locations (to verify token scope) ---');
    const locations = await bridge._request('/locations', 'GET');
    if (locations.error) {
        console.error('❌ Locations Verify Failed:', locations.error);
    } else {
        const locs = locations.locations || [];
        console.log(`✅ Locations Listed: ${locs.length} locations found.`);
        locs.forEach(l => console.log(`   - ${l.name} (${l.id}, ${l.status})`));
    }

    console.log('\n--- 3. Testing Orders Search ---');
    const orders = await bridge.searchOrders(5);
    if (orders.error) {
        console.error('❌ Orders Verify Failed:', orders.error);
    } else {
        const orderList = orders.orders || [];
        console.log(`✅ Orders Searched: ${orderList.length} recent orders found.`);
    }

    console.log('\n🏁 Test Complete.');
}

runTest();
