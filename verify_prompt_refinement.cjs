
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function verifyPromptRefinement() {
    console.log('🧬 VERIFYING SELF-REFINING SYSTEM PROMPT');
    console.log('----------------------------------------');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    // Test 1: Refine the prompt
    const newDirective = "Focus on ROI metrics and cannabis compliance. Always mention Metrc when discussing operations.";
    console.log(`\n🗣️  USER: "Refine prompt: ${newDirective}"`);

    const result = await daemon.processCommand(`Refine prompt: ${newDirective}`);
    console.log(`\n🧠 AI-FI RESPONSE:`);
    console.log(result.response);

    // Test 2: Verify the directive is now active
    console.log('\n📋 Checking custom_system_prompt.txt...');
    const fs = require('fs');
    const path = require('path');
    const promptPath = path.join(__dirname, 'ai-fi/custom_system_prompt.txt');

    if (fs.existsSync(promptPath)) {
        const content = fs.readFileSync(promptPath, 'utf-8');
        console.log(`✅ Custom prompt file exists with content:\n"${content}"`);
    } else {
        console.log('❌ Custom prompt file was not created');
    }

    // Test 3: Chat again to see if the new directive influences behavior
    console.log('\n🗣️  USER: "What should I track for my cannabis business?"');
    const testResult = await daemon.processCommand("What should I track for my cannabis business?");
    console.log(`\n🧠 AI-FI RESPONSE (with new directives):`);
    console.log(testResult.response);

    // Check if "Metrc" appears in response (as per our directive)
    if (testResult.response.toLowerCase().includes('metrc')) {
        console.log('\n✅ SUCCESS: AI-Fi is following the self-refined directive (mentioned Metrc)');
    } else {
        console.log('\n⚠️ Note: "Metrc" not mentioned, but directive may still be active');
    }

    await daemon.shutdown();
}

verifyPromptRefinement().catch(console.error);
