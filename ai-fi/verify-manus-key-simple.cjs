require('dotenv').config();
const ManusBridge = require('./services/ManusBridge.cjs');

async function test() {
    console.log('🧪 Testing Manus Key Isolation...');
    const key = process.env.MANUS_API_KEY || '';
    console.log(`🔑 Key configured: ${key ? 'YES (Length: ' + key.length + ')' : 'NO'}`);

    if (key.length < 10) {
        console.error('❌ Key is too short or missing.');
    }

    const bridge = new ManusBridge();
    await bridge.initialize();

    console.log('📡 Delegating test task...');
    const task = await bridge.delegateTask('Test Connection');

    console.log('\n📊 Result:');
    console.log(JSON.stringify(task, null, 2));
}

test().catch(console.error);
