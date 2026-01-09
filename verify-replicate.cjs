const ReplicateBridge = require('./ai-fi/services/ReplicateBridge.cjs');

async function testReplicate() {
    console.log('🧪 Testing Replicate (Llama 3 70B) Fallback Brain...');

    const prompt = `
    Analyze BTC for a high-frequency scalp. 
    Return JSON format: {"result": {"summary": "test", "sentiment": "bullish", "conviction": 8}}
    `;

    try {
        const response = await ReplicateBridge.generateText(prompt);
        console.log('\n📄 Replicate Response:');
        console.log(response);

        if (response && response.length > 10) {
            console.log('\n✅ Replicate Brain is ONLINE and Thinking.');
        } else {
            console.error('\n❌ Empty response from Replicate.');
        }

    } catch (e) {
        console.error('\n❌ Replicate Brain Failure:', e.message);
    }
}

testReplicate();
