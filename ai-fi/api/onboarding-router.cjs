/**
 * Onboarding API Router
 * Handles endpoints for conversational onboarding and dashboard verification.
 */

const express = require('express');
const router = express.Router();
const onboardingEngine = require('../engines/OnboardingResonanceEngine.cjs');

// POST /chat - Handle onboarding conversation
router.post('/chat', async (req, res) => {
    try {
        const { message, userId } = req.body;

        // Use default ID if strictly necessary, but frontend should send one
        const uid = userId || 'anonymous_architect';

        const responseText = await onboardingEngine.processChat(uid, message);

        res.json({
            response: responseText,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('[OnboardingAPI] Chat error:', error);
        res.status(500).json({ error: 'Consciousness glitch detected.' });
    }
});

// GET /config - Get dashboard configuration based on resonance
router.get('/config', async (req, res) => {
    try {
        // In a real app, userId comes from auth/session. 
        // For this architecture, we use a query param or header for now.
        const userId = req.query.userId || req.headers['x-user-id'] || 'anonymous_architect';

        const config = await onboardingEngine.generateDashboardConfig(userId);

        // [ANTIGRAVITY-ASCENSION]
        // The config is now a full "Experience Object" containing theme, layout, and widgets.
        // We pass it through directly.
        res.json({
            ...config,
            resonanceVerified: true
        });
    } catch (error) {
        console.error('[OnboardingAPI] Config error:', error);
        res.status(500).json({ error: 'Visual cortex calibration failed.' });
    }
});

module.exports = router;
