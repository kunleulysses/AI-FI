const express = require('express');
const router = express.Router();

let MailerBridge = null;
try {
    MailerBridge = require('../../ai-fi/bridges/MailerBridge.cjs');
} catch (e) {
    console.warn('[ActionsAPI] MailerBridge not found');
}

const { jwtMiddleware } = require('../auth/jwtMiddleware.cjs');

/**
 * POST /api/ai-fi/actions/execute
 * Execute an approved action from a tactical card.
 * Protected by Sigil Auth (JWT).
 */
router.post('/execute', jwtMiddleware, async (req, res) => {
    try {
        const { actionId, payload } = req.body;
        console.log(`[ActionsAPI] Executing ${actionId}...`);

        if (!actionId) return res.status(400).json({ error: 'Action ID required' });

        let result = { status: 'unknown' };

        // Route to appropriate bridge based on Action ID
        if (actionId.startsWith('action_send_') && MailerBridge) {
            result = await MailerBridge.sendCampaign({
                company: payload.company,
                recipient: payload.recipient || 'ceo@target.com', // Default for now
                template: payload.template
            });
        } else {
            return res.status(400).json({ error: 'Unknown action or missing bridge' });
        }

        res.json({
            status: 'success',
            result
        });

    } catch (error) {
        console.error('[ActionsAPI] Execution failed:', error);
        res.status(500).json({ error: 'Action execution failed', details: error.message });
    }
});

module.exports = router;
