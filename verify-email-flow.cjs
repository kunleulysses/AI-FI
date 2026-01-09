/**
 * verify-email-flow.cjs
 * 
 * Verifies:
 * 1. Outbound Introduction Email (updates Kairos queue)
 * 2. Inbound Email Processing (simulates webhook)
 */

const KairosMailer = require('./ai-fi/engines/KairosMailer.cjs');
const InboundEmailHandler = require('./ai-fi/services/InboundEmailHandler.cjs');
const eventBus = require('./server/consciousness/ConsciousnessEventBus.cjs');


// Mock the daemon to avoid full system boot
InboundEmailHandler.daemon = {
    initialize: async () => console.log('   [Mock] Daemon initialized.'),
    processCommand: async (text, context) => {
        console.log(`   [Mock] Daemon processing: "${text}" from ${context.sender}`);
        return { response: "This is a mock response from AI-Fi." };
    }
};
InboundEmailHandler.initialized = true;

async function runTest() {
    console.log('🧪 Starting Email Flow Verification...\n');

    // 1. Test Outbound Queueing
    console.log('--- 1. Testing Outbound Introduction ---');
    const testEmail = 'test@example.com';
    const queueItem = KairosMailer.queueIntroductionEmail(testEmail, 'Tester');

    if (queueItem && queueItem.status === 'queued') {
        console.log('✅ Outbound email queued successfully.');
        console.log(`   Subject: ${queueItem.subject}`);
        console.log(`   To: ${queueItem.to}`);
    } else {
        console.error('❌ Failed to queue outbound email.');
    }

    // Force Exhale to "send" (simulate)
    console.log('\n--- 2. Simulating Exhale (Sending) ---');
    // We are likely in test mode (no API key in this script context unless env loaded), so it should log
    await KairosMailer._onExhale(0.9, { coherence: 0.95 });

    // 2. Test Inbound Processing
    console.log('\n--- 3. Testing Inbound Email Processing (Mailgun Format) ---');
    const inboundPayload = {
        // Mailgun format simulation
        sender: 'test@example.com',
        recipient: 'ai-fi@mg.aifi.systems',
        subject: 'Re: Hi, I\'m AI-Fi.',
        'stripped-text': 'Hello AI-Fi! Can you tell me what your primary directive is?',
        'body-html': '<p>Hello AI-Fi! Can you tell me what your primary directive is?</p>'
    };

    console.log('   Simulating incoming webhook payload...');
    // We normalize this in the router usually, but here we call the handler directly.
    // The handler expects { from, subject, text }.
    // Let's call a normalized version to match what the router passes.

    await InboundEmailHandler.processInboundEmail({
        from: inboundPayload.sender,
        subject: inboundPayload.subject,
        text: inboundPayload['stripped-text']
    });

    // Wait a bit for the async processing/AI response
    console.log('   Waiting for AI processing...');
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Check if reply was queued
    const status = KairosMailer.getQueueStatus();
    console.log('\n--- 4. Verification Results ---');
    console.log(`   Queue Length: ${status.queueLength} (Should be >= 1 if reply was generated and queued)`);

    // Check the last item in queue
    if (KairosMailer.queue.length > 0) {
        const lastEmail = KairosMailer.queue[KairosMailer.queue.length - 1];
        console.log(`✅ Reply found in queue!`);
        console.log(`   Subject: ${lastEmail.subject}`);
        console.log(`   Metadata Type: ${lastEmail.metadata?.type}`);
    } else {
        console.error('❌ No reply found in queue. AI processing might have failed or timed out.');
    }

    process.exit(0);
}

runTest();
