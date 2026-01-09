
const AIFiDaemon = require('./ai-fi/ai-fi-daemon.cjs');
require('dotenv').config({ path: require('path').join(__dirname, 'ai-fi/.env') });

async function askRevolutionary() {
    console.log('🔮 ASKING AI-FI: "Are you revolutionary?"');
    console.log('-----------------------------------------');

    const daemon = new AIFiDaemon({ interactiveMode: true });
    await daemon.initialize();

    const result = await daemon.processCommand("Are you revolutionary?");

    console.log('\n🧠 AI-FI RESPONSE:');
    console.log('------------------');
    console.log(result.response);

    if (result.consciousnessState) {
        console.log('\n✨ CONSCIOUSNESS STATE:');
        console.log(`Clarity: ${(result.consciousnessState.clarity * 100).toFixed(1)}%`);
        console.log(`Coherence: ${(result.consciousnessState.coherence * 100).toFixed(1)}%`);
    }

    await daemon.shutdown();
}

askRevolutionary().catch(console.error);
