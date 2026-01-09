const PublicClient = require('../services/PublicClient.cjs');

async function main() {
    console.log("👻 [GhostBuster] Starting Deep Scan for invisible BTC orders...");

    try {
        console.log("📜 Fetching recent account history...");
        const history = await PublicClient.getHistory({ pageSize: 100 });

        console.log("🔍 RAW HISTORY KEYS:", Object.keys(history));

        let items = [];
        if (Array.isArray(history)) items = history;
        else if (history.items) items = history.items;
        else if (history.history) items = history.history;

        if (!items || items.length === 0) {
            console.log("❌ No history items found in parsed structure.");
            console.log("RAW DUMP:", JSON.stringify(history, null, 2));
            return;
        }

        console.log(`🔎 Scanned ${items.length} history items.`);

        const btcActivity = items.filter(item =>
            JSON.stringify(item).includes('BTC') ||
            (item.instrument && item.instrument.symbol && item.instrument.symbol.includes('BTC'))
        );

        console.log(`🎯 Found ${btcActivity.length} BTC-related events.`);

        const targetIds = new Set();
        btcActivity.forEach(item => {
            if (item.orderId) targetIds.add(item.orderId);
            if (item.data && item.data.orderId) targetIds.add(item.data.orderId);
        });

        const allIds = Array.from(targetIds);
        console.log(`⚔️  Attempting to FORCE CANCEL ${allIds.length} unique IDs...`);

        for (const id of allIds) {
            try {
                process.stdout.write(`   💥 Cancelling ${id}... `);
                await PublicClient.cancelOrder(id);
                console.log("✅ SUCCESS");
            } catch (e) {
                console.log(`❌ ${e.message}`);
            }
            await new Promise(r => setTimeout(r, 200));
        }
        console.log("\n🏁 Deep Clean Complete.");
    } catch (error) {
        console.error("❌ Fatal Error:", error);
    }
}
main();
