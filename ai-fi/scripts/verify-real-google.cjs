/**
 * verify-real-google.cjs
 * 
 * Verifies that this GCloud VPS has the correct access to Vertex AI
 * by attempting a real generation call (Gemini 2.5).
 */

const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');

async function verify() {
    console.log('📡 [Google Verification] Testing Vertex AI connection on VPS...');
    console.log(`   Project: ${process.env.GOOGLE_CLOUD_PROJECT || 'Default (ADC)'}`);
    console.log(`   Location: ${process.env.GOOGLE_CLOUD_LOCATION || 'us-central1'}`);

    try {
        console.log('\n💬 1. Testing Gemini 2.5 Pro (Text Generation)...');
        const caption = await GoogleCreativeBridge.generateCaption({
            systemState: { clarity: 0.9, coherence: 0.9 },
            marketState: { signal: 'Verifying Systems' },
            intent: 'Prove connectivity'
        });
        console.log(`   ✅ Gemini Success! Output: "${caption}"`);
    } catch (e) {
        console.error(`   ❌ Gemini Failed: ${e.message}`);
    }

    // Optional: Test Imagen (might fail if not enabled, but good to check)
    try {
        console.log('\n🎨 2. Testing Imagen 3 (Image Generation)...');
        // Simple prompt, minimal cost
        const image = await GoogleCreativeBridge.generateImage("A silver digital neuron glowing with blue light, minimalist icon");
        if (image) {
            console.log(`   ✅ Imagen Success! Received ${image.length} bytes of Base64`);
        } else {
            console.log('   ⚠️ Imagen returned null (Check API enablement)');
        }
    } catch (e) {
        console.error(`   ❌ Imagen Failed: ${e.message}`);
    }

    // 3. Test Veo (Video Generation)
    try {
        console.log('\n🎥 3. Testing Veo 3.1 (Video Generation)...');
        const videoUri = await GoogleCreativeBridge.generateVideo("Cyberpunk city flyover, neon lights, 4k");
        if (videoUri) {
            console.log(`   ✅ Veo Success! Video URI: ${videoUri}`);
        } else {
            console.log('   ⚠️ Veo returned null (Check API enablement)');
        }
    } catch (e) {
        console.error(`   ❌ Veo Failed: ${e.message}`);
    }

    console.log('\n🏁 Verification Complete.');
}

verify();
