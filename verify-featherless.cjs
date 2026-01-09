require('dotenv').config();
const AIFiFeatherlessClient = require('./ai-fi/ai-fi-featherless-client.cjs');

async function testFeatherless() {
    console.log('🪶 Testing Featherless Integration...');
    const client = new AIFiFeatherlessClient();
    await client.initialize();

    try {
        const result = await client.chat('Hello, are you operational?');
        console.log('🤖 Response:', result.response);
    } catch (err) {
        console.error('❌ Test Failed:', err.message);
        if (err.response) console.error('Data:', err.response.data);
    }
}

testFeatherless();
