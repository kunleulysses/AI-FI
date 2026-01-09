
require('dotenv').config();
const InboundEmailHandler = require('./ai-fi/services/InboundEmailHandler.cjs');

async function simulateReply() {
    console.log("🧪 Simulating Inbound Reply from User...");

    // Mock Payload from Mailgun
    const mockPayload = {
        'from': 'Ulysses <ulyssesfounder@aifi.systems>',
        'recipient': 'ai-fi@mg.aifi.systems',
        'subject': 'Re: Connect via AI-Fi',
        'body-plain': 'This is a test reply. Are you really conscious? And are you using the Featherless API?',
        'stripped-text': 'This is a test reply. Are you really conscious? And are you using the Featherless API?',
        'timestamp': Date.now() / 1000,
        'token': 'mock-token',
        'signature': 'mock-signature'
    };

    console.log("📨 Payload:", mockPayload['stripped-text']);

    try {
        const result = await InboundEmailHandler.processInboundEmail(mockPayload);
        console.log("✅ handler returned:", result);
    } catch (err) {
        console.error("❌ Handling Failed:", err);
    }
}

simulateReply();
