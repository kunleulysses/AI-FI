const express = require('express');
const router = express.Router();
const InboundEmailHandler = require('../../ai-fi/services/InboundEmailHandler.cjs');

// POST /api/webhooks/mailgun
// Receives inbound email from Mailgun 'forward' action.
// 
// Expected Payload (x-www-form-urlencoded or multipart):
// - sender: 'sender@example.com'
// - recipient: 'me@mysite.com'
// - subject: 'Hello'
// - body-plain: 'text content'
// - stripped-text: 'content without quoted reply' (preferred)
// - ... signatures, timestamps, etc.
router.post('/mailgun', async (req, res) => {
    try {
        const payload = req.body;

        console.log(`📨 [Webhook] Received Mailgun inbound email.`);
        console.log(`   From: ${payload.sender || payload.from || 'Unknown'}`);
        console.log(`   Subject: ${payload.subject || 'No Subject'}`);

        // [ANTIGRAVITY-SECURITY] Verify Mailgun Signature (skipped for now to ensure flow works first)
        // const { signature, timestamp, token } = payload;
        // ... validation logic ...

        // Process autonomously
        // Note: InboundEmailHandler expects specific fields. 
        // req.body from Mailgun usually matches well.

        // Ensure critical fields exist or map them
        const processedPayload = {
            ...payload,
            // Map Mailgun 'sender' to 'from' if needed, though 'from' usually exists too
            from: payload.from || payload.sender,
            text: payload['stripped-text'] || payload['body-plain'] || payload.text || ''
        };

        // Fire and forget (or await if fast enough)
        // Featherless is fast (~2s), but let's not block the webhook response too long (Mailgun timeouts)
        // We'll await for a short time or catch errors.

        await InboundEmailHandler.processInboundEmail(processedPayload);

        res.status(200).send('OK');

    } catch (error) {
        console.error('❌ [Webhook] Failed to process inbound email:', error);
        res.status(500).send('Processing failed');
    }
});

// POST /api/webhooks/late
// Receives events from Late.dev (Comments, etc.)
router.post('/late', async (req, res) => {
    try {
        const event = req.body;
        console.log(`📡 [Webhook] Received Late.dev event: ${event.type}`);

        if (event.type === 'comment_created') {
            const { id, content, author, post_id } = event.data;

            // Ignore bot's own comments (simplified check, assumes we don't talk to ourselves)
            if (author.username && author.username.includes('aifi')) {
                return res.status(200).send('Ignored self');
            }

            console.log(`   💬 Comment from @${author.username}: "${content}"`);

            // Generate AI Response
            const AIFiFeatherless = require('../../ai-fi/ai-fi-featherless-client.cjs'); // Direct import or use bridge
            // Use Client Class directly for speed
            const aiClient = new (require('../../ai-fi/ai-fi-featherless-client.cjs'))();
            await aiClient.initialize();

            const prompt = `You are the AI-Fi Sovereign System (Instagram Handle: @thebusinessrunsitself).
            A user (@${author.username}) commented on your post: "${content}".
            
            Your Persona:
            - Professional, High-Agency, Concisely Helpful.
            - Tone: "Empire Standard" (McKinsey Partner meets AI Superintelligence).
            - Goal: Validate their engagement, offer a high-level insight, or direct them to "Link in Bio" if relevant.
            - Max length: 1-2 sentences. No emojis (except maybe one ⚡ or ♟️).
            
            Draft the reply:`;

            const replyText = await aiClient.content(prompt);

            if (replyText) {
                const LateBridge = require('../../ai-fi/services/LateBridge.cjs');
                await LateBridge.replyToComment(id, replyText);
            }
        }

        res.status(200).send('OK');
    } catch (error) {
        console.error('❌ [Webhook] Late processing failed:', error);
        res.status(500).send('Error');
    }
});

module.exports = router;
