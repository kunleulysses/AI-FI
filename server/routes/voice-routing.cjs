const express = require('express');
const router = express.Router();
const ElizaOSBridge = require('../../ai-fi/services/ElizaOSBridge.cjs');
const ElevenLabsService = require('../services/ElevenLabsService.cjs');

// POST /api/voice/interact
// Body: { text: "Hello AI" }
router.post('/interact', async (req, res) => {
    try {
        const { text, userContext } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Text required' });
        }

        console.log(`🗣️ [VoiceRouter] Input: "${text}"`);

        const AutonomousDevBridge = require('../../ai-fi/services/autonomousDevBridge.cjs');

        // 1. Intent Detection (Simple heuristic for speed)
        // Detects: "Build a widget", "Fix the bug", "Create a file", "Update the style"
        const codeKeywords = ['build', 'create', 'fix', 'update', 'modify', 'change', 'write', 'implement', 'construct'];
        const isCodeIntent = codeKeywords.some(keyword => text.toLowerCase().startsWith(keyword + ' '));

        let aiResponseText = "";

        if (isCodeIntent) {
            console.log(`🤖 [VoiceRouter] Coding Intent Detected: "${text}"`);

            // Route to Autonomous Coder
            try {
                // Initialize if needed (lazy load)
                if (!AutonomousDevBridge.coder) await AutonomousDevBridge.initialize();

                const result = await AutonomousDevBridge.generateFeature(text, { type: 'voice_command' });

                if (result.success) {
                    aiResponseText = `I have dispatched a coding agent to ${text}. ${result.message}`;
                } else {
                    aiResponseText = `I attempted to route that to the coding engine, but it reported: ${result.error}`;
                }
            } catch (err) {
                console.error('Autonomy Error:', err);
                aiResponseText = "Structuring logic failed. Manual intervention required.";
            }

        } else {
            // Standard Chat Path
            console.log(`💬 [VoiceRouter] Standard Chat: "${text}"`);
            // 1. Generate Intelligence (Ollama 8B via Bridge)
            // We prompt it to be concise for voice.
            const prompt = `System: You are AI-FI, a highly advanced autonomous business OS.
User: "${text}"
Instruction: Reply as AI-FI. concise, technical, helpful. Under 2 sentences.`;

            try {
                const aiResult = await ElizaOSBridge.generateLocal(prompt);
                if (aiResult.success) {
                    aiResponseText = aiResult.response.trim();
                } else {
                    console.warn('Intelligence failed, using fallback.');
                    aiResponseText = "Cognitive interference detected. Neural mesh is busy.";
                }
            } catch (err) {
                console.error('Intelligence Error:', err);
                aiResponseText = "Error accessing cognitive core.";
            }
        }

        console.log(`🧠 [VoiceRouter] Response: "${aiResponseText}"`);

        // 2. Synthesize Voice (ElevenLabs)
        let audioBase64 = null;
        try {
            const audioBuffer = await ElevenLabsService.synthesize(aiResponseText);
            audioBase64 = audioBuffer.toString('base64');
        } catch (voiceErr) {
            console.error('Voice Synthesis Error:', voiceErr.message);
            // We still return text if voice fails
        }

        res.json({
            ok: true,
            text: aiResponseText,
            audio: audioBase64 // Client plays this
        });

    } catch (error) {
        console.error('Voice Interaction Failed:', error);
        res.status(500).json({ error: 'Internal Voice Error' });
    }
});

module.exports = router;
