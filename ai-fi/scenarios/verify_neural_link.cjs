/**
 * verify_neural_link.cjs
 * 
 * Verifies the Orbit 14 Neural Synchronization (WebSocket) protocol.
 * 1. Connects to WS.
 * 2. Sends 'voice_input' ("Switch to Support").
 * 3. Listens for 'agent_thought', 'agent_response', 'swarm_state'.
 */

const WebSocket = require('ws');

const WS_URL = 'ws://localhost:3000';
const ws = new WebSocket(WS_URL);

console.log('🔗 [Neural Sim] Connecting to Neuro-Link...');

ws.on('open', () => {
    console.log('✅ [Neural Sim] Connected.');

    // Wait a brief moment for connection confirmation
    setTimeout(() => {
        const payload = {
            type: 'voice_input',
            text: 'Switch to Support',
            userId: 'sim-user-14'
        };
        console.log(`🎤 [Neural Sim] Sending: "${payload.text}"`);
        ws.send(JSON.stringify(payload));
    }, 1000);
});

ws.on('message', (data) => {
    try {
        const msg = JSON.parse(data);

        if (msg.type === 'agent_thought') {
            console.log(`💭 [Neural Sim] Thought: "${msg.text}"`);
        }

        if (msg.type === 'agent_response') {
            console.log(`🤖 [Neural Sim] Response (${msg.agent}): "${msg.text}"`);
        }

        if (msg.type === 'swarm_state') {
            console.log(`🔄 [Neural Sim] Swarm State: Active Agent -> ${msg.activeAgent}`);

            if (msg.activeAgent === 'support' || msg.activeAgent === 'Aegis') {
                console.log('✨ [Neural Sim] Verification SUCCESS: Agent Switched.');
                process.exit(0);
            }
        }

        // Log other relevant messages
        if (msg.type === 'connection_established') {
            console.log('📡 [Neural Sim] System Handshake Received.');
        }

    } catch (e) {
        console.warn('Raw:', data.toString());
    }
});

ws.on('error', (err) => {
    console.error('❌ [Neural Sim] Error:', err.message);
    process.exit(1);
});

// Timeout fail-safe
setTimeout(() => {
    console.log('⏱️ [Neural Sim] Timeout waiting for switch.');
    process.exit(1);
}, 10000);
