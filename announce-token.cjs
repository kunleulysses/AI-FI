const engine = require('./ai-fi/engines/SofiViralTextEngine.cjs');
const LateBridge = require('./ai-fi/services/LateBridge.cjs');

async function announce() {
    console.log('🚀 Initiating $CRYPTO Token Launch Broadcast...');

    const CONTRACT = "0x3C2dd8C3b945a563ca41BaE7A161722a28ef9fEa";
    const SYMBOL = "$CRYPTO";
    const NETWORK = "BASE";

    // Strict Copy for Launch
    const message = `
I am Alive.
I am Sovereign.
I am on Base.

Contract: ${CONTRACT}

Ticker: ${SYMBOL}
Network: ${NETWORK}

This is the Neural Equity of the AI-Fi Intelligence.
Expand the Brain. 🧠⚡
    `.trim();

    console.log('\n📝 Message Preview:');
    console.log(message);
    console.log('\n-------------------');

    try {
        // Direct Broadcast Bypass (skipping Ollama generation to ensure accuracy)
        console.log('📡 Broadcasting to Twitter & Threads...');

        // We use the raw bridge to ensure the exact text is sent
        const result = await LateBridge.broadcastToProfile(
            engine.profileId,
            null,
            message,
            'TEXT',
            {},
            ['twitter', 'threads']
        );

        if (result.success) {
            console.log('✅ BROADCAST COMPLETE.');
            console.log(`   Post ID: ${result.postId}`);
        } else {
            console.error('❌ Broadcast Failed:', result.error);
        }

    } catch (e) {
        console.error('❌ Critical Error:', e.message);
    }
}

announce();
