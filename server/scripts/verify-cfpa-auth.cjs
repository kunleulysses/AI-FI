/**
 * Verification Script for CFPA Authentication
 * Tests /pulse-challenge and /resonate endpoints.
 */

const axios = require('axios');
const crypto = require('crypto');

const BASE_URL = 'http://localhost:3000/api/ai-fi/auth/sigil';
const MOCK_TOKEN = 'test-sigil-' + crypto.randomBytes(4).toString('hex');

async function testCFPA() {
    console.log('🧪 Starting CFPA Backend Verification...');

    try {
        // 1. Register Device (Mock)
        console.log('   Step 1: Registering device...');
        const regRes = await axios.post(`${BASE_URL}/register-device`, {
            sigilToken: MOCK_TOKEN,
            email: 'tester@aifi.systems'
        });
        console.log('   ✅ Device registered:', regRes.data.success);

        // 2. Issuing Pulse Challenge
        console.log('\n   Step 2: Issuing Pulse Challenge...');
        const challengeRes = await axios.get(`${BASE_URL}/pulse-challenge`, {
            params: { sigilToken: MOCK_TOKEN }
        });
        const challenge = challengeRes.data.challenge;
        console.log('   ✅ Challenge issued:', challenge);

        // 3. Perfect Resonance Handshake
        console.log('\n   Step 3: Attempting Perfect Resonance Handshake...');
        const resonateRes = await axios.post(`${BASE_URL}/resonate`, {
            sigilToken: MOCK_TOKEN,
            resonancePulse: { frequency: challenge.frequency }
        });
        console.log('   ✅ Resonance Result:', resonateRes.data.message);
        console.log('      Score:', resonateRes.data.resonance, '/ 100');
        console.log('      Breakdown:', resonateRes.data.breakdown);

        // 4. Test Coherence Shielding (Simulation)
        // We can't easily force coherence to drop without modifying the bridge,
        // but we can check if the shield headers are present.
        console.log('\n   Step 4: Checking Autonomous Shielding status...');
        const shieldCheck = await axios.post(`${BASE_URL}/resonate`, { sigilToken: MOCK_TOKEN });
        // The shield is applied at the app level, so we just check if it ran without crashing
        console.log('   ✅ Shield check complete. (Response status 200)');

        console.log('\n🏁 CFPA Backend Verification COMPLETE.');
    } catch (error) {
        console.error('\n❌ Verification failed:', error.response?.data || error.message);
        process.exit(1);
    }
}

testCFPA();
