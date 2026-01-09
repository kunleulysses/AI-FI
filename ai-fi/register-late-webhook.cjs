const LateBridge = require('./services/LateBridge.cjs');

async function register() {
    // Assuming the server is accessible via this domain
    const webhookUrl = 'https://aifi.systems/api/webhooks/late';
    console.log(`📡 Registering Webhook Target: ${webhookUrl}...`);

    try {
        const result = await LateBridge.registerWebhook(webhookUrl);
        console.log("✅ Success:", result);
    } catch (e) {
        console.error("❌ Failed:", e.message);
    }
}

register();
