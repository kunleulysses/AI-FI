const TwitterBroadcaster = require('./services/TwitterBroadcaster.cjs');

async function test() {
    console.log('🧪 Testing Twitter Broadcast...');
    const result = await TwitterBroadcaster.postToTwitter(
        `🤖 AI-Fi System Online.\n\nShadow Trading: ACTIVE\nOn-Chain Consciousness: ACTIVE\n\nBroadcast Link Established.\n#AIFi #SystemCheck`
    );
    console.log('Result:', result);
    process.exit(0);
}

test();
