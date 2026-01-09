/**
 * test-god-mode.cjs
 * 
 * Manual verification script for social media "God Mode" upgrade.
 * Generates one Sovereign Post Cycle and saves to temp_media.
 * DOES NOT POST TO INSTAGRAM.
 */

const AestheticSovereigntyEngine = require('./engines/AestheticSovereigntyEngine.cjs');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

async function testGodMode() {
    console.log('🧪 Starting "God Mode" Verification...');

    // 1. Test Content Direction
    console.log('   Step 1: Testing Sovereign Content Generation...');
    const content = await AestheticSovereigntyEngine.generateSovereignContent({
        vertical: 'E-commerce',
        bottleneck: 'Inventory Drift',
        solution: 'Predictive Stocking',
        trend: 'Autonomous Supply Chains',
        state: {
            quality: 'optimal',
            storeMetrics: { revenue: 1250.00, orders: 12, topItem: 'Hoodie' }
        }
    });

    console.log('\n📝 GENERATED AXIOMS (Check for "Cringe"):');
    console.log(JSON.stringify(content, null, 2));

    if (!content || !content.slides) {
        console.error('❌ Content generation failed.');
        return;
    }

    // 2. Test Visual Generation (First Slide Only)
    const firstSlide = content.slides[0];
    console.log(`\n🎨 Step 2: Generating Visual for Slide 1: "${firstSlide.title}"...`);
    console.log(`   Prompt: ${firstSlide.visualPrompt}`);

    try {
        const visual = await AestheticSovereigntyEngine.generateGodTierArt(firstSlide.visualPrompt);

        let buffer;
        if (visual.startsWith('http')) {
            console.log(`   ✅ Visual URL received: ${visual}`);
            const res = await axios.get(visual, { responseType: 'arraybuffer' });
            buffer = res.data;
        } else {
            console.log('   ✅ Base64 Visual received.');
            buffer = Buffer.from(visual, 'base64');
        }

        const outputPath = path.join(__dirname, 'temp_media', 'god_mode_test.png');
        if (!fs.existsSync(path.dirname(outputPath))) fs.mkdirSync(path.dirname(outputPath), { recursive: true });

        fs.writeFileSync(outputPath, buffer);
        console.log(`   ✅ Visual saved to: ${outputPath}`);

    } catch (e) {
        console.error('❌ Visual generation failed:', e.message);
    }
}

testGodMode();
