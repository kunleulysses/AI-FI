/**
 * verify-full-stack.cjs
 * 
 * Verifies:
 * 1. Google Vertex AI (Gemini 2.5 Flash, Imagen 3, Veo 3.0)
 * 2. Late API Connection (Fetch Accounts)
 */

const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const InstagramBridge = require('../services/InstagramBridge.cjs');

async function verify() {
    console.log('🤖 [System Verification] Starting Full Stack Check...');

    // 1. Check Late API
    try {
        console.log('\n📱 1. Testing Late API Connection...');
        const accountId = await InstagramBridge.getAccountId();
        console.log(`   ✅ Late API Connected! Account ID: ${accountId}`);
    } catch (e) {
        console.error(`   ❌ Late API Failed: ${e.message}`);
        console.log('      (Check LATE_API_KEY in InstagramBridge.cjs)');
    }

    // 2. Check Google AI
    try {
        console.log('\n🧠 2. Testing Google AI Models...');

        // Gemini
        process.stdout.write('   - Gemini 2.5 Flash: ');
        const caption = await GoogleCreativeBridge.generateCaption({
            intent: "Verification",
            systemState: { clarity: 1, coherence: 1 }
        });
        console.log(`✅ "${caption}"`);

        // Imagen
        process.stdout.write('   - Imagen 3.0: ');
        const image = await GoogleCreativeBridge.generateImage("Test icon");
        console.log(image ? `✅ (${image.length} bytes)` : '❌ Failed');

        // Veo
        process.stdout.write('   - Veo 3.0: ');
        const video = await GoogleCreativeBridge.generateVideo("Test video");
        console.log(video ? `✅ (${video.length} bytes/uri)` : '❌ Failed (Check Quota)');

    } catch (e) {
        console.error(`\n   ❌ Google Verification Error: ${e.message}`);
    }

    console.log('\n🏁 Verification Complete.');
}

verify();
