const AIFiGeminiClient = require('./ai-fi-gemini-client.cjs');
const selfAwarenessBridge = require('./services/selfAwarenessBridge.cjs');
require('dotenv').config();

async function main() {
    const question = process.argv.slice(2).join(' ');
    if (!question) {
        console.error('Usage: node fast-ask.cjs "Your question"');
        process.exit(1);
    }

    console.log('🚀 [Fast-Ask] Initializing minimal AI-Fi context...');

    // Minimal init: we don't await the full bridge if we just want a chat
    const gemini = new AIFiGeminiClient();
    await gemini.initialize(selfAwarenessBridge);

    console.log('🧠 [Fast-Ask] Querying Gemini...');
    const response = await gemini.chat(question);

    console.log('\n--- RESPONSE ---');
    console.log(response.response || response);
    console.log('----------------\n');
}

main().catch(err => {
    console.error('❌ [Fast-Ask] Error:', err.message);
    process.exit(1);
});
