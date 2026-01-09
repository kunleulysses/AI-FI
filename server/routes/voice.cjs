/**
 * voice.cjs
 * 
 * Handles real-time voice interaction with the Agentic Mesh.
 * Routes speech input -> AgentSwarmEngine -> Response.
 */

const express = require('express');
const router = express.Router();

let AgentSwarmEngine = null;
try {
    AgentSwarmEngine = require('../../ai-fi/engines/AgentSwarmEngine.cjs');
} catch (e) {
    console.warn('[VoiceAPI] AgentSwarmEngine not found');
}

/**
 * POST /api/ai-fi/voice/interact
 * Text-based voice pathway (Audio transcription happens on client for now)
 */
router.post('/interact', async (req, res) => {
    try {
        const { text, userId } = req.body;

        if (!AgentSwarmEngine) {
            return res.status(503).json({ error: 'Swarm Engine offline' });
        }

        // Initialize lazy if needed
        if (AgentSwarmEngine.agents.size === 0) {
            await AgentSwarmEngine.initialize();
        }

        const response = await AgentSwarmEngine.processMessage(userId || 'user', text);

        res.json({
            status: 'success',
            ...response,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('[VoiceAPI] Interaction failed:', error);
        res.status(500).json({ error: 'Voice interaction failed', details: error.message });
    }
});

/**
 * GET /api/ai-fi/voice/state
 * Get current active agent and swarm status
 */
router.get('/state', (req, res) => {
    if (!AgentSwarmEngine) return res.json({ status: 'offline' });

    const active = AgentSwarmEngine.getActiveAgent();
    res.json({
        status: 'online',
        activeAgent: active ? active.name : 'Initializing',
        role: active ? active.role : 'Loading'
    });
});

module.exports = router;
