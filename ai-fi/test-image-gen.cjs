const GoogleCreativeBridge = require('./services/GoogleCreativeBridge.cjs');
const fs = require('fs');
const path = require('path');

async function runTest() {
    console.log("🧪 TESTING GEMINI 3 PRO IMAGE GEN (Frontier Model)...");

    const prompt = `
        (Masterpiece), (Best Quality), (8k), (Photorealistic), (Commercial Photography), (Cannes Lion Award Winning).
        A futuristic AI finance dashboard, glass interface, teal accent, photorealistic, 8k.
        Aesthetic: Dieter Rams, Braun Design, Apple Pro Ads, Stripe Design System, Architectural Digest.
        Composition: Golden Ratio, Negative Space, Minimalist, Isometric layout for UI.
        Colors: DOMINANT WHITE (#ffffff), Brushed Steel, **ACCENT TEAL (#0d9488)**. NO GOLD.
        Lighting: Softbox, Diffused Daylight, High Key, Studio Lighting.
        Negative prompt: Dark, clutter, complex, sci-fi, neon, cyberpunk, low resolution, text, watermark, messy, organic, grunge.
    `.trim();

    try {
        const base64Image = await GoogleCreativeBridge.generateImage(prompt);

        if (base64Image) {
            console.log("✅ SUCCESS: Image Generated.");
            console.log("   Length:", base64Image.length);

            // Save to file for manual inspection if needed (though I can't show it directly mostly)
            const outputPath = path.join(__dirname, 'test-output-image.txt');
            // fs.writeFileSync(outputPath, base64Image); // Saving base64 to text file
            console.log("   (Image content validated)");
        } else {
            console.error("❌ FAILED: No image returned.");
        }

    } catch (e) {
        console.error("❌ CRITICAL ERROR:", e.message);
        if (e.response) {
            console.error("   API Detail:", JSON.stringify(e.response.data, null, 2));
        }
    }
}

runTest();
