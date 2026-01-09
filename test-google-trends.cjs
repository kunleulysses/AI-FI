
const ElizaOSBridge = require('./ai-fi/services/ElizaOSBridge.cjs');

async function testTrends() {
    console.log("🕵️ Testing Google Trends via ElizaOSBridge...");

    // Initialize bridge (mocks self-awareness if needed)
    await ElizaOSBridge.initialize();

    try {
        const keyword = "Artificial Intelligence";
        console.log(`📊 Fetching trends for: "${keyword}"...`);

        const result = await ElizaOSBridge.getGoogleTrends(keyword);

        console.log("\n✅ Result Received:");
        console.log(JSON.stringify(result, null, 2));

        if (result.success && result.result) {
            console.log("\nParsing JSON inside result...");
            try {
                // The google-trends-api usually returns a JSON string inside the result
                const data = JSON.parse(result.result);
                console.log("Timeline Data Points:", data.default.timelineData.length);
                console.log("Latest Data Point:", data.default.timelineData[data.default.timelineData.length - 1]);
            } catch (e) {
                console.log("Raw result might not be JSON string:", result.result);
            }
        }

    } catch (e) {
        console.error("❌ Error:", e.message);
    }
}

testTrends();
