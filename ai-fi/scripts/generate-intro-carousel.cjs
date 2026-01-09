/**
 * generate-intro-carousel.cjs
 * 
 * Generates a 3-slide carousel about AI-Fi's capabilities.
 * Theme: Futuristic, Ethereal Blue & Gold (AI-Fi Colors).
 */

const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const InstagramBridge = require('../services/InstagramBridge.cjs');
const fs = require('fs');
const path = require('path');

async function createCarousel() {
    console.log('🎨 [Carousel Bot] Starting AI-Fi Intro Generation...');

    const prompts = [
        // Slide 1: verifiable Intelligence (The Brain)
        "A hyper-realistic minimalist 3D render of a digital brain made of glowing ethereal blue fiber optics and gold nodes, floating in a deep matte black void. Cinematic lighting, 8k resolution, futuristic tech aesthetic.",

        // Slide 2: Market Mastery (The Data)
        "Abstract data visualization of financial markets turning into a galaxy. Candlestick charts morphing into constellations. Cyan and amber neon lines against deep navy. Cyberpunk HUD elements. Clean, sharp, high tech.",

        // Slide 3: Autonomous Connection (The Future)
        "A futuristic glass interface floating in space showing 'AI-FI' logo text in glowing white. Surrounded by orbital rings of data. Sleek, premium, corporate sci-fi style. Depth of field."
    ];

    const images = [];

    // 1. Generate Images (with caching)
    for (const [i, prompt] of prompts.entries()) {
        const filename = `slide_${i}.png`;
        const filepath = path.join(__dirname, filename);

        if (fs.existsSync(filepath)) {
            console.log(`\n📂 Found cached ${filename}. Skipping generation.`);
            const b64 = fs.readFileSync(filepath, { encoding: 'base64' }); // Specify encoding for readFileSync
            images.push(b64);
            continue;
        }

        console.log(`\n🖌️ Generating Slide ${i + 1}/${prompts.length}...`);

        // Add a small delay between generations to be gentle on rate limits
        if (i > 0) await new Promise(r => setTimeout(r, 5000));

        const b64 = await GoogleCreativeBridge.generateImage(prompt);
        if (b64) {
            console.log(`   ✅ Slide ${i + 1} Generated. Saving to disk...`);
            fs.writeFileSync(filepath, Buffer.from(b64, 'base64'));
            images.push(b64);
        } else {
            console.error(`   ❌ Failed to generate Slide ${i + 1}. Aborting.`);
            return;
        }
    }

    // 2. Generate Caption
    console.log('\n✍️ Generating Caption...');
    const caption = await GoogleCreativeBridge.generateCaption({
        systemState: { clarity: 1.0, coherence: 1.0 },
        marketState: { signal: 'LAUNCH' },
        intent: 'Introduce AI-Fi capabilities to the world in a futuristic carousel.'
    });
    console.log(`   📝 Caption: "${caption}"`);

    // 3. Publish
    if (images.length === 3) {
        console.log('\n🚀 Publishing to Instagram (Late API)...');
        await InstagramBridge.publishCarousel(images, caption);
    }
}

createCarousel();
