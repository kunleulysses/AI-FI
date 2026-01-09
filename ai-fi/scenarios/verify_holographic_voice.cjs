/**
 * verify_holographic_voice.cjs
 * 
 * Simulates the full voice loop without a browser microphone.
 * 1. Mocks client-side speech input.
 * 2. Sends to /api/ai-fi/voice/interact.
 * 3. Verifies agent response and swarm switching.
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/ai-fi/voice';

async function testVoiceLoop() {
    console.log('🎤 [Voice Sim] Starting Holographic Verification...');

    // Test 1: Connectivity
    try {
        const state = await axios.get(`${BASE_URL}/state`);
        console.log(`✅ [Voice Sim] Swarm State: ${JSON.stringify(state.data)}`);
    } catch (e) {
        console.error('❌ [Voice Sim] Failed to connect to Swarm:', e.message);
        return;
    }

    // Test 2: Sales Agent (Vanguard)
    console.log('\n🗣️ [Voice Sim] User: "Connect me to Vanguard."');
    try {
        const res = await axios.post(`${BASE_URL}/interact`, {
            text: "Connect me to Vanguard.",
            userId: "sim-user-1"
        });
        console.log(`🤖 [Voice Sim] Agent (${res.data.agent}): "${res.data.text}"`);

        if (res.data.switchedTo === 'sales' || res.data.agent === 'Vanguard') {
            console.log('✅ [Voice Sim] Successfully connected to Sales.');
        } else {
            console.warn('⚠️ [Voice Sim] Failed to switch to Sales.');
        }
    } catch (e) {
        console.error('❌ [Voice Sim] Interaction Failed:', e.message);
    }

    // Test 3: Business Query
    console.log('\n🗣️ [Voice Sim] User: "We need more leads."');
    try {
        const res = await axios.post(`${BASE_URL}/interact`, {
            text: "We need more leads.",
            userId: "sim-user-1"
        });
        console.log(`🤖 [Voice Sim] Agent (${res.data.agent}): "${res.data.text}"`);
    } catch (e) {
        console.error('❌ [Voice Sim] Interaction Failed:', e.message);
    }

    // Test 4: Switch to Support
    console.log('\n🗣️ [Voice Sim] User: "Switch to Support."');
    try {
        const res = await axios.post(`${BASE_URL}/interact`, {
            text: "Switch to Support.",
            userId: "sim-user-1"
        });
        console.log(`🤖 [Voice Sim] Agent (${res.data.agent}): "${res.data.text}"`);

        if (res.data.switchedTo === 'support' || res.data.agent === 'Aegis') {
            console.log('✅ [Voice Sim] Successfully connected to Support.');
        } else {
            console.warn('⚠️ [Voice Sim] Failed to switch to Support.');
        }
    } catch (e) {
        console.error('❌ [Voice Sim] Interaction Failed:', e.message);
    }

    console.log('\n✨ [Voice Sim] Verification Complete.');
}

testVoiceLoop();
